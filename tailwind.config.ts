// tailwind.config.ts (ESM format) - Uses theme package configuration
import { createTailwindConfig } from "./packages/theme/src/tailwind-config";

// Create configuration with project-specific content paths
const config = createTailwindConfig({
  content: [
    "./packages/**/*.{js,ts,jsx,tsx}",
    ".storybook/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "media",
});

export default config;
