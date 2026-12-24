'use client';

export type VoiceMode = 'tamil_female' | 'english_female' | 'character';

export interface SpeakOptions {
  text: string;
  lang?: 'ta' | 'en';
  voiceMode?: VoiceMode;
  muted?: boolean;
  rate?: number;
  pitch?: number;
}

let audioCtx: AudioContext | null = null;
let lastSpoken: SpeakOptions | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

export function playTone(
  frequency: number,
  duration = 0.16,
  type: OscillatorType = 'sine',
  volume = 0.14,
  muted = false
): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Ignore audio errors on restricted devices
  }
}

export function playTap(muted = false): void {
  playTone(520, 0.08, 'sine', 0.1, muted);
}

export function playSuccess(muted = false): void {
  if (muted) return;
  playTone(523.25, 0.12, 'triangle', 0.14, muted);
  setTimeout(() => playTone(659.25, 0.12, 'triangle', 0.14, muted), 100);
  setTimeout(() => playTone(783.99, 0.22, 'triangle', 0.15, muted), 200);
}

export function playCelebration(muted = false): void {
  if (muted) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    setTimeout(() => playTone(freq, 0.22, 'triangle', 0.16, muted), idx * 110);
  });
}

export function playGentleRetry(muted = false): void {
  if (muted) return;
  playTone(340, 0.14, 'sine', 0.09, muted);
  setTimeout(() => playTone(290, 0.16, 'sine', 0.08, muted), 120);
}

export function playAnimalSound(animalId: string, muted = false): void {
  if (muted) return;
  switch (animalId) {
    case 'dog':
      playTone(280, 0.1, 'sawtooth', 0.08, muted);
      setTimeout(() => playTone(320, 0.12, 'sawtooth', 0.08, muted), 130);
      break;
    case 'cat':
      playTone(620, 0.18, 'sine', 0.1, muted);
      setTimeout(() => playTone(510, 0.22, 'sine', 0.09, muted), 160);
      break;
    case 'cow':
      playTone(170, 0.45, 'sawtooth', 0.07, muted);
      break;
    case 'lion':
      playTone(120, 0.35, 'sawtooth', 0.1, muted);
      setTimeout(() => playTone(95, 0.3, 'sawtooth', 0.08, muted), 220);
      break;
    case 'bird':
    case 'parrot':
    case 'crow':
      playTone(1200, 0.08, 'sine', 0.09, muted);
      setTimeout(() => playTone(1480, 0.08, 'sine', 0.09, muted), 90);
      setTimeout(() => playTone(1320, 0.1, 'sine', 0.08, muted), 190);
      break;
    case 'elephant':
      playTone(420, 0.18, 'sawtooth', 0.07, muted);
      setTimeout(() => playTone(680, 0.25, 'sawtooth', 0.08, muted), 140);
      break;
    case 'duck':
      playTone(390, 0.12, 'square', 0.05, muted);
      setTimeout(() => playTone(360, 0.12, 'square', 0.05, muted), 150);
      break;
    default:
      playTap(muted);
      break;
  }
}

export function stopSpeaking(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore cancel errors
  }
}

export function speakText(options: SpeakOptions): void {
  const { text, lang = 'en', voiceMode = 'english_female', muted = false } = options;
  lastSpoken = options;
  if (muted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }

  try {
    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const targetLang =
      voiceMode === 'tamil_female' || lang === 'ta' ? 'ta-IN' : 'en-IN';
    utterance.lang = targetLang;

    const voices = synth.getVoices();
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith(lang === 'ta' ? 'ta' : 'en')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('en'));

    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    if (voiceMode === 'character') {
      utterance.pitch = options.pitch ?? 1.45;
      utterance.rate = options.rate ?? 0.92;
    } else if (voiceMode === 'tamil_female') {
      utterance.pitch = options.pitch ?? 1.12;
      utterance.rate = options.rate ?? 0.85;
    } else {
      utterance.pitch = options.pitch ?? 1.08;
      utterance.rate = options.rate ?? 0.88;
    }

    synth.speak(utterance);
  } catch {
    // Graceful fallback if speech synthesis is unavailable
  }
}

export function replayLastSpoken(muted = false): void {
  if (lastSpoken) {
    speakText({ ...lastSpoken, muted });
  }
}
