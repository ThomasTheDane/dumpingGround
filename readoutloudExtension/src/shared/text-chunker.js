/**
 * Smart sentence & clause chunker and WAV audio encoder for Kokoro-82M (24kHz).
 * Ensures every chunk stays well within Kokoro's 510-token context window while
 * preserving natural prosodic boundaries and minimizing time-to-first-audio.
 */

const ABBREVIATIONS = new Set([
  'mr', 'mrs', 'ms', 'dr', 'prof', 'sr', 'jr', 'sgt', 'col', 'gen', 'rep',
  'sen', 'gov', 'lt', 'maj', 'capt', 'st', 'mt', 'etc', 'co', 'inc', 'ltd',
  'dept', 'vs', 'fig', 'eq', 'vol', 'no', 'pp', 'ed', 'al', 'e.g', 'i.e',
  'jan', 'feb', 'mar', 'apr', 'jun', 'jul', 'aug', 'sep', 'sept', 'oct',
  'nov', 'dec',
]);

/**
 * Cleans raw text selected from a webpage or pasted into the studio.
 */
export function normalizeInputText(rawText) {
  if (typeof rawText !== 'string') return '';
  return rawText
    .replace(/[\u200B-\u200D\uFEFF\u00AD]/g, '') // Strip zero-width & soft-hyphen chars
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Splits a single long sentence into natural prosodic clauses so no single chunk
 * exceeds maxChars (keeping phoneme token length well below 510 tokens).
 */
function splitLongSentenceIntoClauses(sentence, maxChars = 280) {
  const trimmed = sentence.trim();
  if (!trimmed) return [];
  if (trimmed.length <= maxChars) return [trimmed];

  // First try splitting on semicolons, colons, or em-dashes
  const primaryParts = trimmed.split(/(?<=[;:—–])\s+/);
  if (primaryParts.length > 1) {
    const merged = [];
    let current = '';
    for (const part of primaryParts) {
      if (!current) {
        current = part;
      } else if ((current + ' ' + part).length <= maxChars) {
        current += ' ' + part;
      } else {
        merged.push(...splitLongSentenceIntoClauses(current, maxChars));
        current = part;
      }
    }
    if (current) {
      merged.push(...splitLongSentenceIntoClauses(current, maxChars));
    }
    return merged;
  }

  // Next try splitting on commas near the middle
  const commaParts = trimmed.split(/(?<=,)\s+/);
  if (commaParts.length > 1) {
    const merged = [];
    let current = '';
    for (const part of commaParts) {
      if (!current) {
        current = part;
      } else if ((current + ' ' + part).length <= maxChars) {
        current += ' ' + part;
      } else {
        if (current.length > maxChars) {
          merged.push(...hardSplitByWords(current, maxChars));
        } else {
          merged.push(current);
        }
        current = part;
      }
    }
    if (current) {
      if (current.length > maxChars) {
        merged.push(...hardSplitByWords(current, maxChars));
      } else {
        merged.push(current);
      }
    }
    return merged;
  }

  return hardSplitByWords(trimmed, maxChars);
}

function hardSplitByWords(text, maxChars = 280) {
  const words = text.trim().split(/\s+/);
  const chunks = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word.slice(0, maxChars);
    } else if ((current + ' ' + word).length <= maxChars) {
      current += ' ' + word;
    } else {
      chunks.push(current);
      current = word.slice(0, maxChars);
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

/**
 * Splits arbitrary multi-paragraph text into an ordered array of natural sentence chunks.
 */
export function splitTextIntoSentences(rawText, maxCharsPerChunk = 280) {
  const normalized = normalizeInputText(rawText);
  if (!normalized) return [];

  const paragraphs = normalized
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const finalChunks = [];

  for (const paragraph of paragraphs) {
    let start = 0;
    const len = paragraph.length;

    for (let i = 0; i < len; i++) {
      const ch = paragraph[i];
      const isTerminal = ch === '.' || ch === '!' || ch === '?' || ch === '。' || ch === '！' || ch === '？';
      if (!isTerminal) continue;

      // Consume consecutive terminal punctuation or closing quotes/brackets
      let end = i;
      while (end + 1 < len && '.!?。！？'.includes(paragraph[end + 1])) {
        end++;
      }
      while (end + 1 < len && '"\')]}”’»'.includes(paragraph[end + 1])) {
        end++;
      }

      const isEndOfParagraph = end === len - 1;
      const nextCharIsSpace = end + 1 < len && /\s/.test(paragraph[end + 1]);
      if (!isEndOfParagraph && !nextCharIsSpace) {
        continue;
      }

      // Check if the word immediately before '.' is a known abbreviation or decimal
      if (ch === '.' && !isEndOfParagraph) {
        const beforeSlice = paragraph.slice(start, i);
        const lastTokenMatch = beforeSlice.match(/([A-Za-z.]+|\d+)$/);
        if (lastTokenMatch) {
          const token = lastTokenMatch[1];
          const cleanToken = token.replace(/\.+$/, '').toLowerCase();
          if (ABBREVIATIONS.has(cleanToken)) {
            i = end;
            continue;
          }
          // Single capital initial like "J. R. R."
          if (/^[A-Z]$/.test(token)) {
            i = end;
            continue;
          }
        }
      }

      const candidate = paragraph.slice(start, end + 1).trim();
      if (candidate) {
        finalChunks.push(...splitLongSentenceIntoClauses(candidate, maxCharsPerChunk));
      }
      start = end + 1;
      i = end;
    }

    if (start < len) {
      const remainder = paragraph.slice(start).trim();
      if (remainder) {
        finalChunks.push(...splitLongSentenceIntoClauses(remainder, maxCharsPerChunk));
      }
    }
  }

  return finalChunks;
}

/**
 * Encodes one or more Float32Array mono audio buffers into a standard 16-bit PCM WAV ArrayBuffer.
 */
export function encodeWavFromBuffers(float32Buffers, sampleRate = 24000, pauseMs = 180) {
  const validBuffers = (float32Buffers || []).filter(
    (b) => b && typeof b.length === 'number' && b.length > 0
  );
  const pauseSamples = Math.max(0, Math.round((sampleRate * pauseMs) / 1000));

  let totalSamples = 0;
  for (let i = 0; i < validBuffers.length; i++) {
    totalSamples += validBuffers[i].length;
    if (i < validBuffers.length - 1) {
      totalSamples += pauseSamples;
    }
  }

  const numChannels = 1;
  const bitsPerSample = 16;
  const bytesPerSample = bitsPerSample / 8;
  const dataByteLength = totalSamples * numChannels * bytesPerSample;
  const buffer = new ArrayBuffer(44 + dataByteLength);
  const view = new DataView(buffer);

  const writeAscii = (offset, str) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  // RIFF identifier
  writeAscii(0, 'RIFF');
  view.setUint32(4, 36 + dataByteLength, true);
  writeAscii(8, 'WAVE');

  // fmt subchunk
  writeAscii(12, 'fmt ');
  view.setUint32(16, 16, true); // Subchunk1Size (16 for PCM)
  view.setUint16(20, 1, true); // AudioFormat (1 = Linear PCM)
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * bytesPerSample, true); // ByteRate
  view.setUint16(32, numChannels * bytesPerSample, true); // BlockAlign
  view.setUint16(34, bitsPerSample, true);

  // data subchunk
  writeAscii(36, 'data');
  view.setUint32(40, dataByteLength, true);

  let byteOffset = 44;
  for (let bIdx = 0; bIdx < validBuffers.length; bIdx++) {
    const samples = validBuffers[bIdx];
    for (let i = 0; i < samples.length; i++) {
      const raw = samples[i];
      const safeSample = Number.isFinite(raw) ? Math.max(-1, Math.min(1, raw)) : 0;
      const int16 = safeSample < 0 ? safeSample * 0x8000 : safeSample * 0x7fff;
      view.setInt16(byteOffset, int16, true);
      byteOffset += 2;
    }
    if (bIdx < validBuffers.length - 1 && pauseSamples > 0) {
      byteOffset += pauseSamples * 2; // ArrayBuffer is zero-initialized (silence)
    }
  }

  return buffer;
}
