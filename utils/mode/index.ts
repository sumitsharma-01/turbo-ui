export const Modes = {
  Light: 'light',
  Dark: 'dark',
} as const;

export type Mode = typeof Modes[keyof typeof Modes];


