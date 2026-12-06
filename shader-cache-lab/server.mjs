import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.resolve(__dirname, 'public');
const ASSETS_DIR = path.resolve(PUBLIC_DIR, 'assets');

// TODO(security): User authentication, RBAC, session cookies, TLS termination,
// and database protections are intentionally omitted because this server is a
// localhost-only (127.0.0.1) developer benchmark harness with no user accounts,
// PII, file uploads, or database persistence. Do not expose this server directly
// to untrusted networks without placing it behind HTTPS and authentication.

const HOST = '127.0.0.1'; // Mandatory: bind strictly to localhost, never 0.0.0.0
const DEFAULT_PORT = 3477;
const MAX_JSON_BODY_BYTES = 4096;
const MAX_LATENCY_MS = 5000;
const MAX_BANDWIDTH_KBPS = 100000;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 180;
const MAX_RECENT_LOGS = 25;
const VARIANT_SALT_MARKER = 'const float VARIANT_SALT = 1.0;';
const VARIANT_REGEX = /^[1-9]\d{0,4}$/;

const ALLOWED_METHODS = new Set(['GET', 'HEAD', 'POST']);

const STATIC_MIME_TYPES = Object.freeze({
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.glsl': 'text/plain; charset=utf-8'
});

const CACHEABLE_ASSETS = new Set([
  'specimen-texture.png',
  'shader-standard.frag.glsl',
  'shader-large.frag.glsl',
  'shader-massive.frag.glsl'
]);

const THROTTLE_PRESETS = Object.freeze({
  none: Object.freeze({ label: 'Off (Local LAN)', bandwidthKbps: 0, latencyMs: 0 }),
  '4g': Object.freeze({ label: 'Simulated 4G', bandwidthKbps: 1500, latencyMs: 120 }),
  fast3g: Object.freeze({ label: 'Fast 3G', bandwidthKbps: 400, latencyMs: 180 }),
  slow3g: Object.freeze({ label: 'Slow 3G', bandwidthKbps: 100, latencyMs: 400 })
});

function parseBoundedInt(raw, fallback, min, max) {
  if (raw === undefined || raw === null || raw === '') return fallback;
  const str = String(raw).trim();
  if (!/^\d+$/.test(str)) return fallback;
  const num = Number.parseInt(str, 10);
  if (!Number.isSafeInteger(num) || num < min || num > max) return fallback;
  return num;
}

const PORT = parseBoundedInt(process.env.PORT, DEFAULT_PORT, 1024, 65535);
const ALLOWED_ORIGINS = new Set([
  `http://127.0.0.1:${PORT}`,
  `http://localhost:${PORT}`
]);

// Ephemeral per-boot CSRF synchronizer token (never hardcoded or logged).
const CSRF_TOKEN = crypto.randomBytes(32).toString('hex');
const CSRF_TOKEN_BUFFER = Buffer.from(CSRF_TOKEN, 'utf8');

function detectPresetKey(bandwidthKbps, latencyMs) {
  for (const [key, preset] of Object.entries(THROTTLE_PRESETS)) {
    if (preset.bandwidthKbps === bandwidthKbps && preset.latencyMs === latencyMs) {
      return key;
    }
  }
  return 'custom';
}

const initialKbps = parseBoundedInt(
  process.env.THROTTLE_KBPS,
  THROTTLE_PRESETS['4g'].bandwidthKbps,
  0,
  MAX_BANDWIDTH_KBPS
);
const initialLatency = parseBoundedInt(
  process.env.THROTTLE_LATENCY_MS,
  THROTTLE_PRESETS['4g'].latencyMs,
  0,
  MAX_LATENCY_MS
);

const throttleConfig = {
  preset: detectPresetKey(initialKbps, initialLatency),
  bandwidthKbps: initialKbps,
  latencyMs: initialLatency
};

const stats = {
  totalAssetRequests: 0,
  shaderRequests: 0,
  textureRequests: 0,
  revalidations304: 0,
  totalBytesServed: 0,
  recentRequests: []
};

let requestSeq = 0;

// Simple sliding-window in-memory rate limiter for /api/* endpoints.
const apiRateBuckets = new Map();

function isRateLimited(remoteAddr) {
  const key = remoteAddr || 'unknown';
  const now = Date.now();
  const timestamps = apiRateBuckets.get(key) || [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    apiRateBuckets.set(key, recent);
    return true;
  }
  recent.push(now);
  apiRateBuckets.set(key, recent);
  if (apiRateBuckets.size > 64) {
    for (const [bucketKey, bucketTimes] of apiRateBuckets.entries()) {
      if (bucketTimes.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) {
        apiRateBuckets.delete(bucketKey);
      }
    }
  }
  return false;
}

