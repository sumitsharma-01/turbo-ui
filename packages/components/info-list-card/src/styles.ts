import { cva } from "class-variance-authority";

export const outerContainerClass = cva("w-full p-120");

export const containerClass = cva(
  "w-full border-[0.5px] border-solid rounded-160 overflow-clip px-120 py-120 flex flex-col justify-center gap-80",
  {
    variants: {
      theme: {
        light: "bg-white border-slate-200",
        dark: "bg-slate-900 border-slate-700",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

export const rowClass = cva("w-full flex items-start gap-120");

export const slotClass = cva(
  "size-400 shrink-0 rounded-full border-hairline border-lego-color-border-brand-subtle-rest bg-lego-color-surface-brand-subtle-rest flex items-center justify-center",
);

export const slotImageContainerClass = cva(
  "size-400 shrink-0 flex items-center justify-center overflow-clip",
);

export const slotIconClass = cva(
  "size-240 text-lego-color-icon-brand-primary-rest inline-flex items-center justify-center leading-none",
);

export const slotImageClass = cva("size-full object-cover");

export const contentClass = cva("flex flex-1 min-w-0 flex-col gap-60");

export const textWrapperClass = cva("flex flex-col gap-40 w-full min-w-0");

export const titleClass = cva("font-medium text-fs-130 leading-180 w-full", {
  variants: {
    theme: {
      light: "text-slate-500",
      dark: "text-slate-300",
    },
  },
  defaultVariants: {
    theme: "light",
  },
});

export const descriptionClass = cva(
  "font-medium text-fs-150 leading-180 w-full",
  {
    variants: {
      theme: {
        light: "text-slate-900",
        dark: "text-white",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

export const linksClass = cva("flex items-center justify-start gap-120");

export const linkClass = cva(
  "inline-flex min-h-180 items-center justify-center gap-20 clickBlur",
);

export const linkIconClass = cva("size-120", {
  variants: {
    theme: {
      light: "text-lego-color-icon-brand-primary-rest",
      dark: "text-white",
    },
  },
  defaultVariants: {
    theme: "light",
  },
});

export const dividerClass = cva("w-full px-40 py-40");

export const dividerLineClass = cva("w-full h-0 border-t border-dashed", {
  variants: {
    theme: {
      light: "border-slate-200",
      dark: "border-slate-700",
    },
  },
  defaultVariants: {
    theme: "light",
  },
});
