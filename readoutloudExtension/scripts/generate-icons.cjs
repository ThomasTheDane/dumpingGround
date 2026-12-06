/**
 * Generates crisp RGBA PNG extension icons (16x16, 32x32, 48x48, 128x128)
 * with an indigo-to-cyan gradient rounded badge and a white neural waveform.
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// Precompute CRC32 table
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcVal = crc32(Buffer.concat([typeBuf, data]));
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crcVal, 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function renderIconPng(size) {
  const rawData = Buffer.alloc(size * (size * 4 + 1));
  const radius = size * 0.22;

  // 5 vertical waveform bars (normalized coordinates)
  const bars = [
    { x: 0.24, halfH: 0.14 },
    { x: 0.37, halfH: 0.27 },
    { x: 0.50, halfH: 0.35 },
    { x: 0.63, halfH: 0.24 },
    { x: 0.76, halfH: 0.15 },
  ];
  const barHalfW = 0.042;

  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    rawData[rowStart] = 0; // Filter type 0 (None)

    for (let x = 0; x < size; x++) {
      const pxOffset = rowStart + 1 + x * 4;
      const cx = x + 0.5;
      const cy = y + 0.5;

      // Signed distance to rounded rectangle
      const qx = Math.abs(cx - size / 2) - (size / 2 - radius);
      const qy = Math.abs(cy - size / 2) - (size / 2 - radius);
      const dist =
        Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) +
        Math.min(Math.max(qx, qy), 0) -
        radius;

      if (dist > 0.6) {
        rawData[pxOffset] = 0;
        rawData[pxOffset + 1] = 0;
        rawData[pxOffset + 2] = 0;
        rawData[pxOffset + 3] = 0;
        continue;
      }

      const alpha = dist > -0.6 ? Math.round(((0.6 - dist) / 1.2) * 255) : 255;
      const t = (x + y) / (2 * size);

      // Gradient from #4f46e5 (79, 70, 229) to #06b6d4 (6, 182, 212)
      let r = Math.round(79 * (1 - t) + 6 * t);
      let g = Math.round(70 * (1 - t) + 182 * t);
      let b = Math.round(229 * (1 - t) + 212 * t);

      // Check if pixel is inside any waveform bar
      const nx = cx / size;
      const ny = cy / size;
      let inBar = false;
      for (const bar of bars) {
        const dx = Math.max(0, Math.abs(nx - bar.x) - barHalfW * 0.25);
        const dy = Math.max(0, Math.abs(ny - 0.5) - bar.halfH);
        const barDist = Math.hypot(dx, dy);
        if (barDist < barHalfW) {
          inBar = true;
          break;
        }
      }

      if (inBar) {
        r = 255;
        g = 255;
        b = 255;
      }

      rawData[pxOffset] = r;
      rawData[pxOffset + 1] = g;
      rawData[pxOffset + 2] = b;
      rawData[pxOffset + 3] = alpha;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idat = zlib.deflateSync(rawData, { level: 9 });
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', idat),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

function generateAllIcons(outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  for (const size of [16, 32, 48, 128]) {
    const png = renderIconPng(size);
    fs.writeFileSync(path.join(outDir, `icon${size}.png`), png);
  }
}

if (require.main === module) {
  const targetDir = path.resolve(__dirname, '../dist/icons');
  generateAllIcons(targetDir);
  console.log('Generated extension icons in', targetDir);
}

module.exports = { generateAllIcons };