function applySecurityHeaders(res, cacheControlValue = 'no-store') {
  const csp = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
    "frame-ancestors 'none'"
  ].join('; ');

  res.setHeader('Content-Security-Policy', csp);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('Cache-Control', cacheControlValue);
}

function sendJson(res, statusCode, payload, method = 'GET') {
  const body = Buffer.from(JSON.stringify(payload), 'utf8');
  applySecurityHeaders(res, 'no-store');
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': body.byteLength
  });
  if (method === 'HEAD') {
    res.end();
  } else {
    res.end(body);
  }
}

function sendPlainError(res, statusCode, message) {
  const body = Buffer.from(message, 'utf8');
  applySecurityHeaders(res, 'no-store');
  res.writeHead(statusCode, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': body.byteLength
  });
  res.end(body);
}

function verifyCsrfAndOrigin(req) {
  const origin = req.headers.origin;
  if (origin !== undefined && !ALLOWED_ORIGINS.has(origin)) {
    return false;
  }

  const rawToken = req.headers['x-csrf-token'];
  if (typeof rawToken !== 'string' || rawToken.length !== CSRF_TOKEN.length) {
    return false;
  }
  const providedBuf = Buffer.from(rawToken, 'utf8');
  if (providedBuf.byteLength !== CSRF_TOKEN_BUFFER.byteLength) {
    return false;
  }
  return crypto.timingSafeEqual(providedBuf, CSRF_TOKEN_BUFFER);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const contentType = String(req.headers['content-type'] || '');
    if (!contentType.toLowerCase().startsWith('application/json')) {
      reject({ status: 415, message: 'Content-Type must be application/json' });
      return;
    }

    const declaredLen = Number.parseInt(String(req.headers['content-length'] || ''), 10);
    if (Number.isFinite(declaredLen) && declaredLen > MAX_JSON_BODY_BYTES) {
      req.resume();
      reject({ status: 413, message: 'Request body too large' });
      return;
    }

    const chunks = [];
    let totalBytes = 0;
    let settled = false;

    req.on('data', (chunk) => {
      if (settled) return;
      totalBytes += chunk.byteLength;
      if (totalBytes > MAX_JSON_BODY_BYTES) {
        settled = true;
        chunks.length = 0;
        req.resume();
        reject({ status: 413, message: 'Request body too large' });
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (settled) return;
      settled = true;
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          reject({ status: 400, message: 'Expected JSON object' });
          return;
        }
        resolve(parsed);
      } catch {
        reject({ status: 400, message: 'Malformed JSON body' });
      }
    });

    req.on('error', () => {
      if (settled) return;
      settled = true;
      reject({ status: 400, message: 'Request stream error' });
    });
  });
}

function recordAssetHit(entry) {
  requestSeq += 1;
  stats.totalAssetRequests += 1;
  if (entry.kind === 'shader') stats.shaderRequests += 1;
  if (entry.kind === 'texture') stats.textureRequests += 1;
  if (entry.status === 304) stats.revalidations304 += 1;
  stats.totalBytesServed += entry.bytes;
  stats.recentRequests.unshift({
    seq: requestSeq,
    ...entry,
    timestamp: new Date().toISOString()
  });
  if (stats.recentRequests.length > MAX_RECENT_LOGS) {
    stats.recentRequests.length = MAX_RECENT_LOGS;
  }
}

function computeStrongEtag(key, buffer) {
  const hash = crypto
    .createHash('sha256')
    .update(key)
    .update(':')
    .update(buffer)
    .digest('hex')
    .slice(0, 24);
  return `"${hash}"`;
}

/**
 * Streams a buffer with accurate wall-clock simulated latency (ms) and
 * bandwidth throttling (KB/s, where 1 KB = 1024 bytes). Cleans up pending
 * timers safely if the client aborts mid-transfer.
 */
