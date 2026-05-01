import { cva, type VariantProps } from "class-variance-authority";

export const tooltipVariants = cva(
  "absolute px-120 py-80 rounded-80 text-fs-130 font-medium leading-tight shadow-lg transition-opacity duration-200 pointer-events-none w-max",
  {
    variants: {
      variant: {
        dark: "bg-slate-900 text-white border border-slate-700",
        light: "bg-white text-slate-900 border border-slate-200",
      },
      visible: {
        true: "opacity-100 visible",
        false: "opacity-0 invisible",
      },
    },
    defaultVariants: {
      variant: "dark",
      visible: false,
    },
  },
);

export const arrowVariants = cva("absolute w-80 h-80 rotate-45 border", {
  variants: {
    theme: {
      dark: "bg-slate-900 border-slate-700",
      light: "bg-white border-slate-200",
    },
    direction: {
      top: "-bottom-1 border-t-0 border-l-0",
      bottom: "-top-1 border-b-0 border-r-0",
      left: "-right-1 border-l-0 border-b-0",
      right: "-left-1 border-r-0 border-t-0",
    },
    alignment: {
      top: "top-120",
      center: "",
      bottom: "bottom-120",
      left: "left-160",
      right: "right-160",
    },
  },
  compoundVariants: [
    {
      direction: ["top", "bottom"],
      alignment: "center",
      class: "left-1/2 -translate-x-1/2",
    },
    {
      direction: ["left", "right"],
      alignment: "center",
      class: "top-1/2 -translate-y-1/2",
    },
  ],
  defaultVariants: {
    theme: "dark",
    direction: "top",
    alignment: "center",
  },
});

export type TooltipVariantsProps = VariantProps<typeof tooltipVariants>;
export type ArrowVariantsProps = VariantProps<typeof arrowVariants>;
