# gifski — WebAssembly Video-to-GIF Studio

A standalone WebAssembly port of [gifski](https://gif.ski/) paired with a clean, light-paper web utility for converting videos into high-quality animated GIFs entirely on your device.

## Highlights

- **Standalone `gifski` WASM build (`crates/gifski-wasm`)**: Ports upstream `gifski` v1.35.0's core pipeline (`imagequant` cross-frame palette quantization, 5-frame temporal denoiser & importance maps, Lanczos3 downscaling, `gif-dispose` bounding-box trimming, and `gifsicle` lossy LZW compression) to a streaming O(1)-memory single-threaded `wasm32-unknown-unknown` encoder (`~215 KB` optimized `.wasm`).
- **Private & local**: Video decoding and GIF encoding run completely in-browser (encoding inside a dedicated Web Worker). No video data ever leaves your machine.
- **Live calibrated size estimator**: Immediately estimates output GIF size as you drag Resolution, Frame Rate, and Quality knobs, then calibrates automatically against a fast 6-frame real-WASM sample of your video.
- **Light-paper tactile UI**: Built with modern web platform standards (`@layer`, CSS Masking paper grain texture, native `<input type="range">` & `<progress>` styling with cross-browser fallbacks, container queries, `scheduler.yield()`, and Forced Colors Mode support).

## Prerequisites

- [Rust](https://rustup.rs/) with `wasm32-unknown-unknown` target (`rustup target add wasm32-unknown-unknown`)
- [`wasm-pack`](https://rustwasm.github.io/wasm-pack/) & `wasm-opt` (Binaryen)
- Node.js 20+

## Commands

```bash
# Build Rust -> WebAssembly (outputs src/wasm/)
npm run build:wasm

# Start local dev server (127.0.0.1:5173)
npm run dev

# Full production build (WASM + TypeScript typecheck + Vite bundle)
npm run build

# Preview production build (127.0.0.1:4173)
npm run preview

# Run Rust & TypeScript test suites
npm test
```

## License

The core GIF encoding engine in `crates/gifski-wasm/` is adapted from [ImageOptim/gifski](https://github.com/ImageOptim/gifski) by Kornel Lesiński and is licensed under **AGPL-3.0-or-later**.
