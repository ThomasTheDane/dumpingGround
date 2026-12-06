/**
 * Build script for VoxGPU Chrome Extension (Manifest V3).
 * - Bundles src/{background,offscreen,popup,content}.js into dist/ via esbuild
 * - Copies HTML/CSS assets into dist/
 * - Copies ONNX Runtime Web WASM/MJS binaries into dist/ort/
 * - Copies all 54 Kokoro-82M speaker style embeddings (.bin) into dist/voices/
 * - Generates manifest.json at both root (/) and dist/ so loading unpacked from either works!
 */

const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');
const { generateAllIcons } = require('./generate-icons.cjs');

const rootDir = path.resolve(__dirname, '..');
const srcDir = path.join(rootDir, 'src');
const distDir = path.join(rootDir, 'dist');

function createManifest({ isRoot }) {
  const prefix = isRoot ? 'dist/' : '';
  return {
    manifest_version: 3,
    name: 'VoxGPU — WebGPU Neural AI Read Out Loud',
    short_name: 'VoxGPU TTS',
    version: '1.0.0',
    description:
      'Ultra-natural client-side AI text-to-speech powered by Kokoro-82M v1.0, Transformers.js, and WebGPU with persistent model caching.',
    permissions: [
      'contextMenus',
      'storage',
      'unlimitedStorage',
      'offscreen',
      'activeTab',
      'scripting',
    ],
    host_permissions: [
      'https://huggingface.co/*',
      'https://*.hf.co/*',
      'https://*.huggingface.co/*',
    ],
    background: {
      service_worker: `${prefix}background.js`,
      type: 'module',
    },
    action: {
      default_title: 'VoxGPU — Neural WebGPU Read Out Loud',
      default_popup: `${prefix}popup.html`,
      default_icon: {
        16: `${prefix}icons/icon16.png`,
        32: `${prefix}icons/icon32.png`,
        48: `${prefix}icons/icon48.png`,
        128: `${prefix}icons/icon128.png`,
      },
    },
    icons: {
      16: `${prefix}icons/icon16.png`,
      32: `${prefix}icons/icon32.png`,
      48: `${prefix}icons/icon48.png`,
      128: `${prefix}icons/icon128.png`,
    },
    content_scripts: [
      {
        matches: ['<all_urls>'],
        js: [`${prefix}content.js`],
        css: [`${prefix}content.css`],
        run_at: 'document_idle',
      },
    ],
    commands: {
      'read-selection-out-loud': {
        suggested_key: {
          default: 'Alt+Shift+R',
          mac: 'Alt+Shift+R',
        },
        description: 'Read selected text out loud with VoxGPU AI',
      },
    },
    // Note: 'wasm-unsafe-eval' is the narrowest Manifest V3 CSP directive required to compile
    // local ONNX Runtime Web and eSpeak-NG WebAssembly modules. All scripts are bundled locally ('self').
    content_security_policy: {
      extension_pages: "script-src 'self' 'wasm-unsafe-eval'; object-src 'self';",
    },
    web_accessible_resources: [
      {
        resources: [`${prefix}ort/*`, `${prefix}voices/*`, `${prefix}icons/*`],
        matches: ['<all_urls>'],
      },
    ],
  };
}

async function runBuild() {
  fs.mkdirSync(distDir, { recursive: true });
  fs.mkdirSync(path.join(distDir, 'ort'), { recursive: true });
  fs.mkdirSync(path.join(distDir, 'voices'), { recursive: true });
  fs.mkdirSync(path.join(distDir, 'icons'), { recursive: true });

  // 1. Generate icons
  generateAllIcons(path.join(distDir, 'icons'));

  // 2. Copy static HTML, CSS, and standalone web-mode launcher files
  for (const staticFile of [
    'popup.html',
    'popup.css',
    'offscreen.html',
    'content.css',
    'index.html',
    'web-demo.css',
    'web-bridge.js',
  ]) {
    fs.copyFileSync(path.join(srcDir, staticFile), path.join(distDir, staticFile));
  }

  // 3. Copy ONNX Runtime Web WASM and MJS files into dist/ort/
  const ortDistDir = path.join(rootDir, 'node_modules/onnxruntime-web/dist');
  const ortFiles = [
    'ort-wasm-simd-threaded.asyncify.mjs',
    'ort-wasm-simd-threaded.asyncify.wasm',
    'ort-wasm-simd-threaded.jsep.mjs',
    'ort-wasm-simd-threaded.jsep.wasm',
    'ort-wasm-simd-threaded.mjs',
    'ort-wasm-simd-threaded.wasm',
  ];
  for (const f of ortFiles) {
    const srcPath = path.join(ortDistDir, f);
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, path.join(distDir, 'ort', f));
    }
  }

  // 4. Copy Kokoro-82M speaker voice embeddings (.bin) into dist/voices/
  const voicesSrcDir = path.join(rootDir, 'node_modules/kokoro-js/voices');
  if (fs.existsSync(voicesSrcDir)) {
    for (const file of fs.readdirSync(voicesSrcDir)) {
      if (file.endsWith('.bin')) {
        fs.copyFileSync(path.join(voicesSrcDir, file), path.join(distDir, 'voices', file));
      }
    }
  }

  // 5. Bundle ESM entry points (background.js, offscreen.js, worker.js, popup.js)
  await esbuild.build({
    entryPoints: [
      path.join(srcDir, 'background.js'),
      path.join(srcDir, 'offscreen.js'),
      path.join(srcDir, 'worker.js'),
      path.join(srcDir, 'popup.js'),
    ],
    outdir: distDir,
    bundle: true,
    format: 'esm',
    platform: 'browser',
    target: ['chrome120'],
    sourcemap: false,
    minify: false,
    conditions: ['browser', 'import', 'default'],
    alias: {
      '@huggingface/transformers': path.join(
        rootDir,
        'node_modules/@huggingface/transformers/dist/transformers.web.js'
      ),
    },
  });

  // 6. Bundle content.js as IIFE for content_scripts compatibility
  await esbuild.build({
    entryPoints: [path.join(srcDir, 'content.js')],
    outfile: path.join(distDir, 'content.js'),
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: ['chrome120'],
    sourcemap: false,
    minify: false,
  });

  // 7. Write manifest.json to both root and dist/
  fs.writeFileSync(
    path.join(rootDir, 'manifest.json'),
    JSON.stringify(createManifest({ isRoot: true }), null, 2) + '\n'
  );
  fs.writeFileSync(
    path.join(distDir, 'manifest.json'),
    JSON.stringify(createManifest({ isRoot: false }), null, 2) + '\n'
  );

  console.log('VoxGPU Chrome Extension build completed successfully!');
}

runBuild().catch((err) => {
  console.error(err);
  process.exit(1);
});
