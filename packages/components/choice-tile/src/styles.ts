import { cva } from "class-variance-authority";

export const tileVariants = cva(
  "relative isolate w-full overflow-hidden rounded-160 cursor-pointer clickBlur before:content-[''] before:absolute before:inset-0 before:z-20 before:rounded-160 before:pointer-events-none",
  {
    variants: {
      selected: {
        true: "before:shadow-choice-tile-border-selected",
        false: "shadow-choice-tile before:shadow-choice-tile-border",
      },
    },
    defaultVariants: {
      selected: false,
    },
  },
);
