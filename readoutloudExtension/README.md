# VoxGPU — WebGPU Neural AI Read Out Loud Chrome Extension

A client-side AI Text-to-Speech (TTS) Chrome Extension (Manifest V3) powered by **Kokoro-82M v1.0 (`onnx-community/Kokoro-82M-v1.0-ONNX`)**, **Transformers.js v4**, and **ONNX Runtime Web (WebGPU)**.

## Why Kokoro-82M v1.0 + Transformers.js on WebGPU?

We evaluated the leading open-weight TTS architectures on Hugging Face for client-side WebGPU execution:

- **`onnx-community/Kokoro-82M-v1.0-ONNX` (Selected)**: Built on StyleTTS 2 + ISTFTNet, Kokoro-82M ranks at the top of open-weight TTS Arena leaderboards for natural prosody, breath, and emotional intonation—outperforming models 10× its size. In unquantized **FP32 (~326 MB)** on **WebGPU**, it synthesizes speech at **8×–15× real-time** (`RTF ~0.07–0.12`) with zero server calls.
- **`Supertone/Supertonic-TTS`**: Fast flow-matching ONNX pipeline, but less expressive prosody than Kokoro-82M v1.0.
- **`onnx-community/OuteTTS-0.2-500M`**: Autoregressive audio-token LLM (~350 MB–1 GB); slower token-by-token generation and prone to word skipping on long articles.
- **`Parler-TTS`**: Multi-gigabyte autoregressive architecture; too slow for interactive browser reading.

## Features

- **100% Local WebGPU Inference**: Runs `Kokoro-82M v1.0` directly on your GPU via WebGPU (with automatic fallback to WebAssembly SIMD). Default precision is **unquantized 32-bit `fp32` (~326 MB)** for studio-master voice fidelity, with user-selectable `fp16` (~163 MB), `q8` (~92 MB), and `q4` (~48 MB) modes.
- **Persistent Model Caching**:
  - Uses Browser `CacheStorage` (`transformers-cache` and `kokoro-voices`) paired with Chrome's `unlimitedStorage` permission and `navigator.storage.persist()` so model weights are downloaded **only once** and never evicted.
  - All 35+ speaker style embedding tensors (`voices/*.bin`) and ONNX Runtime Web WASM/MJS binaries (`ort/*`) are bundled directly inside the extension for instant offline voice switching.
  - Includes a **Model Cache Manager** in the popup showing GPU adapter info, exact cached megabytes, cached precision badges, and a **Download & Cache Model Now** button with live progress.
- **Right-Click Context Menu & Keyboard Shortcut**:
  - Highlight any text on any webpage, right-click, and select **"Read Selection Out Loud with VoxGPU AI"** (or press `Alt+Shift+R`).
  - Right-click anywhere on a page and select **"Read Page Article Out Loud with VoxGPU AI"** to automatically extract and read the main article body.
- **On-Page Floating Neural Audio Controller**:
  - Isolated Shadow-DOM mini-player in the bottom-right corner of the webpage showing live download progress, current sentence, audio spectrum visualizer, Play/Pause, Previous/Next Sentence, Stop, and Speed controls.
- **Extension Popup Studio**:
  - Paste or edit any text, or pull the active tab's selection or main article with one click.
  - **Interactive Sentence Timeline**: Lookahead WebGPU streaming synthesizes upcoming sentences in the background while the first sentence plays immediately; click any sentence to jump straight to it.
  - **35+ Voices + Neural Voice Blender**: Choose from 28 American & British English voices (`af_heart`, `af_bella`, `bf_emma`, `af_nicole`, `am_fenrir`, `am_michael`, `bm_george`, `bm_fable`, etc.) and 7 multilingual voices, or enable the **Neural Voice Blender** to interpolate any two 256-dimensional speaker style vectors in real time.
  - **24kHz `.WAV` Export**: Download the synthesized audio of your text as a 24,000 Hz 16-bit PCM `.wav` file.

## Loading the Extension in Chrome

1. Open `chrome://extensions/` in Google Chrome (or any Chromium browser with WebGPU enabled).
2. Enable **Developer mode** (toggle in the top-right corner).
3. Click **Load unpacked** and select this repository folder (`/Users/nattestad/workspaces/readoutloudExtension`) — or the `dist/` subfolder (both contain a valid `manifest.json`).

## Development & Verification

```bash
npm install
npm run build
npm test
```
