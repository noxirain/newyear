/**
 * Cinematic Felt-Piano, Warm String Pad & Paper Foley Engine (Web Audio API)
 * - Soft acoustic piano harmonics + delicate orchestral string accompaniment
 * - Procedurally generated warm concert-hall convolver reverb
 * - Separate Music and SFX channels + master volume control
 * - Zero external audio URLs; stays silent until visitor explicitly starts
 */
class BookAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private fireworksGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private melodyTimer: number | null = null;
  private phraseTimers: number[] = [];
  private noiseBuffer: AudioBuffer | null = null;

  private muted = false;
  private musicEnabled = true;
  private sfxEnabled = true;
  private fireworksEnabled = true;
  private volume = 0.72;
  private running = false;
  private needsFirstPhrase = false;

  // Warm lyrical New Year progression: Fmaj9 -> Dm9 -> Bbmaj7 -> C6/9
  private readonly pads: { notes: number[]; delay: number; dur: number }[] = [
    { notes: [41, 53, 60, 64], delay: 0, dur: 4.1 },
    { notes: [38, 50, 57, 64], delay: 3400, dur: 4.0 },
    { notes: [46, 53, 57, 62], delay: 6300, dur: 4.1 },
    { notes: [48, 55, 62, 64], delay: 9200, dur: 4.4 },
  ];

  private readonly sequence: { notes: number[]; delay: number; dur: number; vel: number }[] = [
    // Bar 1: Fmaj9
    { notes: [53, 60, 64], delay: 0, dur: 3.6, vel: 0.1 },
    { notes: [69], delay: 580, dur: 2.8, vel: 0.09 },
    { notes: [72], delay: 1200, dur: 3.0, vel: 0.095 },
    { notes: [76], delay: 1850, dur: 3.2, vel: 0.082 },
    { notes: [74], delay: 2580, dur: 2.6, vel: 0.075 },
    // Bar 2: Dm9
    { notes: [50, 57, 64], delay: 3400, dur: 3.6, vel: 0.1 },
    { notes: [69], delay: 4050, dur: 2.8, vel: 0.088 },
    { notes: [65], delay: 4700, dur: 2.9, vel: 0.085 },
    { notes: [64], delay: 5400, dur: 3.1, vel: 0.08 },
    // Bar 3: Bbmaj7
    { notes: [46, 53, 57], delay: 6300, dur: 3.6, vel: 0.1 },
    { notes: [62], delay: 6950, dur: 2.9, vel: 0.088 },
    { notes: [65], delay: 7600, dur: 2.8, vel: 0.088 },
    { notes: [69], delay: 8250, dur: 3.2, vel: 0.085 },
    // Bar 4: C6/9
    { notes: [48, 55, 62], delay: 9200, dur: 3.8, vel: 0.1 },
    { notes: [64], delay: 9880, dur: 3.0, vel: 0.085 },
    { notes: [67], delay: 10540, dur: 3.2, vel: 0.09 },
    { notes: [64], delay: 11280, dur: 3.4, vel: 0.075 },
  ];

  private midiToHz(midi: number): number {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  private createHallReverb(ctx: AudioContext): ConvolverNode {
    const convolver = ctx.createConvolver();
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * 2.8);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const channel = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const decay = Math.pow(1 - i / length, 2.7);
        channel[i] = (Math.random() * 2 - 1) * decay * 0.34;
      }
    }
    convolver.buffer = impulse;
    return convolver;
  }

  private syncGains(ramp = 0.14) {
    if (!this.ctx || !this.masterGain || !this.musicGain || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const targetMaster = this.muted ? 0.0001 : Math.max(0.0001, this.volume);
    this.masterGain.gain.setTargetAtTime(targetMaster, now, ramp);
    this.musicGain.gain.setTargetAtTime(
      this.musicEnabled ? 0.92 : 0.0001,
      now,
      ramp
    );
    this.sfxGain.gain.setTargetAtTime(
      this.sfxEnabled ? 1.0 : 0.0001,
      now,
      ramp
    );
    if (this.fireworksGain) {
      this.fireworksGain.gain.setTargetAtTime(
        this.fireworksEnabled ? 0.95 : 0.0001,
        now,
        ramp
      );
    }
  }

  public unlock(): Promise<boolean> {
    if (this.ctx) {
      if (this.ctx.state === "suspended") {
        return this.ctx
          .resume()
          .then(() => {
            this.syncGains(0.1);
            if (
              this.needsFirstPhrase &&
              this.running &&
              !this.muted &&
              this.musicEnabled
            ) {
              this.needsFirstPhrase = false;
              this.playNextPhrase();
            }
            return this.ctx?.state === "running";
          })
          .catch(() => false);
      }
      return Promise.resolve(this.ctx.state === "running");
    }
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return Promise.resolve(false);

      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0.0001 : this.volume;
      master.connect(ctx.destination);

      const musicGain = ctx.createGain();
      musicGain.gain.value = this.musicEnabled ? 0.92 : 0.0001;
      musicGain.connect(master);

      const sfxGain = ctx.createGain();
      sfxGain.gain.value = this.sfxEnabled ? 1.0 : 0.0001;
      sfxGain.connect(master);

      const fireworksGain = ctx.createGain();
      fireworksGain.gain.value = this.fireworksEnabled ? 0.95 : 0.0001;
      fireworksGain.connect(master);

      const reverb = this.createHallReverb(ctx);
      const reverbGain = ctx.createGain();
      reverbGain.gain.value = 0.5;
      reverb.connect(reverbGain);
      reverbGain.connect(musicGain);

      // Soft pink-ish noise buffer for realistic page rustle & firework bursts
      const sampleRate = ctx.sampleRate;
      const length = sampleRate * 1.1;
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
      this.musicGain = musicGain;
      this.sfxGain = sfxGain;
      this.fireworksGain = fireworksGain;
      this.reverbNode = reverb;
      this.noiseBuffer = buffer;

      if (ctx.state === "suspended") {
        return ctx
          .resume()
          .then(() => {
            this.syncGains(0.1);
            if (
              this.needsFirstPhrase &&
              this.running &&
              !this.muted &&
              this.musicEnabled
            ) {
              this.needsFirstPhrase = false;
              this.playNextPhrase();
            }
            return ctx.state === "running";
          })
          .catch(() => false);
      }
      return Promise.resolve(ctx.state === "running");
    } catch {
      return Promise.resolve(false);
    }
  }

  private playStringPad(notes: number[], duration: number) {
    if (!this.ctx || !this.musicGain || !this.reverbNode || this.muted || !this.musicEnabled)
      return;
    const now = this.ctx.currentTime;

    const padGain = this.ctx.createGain();
    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(620, now);
    lp.frequency.linearRampToValueAtTime(980, now + duration * 0.45);
    lp.frequency.linearRampToValueAtTime(480, now + duration);

    padGain.gain.setValueAtTime(0.0001, now);
    padGain.gain.linearRampToValueAtTime(0.026, now + 0.9);
    padGain.gain.setValueAtTime(0.024, now + duration * 0.65);
    padGain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.6);

    lp.connect(padGain);
    padGain.connect(this.reverbNode);

    notes.forEach((midi, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(this.midiToHz(midi), now);
      osc.detune.setValueAtTime((idx - 1.5) * 3.5, now);
      osc.connect(lp);
      osc.start(now);
      osc.stop(now + duration + 0.7);
    });
  }

  private playPianoKey(midi: number, velocity: number, duration: number) {
    if (!this.ctx || !this.musicGain || !this.reverbNode || this.muted || !this.musicEnabled)
      return;
    const now = this.ctx.currentTime;
    const baseFreq = this.midiToHz(midi);

    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(Math.min(2600, baseFreq * 5.0), now);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(340, baseFreq * 1.5),
      now + duration * 0.85
    );

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(velocity, now + 0.016);
    noteGain.gain.exponentialRampToValueAtTime(velocity * 0.42, now + 0.3);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const partials: { mult: number; detune: number; amp: number; type: OscillatorType }[] = [
      { mult: 1, detune: -0.7, amp: 0.72, type: "sine" },
      { mult: 1, detune: 0.7, amp: 0.28, type: "triangle" },
      { mult: 2, detune: 0.3, amp: 0.14, type: "sine" },
      { mult: 3, detune: -0.4, amp: 0.05, type: "sine" },
    ];

    filter.connect(noteGain);
    noteGain.connect(this.musicGain);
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

  private clearPhraseTimers() {
    this.phraseTimers.forEach((id) => window.clearTimeout(id));
    this.phraseTimers = [];
  }

  private playNextPhrase = () => {
    if (!this.running || !this.ctx || this.muted || !this.musicEnabled) return;
    if (this.ctx.state !== "running") {
      this.needsFirstPhrase = true;
      return;
    }
    this.clearPhraseTimers();
    this.needsFirstPhrase = false;

    this.pads.forEach((pad) => {
      const id = window.setTimeout(() => {
        if (!this.running || this.muted || !this.musicEnabled) return;
        this.playStringPad(pad.notes, pad.dur);
      }, pad.delay);
      this.phraseTimers.push(id);
    });

    this.sequence.forEach((ev) => {
      const id = window.setTimeout(() => {
        if (!this.running || this.muted || !this.musicEnabled || this.ctx?.state !== "running")
          return;
        ev.notes.forEach((n, idx) => {
          const noteId = window.setTimeout(() => {
            this.playPianoKey(n, ev.vel * (idx === 0 ? 1 : 0.82), ev.dur);
          }, idx * 28);
          this.phraseTimers.push(noteId);
        });
      }, ev.delay);
      this.phraseTimers.push(id);
    });
  };

  public startMusic() {
    if (this.muted || !this.musicEnabled) return;
    void this.unlock();
    if (!this.ctx) return;
    this.syncGains(0.14);
    if (this.running) {
      if (this.needsFirstPhrase && this.ctx.state === "running") {
        this.playNextPhrase();
      }
      return;
    }
    this.running = true;
    this.playNextPhrase();
    this.melodyTimer = window.setInterval(this.playNextPhrase, 12600);
  }

  public stopMusic() {
    this.running = false;
    this.needsFirstPhrase = false;
    this.clearPhraseTimers();
    if (this.melodyTimer !== null) {
      window.clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    this.syncGains(0.16);
    if (!muted && this.musicEnabled) {
      this.startMusic();
    }
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    this.syncGains(0.16);
    if (enabled && !this.muted) {
      this.startMusic();
    } else if (!enabled) {
      this.clearPhraseTimers();
    }
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
    this.syncGains(0.1);
  }

  public setFireworksEnabled(enabled: boolean) {
    this.fireworksEnabled = enabled;
    this.syncGains(0.1);
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    this.syncGains(0.08);
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public playPageTurn() {
    if (!this.ctx || !this.sfxGain || !this.noiseBuffer || this.muted || !this.sfxEnabled)
      return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1900, now);
    filter.frequency.exponentialRampToValueAtTime(820, now + 0.26);
    filter.Q.value = 1.6;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.24, now + 0.045);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);

    src.connect(filter);
    filter.connect(env);
    env.connect(this.sfxGain);
    src.start(now);
    src.stop(now + 0.34);
  }

  public playBookOpen() {
    if (!this.ctx || !this.sfxGain || this.muted || !this.sfxEnabled) return;
    this.playPageTurn();
    const now = this.ctx.currentTime;
    // Soft hardcover spine settle resonance
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(68, now + 0.18);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.11, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  public playBookClose() {
    if (!this.ctx || !this.sfxGain || this.muted || !this.sfxEnabled) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.22);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.13, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  public playChapterTransition() {
    if (!this.ctx || !this.sfxGain || !this.reverbNode || this.muted || !this.sfxEnabled)
      return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(this.midiToHz(76), now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.045, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
    osc.connect(g);
    g.connect(this.sfxGain);
    g.connect(this.reverbNode);
    osc.start(now);
    osc.stop(now + 1.5);
  }

  public playFireworkLaunch() {
    if (
      !this.ctx ||
      !this.fireworksGain ||
      !this.noiseBuffer ||
      this.muted ||
      !this.fireworksEnabled
    )
      return;
    const now = this.ctx.currentTime;

    // Rising airy rocket whoosh
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(520, now);
    bp.frequency.exponentialRampToValueAtTime(2200, now + 0.55);
    bp.Q.value = 3.2;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.06, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);

    src.connect(bp);
    bp.connect(env);
    env.connect(this.fireworksGain);
    src.start(now);
    src.stop(now + 0.66);
  }

  public playFireworkBurst() {
    if (
      !this.ctx ||
      !this.fireworksGain ||
      !this.noiseBuffer ||
      this.muted ||
      !this.fireworksEnabled
    )
      return;
    const now = this.ctx.currentTime;

    // 1. Deep celebratory shell thump (patakha boom)
    const boom = this.ctx.createOscillator();
    const boomEnv = this.ctx.createGain();
    boom.type = "sine";
    boom.frequency.setValueAtTime(118 + Math.random() * 24, now);
    boom.frequency.exponentialRampToValueAtTime(34, now + 0.34);
    boomEnv.gain.setValueAtTime(0.0001, now);
    boomEnv.gain.linearRampToValueAtTime(0.26, now + 0.012);
    boomEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
    boom.connect(boomEnv);
    boomEnv.connect(this.fireworksGain);
    boom.start(now);
    boom.stop(now + 0.45);

    // 2. Crisp initial air burst
    const burst = this.ctx.createBufferSource();
    burst.buffer = this.noiseBuffer;
    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(1600, now);
    lp.frequency.exponentialRampToValueAtTime(220, now + 0.72);
    const burstEnv = this.ctx.createGain();
    burstEnv.gain.setValueAtTime(0.0001, now);
    burstEnv.gain.linearRampToValueAtTime(0.22, now + 0.018);
    burstEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.78);
    burst.connect(lp);
    lp.connect(burstEnv);
    burstEnv.connect(this.fireworksGain);
    burst.start(now);
    burst.stop(now + 0.82);

    // 3. Delicate sparkling patakha crackle tails
    const crackleCount = 6;
    for (let i = 0; i < crackleCount; i++) {
      const delay = 0.08 + Math.random() * 0.52;
      const t = now + delay;
      const snap = this.ctx.createBufferSource();
      snap.buffer = this.noiseBuffer;
      const hp = this.ctx.createBiquadFilter();
      hp.type = "bandpass";
      hp.frequency.setValueAtTime(2600 + Math.random() * 2200, t);
      hp.Q.value = 4.0;
      const sEnv = this.ctx.createGain();
      sEnv.gain.setValueAtTime(0.0001, t);
      sEnv.gain.linearRampToValueAtTime(0.045 + Math.random() * 0.035, t + 0.008);
      sEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
      snap.connect(hp);
      hp.connect(sEnv);
      sEnv.connect(this.fireworksGain);
      snap.start(t);
      snap.stop(t + 0.095);
    }
  }

  public playFinalCelebration() {
    if (!this.ctx || !this.sfxGain || !this.reverbNode || this.muted || !this.sfxEnabled)
      return;
    const chord = [53, 60, 64, 69, 72];
    chord.forEach((m, i) => {
      window.setTimeout(() => {
        if (!this.ctx || !this.sfxGain || this.muted || !this.sfxEnabled) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(this.midiToHz(m), now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.055, now + 0.14);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);
        osc.connect(g);
        g.connect(this.sfxGain);
        if (this.reverbNode) g.connect(this.reverbNode);
        osc.start(now);
        osc.stop(now + 3.4);
      }, i * 110);
    });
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
