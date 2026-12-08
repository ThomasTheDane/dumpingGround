/**
 * Color-layer segmentation & strictly additive stack builder for multi-layered
 * laser-cut artwork.
 *
 * Pipeline:
 * 1. Resample input image to working resolution.
 * 2. Detect background & interior through-holes (chroma-weighted OKLab distance
 *    from border color or alpha transparency), plus optional stray-speck removal.
 * 3. Sample low-gradient interior pixels (excluding border anti-aliasing fringes)
 *    and run deterministic farthest-point-seeded K-Means in OKLab.
 * 4. Order clusters by perceptual lightness (darkest = bottom sheet, brightest =
 *    top sheet, or inverted) and clean 1-px cliff anti-aliasing halos without
 *    eroding genuine thin bright ridges or dark grooves.
 * 5. Build the strictly additive height field H(x, y) in {0..K}, where wood sheet
 *    L (1..K) is solid wherever H(x, y) >= L.
 */

export function srgbToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

export function linearToSrgb(c) {
  const clamped = c <= 0 ? 0 : c >= 1 ? 1 : c;
  return clamped <= 0.0031308
    ? 12.92 * clamped
    : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
}

export function rgbToOklab(r8, g8, b8) {
  const r = srgbToLinear(r8 / 255);
  const g = srgbToLinear(g8 / 255);
  const b = srgbToLinear(b8 / 255);

  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;

  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);

  return [
    0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
    1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
    0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_
  ];
}

export function oklabToHex(L, a, b) {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  const r = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const bl = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;

  const r8 = Math.round(linearToSrgb(r) * 255);
  const g8 = Math.round(linearToSrgb(g) * 255);
  const b8 = Math.round(linearToSrgb(bl) * 255);

  const hex = (v) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0');
  return `#${hex(r8)}${hex(g8)}${hex(b8)}`;
}

/**
 * Draw any HTMLImageElement / HTMLCanvasElement into a clean working-resolution
 * ImageData preserving aspect ratio.
 */