function sendThrottledResponse(req, res, { statusCode, headers, body, latencyMs, bandwidthKbps, method }) {
  let aborted = false;
  let pendingTimer = null;

  const cleanup = () => {
    aborted = true;
    if (pendingTimer !== null) {
      clearTimeout(pendingTimer);
      pendingTimer = null;
    }
  };

  req.on('close', cleanup);
  res.on('close', cleanup);
  res.on('error', cleanup);

  const startStreaming = () => {
    pendingTimer = null;
    if (aborted || res.writableEnded) return;

    res.writeHead(statusCode, headers);

    if (method === 'HEAD' || !body || body.byteLength === 0 || statusCode === 304) {
      res.end();
      return;
    }

    if (bandwidthKbps <= 0) {
      res.end(body);
      return;
    }

    const bytesPerSec = bandwidthKbps * 1024;
    // Target ~30ms pacing slices clamped between 2 KB and 32 KB for smooth delivery.
    const chunkSize = Math.max(2048, Math.min(32768, Math.floor(bytesPerSec * 0.03)));
    const streamStart = performance.now();
    let offset = 0;

    const pushNextChunk = () => {
      pendingTimer = null;
      if (aborted || res.writableEnded) return;

      const end = Math.min(offset + chunkSize, body.byteLength);
      const slice = body.subarray(offset, end);
      offset = end;

      const finishChunk = () => {
        if (aborted || res.writableEnded) return;
        if (offset >= body.byteLength) {
          res.end();
          return;
        }
        const expectedElapsedMs = (offset / bytesPerSec) * 1000;
        const actualElapsedMs = performance.now() - streamStart;
        const delayMs = Math.max(1, Math.round(expectedElapsedMs - actualElapsedMs));
        pendingTimer = setTimeout(pushNextChunk, delayMs);
      };

      const canContinue = res.write(slice);
      if (canContinue) {
        finishChunk();
      } else {
        res.once('drain', finishChunk);
      }
    };

    pushNextChunk();
  };

  if (latencyMs > 0) {
    pendingTimer = setTimeout(startStreaming, latencyMs);
  } else {
    startStreaming();
  }
}

function getStatsPayload() {
  return {
    serverMode: true,
    host: HOST,
    port: PORT,
    throttle: { ...throttleConfig },
    presets: THROTTLE_PRESETS,
    stats: {
      ...stats,
      recentRequests: [...stats.recentRequests]
    }
  };
}

/**
 * Resolves a static file path strictly inside PUBLIC_DIR using path.resolve
 * and a trailing path.sep boundary check to prevent directory traversal.
 */
function resolvePublicPath(decodedPath) {
  if (decodedPath.includes('\0')) return null;
  if (decodedPath === '/' || decodedPath === '/index.html') {
    return { filePath: path.join(PUBLIC_DIR, 'index.html'), isHtmlEntry: true };
  }
  const rel = decodedPath.replace(/^\/+/, '');
  const resolved = path.resolve(PUBLIC_DIR, rel);
  if (!resolved.startsWith(PUBLIC_DIR + path.sep)) {
    return null;
  }
  return { filePath: resolved, isHtmlEntry: false };
}

// Cache raw immutable base asset buffers in server memory to avoid disk I/O jitter.
const baseAssetCache = new Map();

async function loadBaseAsset(assetName) {
  if (!CACHEABLE_ASSETS.has(assetName)) return null;
  const safeName = path.basename(assetName);
  const fullPath = path.resolve(ASSETS_DIR, safeName);
  if (!fullPath.startsWith(ASSETS_DIR + path.sep)) return null;

  const cached = baseAssetCache.get(safeName);
  const stat = await fs.stat(fullPath);
  if (!stat.isFile()) return null;
  if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
    return cached.buffer;
  }
  const buffer = await fs.readFile(fullPath);
  baseAssetCache.set(safeName, { buffer, mtimeMs: stat.mtimeMs, size: stat.size });
  return buffer;
}

