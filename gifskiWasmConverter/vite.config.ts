import { defineConfig, type Plugin } from 'vite';

const securityHeaders: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'wasm-unsafe-eval'",
    "style-src 'self'",
    "img-src 'self' blob: data:",
    "media-src 'self' blob:",
    "worker-src 'self' blob:",
    "connect-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; '),
};

/**
 * `input-switch-polyfill` loads its stylesheet via `fetch(import.meta.resolve('./input-switch-polyfill.css'))`,
 * which Vite does not statically rewrite into an emitted asset. Rewrite that lookup to a `?raw` import
 * so the lazy polyfill chunk stays self-contained in dev & production under `connect-src 'self' blob:`.
 */
function inputSwitchPolyfillCssPlugin(): Plugin {
  const TARGET_RE =
    /fetch\(\s*import\.meta\.resolve\(['"]\.\/input-switch-polyfill\.css['"]\)\s*\)\s*\.then\(\s*\(?r\)?\s*=>\s*r\.text\(\)\s*\)/;
  return {
    name: 'input-switch-polyfill-css',
    transform(code, id) {
      const cleanId = id.split('?', 1)[0].replace(/\\/g, '/');
      if (!cleanId.endsWith('/input-switch-polyfill/input-switch-polyfill.js')) {
        return null;
      }
      if (!TARGET_RE.test(code)) {
        return null;
      }
      return {
        code:
          `import __inputSwitchPolyfillCss from './input-switch-polyfill.css?raw';\n` +
          code.replace(TARGET_RE, 'Promise.resolve(__inputSwitchPolyfillCss)'),
        map: null,
      };
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [inputSwitchPolyfillCssPlugin()],
  optimizeDeps: {
    exclude: ['input-switch-polyfill'],
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: false,
    headers: securityHeaders,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: false,
    headers: securityHeaders,
  },
  worker: {
    format: 'es',
  },
  build: {
    target: 'es2022',
    sourcemap: false,
  },
});
