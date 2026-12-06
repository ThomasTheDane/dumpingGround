/**
 * Procedural Web Audio foley engine for tactile paper tearing,
 * perforation ticks, portal transitions, puzzle piece clacks, and celebration chimes.
 */
export class SoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted = false;
  private lastTickTime = 0;
  private lastRustleTime = 0;
  private lastFootstepTime = 0;
  private footstepParity = false;

  // Ambient Fiji jungle audio bed nodes
  private jungleActive = false;
  private jungleMasterGain: GainNode | null = null;
  private jungleNodes: AudioNode[] = [];
  private birdTimerId: number | null = null;

  public unlock(): void {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.createNoiseBuffer();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().then(() => {
        if (this.jungleActive && !this.jungleMasterGain) {
          this.startJungleAmbience();
        }
      }).catch(() => {
        // Ignore autoplay rejection until next gesture
      });
    } else if (this.jungleActive && !this.jungleMasterGain) {
      this.startJungleAmbience();
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.jungleMasterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.jungleMasterGain.gain.cancelScheduledValues(now);
      this.jungleMasterGain.gain.setTargetAtTime(this.muted ? 0.0001 : 0.9, now, 0.14);
    }
    return this.muted;
  }

  private createNoiseBuffer(): void {
    if (!this.ctx) return;
    const length = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      // Slight pink-ish weighting mixed with crisp white for natural paper fiber texture
      last = (last + 0.08 * white) / 1.08;
      data[i] = white * 0.65 + last * 1.4;
    }
    this.noiseBuffer = buffer;
  }

  private ready(): AudioContext | null {
    if (this.muted) return null;
    if (!this.ctx || !this.noiseBuffer || this.ctx.state !== 'running') return null;
    return this.ctx;
  }

  /** Crisp tiny snap of a single cardstock perforation bridge breaking */
  public playPerforationSnap(intensity = 0.7): void {
    const ctx = this.ready();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime;
    if (now - this.lastTickTime < 0.022) return;
    this.lastTickTime = now;

    const clamped = Math.max(0.2, Math.min(1.2, intensity));

    // Short filtered noise burst (fiber tear crackle)
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const offset = Math.random() * 1.4;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(1600 + Math.random() * 1900, now);
    bandpass.frequency.exponentialRampToValueAtTime(900 + Math.random() * 500, now + 0.045);
    bandpass.Q.setValueAtTime(1.8 + Math.random() * 1.4, now);

    const highpass = ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.setValueAtTime(650, now);

    const gain = ctx.createGain();
    const peak = 0.24 * clamped;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032 + Math.random() * 0.024);

    src.connect(highpass);
    highpass.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(ctx.destination);

    src.start(now, offset, 0.07);

    // Subtle cardboard thump body
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240 + Math.random() * 110, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.022);
    const oscGain = ctx.createGain();
    oscGain.gain.setValueAtTime(0.055 * clamped, now);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);
    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.028);
  }

  /** Continuous paper bend / tearing rustle driven by drag velocity */
  public playPaperRustle(speed: number): void {
    const ctx = this.ready();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime;
    if (now - this.lastRustleTime < 0.055) return;
    this.lastRustleTime = now;

    const strength = Math.min(1, Math.max(0.08, speed));
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(950 + strength * 1700 + Math.random() * 450, now);
    filter.Q.setValueAtTime(1.1, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.08 * strength, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now, Math.random() * 1.5, 0.11);
  }

  /** Clean final rip & cardstock crease fold open */
  public playFlapCompleteRip(): void {
    const ctx = this.ready();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime;
    // Rapid cascade of 4 tearing snaps
    for (let i = 0; i < 4; i++) {
      const t = now + i * 0.028;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1400 + i * 420, t);
      bp.Q.setValueAtTime(1.5, t);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.18 * (1 - i * 0.12), t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);

      src.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      src.start(t, Math.random() * 1.2, 0.08);
    }

    // Soft shimmer chime hinting the portal opened
    const freqs = [523.25, 659.25, 783.99];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + 0.08 + idx * 0.045);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now + 0.08 + idx * 0.045);
      g.gain.linearRampToValueAtTime(0.045, now + 0.13 + idx * 0.045);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.95 + idx * 0.08);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + 0.08 + idx * 0.045);
      osc.stop(now + 1.15);
    });
  }

  /** Soft subtle corner lift flutter when hovering a flap */
  public playCornerHover(): void {
    const ctx = this.ready();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1250, now);
    bp.Q.setValueAtTime(2.0, now);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.032, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
    src.connect(bp);
    bp.connect(g);
    g.connect(ctx.destination);
    src.start(now, Math.random() * 1.2, 0.07);
  }

  /** Warm rushing whoosh while flying through a portal */
  public playPortalWhoosh(entering = true): void {
    const ctx = this.ready();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const lp = ctx.createBiquadFilter();
    lp.type = 'bandpass';
    lp.Q.setValueAtTime(0.85, now);
    if (entering) {
      lp.frequency.setValueAtTime(220, now);
      lp.frequency.exponentialRampToValueAtTime(1450, now + 0.55);
      lp.frequency.exponentialRampToValueAtTime(340, now + 1.15);
    } else {
      lp.frequency.setValueAtTime(1100, now);
      lp.frequency.exponentialRampToValueAtTime(260, now + 0.85);
    }

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.32);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    src.connect(lp);
    lp.connect(g);
    g.connect(ctx.destination);
    src.start(now, 0.1, 1.25);

    // Warm resonant drone sweep
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(entering ? 146.83 : 293.66, now);
    osc.frequency.exponentialRampToValueAtTime(entering ? 293.66 : 164.81, now + 0.85);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.0001, now);
    og.gain.linearRampToValueAtTime(0.065, now + 0.25);
    og.gain.exponentialRampToValueAtTime(0.0001, now + 1.05);
    osc.connect(og);
    og.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.1);
  }

  /** Light tactile tap when picking up a 3D puzzle piece */
  public playPiecePickup(): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.045);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.06, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  /** Subtle click when rotating a puzzle piece */
  public playPieceRotate(): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.028);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.035, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  /** Satisfying wooden/acrylic interlocking clack + subtle harmonic note when a piece snaps */
  public playPieceSnap(progressRatio: number): void {
    const ctx = this.ready();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime;

    // Tactile click transient
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2200, now);
    bp.Q.setValueAtTime(2.2, now);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.18, now);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
    src.connect(bp);
    bp.connect(ng);
    ng.connect(ctx.destination);
    src.start(now, Math.random() * 1.2, 0.05);

    // Warm hollow body thud
    const body = ctx.createOscillator();
    body.type = 'triangle';
    body.frequency.setValueAtTime(195, now);
    body.frequency.exponentialRampToValueAtTime(92, now + 0.065);
    const bg = ctx.createGain();
    bg.gain.setValueAtTime(0.14, now);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
    body.connect(bg);
    bg.connect(ctx.destination);
    body.start(now);
    body.stop(now + 0.08);

    // Pentatonic marimba-like reward sparkle climbing subtly as puzzle nears completion
    const scale = [392.0, 440.0, 493.88, 587.33, 659.25, 783.99, 880.0];
    const note = scale[Math.min(scale.length - 1, Math.floor(progressRatio * scale.length))];
    const tone = ctx.createOscillator();
    tone.type = 'sine';
    tone.frequency.setValueAtTime(note, now + 0.015);
    const tg = ctx.createGain();
    tg.gain.setValueAtTime(0.0001, now + 0.015);
    tg.gain.linearRampToValueAtTime(0.06, now + 0.025);
    tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
    tone.connect(tg);
    tg.connect(ctx.destination);
    tone.start(now + 0.015);
    tone.stop(now + 0.38);
  }

  /** Soft return drop onto wooden table */
  public playPieceReturn(): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(118, now + 0.06);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.05, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  /** Warm triumphant arpeggiated chord when the flame puzzle is completed */
  public playPuzzleComplete(): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Warm D major 9 chord
    const notes = [293.66, 369.99, 440.0, 554.37, 587.33, 659.25, 880.0];
    notes.forEach((freq, i) => {
      const start = now + i * 0.095;
      const osc = ctx.createOscillator();
      osc.type = i < 2 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, start);

      const over = ctx.createOscillator();
      over.type = 'sine';
      over.frequency.setValueAtTime(freq * 2, start);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(0.075, start + 0.045);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 2.4);

      const og = ctx.createGain();
      og.gain.setValueAtTime(0.0001, start);
      og.gain.linearRampToValueAtTime(0.018, start + 0.04);
      og.gain.exponentialRampToValueAtTime(0.0001, start + 1.2);

      osc.connect(g);
      g.connect(ctx.destination);
      over.connect(og);
      og.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + 2.5);
      over.start(start);
      over.stop(start + 1.3);
    });
  }

  /** Soft living tropical ambience: palm trade-wind rustle, creek murmur & occasional distant bird calls */
  public startJungleAmbience(): void {
    this.jungleActive = true;
    if (!this.ctx || !this.noiseBuffer || this.ctx.state !== 'running') return;
    if (this.jungleMasterGain) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.setTargetAtTime(this.muted ? 0.0001 : 0.9, now, 0.45);
    master.connect(ctx.destination);
    this.jungleMasterGain = master;

    // Gentle trade-wind canopy breeze (looping pink-weighted noise through slowly swept bandpass)
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = this.noiseBuffer;
    windSrc.loop = true;

    const windBp = ctx.createBiquadFilter();
    windBp.type = 'bandpass';
    windBp.frequency.setValueAtTime(420, now);
    windBp.Q.setValueAtTime(0.7, now);

    const windLfo = ctx.createOscillator();
    windLfo.type = 'sine';
    windLfo.frequency.setValueAtTime(0.14, now);
    const windLfoGain = ctx.createGain();
    windLfoGain.gain.setValueAtTime(175, now);
    windLfo.connect(windLfoGain);
    windLfoGain.connect(windBp.frequency);

    const windGain = ctx.createGain();
    windGain.gain.setValueAtTime(0.028, now);
    windSrc.connect(windBp);
    windBp.connect(windGain);
    windGain.connect(master);

    // Distant crystal creek / ocean surf murmur
    const waterSrc = ctx.createBufferSource();
    waterSrc.buffer = this.noiseBuffer;
    waterSrc.loop = true;

    const waterLp = ctx.createBiquadFilter();
    waterLp.type = 'lowpass';
    waterLp.frequency.setValueAtTime(290, now);

    const waterGain = ctx.createGain();
    waterGain.gain.setValueAtTime(0.022, now);
    waterSrc.connect(waterLp);
    waterLp.connect(waterGain);
    waterGain.connect(master);

    windSrc.start(now, 0);
    windLfo.start(now);
    waterSrc.start(now, 0.7);

    this.jungleNodes = [windSrc, windLfo, waterSrc, windBp, windLfoGain, windGain, waterLp, waterGain];
    this.scheduleDistantBird();
  }

  private scheduleDistantBird(): void {
    if (this.birdTimerId !== null) {
      window.clearTimeout(this.birdTimerId);
      this.birdTimerId = null;
    }
    if (!this.jungleActive) return;
    const delayMs = 3400 + Math.random() * 5400;
    this.birdTimerId = window.setTimeout(() => {
      this.birdTimerId = null;
      if (!this.jungleActive) return;
      this.playDistantTropicalBird();
      this.scheduleDistantBird();
    }, delayMs);
  }

  private playDistantTropicalBird(): void {
    const ctx = this.ready();
    if (!ctx || !this.jungleMasterGain) return;
    const now = ctx.currentTime;
    const base = 1350 + Math.random() * 900;
    const calls = Math.random() > 0.45 ? 2 : 3;
    for (let i = 0; i < calls; i++) {
      const t = now + i * (0.14 + Math.random() * 0.05);
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base * (1 + i * 0.14), t);
      osc.frequency.exponentialRampToValueAtTime(base * (1.28 + Math.random() * 0.18), t + 0.075);
      osc.frequency.exponentialRampToValueAtTime(base * 0.96, t + 0.14);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.011, t + 0.022);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      osc.connect(g);
      g.connect(this.jungleMasterGain);
      osc.start(t);
      osc.stop(t + 0.18);
    }
  }

  /** Smoothly fade out and tear down ambient Fiji jungle audio when returning to the calendar */
  public stopJungleAmbience(): void {
    this.jungleActive = false;
    if (this.birdTimerId !== null) {
      window.clearTimeout(this.birdTimerId);
      this.birdTimerId = null;
    }
    const master = this.jungleMasterGain;
    const nodes = this.jungleNodes;
    this.jungleMasterGain = null;
    this.jungleNodes = [];
    if (!master || !this.ctx) return;

    const now = this.ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setTargetAtTime(0.0001, now, 0.16);
    window.setTimeout(() => {
      for (const n of nodes) {
        try {
          if ('stop' in n && typeof (n as AudioScheduledSourceNode).stop === 'function') {
            (n as AudioScheduledSourceNode).stop();
          }
          n.disconnect();
        } catch {
          // Ignore already stopped audio nodes
        }
      }
      try {
        master.disconnect();
      } catch {
        // Ignore
      }
    }, 650);
  }

  /** Soft earthy grass/path/water footstep synced to first-person walking cadence */
  public playJungleFootstep(surface: 'grass' | 'path' | 'water'): void {
    const ctx = this.ready();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    if (now - this.lastFootstepTime < 0.24) return;
    this.lastFootstepTime = now;
    this.footstepParity = !this.footstepParity;
    const pitchMod = this.footstepParity ? 1.07 : 0.94;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    const gain = ctx.createGain();
    if (surface === 'water') {
      filter.frequency.setValueAtTime(1150 * pitchMod, now);
      filter.frequency.exponentialRampToValueAtTime(480, now + 0.11);
      filter.Q.setValueAtTime(1.1, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.048, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
    } else if (surface === 'path') {
      filter.frequency.setValueAtTime(620 * pitchMod, now);
      filter.Q.setValueAtTime(1.4, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.036, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
    } else {
      // Soft rustling grass tuft brush
      filter.frequency.setValueAtTime(980 * pitchMod, now);
      filter.Q.setValueAtTime(0.95, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.03, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    }

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now, Math.random() * 1.4, 0.15);
  }

  /** Crisp leaf brush + joyful rising tropical kalimba/harp chime when harvesting a hidden vegetable */
  public playVegetableFound(foundCount: number): void {
    const ctx = this.ready();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;

    // Tactile leaf-pluck rustle
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1750, now);
    bp.Q.setValueAtTime(1.2, now);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.linearRampToValueAtTime(0.11, now + 0.015);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    src.connect(bp);
    bp.connect(ng);
    ng.connect(ctx.destination);
    src.start(now, Math.random() * 1.2, 0.16);

    // Rising lush G-major pentatonic two-note sparkle
    const roots = [392.0, 440.0, 493.88, 587.33, 659.25];
    const base = roots[Math.max(0, Math.min(roots.length - 1, foundCount - 1))];
    const chord = [base, base * 1.25, base * 1.5];
    chord.forEach((f, idx) => {
      const t = now + 0.02 + idx * 0.065;
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, t);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.072 - idx * 0.012, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.7);
    });
  }

  /** Airy shimmering golden-breeze swirl when triggering a foraging hint */
  public playBreezeHint(): void {
    const ctx = this.ready();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.setValueAtTime(2.6, now);
    bp.frequency.setValueAtTime(620, now);
    bp.frequency.exponentialRampToValueAtTime(1680, now + 0.45);
    bp.frequency.exponentialRampToValueAtTime(760, now + 1.05);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.065, now + 0.24);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
    src.connect(bp);
    bp.connect(g);
    g.connect(ctx.destination);
    src.start(now, 0.2, 1.2);

    const chime = [587.33, 739.99, 880.0];
    chime.forEach((f, i) => {
      const t = now + i * 0.08;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      const og = ctx.createGain();
      og.gain.setValueAtTime(0.0001, t);
      og.gain.linearRampToValueAtTime(0.032, t + 0.04);
      og.gain.exponentialRampToValueAtTime(0.0001, t + 0.75);
      osc.connect(og);
      og.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.8);
    });
  }

  /** Radiant sunlit tropical harp & marimba celebration chord when all 5 vegetables are found */
  public playJungleComplete(): void {
    const ctx = this.ready();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Sparkling lush G major 9th sunlit arpeggio
    const notes = [392.0, 493.88, 587.33, 739.99, 783.99, 880.0, 987.77, 1174.66];
    notes.forEach((freq, i) => {
      const t = now + i * 0.085;
      const osc = ctx.createOscillator();
      osc.type = i < 3 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, t);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.068, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);

      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 2.3);
    });
  }
}
