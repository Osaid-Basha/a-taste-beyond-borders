/**
 * Optional, zero-asset Web Audio API warm heritage drone/shimmer soundscape.
 * Strictly disabled by default; starts only on explicit user interaction.
 */
class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscs: OscillatorNode[] = [];
  private active = false;

  public isPlaying(): boolean {
    return this.active;
  }

  public toggle(): boolean {
    if (this.active) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  public start(): void {
    if (this.active || typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 1.6);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, ctx.currentTime);

    filter.connect(master);
    master.connect(ctx.destination);

    // Warm D-Hijaz inspired soft open fifth + octave drone
    const freqs = [146.83, 220.0, 293.66];
    const created: OscillatorNode[] = [];
    for (let i = 0; i < freqs.length; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === 1 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freqs[i], ctx.currentTime);
      gain.gain.setValueAtTime(i === 0 ? 0.45 : 0.2, ctx.currentTime);
      osc.connect(gain);
      gain.connect(filter);
      osc.start();
      created.push(osc);
    }

    this.ctx = ctx;
    this.masterGain = master;
    this.oscs = created;
    this.active = true;
  }

  public stop(): void {
    if (!this.active || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    try {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    } catch {
      // Ignore audio timing edge errors
    }

    const oscs = this.oscs;
    window.setTimeout(() => {
      oscs.forEach((o) => {
        try {
          o.stop();
          o.disconnect();
        } catch {
          // Ignore
        }
      });
      ctx.close().catch(() => {});
    }, 550);

    this.ctx = null;
    this.masterGain = null;
    this.oscs = [];
    this.active = false;
  }
}

export const ambientSound = new AmbientSoundEngine();
