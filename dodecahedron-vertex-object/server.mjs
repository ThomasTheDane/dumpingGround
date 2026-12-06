import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PUBLIC_DIR = path.resolve(__dirname, 'public');
const THREE_BUILD_FILE = path.resolve(
  __dirname,
  'node_modules',
  'three',
  'build',
  'three.module.js'
);
const THREE_ADDONS_DIR = path.resolve(
  __dirname,
  'node_modules',
  'three',
  'examples',
  'jsm'
);

const MIME_TYPES = Object.freeze({
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
});

const ALLOWED_METHODS = new Set(['GET', 'HEAD']);

// TODO(security): Authentication, RBAC, session cookies, CSRF tokens, rate limiting,
// and database encryption/mTLS are intentionally omitted because this server is a
// stateless, read-only local 3D math visualizer bound strictly to 127.0.0.1 with no
// user accounts, state-mutating endpoints, file uploads, or database connections.
// If ever exposed beyond localhost, add OAuth2/OIDC authentication and rate limiting.

function parsePort(rawPort) {
  if (!rawPort) return 3456;
  const parsed = Number.parseInt(String(rawPort), 10);
  if (!Number.isInteger(parsed) || parsed < 1024 || parsed > 65535) {
    return 3456;
  }
  return parsed;
}

function applySecurityHeaders(res, nonce) {
  const scriptSrc = nonce ? `'self' 'nonce-${nonce}'` : `'self'`;
  const csp = [
    `default-src 'self'`,
    `script-src ${scriptSrc}`,
    `style-src 'self'`,
    `img-src 'self' data: blob:`,
    `font-src 'self'`,
    `connect-src 'self'`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'none'`,
    `frame-ancestors 'none'`
  ].join('; ');

  res.setHeader('Content-Security-Policy', csp);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('Cache-Control', 'no-store');
}

function sendPlainError(res, statusCode, message) {
  applySecurityHeaders(res, null);
  res.writeHead(statusCode, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(message);
}

/**
 * Safely resolves an incoming URL path against strict sandboxed directories.
 */
function resolveSafeFilePath(urlPath) {
  if (urlPath.includes('\0')) return null;

  if (urlPath === '/' || urlPath === '/index.html') {
    return { filePath: path.join(PUBLIC_DIR, 'index.html'), isHtmlEntry: true };
  }

  if (urlPath === '/vendor/three/three.module.js') {
    return { filePath: THREE_BUILD_FILE, isHtmlEntry: false };
  }

  const addonsPrefix = '/vendor/three/addons/';
  if (urlPath.startsWith(addonsPrefix)) {
    const rel = urlPath.slice(addonsPrefix.length);
    const resolved = path.resolve(THREE_ADDONS_DIR, rel);
    if (!resolved.startsWith(THREE_ADDONS_DIR + path.sep)) {
      return null;
    }
    return { filePath: resolved, isHtmlEntry: false };
  }

  const relPublic = urlPath.replace(/^\/+/, '');
  const resolvedPublic = path.resolve(PUBLIC_DIR, relPublic);
  if (!resolvedPublic.startsWith(PUBLIC_DIR + path.sep)) {
    return null;
  }
  return { filePath: resolvedPublic, isHtmlEntry: false };
}

const server = http.createServer(async (req, res) => {
  try {
    if (!req.method || !ALLOWED_METHODS.has(req.method)) {
      res.setHeader('Allow', 'GET, HEAD');
      sendPlainError(res, 405, 'Method Not Allowed');
      return;
    }

    const parsedUrl = new URL(req.url || '/', 'http://127.0.0.1');
    let decodedPath;
    try {
      decodedPath = decodeURIComponent(parsedUrl.pathname);
    } catch {
      sendPlainError(res, 400, 'Bad Request');
      return;
    }

    if (decodedPath === '/favicon.ico') {
      applySecurityHeaders(res, null);
      res.writeHead(204);
      res.end();
      return;
    }

    const target = resolveSafeFilePath(decodedPath);
    if (!target) {
      sendPlainError(res, 403, 'Forbidden');
      return;
    }

    const ext = path.extname(target.filePath).toLowerCase();
    const mimeType = MIME_TYPES[ext];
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
      const nonce = crypto.randomBytes(16).toString('base64');
      const rawHtml = await fs.readFile(target.filePath, 'utf-8');
      const htmlWithNonce = rawHtml.replaceAll('__CSP_NONCE__', nonce);
      const bodyBuffer = Buffer.from(htmlWithNonce, 'utf-8');
      applySecurityHeaders(res, nonce);
      res.writeHead(200, {
        'Content-Type': mimeType,
        'Content-Length': bodyBuffer.byteLength
      });
      if (req.method === 'HEAD') {
        res.end();
      } else {
        res.end(bodyBuffer);
      }
      return;
    }

    const fileBuffer = await fs.readFile(target.filePath);
    applySecurityHeaders(res, null);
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
    console.error('Server request error:', err instanceof Error ? err.message : 'Unknown error');
    sendPlainError(res, 500, 'Internal Server Error');
  }
});

const PORT = parsePort(process.env.PORT);
const HOST = '127.0.0.1'; // Mandatory: bind strictly to localhost, never 0.0.0.0

server.listen(PORT, HOST, () => {
  console.log(`Dodecahedron Vertex Visualizer listening on http://${HOST}:${PORT}`);
});
