# HTML-in-Canvas WebGPU Shader Effects — Chrome Extension

A Manifest V3 Chrome Extension that uses the **HTML-in-Canvas API** (`content="drawable"`, `drawable`, `layoutsubtree`, `onpaint`, `requestPaint()`, `captureElementImage()`, `drawElementImageToTexture()`, `drawElementImage()`, and `updateElementGeometry()`) and **WebGPU** to apply real-time fragment shader effects to visited webpages while keeping the underlying UI 100% interactive.

## Included Effects

1. **Bubble Effect (`content/effect-bubble.js`)** — *Reference: [Canvas UI Bubble](https://canvasui.dev/docs/components/bubble)*
   - A glassy droplet that trails the cursor as 24 smooth-blending metaballs and refracts the live page beneath it with chromatic dispersion, mipmap frost LOD, and iridescent sheen.
2. **Set Buttons on Fire — FlameWrap (`content/effect-flame-buttons.js`)** — *Reference: [Canvas UI Flame Wrap](https://canvasui.dev/docs/components/flame-wrap)*
   - Automatically discovers all `<button>` elements on the page (including dynamically added buttons via `MutationObserver`) and wraps each button in a WebGPU flame border with rising fire tongues, flying sparks, molten rim glow, scorched edges, and heat-shimmer distortion on the button content.
3. **Frost Effect (`content/effect-frost.js`)** — *Reference: [Canvas UI Frost](https://canvasui.dev/docs/components/frost)*
   - Covers the live page in a frozen pane of ice with multi-pass separable Gaussian blur, dual-scale crystalline normal-map refraction, and frost grain. Hovering melts a hole through the frost that gradually refreezes over time.

## How to Load the Extension in Chrome

1. *(Recommended for Native Zero-Copy Capture)* Open `chrome://flags/#canvas-draw-element` in Chrome (Canary/Dev or Chrome 135+/157+) and set **Experimental Web Platform features / Canvas Draw Element (`HTML-in-Canvas`)** to **Enabled**.
   - *Note*: If the flag is not enabled or a third-party site contains cross-origin media, the extension automatically uses its built-in **Non-Intrusive Live DOM Mirror Fallback** so all three WebGPU shaders still refract, freeze, and burn the live page while keeping the DOM interactive.
2. Open `chrome://extensions/` and enable **Developer mode** (top-right toggle).
3. Click **Load unpacked** and select this repository folder (`/Users/nattestad/workspaces/hicExtensions`).
4. Visit any website (or open [`demo.html`](./demo.html)), click the **HTML-in-Canvas FX** extension icon in the toolbar, and toggle on **Bubble**, **Set Buttons on Fire**, or **Frost**!
