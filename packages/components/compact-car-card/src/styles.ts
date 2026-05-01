import { cva } from "class-variance-authority";

// Main card container - only use cva for variants
export const cardClass = cva(
  "block flex flex-col relative rounded-2xl overflow-hidden border-hairline border-solid border-slate-200 h-[15.625rem] w-[14.625rem]",
  {
    variants: {
      theme: {
        light: "bg-white-500",
        dark: "bg-neutral-800",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);
