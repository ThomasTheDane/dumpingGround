import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ASSETS_DIR = path.resolve(__dirname, '..', 'public', 'assets');

const TEXTURE_WIDTH = 1024;
const TEXTURE_HEIGHT = 1024;

const SHADER_TIERS = Object.freeze([
  {
    id: 'standard',
    label: 'Standard',
    filename: 'shader-standard.frag.glsl',
    targetBytes: 512 * 1024,
    stages: 32,
    description: '512 KB payload · 32 unrolled WebGL2 stages'
  },
  {
    id: 'large',
    label: 'Large',
    filename: 'shader-large.frag.glsl',
    targetBytes: 1536 * 1024,
    stages: 96,
    description: '1.5 MB payload · 96 unrolled WebGL2 stages'
  },
  {
    id: 'massive',
    label: 'Massive',
    filename: 'shader-massive.frag.glsl',
    targetBytes: 3072 * 1024,
    stages: 160,
    description: '3.0 MB payload · 160 unrolled WebGL2 stages'
  }
]);

// Deterministic non-cryptographic PRNG (mulberry32) used solely for reproducible
// procedural texture pixels and incompressible GLSL comment payload generation.
function createRng(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Precompute standard IEEE 802.3 CRC-32 lookup table for PNG chunk integrity.
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n += 1) {
  let c = n;
  for (let k = 0; k < 8; k += 1) {
    c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC_TABLE[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makePngChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, crcInput, crcBuf]);
}

function clampByte(v) {
  if (v <= 0) return 0;
  if (v >= 255) return 255;
  return v | 0;
}

/**
 * Generates a synthetic 1024x1024 RGB PNG optical calibration texture featuring
 * layered thin-film wave interference, radial reticles, harmonic grid lines,
 * and subtle deterministic micro-grain so the compressed PNG stays ~1.5 MB.
 */
function buildProceduralTexturePng() {
  const width = TEXTURE_WIDTH;
  const height = TEXTURE_HEIGHT;
  const stride = 1 + width * 3; // 1 PNG filter byte + RGB per pixel
  const raw = Buffer.alloc(stride * height);

  for (let y = 0; y < height; y += 1) {
    const rowOffset = y * stride;
    raw[rowOffset] = 0; // Filter type 0 (None)
    const v = y / (height - 1);
    const ny = (v - 0.5) * 2.0;

    for (let x = 0; x < width; x += 1) {
      const u = x / (width - 1);
      const nx = (u - 0.5) * 2.0;
      const r = Math.hypot(nx, ny);
      const angle = Math.atan2(ny, nx);

      // Multi-frequency interference field
      const waveA = Math.sin(nx * 14.0 + Math.cos(ny * 11.0) * 1.4);
      const waveB = Math.cos(ny * 16.0 - Math.sin(nx * 9.0) * 1.6);
      const spiral = Math.sin(r * 28.0 - angle * 5.0 + waveA * 0.9);
      const caustic = Math.sin((nx * nx - ny * ny) * 10.0 + spiral * 1.1);

      // Subtle calibration lattice & polar rings
      const gridX = Math.abs(((u * 16.0) % 1.0) - 0.5);
      const gridY = Math.abs(((v * 16.0) % 1.0) - 0.5);
      const gridLine = gridX > 0.486 || gridY > 0.486 ? 1.0 : 0.0;

      const ringDist = Math.abs(((r * 6.0) % 1.0) - 0.5);
      const ringLine = r < 0.94 && ringDist > 0.484 ? 1.0 : 0.0;

      const axisLine =
        (Math.abs(nx) < 0.0028 || Math.abs(ny) < 0.0028) && r < 0.96 ? 1.0 : 0.0;

      const phase = 0.5 * spiral + 0.3 * caustic + 0.2 * (waveA * waveB);
      const vignette = Math.max(0.22, 1.0 - 0.52 * r * r);

      // Iridescent palette: Prussian slate, cyan-teal, warm gold, pearl
      let red = (0.14 + 0.46 * (0.5 + 0.5 * Math.sin(phase * 3.1 + 0.2))) * vignette;
      let green = (0.28 + 0.50 * (0.5 + 0.5 * Math.sin(phase * 3.1 + 2.15))) * vignette;
      let blue = (0.42 + 0.48 * (0.5 + 0.5 * Math.sin(phase * 3.1 + 4.05))) * vignette;

      // Accent harmonic crests
      const crest = Math.pow(Math.max(0.0, spiral * 0.5 + 0.5), 4.0) * 0.32 * vignette;
      red += crest * 1.15;
      green += crest * 0.92;
      blue += crest * 0.55;

      // Overlay crisp calibration markings
      const mark = Math.max(gridLine * 0.24, ringLine * 0.58, axisLine * 0.48);
      red = red * (1.0 - mark) + 0.96 * mark;
      green = green * (1.0 - mark) + 0.94 * mark;
      blue = blue * (1.0 - mark) + 0.88 * mark;

      // Subtle deterministic micro-dither (smooth optical grain, keeps 1024x1024 PNG ~1 MB)
      const cellHash = Math.sin(((x >> 1) * 12.9898 + (y >> 1) * 78.233)) * 43758.5453;
      const dither = (cellHash - Math.floor(cellHash) - 0.5) * 6.0;
      const micro = ((x + y) & 1) === 0 ? 1.5 : -1.5;

      const px = rowOffset + 1 + x * 3;
      raw[px] = clampByte(red * 255.0 + dither + micro);
      raw[px + 1] = clampByte(green * 255.0 + dither - micro * 0.5);
      raw[px + 2] = clampByte(blue * 255.0 + dither * 0.8);
    }
  }

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // Bit depth: 8
  ihdr[9] = 2; // Color type: RGB (Truecolor)
  ihdr[10] = 0; // Compression: deflate
  ihdr[11] = 0; // Filter: adaptive
  ihdr[12] = 0; // Interlace: none

  const compressed = zlib.deflateSync(raw, { level: 6 });
  return Buffer.concat([
    signature,
    makePngChunk('IHDR', ihdr),
    makePngChunk('IDAT', compressed),
    makePngChunk('IEND', Buffer.alloc(0))
  ]);
}

