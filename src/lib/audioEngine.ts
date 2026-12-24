/**
 * Expressive Acoustic Felt-Piano & Natural Paper Foley Engine (Web Audio API)
 * - Authentic piano harmonicpartials with delicate string detuning
 * - Procedurally generated warm concert-hall convolver reverb
 * - Lyrical gentle New Year piano melody (left-hand accompaniment + right-hand melody)
 * - Soft paper rustle page-turn SFX & distant gentle firework burst
 * Zero external audio URLs; starts strictly after user gesture.
 */
class BookAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private melodyTimer: number | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted = false;
  private running = false;
  private step = 0;

  // Gentle lyrical piano progression (MIDI note numbers -> Hz)
  // Fmaj9 -> Dm9 -> Bbmaj7 -> C6/9 with delicate single-note melody
  private readonly sequence: { notes: number[]; delay: number; dur: number; vel: number }[] = [
    // Bar 1: Fmaj9
    { notes: [53, 60, 64], delay: 0, dur: 3.6, vel: 0.12 },
    { notes: [69], delay: 550, dur: 2.8, vel: 0.1 },
    { notes: [72], delay: 1150, dur: 3.0, vel: 0.11 },
    { notes: [76], delay: 1800, dur: 3.2, vel: 0.095 },
    { notes: [74], delay: 2550, dur: 2.6, vel: 0.085 },
    // Bar 2: Dm9
    { notes: [50, 57, 64], delay: 3400, dur: 3.6, vel: 0.12 },
    { notes: [69], delay: 4000, dur: 2.8, vel: 0.1 },
    { notes: [65], delay: 4650, dur: 2.9, vel: 0.095 },
    { notes: [64], delay: 5350, dur: 3.1, vel: 0.09 },
    // Bar 3: Bbmaj7
    { notes: [46, 53, 57], delay: 6300, dur: 3.6, vel: 0.12 },
    { notes: [62], delay: 6900, dur: 2.9, vel: 0.1 },
    { notes: [65], delay: 7550, dur: 2.8, vel: 0.1 },
    { notes: [69], delay: 8200, dur: 3.2, vel: 0.095 },
    // Bar 4: C6/9
    { notes: [48, 55, 62], delay: 9200, dur: 3.8, vel: 0.12 },
    { notes: [64], delay: 9850, dur: 3.0, vel: 0.095 },
    { notes: [67], delay: 10500, dur: 3.2, vel: 0.1 },
    { notes: [64], delay: 11250, dur: 3.4, vel: 0.085 },
  ];

  private midiToHz(midi: number): number {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  private createHallReverb(ctx: AudioContext): ConvolverNode {
    const convolver = ctx.createConvolver();
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * 2.6);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const channel = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const decay = Math.pow(1 - i / length, 2.8);
        channel[i] = (Math.random() * 2 - 1) * decay * 0.35;
      }
    }
    convolver.buffer = impulse;
    return convolver;
  }

  public unlock() {
    if (this.ctx) {
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return;
    }
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0.0001 : 0.72;
      master.connect(ctx.destination);

      const reverb = this.createHallReverb(ctx);
      const reverbGain = ctx.createGain();
      reverbGain.gain.value = 0.48;
      reverb.connect(reverbGain);
      reverbGain.connect(master);

      // Soft pink-ish noise buffer for realistic page rustle & firework bursts
      const sampleRate = ctx.sampleRate;
      const length = sampleRate * 1.0;
      const buffer = ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.14) * 0.5;
      }

      this.ctx = ctx;
      this.masterGain = master;
      this.reverbNode = reverb;
      this.noiseBuffer = buffer;
    } catch {
      // Audio unavailable
    }
  }

  private playPianoKey(midi: number, velocity: number, duration: number) {
    if (!this.ctx || !this.masterGain || !this.reverbNode || this.muted) return;
    const now = this.ctx.currentTime;
    const baseFreq = this.midiToHz(midi);

    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(Math.min(2800, baseFreq * 5.2), now);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(360, baseFreq * 1.6),
      now + duration * 0.85
    );

    // Acoustic piano hammer attack -> warm natural decay
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(velocity, now + 0.014);
    noteGain.gain.exponentialRampToValueAtTime(velocity * 0.42, now + 0.28);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    // Three softly detuned harmonic partials for realistic piano warmth
    const partials: { mult: number; detune: number; amp: number; type: OscillatorType }[] = [
      { mult: 1, detune: -0.7, amp: 0.72, type: "sine" },
      { mult: 1, detune: 0.7, amp: 0.28, type: "triangle" },
      { mult: 2, detune: 0.3, amp: 0.16, type: "sine" },
      { mult: 3, detune: -0.4, amp: 0.06, type: "sine" },
    ];

    filter.connect(noteGain);
    noteGain.connect(this.masterGain);
    noteGain.connect(this.reverbNode);

    partials.forEach((p) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(baseFreq * p.mult, now);
      osc.detune.setValueAtTime(p.detune * 4, now);
      g.gain.value = p.amp;
      osc.connect(g);
      g.connect(filter);
      osc.start(now);
      osc.stop(now + duration + 0.12);
    });
  }

  private playNextPhrase = () => {
    if (!this.running || !this.ctx || this.muted) return;
    const baseDelay = 0;
    this.sequence.forEach((ev) => {
      window.setTimeout(() => {
        if (!this.running || this.muted) return;
        ev.notes.forEach((n, idx) => {
          window.setTimeout(() => {
            this.playPianoKey(n, ev.vel * (idx === 0 ? 1 : 0.82), ev.dur);
          }, idx * 28);
        });
      }, baseDelay + ev.delay);
    });
  };

  public startMusic() {
    this.unlock();
    if (!this.ctx || this.running) return;
    this.running = true;
    this.step++;
    this.playNextPhrase();
    this.melodyTimer = window.setInterval(this.playNextPhrase, 12600);
  }

  public stopMusic() {
    this.running = false;
    if (this.melodyTimer !== null) {
      window.clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0.0001 : 0.72,
        this.ctx.currentTime,
        0.18
      );
    }
    if (!muted) {
      this.unlock();
      if (!this.running) this.startMusic();
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public playPageTurn() {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1750, now);
    filter.frequency.exponentialRampToValueAtTime(880, now + 0.25);
    filter.Q.value = 1.5;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.22, now + 0.05);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

    src.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.32);
  }

  public playBookOpen() {
    if (!this.ctx || !this.masterGain || this.muted) return;
    this.playPageTurn();
  }

  public playFireworkBurst() {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(640, now);
    lp.frequency.exponentialRampToValueAtTime(160, now + 0.65);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.14, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);

    src.connect(lp);
    lp.connect(env);
    env.connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.75);
  }

  public dispose() {
    this.stopMusic();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const audioEngine = new BookAudioEngine();