export function extractWorkingImageData(source, maxDim = 560) {
  const srcW = source.naturalWidth || source.videoWidth || source.width;
  const srcH = source.naturalHeight || source.videoHeight || source.height;
  const scale = Math.min(1, maxDim / Math.max(srcW, srcH));
  const width = Math.max(16, Math.round(srcW * scale));
  const height = Math.max(16, Math.round(srcH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, 0, 0, width, height);
  return ctx.getImageData(0, 0, width, height);
}

/**
 * Detect dominant background OKLab color from a 2-px perimeter frame.
 */
function detectBorderBackground(data, width, height, labL, labA, labB) {
  let transparentCount = 0;
  let borderTotal = 0;
  const buckets = new Map();

  const sample = (x, y) => {
    const idx = y * width + x;
    borderTotal++;
    const alpha = data[idx * 4 + 3];
    if (alpha < 128) {
      transparentCount++;
      return;
    }
    const L = labL[idx];
    const a = labA[idx];
    const b = labB[idx];
    const key = `${Math.round(L * 24)},${Math.round(a * 24)},${Math.round(b * 24)}`;
    let entry = buckets.get(key);
    if (!entry) {
      entry = { count: 0, L: 0, a: 0, b: 0 };
      buckets.set(key, entry);
    }
    entry.count++;
    entry.L += L;
    entry.a += a;
    entry.b += b;
  };

  for (let x = 0; x < width; x++) {
    sample(x, 0);
    sample(x, 1);
    sample(x, height - 1);
    sample(x, height - 2);
  }
  for (let y = 2; y < height - 2; y++) {
    sample(0, y);
    sample(1, y);
    sample(width - 1, y);
    sample(width - 2, y);
  }

  if (transparentCount > borderTotal * 0.25) {
    return { useAlphaOnly: true, L: 1, a: 0, b: 0, isNeutral: true };
  }

  let best = null;
  for (const entry of buckets.values()) {
    if (!best || entry.count > best.count) best = entry;
  }

  if (!best || best.count === 0) {
    return { useAlphaOnly: false, L: 1, a: 0, b: 0, isNeutral: true };
  }

  const L = best.L / best.count;
  const a = best.a / best.count;
  const b = best.b / best.count;
  const chroma = Math.hypot(a, b);
  return {
    useAlphaOnly: false,
    L,
    a,
    b,
    isNeutral: chroma < 0.035
  };
}

/**
 * Remove tiny disconnected foreground islands (e.g. screenshot carousel dots or
 * stray arrows outside the artwork) while keeping real design pieces intact.
 */
function cleanStraySpecks(fgMask, width, height, minAreaRatio = 0.0012) {
  const totalPixels = width * height;
  const visited = new Uint8Array(totalPixels);
  const queue = new Int32Array(totalPixels);
  let totalFg = 0;
  for (let i = 0; i < totalPixels; i++) {
    if (fgMask[i]) totalFg++;
  }
  if (totalFg === 0) return;

  const minPixels = Math.max(12, Math.floor(totalFg * minAreaRatio));
  const components = [];
  let maxCompSize = 0;

  for (let i = 0; i < totalPixels; i++) {
    if (!fgMask[i] || visited[i]) continue;
    let head = 0;
    let tail = 0;
    queue[tail++] = i;
    visited[i] = 1;
    while (head < tail) {
      const cur = queue[head++];
      const cx = cur % width;
      const cy = (cur - cx) / width;
      if (cx > 0) {
        const n = cur - 1;
        if (fgMask[n] && !visited[n]) { visited[n] = 1; queue[tail++] = n; }
      }
      if (cx + 1 < width) {
        const n = cur + 1;
        if (fgMask[n] && !visited[n]) { visited[n] = 1; queue[tail++] = n; }
      }
      if (cy > 0) {
        const n = cur - width;
        if (fgMask[n] && !visited[n]) { visited[n] = 1; queue[tail++] = n; }
      }
      if (cy + 1 < height) {
        const n = cur + width;
        if (fgMask[n] && !visited[n]) { visited[n] = 1; queue[tail++] = n; }
      }
    }
    if (tail > maxCompSize) maxCompSize = tail;
    if (tail < minPixels) {
      const members = new Int32Array(tail);
      for (let k = 0; k < tail; k++) members[k] = queue[k];
      components.push(members);
    }
  }

  // Only prune tiny specks if there is a genuine main body significantly larger
  if (maxCompSize >= minPixels * 4) {
    for (const members of components) {
      for (let k = 0; k < members.length; k++) {
        fgMask[members[k]] = 0;
      }
    }
  }
}

/**
 * Flood-fill outer background mask when bgMode === 'outer-only'.
 */
function buildOuterOnlyForeground(isBgCandidate, width, height) {
  const total = width * height;
  const outerBg = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const pushIfBg = (idx) => {
    if (isBgCandidate[idx] && !outerBg[idx]) {
      outerBg[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < width; x++) {
    pushIfBg(x);
    pushIfBg((height - 1) * width + x);
  }
  for (let y = 1; y < height - 1; y++) {
    pushIfBg(y * width);
    pushIfBg(y * width + (width - 1));
  }

  while (head < tail) {
    const cur = queue[head++];
    const cx = cur % width;
    const cy = (cur - cx) / width;
    if (cx > 0) pushIfBg(cur - 1);
    if (cx + 1 < width) pushIfBg(cur + 1);
    if (cy > 0) pushIfBg(cur - width);
    if (cy + 1 < height) pushIfBg(cur + width);
  }

  const fgMask = new Uint8Array(total);
  for (let i = 0; i < total; i++) {
    fgMask[i] = outerBg[i] ? 0 : 1;
  }
  return fgMask;
}

/**
 * Segment an ImageData into K ordered OKLab color layers and build the strictly
 * additive height grid.
 *
 * @param {ImageData} imageData
 * @param {object} options
 * @returns {object} segmentation result
 */
export function segmentImageToLayers(imageData, options = {}) {
  const {
    layerCount = 8,
    bgMode = 'auto', // 'auto' (outer + interior holes) | 'outer-only' | 'none'
    bgTolerance = 0.044,
    invertOrder = false, // false: bright = top, dark = bottom
    cleanSpecks = true,
    antiHaloPasses = 2,
    disabledClusters = null, // Set<number> of cluster indices marked as empty/hole
    hiddenClusters = null // Set<number> of cluster indices temporarily hidden
  } = options;

  const { width, height, data } = imageData;
  const total = width * height;

  const labL = new Float32Array(total);
  const labA = new Float32Array(total);
  const labB = new Float32Array(total);

  for (let i = 0; i < total; i++) {
    const p = i * 4;
    const [L, a, b] = rgbToOklab(data[p], data[p + 1], data[p + 2]);
    labL[i] = L;
    labA[i] = a;
    labB[i] = b;
  }

  // 1. Background / through-hole classification
  const bgInfo = detectBorderBackground(data, width, height, labL, labA, labB);
  let fgMask = new Uint8Array(total);

  if (bgMode === 'none') {
    fgMask.fill(1);
  } else {
    const isBgCandidate = new Uint8Array(total);
    const chromaWeight = bgInfo.isNeutral ? 2.2 : 1.0;
    const tolSq = bgTolerance * bgTolerance;

    for (let i = 0; i < total; i++) {
      if (data[i * 4 + 3] < 128) {
        isBgCandidate[i] = 1;
        continue;
      }
      if (!bgInfo.useAlphaOnly) {
        const dL = labL[i] - bgInfo.L;
        const da = (labA[i] - bgInfo.a) * chromaWeight;
        const db = (labB[i] - bgInfo.b) * chromaWeight;
        if (dL * dL + da * da + db * db <= tolSq) {
          isBgCandidate[i] = 1;
        }
      }
    }

    if (bgMode === 'outer-only') {
      fgMask = buildOuterOnlyForeground(isBgCandidate, width, height);
    } else {
      for (let i = 0; i < total; i++) {
        fgMask[i] = isBgCandidate[i] ? 0 : 1;
      }
    }

    if (cleanSpecks) {
      cleanStraySpecks(fgMask, width, height);
    }
  }

  // 2. Compute OKLab spatial gradient and 3-px background margin so K-Means
  // ONLY learns true interior artwork colors (never 1-3px background anti-alias fringes!)
  const gradMag = new Float32Array(total);
  const bgDist = new Uint8Array(total);
  for (let i = 0; i < total; i++) {
    bgDist[i] = fgMask[i] ? 4 : 0;
  }
  // 3-step Manhattan dilation of background distance
  for (let step = 1; step <= 3; step++) {
    for (let y = 0; y < height; y++) {
      const row = y * width;
      for (let x = 0; x < width; x++) {
        const i = row + x;
        if (bgDist[i] !== 4) continue;
        if (
          x === 0 || x === width - 1 || y === 0 || y === height - 1 ||
          bgDist[i - 1] === step - 1 ||
          bgDist[i + 1] === step - 1 ||
          bgDist[i - width] === step - 1 ||
          bgDist[i + width] === step - 1
        ) {
          bgDist[i] = step;
        }
      }
    }
  }

  for (let y = 1; y < height - 1; y++) {
    const row = y * width;
    for (let x = 1; x < width - 1; x++) {
      const i = row + x;
      if (!fgMask[i]) continue;
      const dLx = labL[i + 1] - labL[i - 1];
      const dLy = labL[i + width] - labL[i - width];
      const dax = labA[i + 1] - labA[i - 1];
      const day = labA[i + width] - labA[i - width];
      const dbx = labB[i + 1] - labB[i - 1];
      const dby = labB[i + width] - labB[i - width];
      gradMag[i] = Math.sqrt(
        dLx * dLx + dLy * dLy + dax * dax + day * day + dbx * dbx + dby * dby
      );
    }
  }

  // Collect candidate interior pixels strictly >= 3px away from background
  const allFgIndices = [];
  const interiorGrads = [];
  for (let i = 0; i < total; i++) {
    if (!fgMask[i]) continue;
    allFgIndices.push(i);
    if (bgDist[i] >= 3) interiorGrads.push(gradMag[i]);
  }

  if (allFgIndices.length === 0) {
    return {
      width,
      height,
      clusters: [],
      clusterMap: new Int16Array(total).fill(-1),
      heightGrid: new Uint8Array(total),
      activeLayerCount: 0,
      bgHex: oklabToHex(bgInfo.L, bgInfo.a, bgInfo.b)
    };
  }

  // Determine 60th percentile gradient cutoff so K-Means centroids lock onto flat layer colors
  interiorGrads.sort((u, v) => u - v);
  const gradCutoff =
    interiorGrads.length > 50
      ? interiorGrads[Math.floor(interiorGrads.length * 0.60)]
      : 1e9;

  const sampleIndices = [];
  const maxSamples = 24000;
  const stride = Math.max(1, Math.floor(allFgIndices.length / maxSamples));

  for (let idx = 0; idx < allFgIndices.length; idx += stride) {
    const p = allFgIndices[idx];
    if (bgDist[p] >= 3 && gradMag[p] <= gradCutoff) {
      sampleIndices.push(p);
    }
  }
  // Fallback if artwork is very thin/high-frequency
  if (sampleIndices.length < layerCount * 20) {
    sampleIndices.length = 0;
    for (let idx = 0; idx < allFgIndices.length; idx += stride) {
      const p = allFgIndices[idx];
      if (bgDist[p] >= 2) sampleIndices.push(p);
    }
  }
  if (sampleIndices.length < layerCount * 12) {
    sampleIndices.length = 0;
    for (let idx = 0; idx < allFgIndices.length; idx += stride) {
      sampleIndices.push(allFgIndices[idx]);
    }
  }

  const nS = sampleIndices.length;
  const sL = new Float32Array(nS);
  const sA = new Float32Array(nS);
  const sB = new Float32Array(nS);
  for (let i = 0; i < nS; i++) {
    const p = sampleIndices[i];
    sL[i] = labL[p];
    sA[i] = labA[p];
    sB[i] = labB[p];
  }

  // 3. Density-Filtered Deterministic Max-Min Farthest-Point Seeding in OKLab
  // Bucket interior samples into fine OKLab bins and ignore tiny outlier bins (< 0.15%)
  // so rare JPEG ringing or fringe pixels can NEVER hijack a K-Means layer centroid!
  const seedBuckets = new Map();
  for (let i = 0; i < nS; i++) {
    const key = `${Math.round(sL[i] * 40)},${Math.round(sA[i] * 40)},${Math.round(sB[i] * 40)}`;
    let b = seedBuckets.get(key);
    if (!b) {
      b = { count: 0, L: 0, a: 0, b: 0 };
      seedBuckets.set(key, b);
    }
    b.count++;
    b.L += sL[i];
    b.a += sA[i];
    b.b += sB[i];
  }

  const minBinCount = Math.max(2, Math.floor(nS * 0.0018));
  let seedPool = [];
  for (const b of seedBuckets.values()) {
    if (b.count >= minBinCount) {
      seedPool.push({
        L: b.L / b.count,
        a: b.a / b.count,
        b: b.b / b.count,
        count: b.count
      });
    }
  }
  if (seedPool.length < layerCount) {
    seedPool = Array.from(seedBuckets.values()).map((b) => ({
      L: b.L / b.count,
      a: b.a / b.count,
      b: b.b / b.count,
      count: b.count
    }));
  }
  seedPool.sort((u, v) => u.L - v.L);

  const K = Math.max(1, Math.min(layerCount, seedPool.length));
  const cL = new Float32Array(K);
  const cA = new Float32Array(K);
  const cB = new Float32Array(K);

  // Anchor seed 0 at darkest dense bin and seed 1 at brightest dense bin, then farthest-point fill
  cL[0] = seedPool[0].L;
  cA[0] = seedPool[0].a;
  cB[0] = seedPool[0].b;

  const minDistSq = new Float32Array(seedPool.length).fill(1e9);
  for (let k = 1; k < K; k++) {
    const pL = cL[k - 1];
    const pA = cA[k - 1];
    const pB = cB[k - 1];
    let bestIdx = 0;
    let bestD = -1;
    for (let i = 0; i < seedPool.length; i++) {
      const sp = seedPool[i];
      const dL = sp.L - pL;
      const da = sp.a - pA;
      const db = sp.b - pB;
      const d = dL * dL + da * da + db * db;
      if (d < minDistSq[i]) minDistSq[i] = d;
      if (minDistSq[i] > bestD) {
        bestD = minDistSq[i];
        bestIdx = i;
      }
    }
    cL[k] = seedPool[bestIdx].L;
    cA[k] = seedPool[bestIdx].a;
    cB[k] = seedPool[bestIdx].b;
  }

  // 4. K-Means Refinement in OKLab (18 iterations)
  const assign = new Uint8Array(nS);
  const sumL = new Float64Array(K);
  const sumA = new Float64Array(K);
  const sumB = new Float64Array(K);
  const counts = new Int32Array(K);

  for (let iter = 0; iter < 18; iter++) {
    sumL.fill(0);
    sumA.fill(0);
    sumB.fill(0);
    counts.fill(0);
    let changed = 0;

    for (let i = 0; i < nS; i++) {
      const L = sL[i];
      const a = sA[i];
      const b = sB[i];
      let bestK = 0;
      let bestD = 1e9;
      for (let k = 0; k < K; k++) {
        const dL = L - cL[k];
        const da = a - cA[k];
        const db = b - cB[k];
        const d = dL * dL + da * da + db * db;
        if (d < bestD) {
          bestD = d;
          bestK = k;
        }
      }
      if (assign[i] !== bestK) {
        assign[i] = bestK;
        changed++;
      }
      sumL[bestK] += L;
      sumA[bestK] += a;
      sumB[bestK] += b;
      counts[bestK]++;
    }

    for (let k = 0; k < K; k++) {
      if (counts[k] > 0) {
        cL[k] = sumL[k] / counts[k];
        cA[k] = sumA[k] / counts[k];
        cB[k] = sumB[k] / counts[k];
      }
    }
    if (iter > 2 && changed < nS * 0.001) break;
  }

  // 5. Sort centroids by perceptual lightness L (darkest = 0 bottom, brightest = K-1 top)
  const order = Array.from({ length: K }, (_, k) => k);
  order.sort((u, v) => (invertOrder ? cL[v] - cL[u] : cL[u] - cL[v]));

  const sortedL = new Float32Array(K);
  const sortedA = new Float32Array(K);
  const sortedB = new Float32Array(K);
  for (let i = 0; i < K; i++) {
    sortedL[i] = cL[order[i]];
    sortedA[i] = cA[order[i]];
    sortedB[i] = cB[order[i]];
  }

  // 6. Assign every foreground pixel to its nearest OKLab cluster
  const clusterMap = new Int16Array(total).fill(-1);
  for (let idx = 0; idx < allFgIndices.length; idx++) {
    const i = allFgIndices[idx];
    const L = labL[i];
    const a = labA[i];
    const b = labB[i];
    let bestK = 0;
    let bestD = 1e9;
    for (let k = 0; k < K; k++) {
      const dL = L - sortedL[k];
      const da = a - sortedA[k];
      const db = b - sortedB[k];
      const d = dL * dL + da * da + db * db;
      if (d < bestD) {
        bestD = d;
        bestK = k;
      }
    }
    clusterMap[i] = bestK;
  }

  // 6b. Linear-OKLab Background Anti-Aliasing Unmixing De-Fringe Pass!
  // Eliminates bright white-fringe "picket fence" spikes along dark outer silhouettes
  // and interior hole perimeters where JPEG blended artwork + background!
  if (bgMode !== 'none' && !bgInfo.useAlphaOnly) {
    const bgL = bgInfo.L;
    const bgA = bgInfo.a;
    const bgB = bgInfo.b;
    const offsets8Fringe = [
      -width - 1, -width, -width + 1,
      -1,                 1,
      width - 1,  width,  width + 1
    ];

    // Process from ring 2 inward -> ring 1 outward so ring 1 sees clean ring 2/3 labels
    for (let ring = 2; ring >= 1; ring--) {
      for (let y = 1; y < height - 1; y++) {
        const row = y * width;
        for (let x = 1; x < width - 1; x++) {
          const i = row + x;
          if (bgDist[i] !== ring) continue;
          const c = clusterMap[i];
          if (c < 0) continue;

          // Find deeper interior neighbor (bgDist > ring)
          let innerCluster = -1;
          let bestInnerDist = 1e9;
          const pL = labL[i], pA = labA[i], pB = labB[i];

          for (let n = 0; n < 8; n++) {
            const ni = i + offsets8Fringe[n];
            if (bgDist[ni] > ring && clusterMap[ni] >= 0) {
              const nc = clusterMap[ni];
              // Project pixel color onto line segment [cluster(nc) -> bgColor]
              const vL = bgL - sortedL[nc];
              const vA = bgA - sortedA[nc];
              const vB = bgB - sortedB[nc];
              const segLenSq = vL * vL + vA * vA + vB * vB;
              if (segLenSq < 1e-5) continue;

              const t =
                ((pL - sortedL[nc]) * vL +
                  (pA - sortedA[nc]) * vA +
                  (pB - sortedB[nc]) * vB) /
                segLenSq;

              if (t >= 0.08 && t <= 1.05) {
                const projL = sortedL[nc] + t * vL;
                const projA = sortedA[nc] + t * vA;
                const projB = sortedB[nc] + t * vB;
                const perpDistSq =
                  (pL - projL) ** 2 + (pA - projA) ** 2 + (pB - projB) ** 2;
                if (perpDistSq < bestInnerDist) {
                  bestInnerDist = perpDistSq;
                  innerCluster = nc;
                }
              }
            }
          }

          if (innerCluster >= 0 && innerCluster !== c) {
            // Check how well pixel fits the blend segment [innerCluster -> bg] vs its own assigned cluster
            const dOwnSq =
              (pL - sortedL[c]) ** 2 +
              (pA - sortedA[c]) ** 2 +
              (pB - sortedB[c]) ** 2;

            // Compute blend fraction t along [innerCluster -> bg]
            const vL = bgL - sortedL[innerCluster];
            const vA = bgA - sortedA[innerCluster];
            const vB = bgB - sortedB[innerCluster];
            const t =
              ((pL - sortedL[innerCluster]) * vL +
                (pA - sortedA[innerCluster]) * vA +
                (pB - sortedB[innerCluster]) * vB) /
              Math.max(1e-5, vL * vL + vA * vA + vB * vB);

            // If pixel sits cleanly on the [inner -> bg] anti-alias line (closer to line than to own cluster,
            // or clearly an alpha blend with background):
            if (bestInnerDist < dOwnSq * 1.35 || bestInnerDist < 0.0022) {
              if (t > 0.56) {
                // Predominantly background bleed -> cut cleanly to empty background!
                clusterMap[i] = -1;
                fgMask[i] = 0;
              } else {
                // Predominantly inner border color with white edge bleed -> snap to true inner layer!
                clusterMap[i] = innerCluster;
              }
            }
          }
        }
      }
    }

    // Final outermost 1-px silhouette guard: if a bright pixel sits strictly on bgDist===1
    // (touching white background or image frame edge) with ZERO same-or-higher-layer support
    // at bgDist>=2, snap it to its highest deeper interior neighbor so lone 1-px fringe spikes
    // never protrude.
    if (bgL > 0.85 && !invertOrder) {
      for (let y = 0; y < height; y++) {
        const row = y * width;
        for (let x = 0; x < width; x++) {
          const i = row + x;
          if (bgDist[i] !== 1 || clusterMap[i] < 0) continue;
          const c = clusterMap[i];
          let maxInner = -1;
          for (let dy = -1; dy <= 1; dy++) {
            const ny = y + dy;
            if (ny < 0 || ny >= height) continue;
            for (let dx = -1; dx <= 1; dx++) {
              const nx = x + dx;
              if (nx < 0 || nx >= width || (dx === 0 && dy === 0)) continue;
              const ni = ny * width + nx;
              if (bgDist[ni] >= 2 && clusterMap[ni] > maxInner) {
                maxInner = clusterMap[ni];
              }
            }
          }
          if (maxInner >= 0 && c > maxInner) {
            clusterMap[i] = maxInner;
          } else if (maxInner < 0) {
            // Isolated 1-px rim pixel with no interior support at all -> remove cleanly
            clusterMap[i] = -1;
            fgMask[i] = 0;
          }
        }
      }
    }
  }

  // 7. Edge-Preserving Cliff Anti-Halo Cleanup + 1-px Mosquito Noise Removal
  // Removes intermediate anti-aliased stair-step pixels between steep layer cliffs
  // WITHOUT touching genuine thin bright ridges or thin dark grooves!
  const tempMap = new Int16Array(clusterMap);
  const offsets8 = [
    -width - 1, -width, -width + 1,
    -1,                 1,
    width - 1,  width,  width + 1
  ];

  for (let pass = 0; pass < antiHaloPasses; pass++) {
    tempMap.set(clusterMap);
    for (let y = 1; y < height - 1; y++) {
      const row = y * width;
      for (let x = 1; x < width - 1; x++) {
        const i = row + x;
        const c = clusterMap[i];
        if (c < 0) continue;

        let sameCount = 0;
        let maxHigher = -1;
        let minLower = 999;
        let higherCount = 0;
        let lowerCount = 0;

        for (let n = 0; n < 8; n++) {
          const nc = clusterMap[i + offsets8[n]];
          if (nc < 0) continue;
          if (nc === c) {
            sameCount++;
          } else if (nc > c) {
            higherCount++;
            if (nc > maxHigher) maxHigher = nc;
          } else {
            lowerCount++;
            if (nc < minLower) minLower = nc;
          }
        }

        // Case A: Intermediate transition pixel sitting on a cliff between higher & lower layers
        if (
          sameCount <= 2 &&
          higherCount >= 2 &&
          lowerCount >= 2 &&
          maxHigher - minLower >= 2
        ) {
          // Snap to whichever adjacent cliff side (maxHigher or minLower) has closer OKLab color
          const L = labL[i], a = labA[i], b = labB[i];
          const dHi =
            (L - sortedL[maxHigher]) ** 2 +
            (a - sortedA[maxHigher]) ** 2 +
            (b - sortedB[maxHigher]) ** 2;
          const dLo =
            (L - sortedL[minLower]) ** 2 +
            (a - sortedA[minLower]) ** 2 +
            (b - sortedB[minLower]) ** 2;
          tempMap[i] = dHi < dLo ? maxHigher : minLower;
        }
      }
    }
    clusterMap.set(tempMap);
  }

  // Single-pixel isolated JPEG noise despeckle (only if 0 of 4 cardinal neighbors match)
  tempMap.set(clusterMap);
  for (let y = 1; y < height - 1; y++) {
    const row = y * width;
    for (let x = 1; x < width - 1; x++) {
      const i = row + x;
      const c = clusterMap[i];
      if (c < 0) continue;
      const n0 = clusterMap[i - 1];
      const n1 = clusterMap[i + 1];
      const n2 = clusterMap[i - width];
      const n3 = clusterMap[i + width];
      if (n0 === c || n1 === c || n2 === c || n3 === c) continue;

      // Replace isolated 1px dot with closest-color valid cardinal neighbor
      const L = labL[i], a = labA[i], b = labB[i];
      let bestN = c;
      let bestD = 1e9;
      const cands = [n0, n1, n2, n3];
      for (let j = 0; j < 4; j++) {
        const nc = cands[j];
        if (nc < 0) continue;
        const d =
          (L - sortedL[nc]) ** 2 +
          (a - sortedA[nc]) ** 2 +
          (b - sortedB[nc]) ** 2;
        if (d < bestD) {
          bestD = d;
          bestN = nc;
        }
      }
      tempMap[i] = bestN;
    }
  }
  clusterMap.set(tempMap);

  // 8. Compute cluster pixel statistics & build strictly additive height grid
  const clusterPixelCounts = new Int32Array(K);
  for (let i = 0; i < total; i++) {
    const c = clusterMap[i];
    if (c >= 0) clusterPixelCounts[c]++;
  }

  const clusters = [];
  const clusterToHeight = new Int16Array(K);
  let activeRank = 0;

  for (let k = 0; k < K; k++) {
    const isEmpty = disabledClusters ? disabledClusters.has(k) : false;
    const isHidden = hiddenClusters ? hiddenClusters.has(k) : false;
    let heightRank = 0;
    if (!isEmpty) {
      activeRank++;
      heightRank = activeRank;
    }
    clusterToHeight[k] = heightRank;
    clusters.push({
      id: k,
      heightRank, // 0 if marked empty, else 1..activeLayerCount
      L: sortedL[k],
      a: sortedA[k],
      b: sortedB[k],
      hex: oklabToHex(sortedL[k], sortedA[k], sortedB[k]),
      pixelCount: clusterPixelCounts[k],
      ratio: clusterPixelCounts[k] / Math.max(1, allFgIndices.length),
      isEmpty,
      isHidden
    });
  }

  // Strictly additive height grid:
  // heightGrid[i] = 0 (empty air / hole), or 1..activeRank (stack height).
  // Wood sheet L (1..activeRank) is solid everywhere heightGrid[i] >= L.
  const heightGrid = new Uint8Array(total);
  for (let i = 0; i < total; i++) {
    const c = clusterMap[i];
    if (c >= 0) {
      heightGrid[i] = clusterToHeight[c];
    }
  }

  return {
    width,
    height,
    clusters,
    clusterMap,
    heightGrid,
    activeLayerCount: activeRank,
    bgHex: oklabToHex(bgInfo.L, bgInfo.a, bgInfo.b)
  };
}

/**
 * Estimate an optimal layer count automatically by measuring OKLab inertia
 * elbow across K = 4..11 on low-gradient pixels.
 */
export function estimateOptimalLayerCount(imageData, bgMode = 'auto', bgTolerance = 0.044) {
  const small = extractWorkingImageDataFromImageData(imageData, 160);
  const { width, height, data } = small;
  const total = width * height;
  const labL = new Float32Array(total);
  const labA = new Float32Array(total);
  const labB = new Float32Array(total);

  for (let i = 0; i < total; i++) {
    const p = i * 4;
    const [L, a, b] = rgbToOklab(data[p], data[p + 1], data[p + 2]);
    labL[i] = L; labA[i] = a; labB[i] = b;
  }

  const bgInfo = detectBorderBackground(data, width, height, labL, labA, labB);
  const chromaWeight = bgInfo.isNeutral ? 2.2 : 1.0;
  const tolSq = bgTolerance * bgTolerance;

  // Histogram distinct quantized OKLab cells among foreground pixels
  const samples = [];
  for (let i = 0; i < total; i++) {
    if (bgMode !== 'none') {
      if (data[i * 4 + 3] < 128) continue;
      if (!bgInfo.useAlphaOnly) {
        const dL = labL[i] - bgInfo.L;
        const da = (labA[i] - bgInfo.a) * chromaWeight;
        const db = (labB[i] - bgInfo.b) * chromaWeight;
        if (dL * dL + da * da + db * db <= tolSq) continue;
      }
    }
    samples.push([labL[i], labA[i], labB[i]]);
  }
  if (samples.length < 50) return 6;

  const inertias = [];
  for (let K = 3; K <= 12; K++) {
    const res = segmentImageToLayers(small, {
      layerCount: K,
      bgMode,
      bgTolerance,
      antiHaloPasses: 0,
      cleanSpecks: false
    });
    let err = 0;
    let count = 0;
    for (let i = 0; i < total; i++) {
      const c = res.clusterMap[i];
      if (c < 0) continue;
      const cl = res.clusters[c];
      const dL = labL[i] - cl.L;
      const da = labA[i] - cl.a;
      const db = labB[i] - cl.b;
      err += dL * dL + da * da + db * db;
      count++;
    }
    inertias.push({ K, rmse: Math.sqrt(err / Math.max(1, count)) });
  }

  // Pick K where RMSE drops below a crisp perceptual threshold or elbow flattens
  for (let i = 1; i < inertias.length - 1; i++) {
    const cur = inertias[i];
    const next = inertias[i + 1];
    const relDrop = (cur.rmse - next.rmse) / Math.max(1e-5, cur.rmse);
    if (cur.rmse < 0.022 && relDrop < 0.11) {
      return cur.K;
    }
  }
  return 8;
}

function extractWorkingImageDataFromImageData(imageData, maxDim) {
  const c1 = document.createElement('canvas');
  c1.width = imageData.width;
  c1.height = imageData.height;
  c1.getContext('2d').putImageData(imageData, 0, 0);
  return extractWorkingImageData(c1, maxDim);
}

/**
 * Render a crisp 2D diagnostic preview of the separated layers or heightmap
 * into a target canvas.
 */
export function renderSegmentationPreview(canvas, segResult, mode = 'layers') {
  const { width, height, clusterMap, heightGrid, clusters, activeLayerCount } = segResult;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(width, height);
  const out = img.data;

  // Pre-parse cluster hex colors
  const rgbLUT = clusters.map((c) => [
    parseInt(c.hex.slice(1, 3), 16),
    parseInt(c.hex.slice(3, 5), 16),
    parseInt(c.hex.slice(5, 7), 16)
  ]);

  const invMax = activeLayerCount > 0 ? 1 / activeLayerCount : 1;

  for (let i = 0; i < width * height; i++) {
    const p = i * 4;
    const h = heightGrid[i];
    const c = clusterMap[i];
    if (h === 0 || c < 0 || (clusters[c] && clusters[c].isHidden)) {
      // Subtle checkerboard for empty through-holes
      const x = i % width;
      const y = (i - x) / width;
      const check = ((x >> 3) + (y >> 3)) & 1;
      const v = check ? 28 : 22;
      out[p] = v;
      out[p + 1] = v;
      out[p + 2] = v + 2;
      out[p + 3] = 255;
    } else if (mode === 'height') {
      const t = h * invMax;
      // Warm amber wood heightmap visualization
      out[p] = Math.round(42 + t * 204);
      out[p + 1] = Math.round(28 + t * 184);
      out[p + 2] = Math.round(18 + t * 145);
      out[p + 3] = 255;
    } else {
      const rgb = rgbLUT[c];
      out[p] = rgb[0];
      out[p + 1] = rgb[1];
      out[p + 2] = rgb[2];
      out[p + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
}

/**
 * Procedurally generate a razor-sharp multi-layer geometric Lotus Mandala canvas
 * as a third built-in example (zero JPEG compression artifacts).
 */
export function generateProceduralLotusCanvas(size = 768) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);

  const cx = size / 2;
  const cy = size / 2;
  const maxR = size * 0.455;
  const palette = [
    '#14333d',
    '#1b4b59',
    '#246473',
    '#34818e',
    '#4ea0a8',
    '#74bfc0',
    '#a3dad6',
    '#d9f2ee'
  ];

  const drawPetalRing = (count, outerR, innerR, rotOffset, widthFactor, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < count; i++) {
      const a0 = (i / count) * Math.PI * 2 + rotOffset;
      const aMid = a0 + (Math.PI / count) * widthFactor;
      const aNext = a0 + (Math.PI * 2) / count;
      const x1 = cx + Math.cos(a0) * innerR;
      const y1 = cy + Math.sin(a0) * innerR;
      const xTip = cx + Math.cos((a0 + aNext) * 0.5) * outerR;
      const yTip = cy + Math.sin((a0 + aNext) * 0.5) * outerR;
      const xC1 = cx + Math.cos(aMid) * (outerR * 0.88);
      const yC1 = cy + Math.sin(aMid) * (outerR * 0.88);
      const xC2 = cx + Math.cos(aNext - (aMid - a0)) * (outerR * 0.88);
      const yC2 = cy + Math.sin(aNext - (aMid - a0)) * (outerR * 0.88);
      if (i === 0) ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(xC1, yC1, xTip, yTip);
      ctx.quadraticCurveTo(xC2, yC2, cx + Math.cos(aNext) * innerR, cy + Math.sin(aNext) * innerR);
    }
    ctx.closePath();
    ctx.fill();
  };

  // Base medallion backing (darkest)
  ctx.fillStyle = palette[0];
  ctx.beginPath();
  ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
  ctx.fill();

  // Concentric stepped lotus rings from bottom (dark) to top (bright)
  drawPetalRing(16, maxR * 0.96, maxR * 0.68, 0, 0.55, palette[1]);
  drawPetalRing(16, maxR * 0.88, maxR * 0.56, Math.PI / 16, 0.6, palette[2]);
  drawPetalRing(12, maxR * 0.78, maxR * 0.44, 0, 0.52, palette[3]);
  drawPetalRing(12, maxR * 0.66, maxR * 0.34, Math.PI / 12, 0.58, palette[4]);
  drawPetalRing(8, maxR * 0.54, maxR * 0.24, 0, 0.5, palette[5]);
  drawPetalRing(8, maxR * 0.42, maxR * 0.16, Math.PI / 8, 0.56, palette[6]);

  // Crisp outer stepped frame rings
  const ringWidths = [0.99, 0.955, 0.92, 0.885];
  const ringColors = [palette[7], palette[5], palette[3], palette[1]];
  for (let r = 0; r < ringWidths.length; r++) {
    ctx.strokeStyle = ringColors[r];
    ctx.lineWidth = size * 0.015;
    ctx.beginPath();
    ctx.arc(cx, cy, maxR * ringWidths[r], 0, Math.PI * 2);
    ctx.stroke();
  }

  // Top filigree spokes & inner bright ring
  ctx.strokeStyle = palette[7];
  ctx.lineWidth = size * 0.014;
  ctx.beginPath();
  ctx.arc(cx, cy, maxR * 0.31, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * maxR * 0.15, cy + Math.sin(a) * maxR * 0.15);
    ctx.lineTo(cx + Math.cos(a) * maxR * 0.93, cy + Math.sin(a) * maxR * 0.93);
    ctx.stroke();
  }

  // Through-holes (white cutouts) around the outer lotus ring & center
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, cy, maxR * 0.095, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    ctx.beginPath();
    ctx.arc(
      cx + Math.cos(a) * maxR * 0.72,
      cy + Math.sin(a) * maxR * 0.72,
      maxR * 0.055,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  return canvas;
}