async function handleCacheableAsset(req, res, parsedUrl, assetName) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    sendPlainError(res, 405, 'Method Not Allowed');
    return;
  }

  const rawVariant = parsedUrl.searchParams.get('v');
  let variantNum = 1;
  if (rawVariant !== null) {
    if (!VARIANT_REGEX.test(rawVariant)) {
      sendPlainError(res, 400, 'Invalid variant parameter (expected integer 1..99999)');
      return;
    }
    variantNum = Number.parseInt(rawVariant, 10);
  }

  const baseBuffer = await loadBaseAsset(assetName);
  if (!baseBuffer) {
    sendPlainError(res, 404, 'Asset Not Found');
    return;
  }

  const isShader = assetName.endsWith('.glsl');
  let payloadBuffer = baseBuffer;
  if (isShader && variantNum !== 1) {
    const sourceText = baseBuffer.toString('utf8');
    // Substitute strictly validated integer constant so GPU shader cache key changes per variant.
    const substituted = sourceText.replace(
      VARIANT_SALT_MARKER,
      `const float VARIANT_SALT = ${variantNum}.0;`
    );
    payloadBuffer = Buffer.from(substituted, 'utf8');
  }

  const ext = path.extname(assetName).toLowerCase();
  const contentType = STATIC_MIME_TYPES[ext] || 'application/octet-stream';
  const etag = computeStrongEtag(`${assetName}@v${variantNum}`, payloadBuffer);
  const { bandwidthKbps, latencyMs } = throttleConfig;

  // TODO(security): Public, non-sensitive synthetic benchmark assets intentionally
  // use long-lived immutable HTTP caching so the browser's OS-backed HTTP disk
  // cache can be measured. Sensitive views, HTML, JS, CSS, and /api/* use no-store.
  applySecurityHeaders(res, 'public, max-age=86400, immutable, no-transform');

  const ifNoneMatch = req.headers['if-none-match'];
  if (typeof ifNoneMatch === 'string' && ifNoneMatch.trim() === etag) {
    recordAssetHit({
      kind: isShader ? 'shader' : 'texture',
      asset: assetName,
      variant: variantNum,
      status: 304,
      bytes: 0,
      bandwidthKbps,
      latencyMs
    });
    sendThrottledResponse(req, res, {
      statusCode: 304,
      headers: {
        ETag: etag,
        'X-Asset-Variant': String(variantNum),
        'X-Throttle-Applied': `${bandwidthKbps}KBps+${latencyMs}ms`
      },
      body: null,
      latencyMs,
      bandwidthKbps: 0,
      method: req.method
    });
    return;
  }

  const bytesServed = req.method === 'HEAD' ? 0 : payloadBuffer.byteLength;
  recordAssetHit({
    kind: isShader ? 'shader' : 'texture',
    asset: assetName,
    variant: variantNum,
    status: 200,
    bytes: bytesServed,
    bandwidthKbps,
    latencyMs
  });

  sendThrottledResponse(req, res, {
    statusCode: 200,
    headers: {
      'Content-Type': contentType,
      'Content-Length': payloadBuffer.byteLength,
      ETag: etag,
      'X-Asset-Variant': String(variantNum),
      'X-Throttle-Applied': `${bandwidthKbps}KBps+${latencyMs}ms`
    },
    body: payloadBuffer,
    latencyMs,
    bandwidthKbps,
    method: req.method
  });
}

async function handleApiRequest(req, res, decodedPath) {
  if (isRateLimited(req.socket.remoteAddress)) {
    sendJson(res, 429, { error: 'Too many requests' });
    return;
  }

  if (decodedPath === '/api/stats') {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.setHeader('Allow', 'GET, HEAD');
      sendPlainError(res, 405, 'Method Not Allowed');
      return;
    }
    sendJson(res, 200, getStatsPayload(), req.method);
    return;
  }

  if (decodedPath === '/api/throttle') {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      sendPlainError(res, 405, 'Method Not Allowed');
      return;
    }
    if (!verifyCsrfAndOrigin(req)) {
      sendJson(res, 403, { error: 'Forbidden: invalid origin or CSRF token' });
      return;
    }
    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      sendJson(res, err.status || 400, { error: err.message || 'Bad Request' });
      return;
    }

    if (typeof body.preset === 'string' && Object.hasOwn(THROTTLE_PRESETS, body.preset)) {
      const selected = THROTTLE_PRESETS[body.preset];
      throttleConfig.preset = body.preset;
      throttleConfig.bandwidthKbps = selected.bandwidthKbps;
      throttleConfig.latencyMs = selected.latencyMs;
      sendJson(res, 200, getStatsPayload());
      return;
    }

    const rawKbps = Number(body.bandwidthKbps);
    const rawLatency = Number(body.latencyMs);
    if (
      !Number.isFinite(rawKbps) ||
      rawKbps < 0 ||
      rawKbps > MAX_BANDWIDTH_KBPS ||
      !Number.isFinite(rawLatency) ||
      rawLatency < 0 ||
      rawLatency > MAX_LATENCY_MS
    ) {
      sendJson(res, 400, {
        error: `Invalid throttle range (bandwidthKbps: 0..${MAX_BANDWIDTH_KBPS}, latencyMs: 0..${MAX_LATENCY_MS})`
      });
      return;
    }

    throttleConfig.bandwidthKbps = Math.round(rawKbps);
    throttleConfig.latencyMs = Math.round(rawLatency);
    throttleConfig.preset = detectPresetKey(
      throttleConfig.bandwidthKbps,
      throttleConfig.latencyMs
    );
    sendJson(res, 200, getStatsPayload());
    return;
  }

  if (decodedPath === '/api/reset-stats') {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      sendPlainError(res, 405, 'Method Not Allowed');
      return;
    }
    if (!verifyCsrfAndOrigin(req)) {
      sendJson(res, 403, { error: 'Forbidden: invalid origin or CSRF token' });
      return;
    }
    stats.totalAssetRequests = 0;
    stats.shaderRequests = 0;
    stats.textureRequests = 0;
    stats.revalidations304 = 0;
    stats.totalBytesServed = 0;
    stats.recentRequests = [];
    requestSeq = 0;
    sendJson(res, 200, getStatsPayload());
    return;
  }

  sendJson(res, 404, { error: 'Not Found' });
}

