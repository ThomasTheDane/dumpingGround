/**
 * Procedural PBR Wood Grain & CO2 Laser-Cut Charred Edge Materials.
 *
 * Features:
 * - Seamless periodic 512/1024px multi-scale wood albedo, normal, and roughness
 *   maps calibrated to real Baltic Birch Plywood, White Maple, Warm Cherry, and
 *   American Walnut (plus optional Stained Original Palette mode).
 * - Seamless 3-ply Baltic Birch laser-cut charred edge maps with horizontal
 *   veneer plies, glue-line seams, and vertical CO2 laser-beam kerf striations.
 * - Custom onBeforeCompile PBR shader injection preserving Three.js's full GGX
 *   direct/IBL lighting while adding:
 *     * Unique per-layer wood grain rotation, offset, and subtle natural tone shift
 *     * Heat-affected laser scorch rim & micro-bevel glint along cut edges
 *     * Glue-seam contact shadow where upper sheets sit on lower layers
 *     * Exact GPU-baked 24-direction Horizon AO + Jimenez multi-bounce warm wood GI
 *     * Real-time 20-step ray-marched heightfield softbox penumbra shadows
 */

import * as THREE from 'three';

export const WOOD_SPECIES = {
  birch: {
    label: 'Baltic Birch',
    earlywood: [232, 207, 166],
    latewood: [194, 155, 102],
    highlight: [246, 228, 194],
    pore: [142, 102, 58],
    scorchTint: [0.42, 0.22, 0.08],
    bounceTint: [0.96, 0.68, 0.36],
    roughMin: 0.54,
    roughMax: 0.74,
    grainContrast: 0.98,
    ringFreq: 5.5,
    stainBlend: 0.0
  },
  maple: {
    label: 'White Maple',
    earlywood: [243, 232, 211],
    latewood: [223, 202, 168],
    highlight: [250, 243, 228],
    pore: [184, 156, 118],
    scorchTint: [0.52, 0.30, 0.13],
    bounceTint: [0.96, 0.78, 0.52],
    roughMin: 0.52,
    roughMax: 0.72,
    grainContrast: 0.65,
    ringFreq: 6.2,
    stainBlend: 0.0
  },
  cherry: {
    label: 'Warm Cherry',
    earlywood: [204, 141, 93],
    latewood: [158, 94, 52],
    highlight: [224, 169, 122],
    pore: [102, 54, 27],
    scorchTint: [0.32, 0.14, 0.06],
    bounceTint: [0.92, 0.52, 0.25],
    roughMin: 0.46,
    roughMax: 0.68,
    grainContrast: 0.92,
    ringFreq: 5.8,
    stainBlend: 0.0
  },
  walnut: {
    label: 'Black Walnut',
    earlywood: [112, 79, 55],
    latewood: [72, 46, 30],
    highlight: [138, 102, 74],
    pore: [40, 24, 15],
    scorchTint: [0.16, 0.09, 0.05],
    bounceTint: [0.68, 0.42, 0.24],
    roughMin: 0.48,
    roughMax: 0.70,
    grainContrast: 1.0,
    ringFreq: 6.5,
    stainBlend: 0.0
  },
  stained: {
    label: 'Stained Birch',
    earlywood: [236, 221, 194],
    latewood: [210, 184, 142],
    highlight: [246, 236, 214],
    pore: [164, 134, 94],
    scorchTint: [0.40, 0.22, 0.10],
    bounceTint: [0.88, 0.68, 0.48],
    roughMin: 0.54,
    roughMax: 0.74,
    grainContrast: 0.82,
    ringFreq: 5.5,
    stainBlend: 0.48
  }
};

