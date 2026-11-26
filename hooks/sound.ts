import type { ThemeSound } from 'claude-code'

// Airy deep-space shimmer in the background, and a sonar ping when Claude
// finishes. Kept quiet and sparse: it plays for hours beside someone's work.

export const SPACE_SOUND: ThemeSound = {
  ambience: {
    reverb: 0.85,
    layers: [
      // Thin solar wind: high, filtered noise that slowly opens and closes.
      {
        wave: 'pink',
        drone: true,
        gain: 0.07,
        filter: { type: 'bandpass', hz: 2400, to: 5200 },
        tremolo: { hz: 0.07, depth: 0.5 },
      },
      // A faint glassy pad an octave apart, swelling very slowly.
      {
        wave: 'sine',
        drone: true,
        notes: ['E5', 'B5'],
        gain: 0.04,
        filter: { type: 'lowpass', hz: 3000 },
        tremolo: { hz: 0.11, depth: 0.45 },
      },
      // Distant stars: rare high bell notes, one side then the other.
      {
        wave: 'bell',
        notes: ['E6', 'G#6', 'B6', 'D#7', 'F#7'],
        scatter: 0.18,
        gain: 0.05,
        attack: 0.01,
        release: 2.5,
        pan: -0.6,
      },
      {
        wave: 'bell',
        notes: ['B6', 'E7', 'F#7'],
        scatter: 0.12,
        gain: 0.04,
        attack: 0.01,
        release: 2.5,
        pan: 0.6,
      },
    ],
  },
  cues: {
    // Sonar: one clear ping and a softer echo half a second later.
    done: {
      reverb: 0.7,
      layers: [
        {
          wave: 'sine',
          notes: ['A5'],
          gain: 0.35,
          attack: 0.003,
          release: 1.8,
          filter: { type: 'bandpass', hz: 880 },
        },
        {
          wave: 'sine',
          notes: [0, 'A5'],
          step: 0.5,
          gain: 0.12,
          attack: 0.003,
          release: 1.4,
          filter: { type: 'bandpass', hz: 880 },
        },
      ],
    },
  },
}