function fmt(num) {
  const fixed = num.toFixed(6);
  return fixed.includes('.') ? fixed : `${fixed}.0`;
}

/**
 * Generates a valid, heavy GLSL ES 3.00 fragment shader with `stages` unrolled
 * helper functions (to exercise GPU compiler + OS shader binary cache) and
 * deterministic incompressible comment padding to hit `targetBytes` exactly.
 */
function buildHeavyFragmentShader(tier) {
  const rng = createRng(0x1337c0de ^ (tier.stages * 7919));
  const lines = [];

  lines.push('#version 300 es');
  lines.push('precision highp float;');
  lines.push('');
  lines.push(`// Shader Cache Lab — Synthetic Benchmark Fragment Shader (${tier.label})`);
  lines.push(`// Target payload: ${tier.targetBytes} bytes · Unrolled stages: ${tier.stages}`);
  lines.push('// VARIANT_SALT is substituted with a validated integer (1..99999) to vary');
  lines.push('// both the HTTP URL cache key and the browser/OS GPU shader binary cache key.');
  lines.push('const float VARIANT_SALT = 1.0;');
  lines.push('');
  lines.push('uniform sampler2D u_tex;');
  lines.push('uniform float u_time;');
  lines.push('uniform int u_mode; // 0 = full shaded specimen, 1 = raw texture view');
  lines.push('');
  lines.push('in vec2 v_uv;');
  lines.push('out vec4 fragColor;');
  lines.push('');
  lines.push('mat2 rot2d(float a) {');
  lines.push('  float s = sin(a);');
  lines.push('  float c = cos(a);');
  lines.push('  return mat2(c, -s, s, c);');
  lines.push('}');
  lines.push('');
  lines.push('vec3 hashWave(vec2 p, vec3 k, float phase) {');
  lines.push('  vec2 q = rot2d(phase) * p;');
  lines.push('  float a = sin(q.x * k.x + cos(q.y * k.y + phase));');
  lines.push('  float b = cos(q.y * k.z - sin(q.x * k.x - phase * 0.7));');
  lines.push('  float c = sin((q.x + q.y) * (k.y * 0.5) + a * b);');
  lines.push('  return vec3(a, b, c);');
  lines.push('}');
  lines.push('');

  for (let i = 0; i < tier.stages; i += 1) {
    const idx = String(i).padStart(3, '0');
    const kx = 2.5 + rng() * 14.0;
    const ky = 2.5 + rng() * 14.0;
    const kz = 2.5 + rng() * 14.0;
    const ang = (rng() - 0.5) * 6.283185;
    const freq = 0.8 + rng() * 5.2;
    const amp = 0.004 + rng() * 0.018;
    const ox = (rng() - 0.5) * 0.6;
    const oy = (rng() - 0.5) * 0.6;
    const wr = 0.25 + rng() * 0.75;
    const wg = 0.25 + rng() * 0.75;
    const wb = 0.25 + rng() * 0.75;
    const saltMix = 0.015 + rng() * 0.085;
    const doTextureTap = i % 2 === 0;

    lines.push(`vec4 stage_${idx}(vec2 uv, vec4 acc, float saltPhase, float t) {`);
    lines.push(`  vec2 centered = uv - vec2(0.5, 0.5) + vec2(${fmt(ox)}, ${fmt(oy)}) * 0.15;`);
    lines.push(`  float angle = ${fmt(ang)} + saltPhase * ${fmt(saltMix)} + t * ${fmt((rng() - 0.5) * 0.12)};`);
    lines.push(`  vec2 warped = rot2d(angle) * centered;`);
    lines.push(`  vec3 hw = hashWave(warped * ${fmt(freq)}, vec3(${fmt(kx)}, ${fmt(ky)}, ${fmt(kz)}), saltPhase + acc.w * 0.25);`);
    lines.push(`  float fold = atan(hw.y + acc.x * 0.1, abs(hw.x) + 0.35);`);
    lines.push(`  float ridge = sqrt(abs(hw.z * fold) + 0.0004);`);
    if (doTextureTap) {
      lines.push(`  vec2 tapUv = fract(uv + vec2(hw.x, hw.y) * ${fmt(amp)} + vec2(acc.r - acc.b, acc.g - 0.5) * 0.006);`);
      lines.push('  vec3 texTap = texture(u_tex, tapUv).rgb;');
      lines.push(`  vec3 contrib = mix(texTap, abs(hw), 0.35) * vec3(${fmt(wr)}, ${fmt(wg)}, ${fmt(wb)});`);
    } else {
      lines.push(`  vec3 contrib = (0.5 + 0.5 * sin(hw * 2.4 + vec3(${fmt(wr)}, ${fmt(wg)}, ${fmt(wb)}) * fold)) * 0.85;`);
    }
    lines.push(`  float nextPhase = fract(acc.w + ridge * 0.1731 + dot(contrib, vec3(0.07, 0.11, 0.05)));`);
    lines.push('  return vec4(acc.rgb + contrib, nextPhase);');
    lines.push('}');
    lines.push('');
  }

  lines.push('void main() {');
  lines.push('  vec3 baseTex = texture(u_tex, v_uv).rgb;');
  lines.push('  if (u_mode == 1) {');
  lines.push('    fragColor = vec4(baseTex, 1.0);');
  lines.push('    return;');
  lines.push('  }');
  lines.push('');
  lines.push('  float saltPhase = fract(VARIANT_SALT * 0.61803398875) * 6.28318530718;');
  lines.push('  vec4 acc = vec4(baseTex * 0.5, fract(saltPhase * 0.15915494));');
  lines.push('  vec2 p = v_uv;');
  for (let i = 0; i < tier.stages; i += 1) {
    const idx = String(i).padStart(3, '0');
    lines.push(`  acc = stage_${idx}(p, acc, saltPhase, u_time);`);
    lines.push(`  p = fract(p + vec2(sin(acc.w * 6.28318), cos(acc.w * 6.28318)) * 0.00045);`);
  }
  lines.push('');
  lines.push(`  vec3 avgField = acc.rgb / ${fmt(tier.stages * 0.58)};`);
  lines.push('  vec2 refractUv = clamp(v_uv + (avgField.rg - vec2(0.5)) * 0.032, 0.001, 0.999);');
  lines.push('  vec3 refracted = texture(u_tex, refractUv).rgb;');
  lines.push('  float shimmer = 0.5 + 0.5 * sin(acc.w * 12.56637 + saltPhase + u_time * 0.8);');
  lines.push('  vec3 tint = vec3(');
  lines.push('    0.5 + 0.5 * sin(saltPhase + 0.0),');
  lines.push('    0.5 + 0.5 * sin(saltPhase + 2.094395),');
  lines.push('    0.5 + 0.5 * sin(saltPhase + 4.188790)');
  lines.push('  );');
  lines.push('  vec3 color = mix(refracted, avgField * 0.95, 0.42);');
  lines.push('  color = mix(color, color * (0.78 + 0.44 * tint), 0.22);');
  lines.push('  color += shimmer * 0.055 * (0.4 + 0.6 * tint);');
  lines.push('  // Subtle radial vignette and tone shaping');
  lines.push('  float dist = length(v_uv - vec2(0.5));');
  lines.push('  color *= smoothstep(0.92, 0.22, dist) * 0.35 + 0.65;');
  lines.push('  color = clamp(color, 0.0, 1.0);');
  lines.push('  fragColor = vec4(color, 1.0);');
  lines.push('}');
  lines.push('');
  lines.push('// --- Deterministic High-Entropy Network Payload Padding ---');
  lines.push('// Preserves realistic over-the-wire shader transfer size even across gzip-enabled hosts.');

  const coreSource = `${lines.join('\n')}\n`;
  const coreBytes = Buffer.byteLength(coreSource, 'utf8');
  if (coreBytes >= tier.targetBytes) {
    return { source: coreSource, codeBytes: coreBytes };
  }

  // Deterministic pseudo-random base62 characters to resist trivial gzip collapse.
  const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  const remaining = tier.targetBytes - coreBytes;
  const padChunks = [];
  let written = 0;
  let lineNo = 0;

  while (written < remaining) {
    const left = remaining - written;
    if (left <= 4) {
      padChunks.push(`${'/'.repeat(Math.max(0, left - 1))}\n`.slice(0, left));
      written += left;
      break;
    }
    const prefix = `// P${String(lineNo).padStart(5, '0')} `;
    const maxLineLen = Math.min(128, left);
    if (maxLineLen <= prefix.length + 1) {
      padChunks.push(`// ${'x'.repeat(maxLineLen - 4)}\n`);
      written += maxLineLen;
      break;
    }
    const payloadLen = maxLineLen - prefix.length - 1;
    let body = '';
    for (let j = 0; j < payloadLen; j += 1) {
      body += alphabet[(rng() * alphabet.length) | 0];
    }
    const line = `${prefix}${body}\n`;
    padChunks.push(line);
    written += line.length;
    lineNo += 1;
  }

  return { source: coreSource + padChunks.join(''), codeBytes: coreBytes };
}