// Deterministic tileable 2D value/gradient noise on [0, 1)^2 with integer period
function hash2(ix, iy, seed) {
  let n = (ix * 374761393 + iy * 668265263 + seed * 1442695041) | 0;
  n = ((n ^ (n >>> 13)) * 1274126177) | 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function periodicNoise(u, v, px, py, seed) {
  const fx = u * px;
  const fy = v * py;
  const x0 = Math.floor(fx);
  const y0 = Math.floor(fy);
  const tx = fx - x0;
  const ty = fy - y0;
  const sx = tx * tx * (3 - 2 * tx);
  const sy = ty * ty * (3 - 2 * ty);

  const ix0 = ((x0 % px) + px) % px;
  const iy0 = ((y0 % py) + py) % py;
  const ix1 = (ix0 + 1) % px;
  const iy1 = (iy0 + 1) % py;

  const n00 = hash2(ix0, iy0, seed);
  const n10 = hash2(ix1, iy0, seed);
  const n01 = hash2(ix0, iy1, seed);
  const n11 = hash2(ix1, iy1, seed);

  const nx0 = n00 + (n10 - n00) * sx;
  const nx1 = n01 + (n11 - n01) * sx;
  return nx0 + (nx1 - nx0) * sy;
}

function periodicFbm(u, v, px, py, octaves, seed) {
  let val = 0;
  let amp = 0.5;
  let norm = 0;
  let mx = px;
  let my = py;
  for (let o = 0; o < octaves; o++) {
    val += amp * periodicNoise(u, v, mx, my, seed + o * 17);
    norm += amp;
    amp *= 0.5;
    mx *= 2;
    my *= 2;
  }
  return val / norm;
}

function buildNormalTextureFromHeight(heightBuf, size, strength, wrapV = THREE.RepeatWrapping) {
  const bytes = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    const ym = wrapV === THREE.RepeatWrapping ? (y - 1 + size) % size : Math.max(0, y - 1);
    const yp = wrapV === THREE.RepeatWrapping ? (y + 1) % size : Math.min(size - 1, y + 1);
    for (let x = 0; x < size; x++) {
      const xm = (x - 1 + size) % size;
      const xp = (x + 1) % size;
      const hL = heightBuf[y * size + xm];
      const hR = heightBuf[y * size + xp];
      const hU = heightBuf[ym * size + x];
      const hD = heightBuf[yp * size + x];

      const dx = (hL - hR) * strength;
      const dy = (hU - hD) * strength;
      const dz = 1.0;
      const invLen = 1.0 / Math.sqrt(dx * dx + dy * dy + dz * dz);

      const p = (y * size + x) * 4;
      bytes[p] = Math.round((dx * invLen * 0.5 + 0.5) * 255);
      bytes[p + 1] = Math.round((dy * invLen * 0.5 + 0.5) * 255);
      bytes[p + 2] = Math.round((dz * invLen * 0.5 + 0.5) * 255);
      bytes[p + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(bytes, size, size, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = wrapV;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generate seamless 512x512 procedural wood grain PBR texture trio (albedo, normal, roughness).
 */
export function generateWoodTextureSet(speciesKey = 'birch', size = 512) {
  const spec = WOOD_SPECIES[speciesKey] || WOOD_SPECIES.birch;
  const albedoBytes = new Uint8Array(size * size * 4);
  const roughBytes = new Uint8Array(size * size * 4);
  const heightBuf = new Float32Array(size * size);

  const [eR, eG, eB] = spec.earlywood;
  const [lR, lG, lB] = spec.latewood;
  const [hR, hG, hB] = spec.highlight;
  const [pR, pG, pB] = spec.pore;

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;

      // Gentle rotary-cut birch veneer domain warp (grain primarily along X / u)
      const broadTone = periodicFbm(u, v, 2, 4, 3, 11);
      const warp = periodicFbm(u, v, 3, 8, 4, 37) * 0.55;
      const cathedral = periodicFbm(u, v, 2, 3, 3, 73) * 0.9;

      // Soft periodic wood growth-ring waves (integer frequency -> seamlessly tileable!)
      const ringPhase = (v * spec.ringFreq + warp * 1.4 + cathedral * 0.65) * Math.PI * 2;
      const ringBase = 0.5 + 0.5 * Math.sin(ringPhase);
      // Asymmetric latewood ridge profile (real wood has wider light earlywood, tighter latewood lines)
      const latewood = Math.pow(ringBase, 2.35) * spec.grainContrast;

      // Fine elongated wood fibers stretched ~14:1 along grain axis U
      const fineFiber = periodicFbm(u, v, 6, 84, 3, 109);
      const microSilky = periodicNoise(u, v, 14, 180, 211);

      // Sparse delicate wood vessel pores (stretched along U)
      const poreRaw = periodicNoise(u, v, 18, 140, 317);
      const pore = poreRaw > 0.83 ? Math.pow((poreRaw - 0.83) / 0.17, 1.8) : 0.0;

      // Combine albedo smoothly
      const mixLate = Math.min(1, latewood * 0.72 + (1 - fineFiber) * 0.24);
      let r = eR + (lR - eR) * mixLate;
      let g = eG + (lG - eG) * mixLate;
      let b = eB + (lB - eB) * mixLate;

      // Subtle broad plank sheen & silky fiber highlight
      const hiMix = Math.max(0, (broadTone - 0.45) * 0.45 + (microSilky - 0.5) * 0.14);
      r += (hR - r) * hiMix;
      g += (hG - g) * hiMix;
      b += (hB - b) * hiMix;

      // Darken fine pores slightly
      const poreMix = pore * 0.36;
      r += (pR - r) * poreMix;
      g += (pG - g) * poreMix;
      b += (pB - b) * poreMix;

      const idx = y * size + x;
      const p = idx * 4;
      albedoBytes[p] = Math.max(0, Math.min(255, Math.round(r)));
      albedoBytes[p + 1] = Math.max(0, Math.min(255, Math.round(g)));
      albedoBytes[p + 2] = Math.max(0, Math.min(255, Math.round(b)));
      albedoBytes[p + 3] = 255;

      // Micro-height for normal map (latewood ridges slightly raised, pores recessed)
      const hVal = latewood * 0.42 + fineFiber * 0.34 + microSilky * 0.14 - pore * 0.45;
      heightBuf[idx] = hVal;

      // Roughness: dense latewood slightly more satin, earlywood & pores more matte
      const rough =
        spec.roughMax -
        latewood * (spec.roughMax - spec.roughMin) * 0.75 -
        (microSilky - 0.5) * 0.06 +
        pore * 0.14;
      const rByte = Math.max(60, Math.min(248, Math.round(rough * 255)));
      roughBytes[p] = rByte;
      roughBytes[p + 1] = rByte;
      roughBytes[p + 2] = rByte;
      roughBytes[p + 3] = 255;
    }
  }

  const map = new THREE.DataTexture(albedoBytes, size, size, THREE.RGBAFormat);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.generateMipmaps = true;
  map.anisotropy = 16;
  map.needsUpdate = true;

  const roughnessMap = new THREE.DataTexture(roughBytes, size, size, THREE.RGBAFormat);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.minFilter = THREE.LinearMipmapLinearFilter;
  roughnessMap.magFilter = THREE.LinearFilter;
  roughnessMap.generateMipmaps = true;
  roughnessMap.anisotropy = 16;
  roughnessMap.needsUpdate = true;

  const normalMap = buildNormalTextureFromHeight(heightBuf, size, 1.35, THREE.RepeatWrapping);

  return { map, normalMap, roughnessMap, spec };
}

/**
 * Generate seamless CO2 laser-cut 3-ply Baltic Birch edge texture trio.
 * U repeats horizontally around the perimeter; V runs [0..1] bottom-to-top of one sheet.
 */
export function generateCharredEdgeTextureSet(size = 256) {
  const albedoBytes = new Uint8Array(size * size * 4);
  const roughBytes = new Uint8Array(size * size * 4);
  const heightBuf = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    const v = y / (size - 1);

    // 3-ply Baltic Birch lamination profile along sheet thickness V:
    // outer face veneer [0.0..0.28], dark glue line ~0.28, cross-grain core [0.29..0.71],
    // dark glue line ~0.72, outer face veneer [0.72..1.0], plus crisp sheet seam at 0 & 1!
    const distGlue1 = Math.abs(v - 0.28);
    const distGlue2 = Math.abs(v - 0.72);
    const glueLine =
      Math.exp(-(distGlue1 * distGlue1) / 0.00055) +
      Math.exp(-(distGlue2 * distGlue2) / 0.00055);
    const isCore = v > 0.28 && v < 0.72 ? 1.0 : 0.0;
    const sheetSeam =
      Math.exp(-(v * v) / 0.0022) +
      Math.exp(-((1.0 - v) * (1.0 - v)) / 0.0018);

    for (let x = 0; x < size; x++) {
      const u = x / size;

      // Characteristic vertical CO2 laser-beam pulse kerf striations
      const kerfFine = periodicNoise(u, v, 96, 4, 401);
      const kerfMed = periodicFbm(u, v, 24, 6, 3, 503);
      const endGrain = periodicNoise(u, v, 64, 48, 607);

      // Base warm toasted-umber to espresso-char palette (toggled in shader by uCharIntensity!)
      // Store a rich mid-brown char base so uCharIntensity can lighten to raw wood or deepen to heavy char
      let tone = 0.62 - isCore * 0.16 - glueLine * 0.28 - sheetSeam * 0.34;
      tone += (kerfFine - 0.5) * 0.11 + (kerfMed - 0.5) * 0.14;
      if (isCore > 0.5) tone += (endGrain - 0.5) * 0.12;
      tone = Math.max(0.08, Math.min(0.95, tone));

      const r = Math.round(tone * 172);
      const g = Math.round(tone * 118);
      const b = Math.round(tone * 74);

      const idx = y * size + x;
      const p = idx * 4;
      albedoBytes[p] = Math.min(255, r);
      albedoBytes[p + 1] = Math.min(255, g);
      albedoBytes[p + 2] = Math.min(255, b);
      albedoBytes[p + 3] = 255;

      // Micro relief: kerf grooves + slight recessed glue lines & sheet seam groove
      heightBuf[idx] =
        0.5 +
        (kerfFine - 0.5) * 0.24 +
        (kerfMed - 0.5) * 0.28 -
        glueLine * 0.22 -
        sheetSeam * 0.45;

      const rough = Math.min(0.97, Math.max(0.76, 0.85 + isCore * 0.06 + glueLine * 0.05 + (0.5 - kerfFine) * 0.06));
      const rByte = Math.round(rough * 255);
      roughBytes[p] = rByte;
      roughBytes[p + 1] = rByte;
      roughBytes[p + 2] = rByte;
      roughBytes[p + 3] = 255;
    }
  }

  const map = new THREE.DataTexture(albedoBytes, size, size, THREE.RGBAFormat);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.generateMipmaps = true;
  map.anisotropy = 16;
  map.needsUpdate = true;

  const roughnessMap = new THREE.DataTexture(roughBytes, size, size, THREE.RGBAFormat);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.ClampToEdgeWrapping;
  roughnessMap.minFilter = THREE.LinearMipmapLinearFilter;
  roughnessMap.magFilter = THREE.LinearFilter;
  roughnessMap.generateMipmaps = true;
  roughnessMap.anisotropy = 16;
  roughnessMap.needsUpdate = true;

  const normalMap = buildNormalTextureFromHeight(heightBuf, size, 1.8, THREE.ClampToEdgeWrapping);

  return { map, normalMap, roughnessMap };
}

/**
 * Shared uniform container updated live whenever lighting, thickness, explode,
 * scorch, or AO controls move — zero material recompilation!
 */
export function createSharedWoodUniforms() {
  return {
    uHeightInfo: { value: null },
    uAoMap: { value: null },
    uBakedShadowMap: { value: null },
    uPaletteTex: { value: null },
    uWorldSize: { value: new THREE.Vector2(10, 10) },
    uTexelSize: { value: new THREE.Vector2(1 / 512, 1 / 512) },
    uTotalHeight: { value: 0.8 },
    uLayerThick: { value: 0.1 },
    uKeyLightDir: { value: new THREE.Vector3(0.45, 0.78, 0.42).normalize() },
    uShadowSoftness: { value: 5.8 },
    uAoStrength: { value: 0.96 },
    uScorchStrength: { value: 0.80 },
    uCharIntensity: { value: 0.80 },
    uExplodeAmount: { value: 0.0 },
    uStainBlend: { value: 0.0 },
    uScorchTint: { value: new THREE.Vector3(0.48, 0.27, 0.11) },
    uBounceTint: { value: new THREE.Vector3(0.95, 0.72, 0.44) }
  };
}

/**
 * Create a photorealistic PBR wood top/bottom face material for a single sheet rank.
 * All layers share the same compiled GPU shader program via customProgramCacheKey.
 */
export function createWoodFaceMaterial(woodTexSet, sharedUniforms, layerRank) {
  const mat = new THREE.MeshStandardMaterial({
    map: woodTexSet.map,
    normalMap: woodTexSet.normalMap,
    normalScale: new THREE.Vector2(0.42, 0.42),
    roughnessMap: woodTexSet.roughnessMap,
    roughness: 1.0,
    metalness: 0.0,
    envMapIntensity: 0.92
  });

  // Unique per-layer wood sheet offset, slight natural angle jitter, and subtle tonal variation
  const phi = 0.61803398875;
  const offX = (layerRank * phi * 1.73) % 1.0;
  const offY = (layerRank * phi * 2.91 + 0.31) % 1.0;
  // Subtle +/- 5.5 deg natural sheet angle variation so layers feel individually cut
  const angleRad = (((layerRank * 37) % 11) - 5) * (Math.PI / 180) * 1.1;
  // Subtle +/- 3.5% natural birch plank tone warmth shift per sheet
  const toneShift = 1.0 + (((layerRank * 53) % 9) - 4) * 0.009;
  const warmShift = (((layerRank * 29) % 7) - 3) * 0.007;

  const layerUniforms = {
    uGrainOffset: { value: new THREE.Vector2(offX, offY) },
    uGrainCos: { value: Math.cos(angleRad) },
    uGrainSin: { value: Math.sin(angleRad) },
    uGrainScale: { value: 0.17 },
    uLayerTone: { value: new THREE.Vector3(toneShift + warmShift, toneShift, toneShift - warmShift * 0.7) }
  };

  mat.userData.layerUniforms = layerUniforms;
  mat.customProgramCacheKey = () => 'laser-wood-face-pbr-v1';

  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, sharedUniforms, layerUniforms);

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        uniform vec2 uGrainOffset;
        uniform float uGrainCos;
        uniform float uGrainSin;
        uniform float uGrainScale;
        varying vec2 vArtUv;
        varying vec3 vArtWorldPos;
        varying vec3 vArtWorldNormal;
        `
      )
      .replace(
        '#include <uv_vertex>',
        /* glsl */ `
        #include <uv_vertex>
        vArtUv = uv;
        vec4 artWP4 = modelMatrix * vec4(position, 1.0);
        vArtWorldPos = artWP4.xyz;
        vArtWorldNormal = normalize(mat3(modelMatrix) * normal);
        vec2 woodPos = artWP4.xz * uGrainScale;
        vec2 rotWoodUv = vec2(
          woodPos.x * uGrainCos - woodPos.y * uGrainSin,
          woodPos.x * uGrainSin + woodPos.y * uGrainCos
        ) + uGrainOffset;
        #ifdef USE_MAP
          vMapUv = rotWoodUv;
        #endif
        #ifdef USE_NORMALMAP
          vNormalMapUv = rotWoodUv;
        #endif
        #ifdef USE_ROUGHNESSMAP
          vRoughnessMapUv = rotWoodUv;
        #endif
        `
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        uniform sampler2D uHeightInfo;
        uniform sampler2D uAoMap;
        uniform sampler2D uBakedShadowMap;
        uniform sampler2D uPaletteTex;
        uniform vec2 uWorldSize;
        uniform vec2 uTexelSize;
        uniform float uTotalHeight;
        uniform float uAoStrength;
        uniform float uScorchStrength;
        uniform float uExplodeAmount;
        uniform float uStainBlend;
        uniform vec3 uScorchTint;
        uniform vec3 uBounceTint;
        uniform vec3 uLayerTone;

        varying vec2 vArtUv;
        varying vec3 vArtWorldPos;
        varying vec3 vArtWorldNormal;

        // Jimenez et al. Multi-Bounce Ambient Occlusion for warm wood cavities
        vec3 multiBounceAO(float visibility, vec3 albedo) {
          vec3 a = 2.0404 * albedo - 0.3324;
          vec3 b = -4.7951 * albedo + 0.6417;
          vec3 c = 2.7552 * albedo + 0.6903;
          return max(vec3(visibility), ((visibility * a + b) * visibility + c) * visibility);
        }
        `
      )
      .replace(
        '#include <map_fragment>',
        /* glsl */ `
        #include <map_fragment>
        // Per-layer natural sheet tonal variation
        diffuseColor.rgb *= uLayerTone;

        // Optional wood-stain tint preserving grain luminance
        if (uStainBlend > 0.001) {
          vec3 stainCol = texture2D(uPaletteTex, vArtUv).rgb;
          float woodLum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
          vec3 stainedWood = stainCol * (0.45 + 0.85 * woodLum);
          diffuseColor.rgb = mix(diffuseColor.rgb, stainedWood, uStainBlend);
        }

        // Laser-cut heat-affected scorch halo & crisp dark micro-bevel lip on top faces
        vec4 artHeightInfo = texture2D(uHeightInfo, vArtUv);
        if (vArtWorldNormal.y > 0.5) {
          float cutDist = artHeightInfo.g;   // 0 at laser cut edge, 1 far inside
          float wallBase = artHeightInfo.b;  // 0 at glue seam next to rising layer

          // Subtle organic variation in smoke/scorch width
          float grainVar = 0.82 + 0.36 * fract(sin(dot(vArtWorldPos.xz * 19.3, vec2(12.9898, 78.233))) * 43758.5453);
          float scorchHalo = (1.0 - smoothstep(0.0, 0.52 * grainVar, cutDist)) * uScorchStrength;
          float charredLip = (1.0 - smoothstep(0.0, 0.16, cutDist)) * uScorchStrength;

          // Warm toasted amber halo + crisp dark charred edge line (matches CO2 laser heat zone)
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * uScorchTint * 1.45, scorchHalo * 0.50);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.032, 0.017, 0.009), charredLip * 0.74);

          // Delicate contact glue-line shadow right where upper layer rests on this layer
          float glueSeamShadow = mix(1.0 - 0.38 * uAoStrength, 1.0, smoothstep(0.0, 0.42, wallBase));
          float explodeFade = clamp(uExplodeAmount * 4.5, 0.0, 1.0);
          diffuseColor.rgb *= mix(glueSeamShadow, 1.0, explodeFade);
        }
        `
      )
      .replace(
        '#include <aomap_fragment>',
        /* glsl */ `
        #include <aomap_fragment>
        vec4 aoData = texture2D(uAoMap, vArtUv);
        float explodeFadeAO = clamp(uExplodeAmount * 3.8, 0.0, 1.0);

        // Combine broad 20-dir sky visibility + crisp local micro-cavity visibility with realistic deep-well curve
        float rawVis = mix(aoData.r, aoData.r * (0.36 + 0.64 * aoData.a), 0.78);
        rawVis = pow(clamp(rawVis, 0.0, 1.0), 1.38);
        // Bottom faces get soft table contact occlusion when seated
        if (vArtWorldNormal.y < -0.5) {
          rawVis = mix(0.32, 0.85, explodeFadeAO);
        }
        float effectiveVis = mix(1.0, rawVis, clamp(uAoStrength, 0.0, 1.35) * (1.0 - explodeFadeAO * 0.82));

        // Warm multi-bounce wood radiance inside deep cavities (never muddy grey!)
        vec3 woodBounceColor = clamp(diffuseColor.rgb * uBounceTint * 1.05, 0.04, 0.88);
        vec3 mbAO = multiBounceAO(effectiveVis, woodBounceColor);
        reflectedLight.indirectDiffuse *= mbAO;
        reflectedLight.indirectSpecular *= mix(effectiveVis * effectiveVis, 1.0, 0.08);

        // GPU-baked 28-step softbox heightfield shadow lookup (zero acne, 1 texture fetch!)
        if (vArtWorldNormal.y > 0.5 && explodeFadeAO < 0.99) {
          float hfShadow = texture2D(uBakedShadowMap, vArtUv).r;
          float finalShadow = mix(hfShadow, 1.0, explodeFadeAO);
          reflectedLight.directDiffuse *= mix(0.05, 1.0, finalShadow);
          reflectedLight.directSpecular *= finalShadow;
        }
        `
      );
  };

  return mat;
}

