import { cva } from "class-variance-authority";

export const searchBarVariants = cva(
  "w-full relative outline-none bg-transparent w-full text-base font-normal h-[40px] px-2.5 py-3 flex gap-2 items-center rounded-[12px] shadow-sm border w-full overflow-hidden clickBlur",
  {
    variants: {
      theme: {
        light: "bg-white text-slate-500 border-slate-200",
        dark: "border-white-alpha-10 bg-white-alpha-20 text-white-alpha-60",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);