const server = http.createServer(async (req, res) => {
  try {
    if (!req.method || !ALLOWED_METHODS.has(req.method)) {
      res.setHeader('Allow', 'GET, HEAD, POST');
      sendPlainError(res, 405, 'Method Not Allowed');
      return;
    }

    const parsedUrl = new URL(req.url || '/', `http://${HOST}:${PORT}`);
    let decodedPath;
    try {
      decodedPath = decodeURIComponent(parsedUrl.pathname);
    } catch {
      sendPlainError(res, 400, 'Bad Request');
      return;
    }

    if (decodedPath.includes('\0')) {
      sendPlainError(res, 400, 'Bad Request');
      return;
    }

    if (decodedPath === '/favicon.ico') {
      applySecurityHeaders(res, 'no-store');
      res.writeHead(204);
      res.end();
      return;
    }

    if (decodedPath.startsWith('/api/')) {
      await handleApiRequest(req, res, decodedPath);
      return;
    }

    if (decodedPath.startsWith('/assets/')) {
      const requestedAsset = decodedPath.slice('/assets/'.length);
      if (
        !requestedAsset.includes('/') &&
        !requestedAsset.includes('\\') &&
        CACHEABLE_ASSETS.has(requestedAsset)
      ) {
        await handleCacheableAsset(req, res, parsedUrl, requestedAsset);
        return;
      }
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.setHeader('Allow', 'GET, HEAD');
      sendPlainError(res, 405, 'Method Not Allowed');
      return;
    }

    const target = resolvePublicPath(decodedPath);
    if (!target) {
      sendPlainError(res, 403, 'Forbidden');
      return;
    }

    const ext = path.extname(target.filePath).toLowerCase();
    const mimeType = STATIC_MIME_TYPES[ext];
    if (!mimeType) {
      sendPlainError(res, 403, 'Unsupported File Type');
      return;
    }

    const stat = await fs.stat(target.filePath);
    if (!stat.isFile()) {
      sendPlainError(res, 404, 'Not Found');
      return;
    }

    if (target.isHtmlEntry) {
      const rawHtml = await fs.readFile(target.filePath, 'utf8');
      const renderedHtml = rawHtml.replace('__LOCAL_CSRF_TOKEN__', CSRF_TOKEN);
      const htmlBuf = Buffer.from(renderedHtml, 'utf8');
      applySecurityHeaders(res, 'no-store');
      res.writeHead(200, {
        'Content-Type': mimeType,
        'Content-Length': htmlBuf.byteLength
      });
      if (req.method === 'HEAD') {
        res.end();
      } else {
        res.end(htmlBuf);
      }
      return;
    }

    const fileBuffer = await fs.readFile(target.filePath);
    applySecurityHeaders(res, 'no-store');
    res.writeHead(200, {
      'Content-Type': mimeType,
      'Content-Length': fileBuffer.byteLength
    });
    if (req.method === 'HEAD') {
      res.end();
    } else {
      res.end(fileBuffer);
    }
  } catch (err) {
    if (err && err.code === 'ENOENT') {
      sendPlainError(res, 404, 'Not Found');
      return;
    }
    console.error('Server error:', err instanceof Error ? err.message : 'Unknown error');
    if (!res.headersSent) {
      sendPlainError(res, 500, 'Internal Server Error');
    } else if (!res.writableEnded) {
      res.end();
    }
  }
});

server.listen(PORT, HOST, () => {
  const modeDesc =
    throttleConfig.bandwidthKbps === 0 && throttleConfig.latencyMs === 0
      ? 'unthrottled (LAN)'
      : `${throttleConfig.bandwidthKbps} KB/s + ${throttleConfig.latencyMs} ms RTT (${throttleConfig.preset})`;
  console.log(`Shader Cache Lab listening on http://${HOST}:${PORT}`);
  console.log(`Asset throttling (/assets/*): ${modeDesc}`);
});
