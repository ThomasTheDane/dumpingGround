/**
 * HTML-in-Canvas & WebGPU Core Runtime (content/webgpu-core.js)
 * Zero-dependency WebGPU device/pipeline manager, HTML-in-Canvas API adapter
 * (supporting both Chrome 157+ `content="drawable"` / `drawElementImageToTexture`
 * and `drawElementImage` + `layoutsubtree`), and a live DOM-to-Canvas2D mirror
 * fallback so shader refraction/distortion works in all WebGPU browsers.
 */
(() => {
  if (window.__HIC_CORE__) return;

  const FULLSCREEN_VERTEX_WGSL = /* wgsl */ `
struct VSOut {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,
}

@vertex fn vs_main(@builtin(vertex_index) vertexIndex: u32) -> VSOut {
  let pos = array<vec2f, 3>(
    vec2f(-1.0, -1.0),
    vec2f(3.0, -1.0),
    vec2f(-1.0, 3.0),
  );
  let p = pos[vertexIndex];
  var out: VSOut;
  out.pos = vec4f(p, 0.0, 1.0);
  out.uv = vec2f(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
  return out;
}
`;

  const MIPMAP_SHADER_WGSL = /* wgsl */ `
${FULLSCREEN_VERTEX_WGSL}

@group(0) @binding(0) var uSrc: texture_2d<f32>;
@group(0) @binding(1) var uSampler: sampler;

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  return textureSampleLevel(uSrc, uSampler, uv, 0.0);
}
`;

  function isHtmlInCanvasBlocked() {
    if (typeof navigator === 'undefined') return false;
    const platform = navigator.userAgentData?.platform;
    return platform === 'Android' || /Android/i.test(navigator.userAgent);
  }

  function supportsHtmlInCanvas() {
    if (typeof document === 'undefined' || isHtmlInCanvasBlocked()) return false;
    const probe = document.createElement('canvas');
    const ctx = probe.getContext('2d');
    const hasDrawElement = Boolean(
      ctx &&
        typeof ctx.drawElementImage === 'function' &&
        typeof probe.requestPaint === 'function'
    );
    const hasDrawableAttr =
      'content' in HTMLCanvasElement.prototype &&
      (hasDrawElement || typeof probe.captureElementImage === 'function');
    return hasDrawableAttr || hasDrawElement;
  }

  function supportsWebGPU() {
    return typeof navigator !== 'undefined' && Boolean(navigator.gpu);
  }

  function getCanvasPixelRatio(element) {
    const scale = window.visualViewport?.scale || 1;
    const requested = Math.min(window.devicePixelRatio || 1, 2) * scale;
    const width = Math.max(element?.clientWidth || window.innerWidth || 1, 1);
    const height = Math.max(element?.clientHeight || window.innerHeight || 1, 1);
    const maxDimension = 8192;
    return Math.min(
      requested,
      maxDimension / Math.max(width, height),
      Math.sqrt(16777216 / (width * height))
    );
  }

  /**
   * Configure the capture subtree for both generations of the HTML-in-Canvas API
   * (`content="drawable"` + `drawable` in Chrome 157+, or `layoutsubtree` in earlier flags).
   */
  function prepareHtmlInCanvas(sourceCanvas, contentElement) {
    if ('content' in HTMLCanvasElement.prototype || 'content' in sourceCanvas) {
      sourceCanvas.setAttribute('content', 'drawable');
      contentElement.setAttribute('drawable', '');
    } else {
      sourceCanvas.setAttribute('layoutsubtree', '');
      contentElement.setAttribute('drawable', '');
    }
  }

  /**
   * Returns the element's size in canvas grid (backing store) pixels from
   * `canvas.captureElementImage(element)`, or null if no paint record exists yet.
   */
  function getElementImageSize(canvas, element) {
    if (typeof canvas.captureElementImage !== 'function') return null;
    let elementImage;
    try {
      elementImage = canvas.captureElementImage(element);
    } catch (_) {
      canvas.requestPaint?.();
      return null;
    }
    const width = Math.ceil(elementImage.width);
    const height = Math.ceil(elementImage.height);
    elementImage.close?.();
    return width > 0 && height > 0 ? { width, height } : null;
  }

  /**
   * Maps the element's border box (CSS pixels) to the canvas (CSS pixels),
   * for a quad that spans -0.5 to 0.5 in model space drawn with `mvp`.
   */
  function computeCanvasTransform(canvas, element, mvp) {
    const width = Math.max(element.offsetWidth, 1);
    const height = Math.max(element.offsetHeight, 1);
    if (!mvp) {
      return new DOMMatrix();
    }
    const toGLModel = new DOMMatrix()
      .scale(1 / width, -1 / height, 1 / height)
      .translate(-width / 2, -height / 2);
    const mvpDOM = new DOMMatrix(Array.from(mvp));
    const clipToCanvasViewport = new DOMMatrix()
      .translate(canvas.clientWidth / 2, canvas.clientHeight / 2)
      .scale(
        canvas.clientWidth / 2,
        -canvas.clientHeight / 2,
        canvas.clientHeight / 2
      );
    return clipToCanvasViewport.multiply(mvpDOM).multiply(toGLModel);
  }

  /**
   * Capture HTML pixels via `drawElementImage` and keep native DOM hit-testing
   * and accessibility bounds synchronized via `updateElementGeometry`.
   */
  function drawHtmlInCanvas(sourceCanvas, context2d, contentElement) {
    if (typeof context2d?.drawElementImage !== 'function') return false;
    const transform = context2d.drawElementImage(contentElement, 0, 0);
    if (transform && typeof sourceCanvas.updateElementGeometry === 'function') {
      sourceCanvas.updateElementGeometry(contentElement, {
        canvasTransform: transform,
        preserveHitTestOrder: true,
      });
    }
    return true;
  }

  /**
   * Move a DOM node without losing state (focus, iframe state, CSS animations)
   * using `moveBefore()` when supported, falling back to `insertBefore()`.
   */
  function moveNodePreservingState(targetParent, node, referenceNode = null) {
    if (
      'moveBefore' in Element.prototype &&
      node.parentNode &&
      node.ownerDocument === targetParent.ownerDocument
    ) {
      try {
        targetParent.moveBefore(node, referenceNode);
        return;
      } catch (_) {
        // Fallback to insertBefore if node cannot be moved atomically
      }
    }
    targetParent.insertBefore(node, referenceNode);
  }

  /**
   * Observe canvas size using `device-pixel-content-box` when supported
   * to prevent blurriness, plus visualViewport pinch-zoom awareness.
   */
  function createCanvasResizeObserver(onResize) {
    const viewport = window.visualViewport;
    let frame = 0;
    let disconnected = false;
    const schedule = () => {
      if (frame || disconnected) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!disconnected) onResize();
      });
    };
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const dpc = entry.devicePixelContentBoxSize;
        if (dpc && dpc[0]) {
          entry.target.__hicDevicePixelSize = {
            width: dpc[0].inlineSize,
            height: dpc[0].blockSize,
          };
        }
      }
      schedule();
    });
    const supportsDevicePixelContentBox =
      typeof ResizeObserverEntry !== 'undefined' &&
      'devicePixelContentBoxSize' in ResizeObserverEntry.prototype;
    const observeOptions = supportsDevicePixelContentBox
      ? { box: 'device-pixel-content-box' }
      : undefined;

    window.addEventListener('resize', schedule, { passive: true });
    viewport?.addEventListener('resize', schedule, { passive: true });
    return {
      observe(element) {
        try {
          observer.observe(element, observeOptions);
        } catch (_) {
          observer.observe(element);
        }
      },
      unobserve(element) {
        observer.unobserve(element);
      },
      disconnect() {
        disconnected = true;
        observer.disconnect();
        cancelAnimationFrame(frame);
        window.removeEventListener('resize', schedule);
        viewport?.removeEventListener('resize', schedule);
      },
    };
  }

  /**
   * Pause rendering work when off-screen using `contentvisibilityautostatechange`
   * paired with `IntersectionObserver` fallback.
   */
  function observeElementVisibility(element, onVisibilityChange) {
    let isIntersecting = true;
    let isSkipped = false;
    const notify = () => {
      onVisibilityChange(isIntersecting && !isSkipped);
    };
    const onAutoState = (event) => {
      isSkipped = Boolean(event.skipped);
      notify();
    };
    element.addEventListener('contentvisibilityautostatechange', onAutoState);
    const io = new IntersectionObserver(
      (entries) => {
        const last = entries[entries.length - 1];
        if (last) {
          isIntersecting = last.isIntersecting;
          notify();
        }
      },
      { rootMargin: '160px' }
    );
    io.observe(element);
    return () => {
      element.removeEventListener('contentvisibilityautostatechange', onAutoState);
      io.disconnect();
    };
  }

  /**
   * Shared WebGPU Device Singleton with automatic recovery on device loss.
   */
  let sharedGpuPromise = null;

  async function initWebGPU() {
    if (!supportsWebGPU()) {
      throw new Error('WebGPU is not supported in this browser.');
    }
    const adapter = await navigator.gpu.requestAdapter({
      powerPreference: 'high-performance',
    });
    if (!adapter) {
      throw new Error('No WebGPU adapter available.');
    }
    const device = await adapter.requestDevice();
    const format = navigator.gpu.getPreferredCanvasFormat();

    let mipmapLayout = null;
    let mipmapPipeline = null;
    let mipmapSampler = null;

    const gpu = {
      adapter,
      device,
      format,
      createSampler(descriptor = {}) {
        return device.createSampler({
          minFilter: descriptor.minFilter || 'linear',
          magFilter: descriptor.magFilter || 'linear',
          mipmapFilter: descriptor.mipmapFilter || 'linear',
          addressModeU: descriptor.addressModeU || 'clamp-to-edge',
          addressModeV: descriptor.addressModeV || 'clamp-to-edge',
        });
      },
      createSurface(canvas, alphaMode = 'premultiplied') {
        const context = canvas.getContext('webgpu');
        if (!context) throw new Error('Could not acquire webgpu context');
        let configuredW = 0;
        let configuredH = 0;
        const configure = (w, h) => {
          const width = Math.max(1, Math.round(w));
          const height = Math.max(1, Math.round(h));
          if (canvas.width !== width) canvas.width = width;
          if (canvas.height !== height) canvas.height = height;
          if (configuredW !== width || configuredH !== height) {
            context.configure({
              device,
              format,
              alphaMode,
            });
            configuredW = width;
            configuredH = height;
          }
        };
        configure(canvas.width || 1, canvas.height || 1);
        return {
          canvas,
          context,
          format,
          get size() {
            return [canvas.width, canvas.height];
          },
          resize([w, h]) {
            configure(w, h);
          },
          getCurrentView() {
            return context.getCurrentTexture().createView();
          },
          dispose() {
            try {
              context.unconfigure();
            } catch (_) {}
          },
        };
      },
      createRenderTarget(width, height, texFormat = 'rgba8unorm', label = 'target') {
        const w = Math.max(1, Math.round(width));
        const h = Math.max(1, Math.round(height));
        const texture = device.createTexture({
          label,
          size: [w, h],
          format: texFormat,
          usage:
            GPUTextureUsage.TEXTURE_BINDING |
            GPUTextureUsage.RENDER_ATTACHMENT |
            GPUTextureUsage.COPY_DST,
        });
        const view = texture.createView();
        return {
          texture,
          view,
          format: texFormat,
          size: [w, h],
          destroy() {
            try {
              texture.destroy();
            } catch (_) {}
          },
        };
      },
      generateMipmaps(texture, mipLevelCount) {
        if (!texture || mipLevelCount <= 1) return;
        if (!mipmapSampler) {
          mipmapSampler = gpu.createSampler({
            minFilter: 'linear',
            magFilter: 'linear',
          });
        }
        if (!mipmapLayout) {
          mipmapLayout = device.createBindGroupLayout({
            label: 'hic.mipmap.layout',
            entries: [
              {
                binding: 0,
                visibility: GPUShaderStage.FRAGMENT,
                texture: { sampleType: 'float', viewDimension: '2d' },
              },
              {
                binding: 1,
                visibility: GPUShaderStage.FRAGMENT,
                sampler: { type: 'filtering' },
              },
            ],
          });
        }
        if (!mipmapPipeline) {
          const module = device.createShaderModule({
            label: 'hic.mipmap.shader',
            code: MIPMAP_SHADER_WGSL,
          });
          mipmapPipeline = device.createRenderPipeline({
            label: 'hic.mipmap.pipeline',
            layout: device.createPipelineLayout({
              bindGroupLayouts: [mipmapLayout],
            }),
            vertex: { module, entryPoint: 'vs_main' },
            fragment: {
              module,
              entryPoint: 'fs_main',
              targets: [{ format: 'rgba8unorm' }],
            },
            primitive: { topology: 'triangle-list' },
          });
        }
        const encoder = device.createCommandEncoder({ label: 'hic.mipmap.enc' });
        for (let level = 1; level < mipLevelCount; level++) {
          const bg = device.createBindGroup({
            layout: mipmapLayout,
            entries: [
              {
                binding: 0,
                resource: texture.createView({
                  baseMipLevel: level - 1,
                  mipLevelCount: 1,
                }),
              },
              { binding: 1, resource: mipmapSampler },
            ],
          });
          const pass = encoder.beginRenderPass({
            colorAttachments: [
              {
                view: texture.createView({
                  baseMipLevel: level,
                  mipLevelCount: 1,
                }),
                clearValue: { r: 0, g: 0, b: 0, a: 0 },
                loadOp: 'clear',
                storeOp: 'store',
              },
            ],
          });
          pass.setPipeline(mipmapPipeline);
          pass.setBindGroup(0, bg);
          pass.draw(3);
          pass.end();
        }
        device.queue.submit([encoder.finish()]);
      },
    };

    device.lost.then(() => {
      sharedGpuPromise = null;
    });

    return gpu;
  }

  function acquireGpu() {
    if (!sharedGpuPromise) {
      sharedGpuPromise = initWebGPU().catch((err) => {
        sharedGpuPromise = null;
        throw err;
      });
    }
    return sharedGpuPromise;
  }

  function mipLevelCountFor(width, height) {
    return Math.floor(Math.log2(Math.max(1, width, height))) + 1;
  }

  /**
   * Fast, safe DOM-to-Canvas2D mirror used when native HTML-in-Canvas
   * (`drawElementImage` / `drawElementImageToTexture`) is disabled in Chrome flags
   * or when a third-party page has cross-origin subresources.
   */
  function parseRadiusPx(style, w, h) {
    const raw = parseFloat(style.borderTopLeftRadius) || 0;
    return Math.min(raw, w / 2, h / 2);
  }

  function isTransparentColor(col) {
    if (!col) return true;
    return (
      col === 'transparent' ||
      col === 'rgba(0, 0, 0, 0)' ||
      col === 'hsla(0, 0%, 0%, 0)'
    );
  }

  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    const radius = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, radius);
    } else {
      ctx.rect(x, y, w, h);
    }
  }

  /**
   * Renders a single DOM element (such as a `<button>`) into a 2D canvas
   * at its local [0, 0, width, height] coordinate space.
   */
  function mirrorElementToCanvas2D(ctx, element, dpr) {
    const rect = element.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    const cw = Math.max(1, Math.round(w * dpr));
    const ch = Math.max(1, Math.round(h * dpr));
    if (ctx.canvas.width !== cw) ctx.canvas.width = cw;
    if (ctx.canvas.height !== ch) ctx.canvas.height = ch;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const style = window.getComputedStyle(element);
    const r = parseRadiusPx(style, w, h);

    // Background fill
    let bg = style.backgroundColor;
    if (isTransparentColor(bg)) {
      if (style.backgroundImage && style.backgroundImage !== 'none') {
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#3b82f6');
        grad.addColorStop(1, '#6366f1');
        bg = grad;
      } else {
        bg = '#1e293b';
      }
    }
    drawRoundedRectPath(ctx, 0, 0, w, h, r);
    ctx.fillStyle = bg;
    ctx.fill();

    // Border stroke
    const bw = parseFloat(style.borderTopWidth) || 0;
    if (bw > 0 && !isTransparentColor(style.borderTopColor)) {
      ctx.lineWidth = bw;
      ctx.strokeStyle = style.borderTopColor;
      drawRoundedRectPath(ctx, bw / 2, bw / 2, w - bw, h - bw, Math.max(0, r - bw / 2));
      ctx.stroke();
    }

    // Button label text
    const label = (element.innerText || element.textContent || element.value || '')
      .replace(/\s+/g, ' ')
      .trim();
    if (label) {
      const fontSize = parseFloat(style.fontSize) || 14;
      const fontWeight = style.fontWeight || '600';
      const fontFamily = style.fontFamily || 'sans-serif';
      ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      ctx.fillStyle = isTransparentColor(style.color) ? '#ffffff' : style.color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, w / 2, h / 2 + 0.5, Math.max(16, w - 12));
    }

    ctx.restore();
  }

  /**
   * Renders the visible viewport DOM into `ctx` for full-page refraction/frost
   * when native `drawElementImage` is unavailable or blocked by cross-origin resources.
   */
  function mirrorViewportDomToCanvas2D(ctx, dpr, excludeRoot) {
    const vw = Math.max(1, window.innerWidth);
    const vh = Math.max(1, window.innerHeight);
    const cw = Math.max(1, Math.round(vw * dpr));
    const ch = Math.max(1, Math.round(vh * dpr));
    if (ctx.canvas.width !== cw) ctx.canvas.width = cw;
    if (ctx.canvas.height !== ch) ctx.canvas.height = ch;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. Page background
    const docStyle = window.getComputedStyle(document.documentElement);
    const bodyStyle = document.body ? window.getComputedStyle(document.body) : null;
    let pageBg = bodyStyle && !isTransparentColor(bodyStyle.backgroundColor)
      ? bodyStyle.backgroundColor
      : !isTransparentColor(docStyle.backgroundColor)
      ? docStyle.backgroundColor
      : '#0f172a';
    ctx.fillStyle = pageBg;
    ctx.fillRect(0, 0, vw, vh);

    if (!document.body) {
      ctx.restore();
      return;
    }

    // 2. Walk visible elements (capped for 60fps responsiveness)
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          if (node === excludeRoot) return NodeFilter.FILTER_REJECT;
          if (node.nodeType === Node.ELEMENT_NODE) {
            const el = node;
            if (
              el.hasAttribute?.('data-hic-ignore') ||
              el.tagName === 'SCRIPT' ||
              el.tagName === 'STYLE' ||
              el.tagName === 'NOSCRIPT'
            ) {
              return NodeFilter.FILTER_REJECT;
            }
          }
          return NodeFilter.FILTER_ACCEPT;
        },
      }
    );

    const textRange = document.createRange();
    let count = 0;
    const MAX_NODES = 420;
    let node = walker.nextNode();

    while (node && count < MAX_NODES) {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node;
        const rect = el.getBoundingClientRect();
        if (
          rect.width > 1 &&
          rect.height > 1 &&
          rect.bottom >= 0 &&
          rect.top <= vh &&
          rect.right >= 0 &&
          rect.left <= vw
        ) {
          const style = window.getComputedStyle(el);
          if (style.visibility !== 'hidden' && style.display !== 'none' && parseFloat(style.opacity) > 0.02) {
            const r = parseRadiusPx(style, rect.width, rect.height);
            const hasBg = !isTransparentColor(style.backgroundColor);
            const hasGrad = style.backgroundImage && style.backgroundImage !== 'none';
            const bw = parseFloat(style.borderTopWidth) || 0;
            const hasBorder = bw > 0 && !isTransparentColor(style.borderTopColor);

            if (hasBg || hasGrad) {
              drawRoundedRectPath(ctx, rect.left, rect.top, rect.width, rect.height, r);
              if (hasBg) {
                ctx.fillStyle = style.backgroundColor;
              } else {
                const grad = ctx.createLinearGradient(
                  rect.left,
                  rect.top,
                  rect.right,
                  rect.bottom
                );
                grad.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
                grad.addColorStop(1, 'rgba(99, 102, 241, 0.22)');
                ctx.fillStyle = grad;
              }
              ctx.fill();
              count++;
            }

            if (hasBorder) {
              ctx.lineWidth = bw;
              ctx.strokeStyle = style.borderTopColor;
              drawRoundedRectPath(ctx, rect.left, rect.top, rect.width, rect.height, r);
              ctx.stroke();
              count++;
            }

            if (el.tagName === 'IMG' && el.complete && el.naturalWidth > 0) {
              try {
                ctx.save();
                drawRoundedRectPath(ctx, rect.left, rect.top, rect.width, rect.height, r);
                ctx.clip();
                ctx.drawImage(el, rect.left, rect.top, rect.width, rect.height);
                ctx.restore();
                count++;
              } catch (_) {
                // Ignore cross-origin tainted images
              }
            } else if (
              (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') &&
              (el.value || el.placeholder)
            ) {
              const val = el.value || el.placeholder;
              const fontSize = parseFloat(style.fontSize) || 14;
              ctx.font = `${style.fontWeight || '400'} ${fontSize}px ${style.fontFamily || 'sans-serif'}`;
              ctx.fillStyle = el.value ? style.color : 'rgba(148, 163, 184, 0.6)';
              ctx.textAlign = 'left';
              ctx.textBaseline = 'middle';
              ctx.fillText(
                val,
                rect.left + (parseFloat(style.paddingLeft) || 10),
                rect.top + rect.height / 2,
                Math.max(10, rect.width - 16)
              );
              count++;
            }
          }
        }
      } else if (node.nodeType === Node.TEXT_NODE) {
        const text = node.nodeValue;
        if (text && text.trim().length > 0 && node.parentElement) {
          const parent = node.parentElement;
          const pRect = parent.getBoundingClientRect();
          if (
            pRect.bottom >= 0 &&
            pRect.top <= vh &&
            pRect.right >= 0 &&
            pRect.left <= vw
          ) {
            const style = window.getComputedStyle(parent);
            if (style.visibility !== 'hidden' && style.display !== 'none') {
              textRange.selectNodeContents(node);
              const rects = textRange.getClientRects();
              if (rects.length > 0) {
                const fontSize = parseFloat(style.fontSize) || 14;
                ctx.font = `${style.fontWeight || '400'} ${fontSize}px ${style.fontFamily || 'sans-serif'}`;
                ctx.fillStyle = style.color || '#f8fafc';
                ctx.textAlign = 'left';
                ctx.textBaseline = 'top';
                const cleanText = text.replace(/\s+/g, ' ').trim();
                const firstRect = rects[0];
                if (rects.length === 1) {
                  ctx.fillText(cleanText, firstRect.left, firstRect.top, firstRect.width + 8);
                } else {
                  const approxCharsPerLine = Math.max(
                    1,
                    Math.ceil(cleanText.length / rects.length)
                  );
                  for (let i = 0; i < Math.min(rects.length, 6); i++) {
                    const r = rects[i];
                    const slice = cleanText.slice(
                      i * approxCharsPerLine,
                      (i + 1) * approxCharsPerLine
                    );
                    if (slice) {
                      ctx.fillText(slice, r.left, r.top, r.width + 12);
                    }
                  }
                }
                count++;
              }
            }
          }
        }
      }
      node = walker.nextNode();
    }

    ctx.restore();
  }

  /**
   * Checks whether a URL string points to a cross-origin resource relative to the current page.
   */
  function getCrossOriginHost(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return null;
    const trimmed = rawUrl.trim();
    if (
      !trimmed ||
      trimmed.startsWith('data:') ||
      trimmed.startsWith('blob:') ||
      trimmed.startsWith('about:') ||
      trimmed.startsWith('javascript:') ||
      trimmed.startsWith('#')
    ) {
      return null;
    }
    try {
      const resolved = new URL(trimmed, window.location.href);
      if (
        resolved.protocol === 'data:' ||
        resolved.protocol === 'blob:' ||
        resolved.protocol === 'about:'
      ) {
        return null;
      }
      if (window.location.protocol === 'file:') {
        if (resolved.protocol !== 'file:') {
          return resolved.hostname || resolved.protocol.replace(':', '');
        }
        return null;
      }
      if (resolved.origin !== window.location.origin) {
        return resolved.hostname || resolved.origin;
      }
    } catch (_) {
      return null;
    }
    return null;
  }

  /**
   * Checks if a DOM element is currently visible and being shown in the page layout.
   */
  function isElementShown(el) {
    if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
    if (el.hasAttribute('hidden')) return false;
    const style = window.getComputedStyle(el);
    if (
      style.display === 'none' ||
      style.visibility === 'hidden' ||
      style.visibility === 'collapse' ||
      parseFloat(style.opacity) === 0
    ) {
      return false;
    }
    const rect = el.getBoundingClientRect();
    return rect.width > 1 && rect.height > 1;
  }

  /**
   * Inspects a target DOM subtree (`rootElement`) for visible cross-origin content
   * that is blocked from rendering by the HTML-in-Canvas API (`content="drawable"` / `drawElementImage`).
   */
  function inspectCrossOriginContent(rootElement = document.body, excludeRoot = null) {
    if (!rootElement) {
      return { detected: false, count: 0, reasons: [], summary: '' };
    }

    const reasons = [];
    const seenReasons = new Set();

    function addReason(label) {
      if (!seenReasons.has(label)) {
        seenReasons.add(label);
        reasons.push(label);
      }
    }

    const candidates = [];
    if (rootElement.nodeType === Node.ELEMENT_NODE) {
      candidates.push(rootElement);
    }
    const queried = rootElement.querySelectorAll(
      'iframe, frame, embed, object, img, video, input[type="image"], image, [data-hic-cross-origin], [style*="url("]'
    );
    for (const el of queried) {
      candidates.push(el);
    }

    for (const el of candidates) {
      if (excludeRoot && excludeRoot.contains(el)) continue;
      if (el.closest?.('[data-hic-ignore="true"]')) continue;
      if (!isElementShown(el)) continue;

      if (el.hasAttribute('data-hic-cross-origin')) {
        const customSource = el.getAttribute('data-hic-cross-origin-source') || 'external resource';
        addReason(`<${el.tagName.toLowerCase()}> (${customSource})`);
        continue;
      }

      const tag = el.tagName.toUpperCase();

      if (tag === 'IFRAME' || tag === 'FRAME') {
        const src = el.getAttribute('src') || el.src || '';
        const host = getCrossOriginHost(src);
        if (host) {
          addReason(`<iframe> (${host})`);
          continue;
        }
        // Check sandboxed or inaccessible contentDocument
        if (el.hasAttribute('sandbox') && !el.getAttribute('sandbox')?.includes('allow-same-origin')) {
          addReason('<iframe> (sandboxed cross-origin)');
          continue;
        }
        try {
          if (src && !src.startsWith('about:') && !el.contentDocument) {
            addReason('<iframe> (cross-origin document)');
            continue;
          }
        } catch (_) {
          addReason('<iframe> (cross-origin document)');
          continue;
        }
      } else if (tag === 'EMBED' || tag === 'OBJECT') {
        const url = el.getAttribute('src') || el.getAttribute('data') || '';
        const host = getCrossOriginHost(url);
        if (host) {
          addReason(`<${tag.toLowerCase()}> (${host})`);
          continue;
        }
      } else if (tag === 'IMG' || tag === 'INPUT' || tag === 'IMAGE') {
        const hasCors = Boolean(el.crossOrigin || el.getAttribute('crossorigin'));
        if (!hasCors) {
          const url =
            el.currentSrc ||
            el.src ||
            el.getAttribute('src') ||
            el.getAttribute('href') ||
            el.getAttribute('xlink:href') ||
            '';
          const host = getCrossOriginHost(url);
          if (host) {
            addReason(`<${tag.toLowerCase()}> (${host})`);
            continue;
          }
        }
      } else if (tag === 'VIDEO') {
        const hasCors = Boolean(el.crossOrigin || el.getAttribute('crossorigin'));
        if (!hasCors) {
          const url = el.currentSrc || el.src || el.poster || el.getAttribute('src') || '';
          const host = getCrossOriginHost(url);
          if (host) {
            addReason(`<video> (${host})`);
            continue;
          }
        }
      }

      // Check inline or computed background-image / mask-image URLs
      const style = window.getComputedStyle(el);
      const bg = `${style.backgroundImage || ''} ${style.maskImage || ''}`;
      if (bg.includes('url(')) {
        const urlRegex = /url\(\s*['"]?([^'")]+)['"]?\s*\)/gi;
        let match;
        while ((match = urlRegex.exec(bg)) !== null) {
          const host = getCrossOriginHost(match[1]);
          if (host) {
            addReason(`CSS url(${host})`);
          }
        }
      }
    }

    return {
      detected: reasons.length > 0,
      count: reasons.length,
      reasons: reasons.slice(0, 6),
      summary:
        reasons.length > 0
          ? `Cross-origin content shown: ${reasons.slice(0, 3).join(', ')}${
              reasons.length > 3 ? ` (+${reasons.length - 3} more)` : ''
            }`
          : '',
    };
  }

  window.__HIC_CORE__ = {
    FULLSCREEN_VERTEX_WGSL,
    MIPMAP_SHADER_WGSL,
    isHtmlInCanvasBlocked,
    supportsHtmlInCanvas,
    supportsWebGPU,
    getCanvasPixelRatio,
    prepareHtmlInCanvas,
    getElementImageSize,
    computeCanvasTransform,
    drawHtmlInCanvas,
    moveNodePreservingState,
    createCanvasResizeObserver,
    observeElementVisibility,
    acquireGpu,
    mipLevelCountFor,
    mirrorElementToCanvas2D,
    mirrorViewportDomToCanvas2D,
    inspectCrossOriginContent,
  };
})();
