/**
 * Automated verification suite for the VoxGPU WebGPU Neural TTS Chrome Extension.
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  VOICE_CATALOG,
  DTYPE_OPTIONS,
  DEFAULT_SETTINGS,
  sanitizeSettings,
} from '../src/shared/voices.js';
import {
  splitTextIntoSentences,
  encodeWavFromBuffers,
} from '../src/shared/text-chunker.js';
import {
  textToKokoroPhonemes,
  trimAndSmoothWaveform,
  timeStretchPcmWSOLA,
  SAMPLE_RATE,
} from '../src/shared/kokoro-engine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

async function runTests() {
  console.log('1. Verifying Manifest V3 & bundled extension assets...');
  const rootManifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'manifest.json'), 'utf8'));
  const distManifest = JSON.parse(fs.readFileSync(path.join(distDir, 'manifest.json'), 'utf8'));

  assert.equal(rootManifest.manifest_version, 3);
  assert.equal(distManifest.manifest_version, 3);
  assert.ok(rootManifest.permissions.includes('contextMenus'));
  assert.ok(rootManifest.permissions.includes('unlimitedStorage'));
  assert.ok(rootManifest.permissions.includes('offscreen'));

  const requiredDistFiles = [
    'background.js',
    'offscreen.html',
    'offscreen.js',
    'worker.js',
    'popup.html',
    'popup.css',
    'popup.js',
    'content.js',
    'content.css',
    'icons/icon16.png',
    'icons/icon32.png',
    'icons/icon48.png',
    'icons/icon128.png',
    'ort/ort-wasm-simd-threaded.asyncify.mjs',
    'ort/ort-wasm-simd-threaded.asyncify.wasm',
    'ort/ort-wasm-simd-threaded.jsep.mjs',
    'ort/ort-wasm-simd-threaded.jsep.wasm',
  ];

  for (const relPath of requiredDistFiles) {
    const absPath = path.join(distDir, relPath);
    assert.ok(fs.existsSync(absPath), `Missing bundled file: dist/${relPath}`);
    const stat = fs.statSync(absPath);
    assert.ok(stat.size > 0, `Empty bundled file: dist/${relPath}`);
  }

  const popupHtml = fs.readFileSync(path.join(distDir, 'popup.html'), 'utf8');
  assert.ok(popupHtml.includes('id="settings-drawer"'), 'Expected slide-down #settings-drawer in popup.html');
  assert.ok(popupHtml.includes('id="btn-toggle-settings"'), 'Expected #btn-toggle-settings in popup.html');
  assert.ok(popupHtml.includes('id="sentence-queue-list"'), 'Expected #sentence-queue-list in popup.html');
  assert.ok(!popupHtml.includes('id="btn-stop"'), 'Expected separate stop button to be removed and combined with clear button');

  const offscreenJs = fs.readFileSync(path.join(distDir, 'offscreen.js'), 'utf8');
  const workerJs = fs.readFileSync(path.join(distDir, 'worker.js'), 'utf8');
  assert.ok(offscreenJs.includes('type: "module"'), 'Expected ES module Worker initialization in dist/offscreen.js');
  assert.ok(workerJs.includes('WORKER_RESPONSE'), 'Expected WORKER_RESPONSE protocol in dist/worker.js');
  console.log('   ✓ All Manifest V3, ES Module Worker, and simplified Popup UI assets verified.');

  console.log('2. Verifying all 35+ Kokoro-82M speaker style embeddings (.bin)...');
  for (const voiceId of Object.keys(VOICE_CATALOG)) {
    const binPath = path.join(distDir, 'voices', `${voiceId}.bin`);
    assert.ok(fs.existsSync(binPath), `Missing voice binary for ${voiceId}`);
    const stat = fs.statSync(binPath);
    assert.equal(
      stat.size,
      510 * 256 * 4,
      `Unexpected byte size for ${voiceId}.bin: ${stat.size}`
    );
  }
  console.log(`   ✓ All ${Object.keys(VOICE_CATALOG).length} voice style tensors verified (522,240 bytes each).`);

  console.log('3. Verifying allow-list settings sanitization...');
  const sanitized = sanitizeSettings({
    voice: '<script>alert(1)</script>',
    secondaryVoice: 'not_a_voice',
    blendEnabled: 1,
    blendWeight: 99,
    speed: -5,
    volume: 10,
    pauseMs: 5000,
    dtype: 'malicious_dtype',
    device: 'unknown_device',
  });
  assert.equal(sanitized.voice, DEFAULT_SETTINGS.voice);
  assert.equal(sanitized.secondaryVoice, DEFAULT_SETTINGS.secondaryVoice);
  assert.equal(sanitized.blendEnabled, true);
  assert.equal(sanitized.blendWeight, 1.0);
  assert.equal(sanitized.speed, 0.5);
  assert.equal(sanitized.volume, 1.5);
  assert.equal(sanitized.pauseMs, 1000);
  assert.equal(sanitized.dtype, DEFAULT_SETTINGS.dtype);
  assert.equal(sanitized.device, DEFAULT_SETTINGS.device);
  console.log('   ✓ Settings allow-list validation passed.');

  console.log('4. Verifying abbreviation-aware sentence & clause chunker...');
  const sampleArticle =
    'Dr. Smith met Mr. Jones in Washington, D.C. at 3:05 p.m. to discuss WebGPU neural audio! ' +
    'This second sentence is intentionally very long so that the clause splitter divides it cleanly on punctuation boundaries; ' +
    'because Kokoro-82M has a 510-token window, splitting long clauses keeps latency ultra-low and prosody natural, ' +
    'even when reading complex technical articles with multiple subordinate clauses and detailed explanations.';
  const chunks = splitTextIntoSentences(sampleArticle, 180);
  assert.ok(chunks.length >= 3, `Expected >= 3 chunks, got ${chunks.length}`);
  assert.ok(chunks[0].startsWith('Dr. Smith met Mr. Jones'), `Unexpected first chunk: ${chunks[0]}`);
  for (const c of chunks) {
    assert.ok(c.length <= 185, `Chunk exceeded max length: ${c.length}`);
  }
  console.log(`   ✓ Sentence chunker split article into ${chunks.length} balanced chunks.`);

  console.log('5. Verifying eSpeak-NG WASM phonemizer & Kokoro IPA post-processing...');
  const phonemes = await textToKokoroPhonemes(
    'Hello Dr. Smith! This studio-grade Kokoro-82M voice costs $12.50 in the 1990s.',
    'af_heart'
  );
  assert.ok(phonemes.length > 15, `Expected non-empty IPA phonemes, got: ${phonemes}`);
  assert.ok(!phonemes.includes('  '), `Expected no double-spaces in phonemes: "${phonemes}"`);
  console.log(`   ✓ Phonemizer produced clean single-spaced IPA: "${phonemes}"`);

  console.log('6. Verifying waveform silence trimming, micro-fades & WSOLA pitch-preserving speedup...');
  const rawWithSilence = new Float32Array(12000); // 0.5s at 24kHz
  // 2000 samples leading silence, 8000 samples active 220Hz tone, 2000 samples trailing silence
  for (let i = 2000; i < 10000; i++) {
    rawWithSilence[i] = Math.sin((2 * Math.PI * 220 * i) / SAMPLE_RATE) * 0.6;
  }
  const trimmed = trimAndSmoothWaveform(rawWithSilence, SAMPLE_RATE);
  assert.ok(trimmed.length > 8000 && trimmed.length < 9500, `Unexpected trimmed length: ${trimmed.length}`);
  assert.equal(trimmed[0], 0, 'Expected zero-amplitude start after cosine fade-in');

  const stretchedFast = timeStretchPcmWSOLA(trimmed, 1.5, SAMPLE_RATE);
  const stretchedSlow = timeStretchPcmWSOLA(trimmed, 0.75, SAMPLE_RATE);
  assert.ok(
    Math.abs(stretchedFast.length - Math.round(trimmed.length / 1.5)) <= 10,
    `Unexpected 1.5x WSOLA length: ${stretchedFast.length}`
  );
  assert.ok(
    Math.abs(stretchedSlow.length - Math.round(trimmed.length / 0.75)) <= 10,
    `Unexpected 0.75x WSOLA length: ${stretchedSlow.length}`
  );
  for (let i = 0; i < stretchedFast.length; i++) {
    assert.ok(Number.isFinite(stretchedFast[i]), `Non-finite sample at ${i}`);
  }
  console.log(
    `   ✓ Waveform trimmer (${rawWithSilence.length} -> ${trimmed.length} samples) & WSOLA time-stretcher (1.5x -> ${stretchedFast.length}, 0.75x -> ${stretchedSlow.length}) verified.`
  );

  console.log('7. Verifying 24kHz 16-bit PCM WAV encoder...');
  const sineA = new Float32Array(2400); // 0.1s at 24kHz
  const sineB = new Float32Array(2400);
  for (let i = 0; i < 2400; i++) {
    sineA[i] = Math.sin((2 * Math.PI * 440 * i) / SAMPLE_RATE) * 0.5;
    sineB[i] = Math.sin((2 * Math.PI * 880 * i) / SAMPLE_RATE) * 0.5;
  }
  const wavBuffer = encodeWavFromBuffers([sineA, sineB], SAMPLE_RATE, 100);
  const view = new DataView(wavBuffer);
  const riff = String.fromCharCode(view.getUint8(0), view.getUint8(1), view.getUint8(2), view.getUint8(3));
  const wave = String.fromCharCode(view.getUint8(8), view.getUint8(9), view.getUint8(10), view.getUint8(11));
  assert.equal(riff, 'RIFF');
  assert.equal(wave, 'WAVE');
  assert.equal(view.getUint32(24, true), 24000);
  const expectedSamples = 2400 + 2400 + 2400; // 0.1s + 0.1s pause + 0.1s
  assert.equal(wavBuffer.byteLength, 44 + expectedSamples * 2);
  console.log(`   ✓ WAV encoder verified (${wavBuffer.byteLength} bytes, 24kHz 16-bit PCM).`);

  console.log('7. Running static security checks on src/ files...');
  const srcFiles = [
    'src/background.js',
    'src/offscreen.js',
    'src/worker.js',
    'src/popup.js',
    'src/content.js',
    'src/shared/voices.js',
    'src/shared/text-chunker.js',
    'src/shared/kokoro-engine.js',
  ];
  const forbiddenPatterns = [
    /\binnerHTML\b/,
    /\bouterHTML\b/,
    /\binsertAdjacentHTML\b/,
    /\bdocument\.write\b/,
    /\beval\s*\(/,
    /\balert\s*\(/,
    /\bconfirm\s*\(/,
    /\bprompt\s*\(/,
  ];
  for (const rel of srcFiles) {
    const content = fs.readFileSync(path.join(rootDir, rel), 'utf8');
    for (const pat of forbiddenPatterns) {
      assert.ok(!pat.test(content), `Forbidden pattern ${pat} found in ${rel}`);
    }
  }
  console.log('   ✓ Static security check passed (zero unsafe DOM sinks or blocking dialogs).');

  console.log('\nALL VERIFICATION TESTS PASSED!');
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
