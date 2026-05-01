import { cva } from "class-variance-authority";

export const overlayVariants = cva(
  "fixed inset-0 z-9999 flex justify-center items-end",
  {
    variants: {
      isOpen: {
        true: "animate-fade-in",
        false: "animate-fade-out",
      },
    },
    defaultVariants: {
      isOpen: false,
    },
  },
);

export const backdropVariants = "absolute inset-0 bg-neutral-950 opacity-60";

export const contentVariants = cva(
  "relative bg-white rounded-t-2xl w-full mx-auto",
  {
    variants: {
      isOpen: {
        true: "animate-slide-up",
        false: "animate-slide-down",
      },
    },
    defaultVariants: {
      isOpen: false,
    },
  },
);

export const closeButtonVariants =
  "absolute top-4 right-4 z-10 w-7 h-7 flex items-center justify-center rounded-full bg-white shadow-md hover:shadow-lg transition-shadow";

export const mediaVariants =
  "aspect-[16/9] w-full rounded-t-2xl overflow-hidden";

export const imageVariants = "w-full h-full object-cover";

export const headerVariants = "px-3 pt-4 pb-3 text-center";

export const titleVariants = cva(
  "text-xl font-semibold leading-tight text-slate-900",
  {
    variants: {
      hasSubtitle: {
        true: "mb-1",
        false: "",
      },
    },
    defaultVariants: {
      hasSubtitle: false,
    },
  },
);

export const subtitleVariants =
  "text-xl font-semibold leading-tight text-slate-900";

export const descriptionVariants =
  "px-3 pb-1 text-center text-slate-500 text-sm leading-relaxed";

export const buttonContainerVariants = cva("w-full px-3 py-4", {
  variants: {
    align: {
      horizontal: "flex gap-2",
      vertical: "space-y-2",
    },
  },
  defaultVariants: {
    align: "horizontal",
  },
});

export const buttonVariants = cva(
  "px-4 py-3 text-base font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2",
  {
    variants: {
      type: {
        PRIMARY:
          "bg-brand-blue-300 text-white hover:bg-brand-blue-400 focus:ring-brand-blue-300 shadow-sm hover:shadow-md",
        SECONDARY:
          "border border-brand-blue-300 text-brand-blue-300 bg-white hover:bg-brand-blue-50 focus:ring-brand-blue-300",
      },
      align: {
        horizontal: "flex-1",
        vertical: "w-full",
      },
    },
    defaultVariants: {
      type: "PRIMARY",
      align: "horizontal",
    },
  },
);

export const errorTextVariants =
  "px-3 pb-1 text-center text-race-flame-700 text-sm leading-relaxed";

export const iconVariants = "h-5 w-5 text-slate-600";
