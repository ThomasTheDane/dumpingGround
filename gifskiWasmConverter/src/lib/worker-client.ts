import type { WorkerRequest, WorkerResponse } from '../worker/gifski.worker';

export interface EncodeSessionOptions {
  width: number;
  height: number;
  quality: number;
  motionQuality?: number;
  lossyQuality?: number;
  fast?: boolean;
  extraEffort?: boolean;
  repeat?: number;
}

export interface FrameAck {
  frameIndex: number;
  encodedFrames: number;
  writtenBytes: number;
}

/**
 * Typed client managing a dedicated Gifski WASM Web Worker with clean cancellation
 * and backpressured frame streaming.
 */
export class GifskiWorkerClient {
  private worker: Worker;
  private nextJobId = 1;
  private activeJobId: number | null = null;
  private pendingAck: ((ack: FrameAck) => void) | null = null;
  private pendingDone: ((bytes: Uint8Array) => void) | null = null;
  private pendingReady: ((version: string) => void) | null = null;
  private pendingReject: ((err: Error) => void) | null = null;

  constructor() {
    this.worker = new Worker(new URL('../worker/gifski.worker.ts', import.meta.url), {
      type: 'module',
    });
    this.worker.addEventListener('message', this.handleMessage);
    this.worker.addEventListener('error', this.handleWorkerError);
  }

  private handleMessage = (event: MessageEvent<WorkerResponse>): void => {
    const msg = event.data;
    if (msg.jobId !== this.activeJobId) {
      return;
    }

    switch (msg.type) {
      case 'ready': {
        const cb = this.pendingReady;
        this.pendingReady = null;
        cb?.(msg.version);
        break;
      }
      case 'frame-ack': {
        const cb = this.pendingAck;
        this.pendingAck = null;
        cb?.({
          frameIndex: msg.frameIndex,
          encodedFrames: msg.encodedFrames,
          writtenBytes: msg.writtenBytes,
        });
        break;
      }
      case 'done': {
        const cb = this.pendingDone;
        this.clearPending();
        this.activeJobId = null;
        cb?.(new Uint8Array(msg.gifBuffer));
        break;
      }
      case 'error': {
        const reject = this.pendingReject;
        this.clearPending();
        this.activeJobId = null;
        reject?.(new Error(msg.message));
        break;
      }
    }
  };

  private handleWorkerError = (event: ErrorEvent): void => {
    const reject = this.pendingReject;
    this.clearPending();
    this.activeJobId = null;
    reject?.(new Error(event.message || 'WebAssembly encoder worker error'));
  };

  private clearPending(): void {
    this.pendingReady = null;
    this.pendingAck = null;
    this.pendingDone = null;
    this.pendingReject = null;
  }

  private post(message: WorkerRequest, transfer?: Transferable[]): void {
    if (transfer && transfer.length > 0) {
      this.worker.postMessage(message, transfer);
    } else {
      this.worker.postMessage(message);
    }
  }

  async start(options: EncodeSessionOptions): Promise<string> {
    this.cancel();
    const jobId = this.nextJobId++;
    this.activeJobId = jobId;

    return new Promise<string>((resolve, reject) => {
      this.pendingReady = resolve;
      this.pendingReject = reject;
      this.post({
        type: 'start',
        jobId,
        width: options.width,
        height: options.height,
        quality: options.quality,
        motionQuality: options.motionQuality,
        lossyQuality: options.lossyQuality,
        fast: options.fast,
        extraEffort: options.extraEffort,
        repeat: options.repeat ?? -1,
      });
    });
  }

  async addFrame(
    frameIndex: number,
    rgbaBuffer: ArrayBuffer,
    width: number,
    height: number,
    timestampSec: number,
  ): Promise<FrameAck> {
    const jobId = this.activeJobId;
    if (jobId === null) {
      throw new Error('No active encoding session');
    }

    return new Promise<FrameAck>((resolve, reject) => {
      this.pendingAck = resolve;
      this.pendingReject = reject;
      this.post(
        {
          type: 'frame',
          jobId,
          frameIndex,
          rgba: rgbaBuffer,
          width,
          height,
          timestampSec,
        },
        [rgbaBuffer],
      );
    });
  }

  async finish(): Promise<Uint8Array> {
    const jobId = this.activeJobId;
    if (jobId === null) {
      throw new Error('No active encoding session');
    }

    return new Promise<Uint8Array>((resolve, reject) => {
      this.pendingDone = resolve;
      this.pendingReject = reject;
      this.post({
        type: 'finish',
        jobId,
      });
    });
  }

  cancel(): void {
    if (this.activeJobId !== null) {
      const jobId = this.activeJobId;
      this.activeJobId = null;
      const reject = this.pendingReject;
      this.clearPending();
      this.post({ type: 'cancel', jobId });
      reject?.(new DOMException('Operation aborted', 'AbortError'));
    }
  }

  terminate(): void {
    this.cancel();
    this.worker.terminate();
  }
}
