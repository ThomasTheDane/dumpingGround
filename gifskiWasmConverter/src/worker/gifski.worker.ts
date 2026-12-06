import initWasm, { GifskiEncoder, gifski_wasm_version } from '../wasm/gifski_wasm.js';
import wasmUrl from '../wasm/gifski_wasm_bg.wasm?url';

export interface InitJobMessage {
  type: 'start';
  jobId: number;
  width: number;
  height: number;
  quality: number;
  motionQuality?: number;
  lossyQuality?: number;
  fast?: boolean;
  extraEffort?: boolean;
  repeat?: number;
}

export interface AddFrameMessage {
  type: 'frame';
  jobId: number;
  frameIndex: number;
  rgba: ArrayBuffer;
  width: number;
  height: number;
  timestampSec: number;
}

export interface FinishJobMessage {
  type: 'finish';
  jobId: number;
}

export interface CancelJobMessage {
  type: 'cancel';
  jobId: number;
}

export type WorkerRequest =
  | InitJobMessage
  | AddFrameMessage
  | FinishJobMessage
  | CancelJobMessage;

export type WorkerResponse =
  | { type: 'ready'; jobId: number; version: string }
  | {
      type: 'frame-ack';
      jobId: number;
      frameIndex: number;
      encodedFrames: number;
      writtenBytes: number;
    }
  | { type: 'done'; jobId: number; gifBuffer: ArrayBuffer; byteLength: number }
  | { type: 'error'; jobId: number; message: string };

let wasmReadyPromise: Promise<void> | null = null;
let activeJobId: number | null = null;
let activeEncoder: GifskiEncoder | null = null;

async function ensureWasmInitialized(): Promise<void> {
  if (!wasmReadyPromise) {
    wasmReadyPromise = initWasm({ module_or_path: wasmUrl }).then(() => undefined);
  }
  await wasmReadyPromise;
}

function disposeActiveEncoder(): void {
  if (activeEncoder) {
    try {
      activeEncoder.free();
    } catch {
      // Encoder was already consumed by finish()
    }
    activeEncoder = null;
  }
  activeJobId = null;
}

function post(response: WorkerResponse, transfer?: Transferable[]): void {
  if (transfer && transfer.length > 0) {
    self.postMessage(response, transfer);
  } else {
    self.postMessage(response);
  }
}

self.addEventListener('message', async (event: MessageEvent<WorkerRequest>) => {
  const msg = event.data;

  try {
    if (msg.type === 'cancel') {
      if (activeJobId === msg.jobId) {
        disposeActiveEncoder();
      }
      return;
    }

    if (msg.type === 'start') {
      disposeActiveEncoder();
      await ensureWasmInitialized();

      activeEncoder = new GifskiEncoder(
        msg.width,
        msg.height,
        msg.quality,
        msg.motionQuality,
        msg.lossyQuality,
        Boolean(msg.fast),
        Boolean(msg.extraEffort),
        msg.repeat ?? -1,
      );
      activeJobId = msg.jobId;

      post({
        type: 'ready',
        jobId: msg.jobId,
        version: gifski_wasm_version(),
      });
      return;
    }

    if (msg.type === 'frame') {
      if (!activeEncoder || activeJobId !== msg.jobId) {
        return;
      }
      const rgba = new Uint8Array(msg.rgba);
      const writtenBytes = activeEncoder.add_frame_rgba(
        rgba,
        msg.width,
        msg.height,
        msg.timestampSec,
      );
      const encodedFrames = activeEncoder.encoded_frames();

      post({
        type: 'frame-ack',
        jobId: msg.jobId,
        frameIndex: msg.frameIndex,
        encodedFrames,
        writtenBytes,
      });
      return;
    }

    if (msg.type === 'finish') {
      if (!activeEncoder || activeJobId !== msg.jobId) {
        return;
      }
      const encoder = activeEncoder;
      // Consuming finish() frees the Rust struct on the WASM side
      activeEncoder = null;
      activeJobId = null;

      const bytes = encoder.finish();
      const copy = new Uint8Array(bytes.byteLength);
      copy.set(bytes);

      post(
        {
          type: 'done',
          jobId: msg.jobId,
          gifBuffer: copy.buffer,
          byteLength: copy.byteLength,
        },
        [copy.buffer],
      );
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (activeJobId === msg.jobId) {
      disposeActiveEncoder();
    }
    post({
      type: 'error',
      jobId: msg.jobId,
      message,
    });
  }
});
