// Lightweight Web Audio API synthwave pad & pulse for "Horizon Drift (Midnight Mix)"
class HorizonSynthEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private playing = false;
  private step = 0;

  private readonly bassNotes = [110.0, 110.0, 130.81, 146.83, 164.81, 146.83, 130.81, 98.0];
  private readonly arpNotes = [440.0, 523.25, 659.25, 783.99, 659.25, 523.25, 587.33, 493.88];

  public start(): void {
    if (this.playing) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.08;
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.playing = true;
    this.scheduleStep();
    this.timerId = window.setInterval(() => {
      if (this.playing) this.scheduleStep();
    }, 340);
  }

  private scheduleStep(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    // Warm sub-bass pulse
    const bassFreq = this.bassNotes[this.step % this.bassNotes.length];
    const bassOsc = this.ctx.createOscillator();
    const bassGain = this.ctx.createGain();
    bassOsc.type = 'sawtooth';
    bassOsc.frequency.setValueAtTime(bassFreq, now);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, now);

    bassGain.gain.setValueAtTime(0.001, now);
    bassGain.gain.exponentialRampToValueAtTime(0.45, now + 0.04);
    bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.31);

    bassOsc.connect(filter);
    filter.connect(bassGain);
    bassGain.connect(this.masterGain);
    bassOsc.start(now);
    bassOsc.stop(now + 0.32);

    // Shimmering midnight arp
    const arpFreq = this.arpNotes[this.step % this.arpNotes.length];
    const arpOsc = this.ctx.createOscillator();
    const arpGain = this.ctx.createGain();
    arpOsc.type = 'triangle';
    arpOsc.frequency.setValueAtTime(arpFreq, now);

    arpGain.gain.setValueAtTime(0.001, now);
    arpGain.gain.exponentialRampToValueAtTime(0.18, now + 0.03);
    arpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    arpOsc.connect(arpGain);
    arpGain.connect(this.masterGain);
    arpOsc.start(now);
    arpOsc.stop(now + 0.3);

    this.step += 1;
  }

  public stop(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}

export const horizonSynth = new HorizonSynthEngine();
