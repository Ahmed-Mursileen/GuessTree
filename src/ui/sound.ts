// sound.ts - short sounds made in the browser, so no sound files are needed.

type Note = { pitch: number; at: number; length: number }; // pitch in hertz, times in seconds

const SOUNDS = {
  answer: [{ pitch: 520, at: 0, length: 0.08 }],
  unknown: [{ pitch: 390, at: 0, length: 0.1 }, { pitch: 330, at: 0.09, length: 0.12 }],
  guess: [{ pitch: 440, at: 0, length: 0.1 }, { pitch: 587, at: 0.1, length: 0.1 }, { pitch: 740, at: 0.2, length: 0.2 }],
  wrong: [{ pitch: 300, at: 0, length: 0.15 }, { pitch: 230, at: 0.15, length: 0.28 }],
  win: [523, 659, 784, 1047].map((pitch, index) => ({ pitch, at: index * 0.12, length: 0.22 })),
} satisfies Record<string, Note[]>;

export type Sound = keyof typeof SOUNDS;

const KEY = 'guesstree-2:sound';
let context: AudioContext | null = null;

export function soundIsOn(): boolean {
  try {
    return localStorage.getItem(KEY) !== 'off';
  } catch {
    return true;
  }
}

export function setSound(on: boolean): void {
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off');
  } catch {
    // The choice is not kept, but the button still works until the page is closed.
  }
}

export function playSound(name: Sound): void {
  if (!soundIsOn()) return;
  try {
    context ??= new AudioContext();
    for (const note of SOUNDS[name]) {
      const start = context.currentTime + note.at;
      const tone = context.createOscillator();
      const volume = context.createGain();
      tone.type = 'triangle';
      tone.frequency.value = note.pitch;
      volume.gain.setValueAtTime(0.12, start);
      volume.gain.exponentialRampToValueAtTime(0.001, start + note.length); // fade out, so there is no click
      tone.connect(volume).connect(context.destination);
      tone.start(start);
      tone.stop(start + note.length);
    }
  } catch {
    // No sound is not a problem for the game.
  }
}
