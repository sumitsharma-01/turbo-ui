// Common border utilities that can be reused across components

export const commonBorderStyles = {
  // Dashed top border using background gradient
  "dashed-top": [
    "relative",
    "before:content-['']",
    "before:absolute",
    "before:top-0",
    "before:left-0",
    "before:right-0",
    "before:h-[0.5px]",
    "before:bg-[linear-gradient(to_right,#E2E2E2_50%,transparent_50%)]",
    "before:bg-[length:8px_0.5px]",
    "before:z-10",
  ].join(" "),
} as const;

export type CommonBorderStyles = keyof typeof commonBorderStyles;