/**
 * Create the CO2 laser-cut charred vertical wall material with 3-ply wood
 * striations, depth-aware canyon ambient occlusion, and layer seam definition.
 */
export function createCharredWallMaterial(charTexSet, sharedUniforms, layerRank) {
  const mat = new THREE.MeshStandardMaterial({
    map: charTexSet.map,
    normalMap: charTexSet.normalMap,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughnessMap: charTexSet.roughnessMap,
    roughness: 1.0,
    metalness: 0.0,
    envMapIntensity: 0.78
  });

  const wallLayerUniforms = {
    uLayerRank: { value: layerRank }
  };

  mat.userData.layerUniforms = wallLayerUniforms;
  mat.customProgramCacheKey = () => 'laser-wood-char-wall-pbr-v1';

  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, sharedUniforms, wallLayerUniforms);

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        varying vec3 vWallWorldPos;
        varying vec3 vWallWorldNormal;
        varying float vWallV;
        `
      )
      .replace(
        '#include <uv_vertex>',
        /* glsl */ `
        #include <uv_vertex>
        vec4 wallWP4 = modelMatrix * vec4(position, 1.0);
        vWallWorldPos = wallWP4.xyz;
        vWallWorldNormal = normalize(mat3(modelMatrix) * normal);
        vWallV = uv.y;
        `
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        uniform sampler2D uHeightInfo;
        uniform sampler2D uAoMap;
        uniform sampler2D uBakedShadowMap;
        uniform vec2 uWorldSize;
        uniform vec2 uTexelSize;
        uniform float uTotalHeight;
        uniform float uAoStrength;
        uniform float uCharIntensity;
        uniform float uExplodeAmount;
        uniform vec3 uBounceTint;

        varying vec3 vWallWorldPos;
        varying vec3 vWallWorldNormal;
        varying float vWallV;
        `
      )
      .replace(
        '#include <map_fragment>',
        /* glsl */ `
        #include <map_fragment>
        // Adjust char darkness from raw uncharred birch saw-cut (0.0) to authentic CO2 espresso-charcoal (0.78) to deep char (1.0)
        vec3 rawBirchEdge = diffuseColor.rgb * vec3(2.25, 2.05, 1.75);
        vec3 deepCharEdge = diffuseColor.rgb * vec3(0.11, 0.075, 0.05);
        diffuseColor.rgb = mix(rawBirchEdge, deepCharEdge, pow(clamp(uCharIntensity, 0.0, 1.0), 0.85));

        // Subtle crisp dark seam at bottom & top edge of each stacked wood sheet
        // so individual stacked sheets read distinctly in tall walls!
        float bottomSeam = smoothstep(0.0, 0.11, vWallV);
        float topSeam = smoothstep(1.0, 0.89, vWallV);
        float plySeam = mix(0.35, 1.0, min(bottomSeam, topSeam));
        diffuseColor.rgb *= plySeam;
        `
      )
      .replace(
        '#include <aomap_fragment>',
        /* glsl */ `
        #include <aomap_fragment>
        float pixelWorld = max(uWorldSize.x * uTexelSize.x, uWorldSize.y * uTexelSize.y);
        vec2 outsideXZ = vWallWorldPos.xz + vWallWorldNormal.xz * (pixelWorld * 1.15);
        vec2 outsideUv = vec2(outsideXZ.x / uWorldSize.x + 0.5, outsideXZ.y / uWorldSize.y + 0.5);

        float canyonVis = 1.0;
        if (outsideUv.x >= 0.0 && outsideUv.x <= 1.0 && outsideUv.y >= 0.0 && outsideUv.y <= 1.0) {
          vec4 aoSample = texture2D(uAoMap, outsideUv);
          float hFloor = texture2D(uHeightInfo, outsideUv).r * uTotalHeight;
          // Higher points on a vertical wall see more sky than points near the canyon floor
          float heightFrac = clamp((vWallWorldPos.y - hFloor) / max(uTotalHeight * 0.55, 0.05), 0.0, 1.0);
          float floorAO = mix(aoSample.r, aoSample.r * (0.5 + 0.5 * aoSample.a), 0.65);
          canyonVis = mix(floorAO * 0.72, mix(floorAO, 1.0, 0.48), heightFrac);
        } else {
          // Outer silhouette wall: subtle bottom tabletop bounce occlusion
          canyonVis = mix(0.68, 1.0, clamp(vWallWorldPos.y / max(uTotalHeight, 0.05), 0.0, 1.0));
        }

        float explodeFadeW = clamp(uExplodeAmount * 3.8, 0.0, 1.0);
        float wallVis = mix(1.0, canyonVis, uAoStrength * (1.0 - explodeFadeW * 0.85));

        reflectedLight.indirectDiffuse *= wallVis * mix(vec3(1.0), uBounceTint * 1.08, (1.0 - wallVis) * 0.55);
        reflectedLight.indirectSpecular *= wallVis;

        if (explodeFadeW < 0.99) {
          float wShadow = 1.0;
          if (outsideUv.x >= 0.0 && outsideUv.x <= 1.0 && outsideUv.y >= 0.0 && outsideUv.y <= 1.0) {
            float floorSh = texture2D(uBakedShadowMap, outsideUv).r;
            float hFloor = texture2D(uHeightInfo, outsideUv).r * uTotalHeight;
            float heightFrac = clamp((vWallWorldPos.y - hFloor) / max(uTotalHeight * 0.45, 0.04), 0.0, 1.0);
            wShadow = mix(floorSh, mix(floorSh, 1.0, 0.55), heightFrac);
          }
          float finalWShadow = mix(wShadow, 1.0, explodeFadeW);
          reflectedLight.directDiffuse *= mix(0.10, 1.0, finalWShadow);
          reflectedLight.directSpecular *= finalWShadow;
        }
        `
      );
  };

  return mat;
}
