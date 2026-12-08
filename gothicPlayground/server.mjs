import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const ROOT_DIR = path.resolve(path.dirname(__filename));
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');

// Hardcoded allow-list of historical reference plates in workspace root.
const HISTORICAL_PLATES = Object.freeze({
  'carlisle-ii': 'Screenshot 2026-11-01 at 18.32.10.png',
  'carlisle-iii': 'Screenshot 2026-11-01 at 18.32.14.png',
  'carlisle-iv': 'Screenshot 2026-11-01 at 18.32.19.png',
  'carlisle-v': 'Screenshot 2026-11-01 at 18.32.23.png',
  'carlisle-vi': 'Screenshot 2026-11-01 at 18.32.26.png',
  'carlisle-vii': 'Screenshot 2026-11-01 at 18.32.30.png',
  'carlisle-viii': 'Screenshot 2026-11-01 at 18.32.34.png',
  'carlisle-xi': 'Screenshot 2026-11-01 at 18.32.42.png',
  'carlisle-xv': 'Screenshot 2026-11-01 at 18.32.51.png',
  'carlisle-xiv': 'Screenshot 2026-11-01 at 18.32.57.png',
  'billings-xix-xx': 'Screenshot 2026-11-01 at 18.33.15.png',
  'billings-xvii-xviii': 'Screenshot 2026-11-01 at 18.33.20.png',
  'billings-xv-xvi': 'Screenshot 2026-11-01 at 18.33.24.png',
});

const MIME_TYPES = Object.freeze({
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.md': 'text/markdown; charset=utf-8',
  '.ico': 'image/x-icon',
});

// Simple per-IP token bucket to enforce API/request rate limiting per security guidelines.
const rateBuckets = new Map();
function checkRateLimit(remoteAddress) {
  const now = Date.now();
  const key = remoteAddress || '127.0.0.1';
  let bucket = rateBuckets.get(key);
  if (!bucket || now - bucket.windowStart > 10_000) {
    bucket = { windowStart: now, count: 0 };
    rateBuckets.set(key, bucket);
  }
  bucket.count += 1;
  return bucket.count <= 400;
}

// Note: This educational geometry simulator is a pure local single-user static tool
// without user accounts, passwords, databases, or file uploads.
// TODO(security): If authenticated cloud accounts are ever added, implement OAuth/MFA,
// Argon2 password hashing with leaked-password detection, __Host- HttpOnly Secure SameSite=Strict
// session cookies, Synchronizer/Double-Submit CSRF tokens, and server-side RBAC.
function applySecurityHeaders(res) {
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none';"
  );
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('Cache-Control', 'no-store');
}

function sendError(res, statusCode, message) {
  applySecurityHeaders(res);
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end(message);
}

function serveFile(req, res, absoluteFilePath, contentType) {
  fs.stat(absoluteFilePath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      sendError(res, 404, 'Not Found');
      return;
    }
    applySecurityHeaders(res);
    res.statusCode = 200;
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Length', stats.size);
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    const stream = fs.createReadStream(absoluteFilePath);
    stream.on('error', () => {
      if (!res.headersSent) {
        sendError(res, 500, 'Internal Server Error');
      } else {
        res.destroy();
      }
    });
    stream.pipe(res);
  });
}

export function createGothicServer() {
  return http.createServer((req, res) => {
    if (!checkRateLimit(req.socket?.remoteAddress)) {
      sendError(res, 429, 'Too Many Requests');
      return;
    }

    // Strict allow-list of HTTP methods
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.setHeader('Allow', 'GET, HEAD');
      sendError(res, 405, 'Method Not Allowed');
      return;
    }

    let pathname = '/';
    try {
      const parsed = new URL(req.url || '/', 'http://127.0.0.1');
      pathname = decodeURIComponent(parsed.pathname);
    } catch {
      sendError(res, 400, 'Bad Request');
      return;
    }

    if (pathname.includes('\0')) {
      sendError(res, 400, 'Bad Request');
      return;
    }

    // Serve allow-listed historical engravings via clean slug
    if (pathname.startsWith('/plates/')) {
      const slug = path.basename(pathname, '.png');
      if (!Object.prototype.hasOwnProperty.call(HISTORICAL_PLATES, slug)) {
        sendError(res, 404, 'Plate Not Found');
        return;
      }
      const plateFilename = HISTORICAL_PLATES[slug];
      const resolvedPlate = path.resolve(ROOT_DIR, path.basename(plateFilename));
      if (!resolvedPlate.startsWith(ROOT_DIR + path.sep)) {
        sendError(res, 403, 'Forbidden');
        return;
      }
      serveFile(req, res, resolvedPlate, MIME_TYPES['.png']);
      return;
    }

    // Serve allow-listed Treatise markdown if requested
    if (pathname === '/treatise.md') {
      const resolvedTreatise = path.resolve(ROOT_DIR, 'GOTHIC_GEOMETRY_TREATISE.md');
      if (!resolvedTreatise.startsWith(ROOT_DIR + path.sep)) {
        sendError(res, 403, 'Forbidden');
        return;
      }
      serveFile(req, res, resolvedTreatise, MIME_TYPES['.md']);
      return;
    }

    // Map root to index.html and strictly enforce PUBLIC_DIR boundary
    const relativeTarget = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const safeFilename = path.basename(relativeTarget);
    const subdir = path.dirname(relativeTarget);

    // Only single-level or safe subpaths inside PUBLIC_DIR are allowed
    const candidatePath = subdir === '.'
      ? path.resolve(PUBLIC_DIR, safeFilename)
      : path.resolve(PUBLIC_DIR, subdir, safeFilename);

    if (!candidatePath.startsWith(PUBLIC_DIR + path.sep)) {
      sendError(res, 403, 'Forbidden');
      return;
    }

    const ext = path.extname(candidatePath).toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(MIME_TYPES, ext)) {
      sendError(res, 404, 'Not Found');
      return;
    }

    serveFile(req, res, candidatePath, MIME_TYPES[ext]);
  });
}

// Strictly bind to loopback 127.0.0.1 (never 0.0.0.0)
if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const requestedPort = Number.parseInt(process.env.PORT || '3480', 10);
  let port = Number.isFinite(requestedPort) && requestedPort > 0 && requestedPort < 65536
    ? requestedPort
    : 3480;
  const host = '127.0.0.1';
  const server = createGothicServer();
  server.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE' && !process.env.PORT) {
      port += 1;
      server.listen(port, host);
    } else {
      throw err;
    }
  });
  server.listen(port, host, () => {
    const addr = server.address();
    const boundPort = typeof addr === 'object' && addr ? addr.port : port;
    process.stdout.write(`Ars Geometriae server listening at http://${host}:${boundPort}\n`);
  });
}
