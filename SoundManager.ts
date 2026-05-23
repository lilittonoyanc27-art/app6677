/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class SoundManager {
  private ctx: AudioContext | null = null;
  private soundEnabled: boolean = false;

  constructor() {
    // Lazy initialize to avoid browser autostart policy warnings
  }

  private initContext() {
    if (!this.ctx) {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        this.ctx = new AudioContextClass();
        this.soundEnabled = true;
      } catch (e) {
        console.warn("Web Audio API not supported:", e);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleSound(): boolean {
    this.initContext();
    this.soundEnabled = !this.soundEnabled;
    return this.soundEnabled;
  }

  public isEnabled(): boolean {
    return this.soundEnabled;
  }

  private playTone(freq: number, type: 'sine' | 'square' | 'sawtooth' | 'triangle', duration: number, delayCmd: number = 0, volumeMultiplier: number = 0.1) {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    const ctx = this.ctx;
    setTimeout(() => {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        gain.gain.setValueAtTime(volumeMultiplier, ctx.currentTime);
        // Exponential decay
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + duration);
      } catch (err) {
        console.error("Error playing tone", err);
      }
    }, delayCmd);
  }

  public click() {
    this.playTone(600, 'sine', 0.1, 0, 0.15);
  }

  public success() {
    const now = 0;
    // Cheerful arpeggio
    this.playTone(523.25, 'triangle', 0.15, now, 0.15); // C5
    this.playTone(659.25, 'triangle', 0.15, now + 100, 0.15); // E5
    this.playTone(783.99, 'triangle', 0.15, now + 200, 0.15); // G5
    this.playTone(1046.50, 'sine', 0.3, now + 300, 0.2); // C6
  }

  public fail() {
    const now = 0;
    // Sad cartoon slide down
    this.playTone(330, 'sawtooth', 0.2, now, 0.1);
    this.playTone(220, 'sawtooth', 0.3, now + 120, 0.1);
  }

  public pop() {
    this.playTone(800, 'sine', 0.08, 0, 0.2);
  }

  public fiestaTrumpet() {
    // "El Jarabe Tapatío" rhythmic hook: C4 - G3 - C4 - E4 - G4 - F4 - E4 - D4 - C4
    const tempo = 120;
    const notes = [
      { f: 523, t: 0.15, d: 0 },
      { f: 392, t: 0.15, d: 150 },
      { f: 523, t: 0.15, d: 300 },
      { f: 659, t: 0.15, d: 450 },
      { f: 784, t: 0.2, d: 600 },
      { f: 698, t: 0.12, d: 800 },
      { f: 659, t: 0.12, d: 920 },
      { f: 587, t: 0.12, d: 1040 },
      { f: 523, t: 0.3, d: 1160 }
    ];

    notes.forEach(note => {
      this.playTone(note.f, 'triangle', note.t, note.d, 0.12);
    });
  }
}

export const sounds = new SoundManager();