function sha256Hex(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

async function main() {
  await fs.mkdir(ASSETS_DIR, { recursive: true });

  console.log('Generating procedural specimen texture (1024x1024 PNG)...');
  const pngBuffer = buildProceduralTexturePng();
  const texturePath = path.join(ASSETS_DIR, 'specimen-texture.png');
  await fs.writeFile(texturePath, pngBuffer);
  console.log(`  -> specimen-texture.png: ${(pngBuffer.byteLength / 1024).toFixed(1)} KB`);

  const tiersManifest = [];
  for (const tier of SHADER_TIERS) {
    console.log(`Generating ${tier.filename} (${tier.stages} unrolled stages)...`);
    const { source, codeBytes } = buildHeavyFragmentShader(tier);
    const shaderBuffer = Buffer.from(source, 'utf8');
    const shaderPath = path.join(ASSETS_DIR, tier.filename);
    await fs.writeFile(shaderPath, shaderBuffer);
    const gzipSize = zlib.gzipSync(shaderBuffer, { level: 6 }).byteLength;
    console.log(
      `  -> ${tier.filename}: ${(shaderBuffer.byteLength / 1024).toFixed(1)} KB raw ` +
        `(${(codeBytes / 1024).toFixed(1)} KB GLSL code, ${(gzipSize / 1024).toFixed(1)} KB gzipped)`
    );

    tiersManifest.push({
      id: tier.id,
      label: tier.label,
      filename: tier.filename,
      bytes: shaderBuffer.byteLength,
      codeBytes,
      gzipBytes: gzipSize,
      stages: tier.stages,
      description: tier.description,
      sha256: sha256Hex(shaderBuffer)
    });
  }

  const manifest = {
    generatedBy: 'scripts/generate-assets.mjs',
    texture: {
      filename: 'specimen-texture.png',
      width: TEXTURE_WIDTH,
      height: TEXTURE_HEIGHT,
      bytes: pngBuffer.byteLength,
      sha256: sha256Hex(pngBuffer)
    },
    tiers: tiersManifest
  };

  await fs.writeFile(
    path.join(ASSETS_DIR, 'manifest.json'),
    `${JSON.stringify(manifest, null, 2)}\n`,
    'utf8'
  );
  console.log('  -> manifest.json updated.');
}

main().catch((err) => {
  console.error('Asset generation failed:', err instanceof Error ? err.message : String(err));
  process.exitCode = 1;
});
