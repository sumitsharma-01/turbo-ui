/* istanbul ignore file */
import { cva } from "class-variance-authority";

export type CardPillTone =
  | "purple"
  | "yellow"
  | "red"
  | "gray"
  | "black"
  | "green";

export const cardPillClass = cva(
  "inline-flex items-center justify-center font-medium font-geist gap-60 h-280 px-100 whitespace-nowrap overflow-hidden rounded-tl-160 rounded-br-160 text-fs-110",
  {
    variants: {
      tone: {
        purple: "bg-pop-purple-900 text-white-500",
        yellow: "bg-amber-700 text-white-500",
        red: "bg-red-500 text-white-500",
        gray: "bg-slate-300 text-slate-900",
        black: "bg-slate-900 text-white-500",
        green: "bg-mint-green-900 text-white-500",
      },
    },
    defaultVariants: {
      tone: "purple",
    },
  },
);
