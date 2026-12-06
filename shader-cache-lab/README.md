# Shader & Texture Cache Lab

A zero-dependency WebGL2 test harness for measuring whether a browser has cached a large fragment shader and synthetic texture in its OS-backed **HTTP disk cache** and **GPU compiled shader binary cache**, using timing probes.

## Quick Start (with Local Network Throttling)

```bash
node shader-cache-lab/server.mjs
```

Open **http://127.0.0.1:3477** (bound strictly to localhost `127.0.0.1`).

By default, the server throttles `/assets/*` (the shader and texture files) to **Simulated 4G** (`1500 KB/s` bandwidth cap + `120 ms` added RTT) while serving the UI and `/api/*` endpoints instantly. Asset URLs stay identical across throttle changes so HTTP cache keys remain intact.

### CLI Throttle Presets & Overrides

```bash
# Built-in npm scripts (from inside shader-cache-lab/)
npm start                  # Default: 1500 KB/s + 120 ms RTT (Simulated 4G)
npm run start:fast3g       # 250 KB/s + 180 ms RTT
npm run start:slow3g       # 64 KB/s + 400 ms RTT
npm run start:unthrottled  # 0 KB/s limit + 0 ms RTT (LAN speed)

# Custom port and throttling
PORT=3500 THROTTLE_KBPS=400 THROTTLE_LATENCY_MS=180 node shader-cache-lab/server.mjs
```

### Static Hosting / Chrome DevTools Throttling

`public/index.html` also works on static hosts (such as GitHub Pages) with no backend. When no local server is detected, the UI switches to static mode — open **DevTools → Network**, pick **Fast 3G** or **Slow 3G**, and keep **"Disable cache" unchecked**.

## Recommended Test Flow

1. Make sure DevTools **"Disable cache"** is **unchecked**.
2. Click **Calibrate Cold Baseline** to measure a separate disposable variant (`#90001+`) and auto-tune the HTTP and GPU detection thresholds without warming Variant `#1`.
3. Click **Check If Cached** on Variant `#1` → should report **UNCACHED — MISS** (with `Server requests: +2` and wire bytes in `PerformanceResourceTiming`).
4. Click **New Uncached Variant** (`#2`), click **Cache Texture & Shader**, then click **Reload Page** (discards JS heap and Blink renderer memory).
5. Click **Check If Cached** → should report **CACHED — FULL HIT** (or `PARTIAL` if only HTTP or GPU hit) with `Server requests: +0`.

## Generated Assets

Regenerate the synthetic specimen texture and three GLSL ES 3.00 shader tiers anytime using only Node.js built-ins:

```bash
node shader-cache-lab/scripts/generate-assets.mjs
```

| File | Raw Size | Notes |
| --- | ---: | --- |
| `public/assets/specimen-texture.png` | ~2.6 MB | 1024×1024 RGB procedural optical interferometer PNG |
| `public/assets/shader-standard.frag.glsl` | 512 KB | 32 unrolled WebGL2 stages + incompressible padding |
| `public/assets/shader-large.frag.glsl` | 1.5 MB | 96 unrolled WebGL2 stages + incompressible padding (default) |
| `public/assets/shader-massive.frag.glsl` | 3.0 MB | 160 unrolled WebGL2 stages + incompressible padding |

Every shader includes `const float VARIANT_SALT = 1.0;`, which is substituted with the validated integer Variant ID (`1..99999`) so changing variants busts both the HTTP URL cache key (`?v=N`) and the browser/OS GPU compiled shader cache key.
