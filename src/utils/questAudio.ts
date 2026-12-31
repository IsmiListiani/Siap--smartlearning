import { useEffect, useState } from 'react';

export type QuestSoundName =
  | 'portal'
  | 'click'
  | 'attack'
  | 'damage'
  | 'correct'
  | 'wrong'
  | 'battleCorrect'
  | 'battleWrong'
  | 'victory'
  | 'defeat'
  | 'badge';

const MUTE_STORAGE_KEY = 'siap_quest_sound_muted';

class QuestAudioEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;
  private activeOscillators: Set<OscillatorNode> = new Set();
  private listeners: Set<(muted: boolean) => void> = new Set();
  private unlockAttached = false;

  constructor() {
    try {
      this.muted = window.localStorage.getItem(MUTE_STORAGE_KEY) === '1';
    } catch {
      this.muted = false;
    }
    this.attachUnlockListeners();
  }

  private attachUnlockListeners() {
    if (typeof window === 'undefined' || this.unlockAttached) return;
    this.unlockAttached = true;

    const unlock = () => {
      if (this.muted) return;
      const ctx = this.getContext();
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      // Play a silent buffer on iOS Safari to unlock audio hardware cleanly
      if (ctx) {
        try {
          const buf = ctx.createBuffer(1, 1, 22050);
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.connect(ctx.destination);
          src.start(0);
        } catch {
          // ignore
        }
      }
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public subscribe(listener: (muted: boolean) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public stopAll(): void {
    for (const osc of this.activeOscillators) {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // oscillator may already have ended
      }
    }
    this.activeOscillators.clear();
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (muted) {
      this.stopAll();
    }
    try {
      window.localStorage.setItem(MUTE_STORAGE_KEY, muted ? '1' : '0');
    } catch {
      // ignore storage failure
    }
    for (const fn of this.listeners) {
      fn(muted);
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    if (!this.muted) {
      this.play('click');
    }
    return this.muted;
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private scheduleTone(
    ctx: AudioContext,
    opts: {
      freqStart: number;
      freqEnd?: number;
      freqMid?: { time: number; value: number };
      duration: number;
      type: OscillatorType;
      volume: number;
      delay?: number;
      lowpassHz?: number;
    }
  ) {
    const start = ctx.currentTime + (opts.delay ?? 0);
    const end = start + opts.duration;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = opts.type;
    osc.frequency.setValueAtTime(Math.max(40, opts.freqStart), start);
    if (opts.freqMid) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(40, opts.freqMid.value),
        start + opts.freqMid.time
      );
    }
    if (opts.freqEnd !== undefined && opts.freqEnd !== opts.freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, opts.freqEnd), end);
    }

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(opts.volume, start + Math.min(0.02, opts.duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, end);

    let tail: AudioNode = gain;
    if (opts.lowpassHz) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(opts.lowpassHz, start);
      filter.Q.setValueAtTime(1.2, start);
      osc.connect(filter);
      filter.connect(gain);
    } else {
      osc.connect(gain);
    }

    tail.connect(ctx.destination);
    this.activeOscillators.add(osc);
    osc.onended = () => {
      this.activeOscillators.delete(osc);
      try {
        osc.disconnect();
        gain.disconnect();
      } catch {
        // ignore
      }
    };

    osc.start(start);
    osc.stop(end + 0.03);
  }

  /** Plays a cheerful futuristic digital ding + power-up + victory chime (~0.92s) */
  private playCorrectLayer(ctx: AudioContext, withAttackSweep: boolean) {
    // Optional energy attack sweep for Monster Battle hits
    if (withAttackSweep) {
      this.scheduleTone(ctx, {
        freqStart: 980,
        freqEnd: 260,
        duration: 0.16,
        type: 'sawtooth',
        volume: 0.045,
        lowpassHz: 2200,
      });
    }

    const baseDelay = withAttackSweep ? 0.07 : 0;

    // 1. Bright digital "ding" chime
    this.scheduleTone(ctx, {
      freqStart: 1046.5,
      duration: 0.28,
      type: 'sine',
      volume: 0.1,
      delay: baseDelay,
    });
    this.scheduleTone(ctx, {
      freqStart: 2093,
      duration: 0.18,
      type: 'sine',
      volume: 0.035,
      delay: baseDelay,
    });

    // 2. Energetic power-up glide
    this.scheduleTone(ctx, {
      freqStart: 392,
      freqEnd: 1046.5,
      duration: 0.26,
      type: 'triangle',
      volume: 0.06,
      delay: baseDelay + 0.05,
      lowpassHz: 3200,
    });

    // 3. Cheerful celebratory victory melody (C5 -> E5 -> G5 -> C6)
    const melody = [
      { f: 523.25, d: 0.16, delay: 0.14 },
      { f: 659.25, d: 0.16, delay: 0.24 },
      { f: 783.99, d: 0.2, delay: 0.34 },
      { f: 1046.5, d: 0.45, delay: 0.45 },
    ];
    for (const note of melody) {
      this.scheduleTone(ctx, {
        freqStart: note.f,
        duration: note.d,
        type: 'triangle',
        volume: 0.075,
        delay: baseDelay + note.delay,
      });
    }
    // Warm sparkling harmonic chord tail
    this.scheduleTone(ctx, {
      freqStart: 1318.5,
      duration: 0.42,
      type: 'sine',
      volume: 0.04,
      delay: baseDelay + 0.47,
    });
  }

  /** Plays a playful, friendly boing + soft buzz + gentle drop (~0.72s) */
  private playWrongLayer(ctx: AudioContext, withShieldThud: boolean) {
    // 1. Quirky comic "boing" glide
    this.scheduleTone(ctx, {
      freqStart: 290,
      freqMid: { time: 0.11, value: 420 },
      freqEnd: 185,
      duration: 0.26,
      type: 'sine',
      volume: 0.1,
      delay: 0,
    });

    // 2. Soft playful filtered "buzz" (never harsh)
    this.scheduleTone(ctx, {
      freqStart: 185,
      freqEnd: 140,
      duration: 0.22,
      type: 'sawtooth',
      volume: 0.036,
      delay: 0.05,
      lowpassHz: 620,
    });

    // 3. Gentle descending two-note drop ("oop-boh")
    this.scheduleTone(ctx, {
      freqStart: 311.13,
      freqEnd: 277.18,
      duration: 0.18,
      type: 'triangle',
      volume: 0.07,
      delay: 0.25,
      lowpassHz: 1100,
    });
    this.scheduleTone(ctx, {
      freqStart: 246.94,
      freqEnd: 196,
      duration: 0.3,
      type: 'triangle',
      volume: 0.075,
      delay: 0.4,
      lowpassHz: 950,
    });

    // Subtle soft shield thud for Battle mode
    if (withShieldThud) {
      this.scheduleTone(ctx, {
        freqStart: 140,
        freqEnd: 68,
        duration: 0.24,
        type: 'sine',
        volume: 0.09,
        delay: 0.02,
      });
    }
  }

  public play(sound: QuestSoundName): void {
    if (this.muted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      // Stop overlapping sounds on answer/feedback events so sounds never collide
      if (
        sound === 'correct' ||
        sound === 'wrong' ||
        sound === 'battleCorrect' ||
        sound === 'battleWrong' ||
        sound === 'victory' ||
        sound === 'defeat'
      ) {
        this.stopAll();
      }

      switch (sound) {
        case 'click':
          this.scheduleTone(ctx, { freqStart: 560, freqEnd: 760, duration: 0.06, type: 'sine', volume: 0.055 });
          break;
        case 'portal':
          this.scheduleTone(ctx, { freqStart: 220, freqEnd: 660, duration: 0.45, type: 'triangle', volume: 0.075 });
          this.scheduleTone(ctx, { freqStart: 330, freqEnd: 880, duration: 0.5, type: 'sine', volume: 0.055, delay: 0.08 });
          this.scheduleTone(ctx, { freqStart: 440, freqEnd: 1175, duration: 0.55, type: 'sine', volume: 0.045, delay: 0.16 });
          break;
        case 'attack':
          this.scheduleTone(ctx, { freqStart: 880, freqEnd: 240, duration: 0.18, type: 'sawtooth', volume: 0.045, lowpassHz: 2000 });
          this.scheduleTone(ctx, { freqStart: 523, freqEnd: 1046, duration: 0.14, type: 'triangle', volume: 0.06, delay: 0.04 });
          break;
        case 'damage':
          this.scheduleTone(ctx, { freqStart: 175, freqEnd: 72, duration: 0.22, type: 'triangle', volume: 0.08 });
          break;
        case 'correct':
          this.playCorrectLayer(ctx, false);
          break;
        case 'wrong':
          this.playWrongLayer(ctx, false);
          break;
        case 'battleCorrect':
          this.playCorrectLayer(ctx, true);
          break;
        case 'battleWrong':
          this.playWrongLayer(ctx, true);
          break;
        case 'victory':
          this.scheduleTone(ctx, { freqStart: 523.25, duration: 0.16, type: 'triangle', volume: 0.08, delay: 0 });
          this.scheduleTone(ctx, { freqStart: 659.25, duration: 0.16, type: 'triangle', volume: 0.08, delay: 0.12 });
          this.scheduleTone(ctx, { freqStart: 783.99, duration: 0.18, type: 'triangle', volume: 0.08, delay: 0.24 });
          this.scheduleTone(ctx, { freqStart: 1046.5, duration: 0.5, type: 'sine', volume: 0.095, delay: 0.36 });
          this.scheduleTone(ctx, { freqStart: 1318.5, duration: 0.45, type: 'sine', volume: 0.04, delay: 0.42 });
          break;
        case 'defeat':
          this.scheduleTone(ctx, { freqStart: 392, duration: 0.22, type: 'triangle', volume: 0.07, delay: 0 });
          this.scheduleTone(ctx, { freqStart: 349.23, duration: 0.22, type: 'triangle', volume: 0.07, delay: 0.18 });
          this.scheduleTone(ctx, { freqStart: 293.66, freqEnd: 220, duration: 0.42, type: 'sine', volume: 0.07, delay: 0.36 });
          break;
        case 'badge':
          this.scheduleTone(ctx, { freqStart: 659.25, duration: 0.14, type: 'sine', volume: 0.07, delay: 0 });
          this.scheduleTone(ctx, { freqStart: 783.99, duration: 0.14, type: 'sine', volume: 0.07, delay: 0.09 });
          this.scheduleTone(ctx, { freqStart: 987.77, duration: 0.16, type: 'sine', volume: 0.07, delay: 0.18 });
          this.scheduleTone(ctx, { freqStart: 1318.5, duration: 0.45, type: 'triangle', volume: 0.08, delay: 0.27 });
          break;
      }
    } catch {
      // Ignore Web Audio failures gracefully
    }
  }
}

export const questAudio = new QuestAudioEngine();

/** Shared reactive mute preference synchronized across Quiz and Game pages */
export function useQuestSound() {
  const [muted, setMuted] = useState(() => questAudio.isMuted());

  useEffect(() => {
    return questAudio.subscribe((next) => setMuted(next));
  }, []);

  return {
    muted,
    toggleMute: () => questAudio.toggleMute(),
    play: (sound: QuestSoundName) => questAudio.play(sound),
  };
}
