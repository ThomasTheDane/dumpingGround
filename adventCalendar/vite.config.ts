import { defineConfig } from 'vite';

// TODO(security): In production deployment behind a reverse proxy or static host,
// enforce equivalent HTTP response headers (including frame-ancestors 'none' and strict HSTS).
const securityHeaders: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
};

export default defineConfig({
  server: {
    host: '127.0.0.1',
    port: 5173,
    headers: securityHeaders,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    headers: securityHeaders,
  },
  build: {
    target: 'es2022',
    sourcemap: false,
  },
});
