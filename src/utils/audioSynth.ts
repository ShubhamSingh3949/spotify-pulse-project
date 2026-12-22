/**
 * Web Audio synthesizer generating rhythmic harmonic pulses synchronized to sneaker BPM.
 * Operates completely locally in browser memory without external audio file dependencies.
 */
class RhythmSynthEngine {
  private ctx: AudioContext | null = null;
  private intervalId: number | null = null;
  private step = 0;
  private active = false;
  private onBeatCallback: ((step: number) => void) | null = null;

  public start(bpm: number, mode: "pulse-one" | "pulse-flow" | "pulse-afterhours", onBeat?: (step: number) => void) {
    this.stop();
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }

    this.active = true;
    this.step = 0;
    this.onBeatCallback = onBeat ?? null;

    const stepMs = Math.round((60 / bpm / 2) * 1000);
    const scaleMap: Record<string, number[]> = {
      "pulse-one": [110, 130.81, 146.83, 164.81], // warm A minor groove
      "pulse-flow": [164.81, 196, 220, 293.66], // bright uplifting penta
      "pulse-afterhours": [73.42, 87.31, 98, 110], // deep D sub-bass
    };
    const notes = scaleMap[mode] ?? scaleMap["pulse-one"];

    const triggerStep = () => {
      if (!this.ctx || !this.active) return;
      const now = this.ctx.currentTime;

      // Sub kick on even beats
      if (this.step % 2 === 0) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(mode === "pulse-afterhours" ? 95 : 120, now);
        osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.17);
      }

      // Melodic synth pluck on rotating steps
      if (this.step % 4 === 1 || this.step % 4 === 3) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = mode === "pulse-flow" ? "triangle" : "sine";
        const freq = notes[(this.step >> 1) % notes.length];
        osc.frequency.setValueAtTime(freq * (mode === "pulse-flow" ? 2 : 1.5), now);
        gain.gain.setValueAtTime(0.065, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.23);
      }

      this.onBeatCallback?.(this.step);
      this.step = (this.step + 1) % 8;
    };

    triggerStep();
    this.intervalId = window.setInterval(triggerStep, stepMs);
    return true;
  }

  public stop() {
    this.active = false;
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.onBeatCallback = null;
  }

  public isPlaying() {
    return this.active;
  }
}

export const rhythmSynth = new RhythmSynthEngine();
