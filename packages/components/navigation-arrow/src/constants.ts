// Navigation arrow gradient tokens
export const navigationGradients = {
  light: {
    left: "linear-gradient(270deg, rgba(255,255,255,0.00) 0%, rgba(255,255,255,0.50) 50.05%, #FFF 100%)",
    right:
      "linear-gradient(90deg, rgba(255,255,255,0.00) 0%, rgba(255,255,255,0.50) 50.05%, #FFF 100%)",
  },
  dark: {
    left: "linear-gradient(270deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.50) 50.05%, #000 100%)",
    right:
      "linear-gradient(90deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.50) 50.05%, #000 100%)",
  },
} as const;
