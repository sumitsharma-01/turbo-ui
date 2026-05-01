import { cva } from "class-variance-authority";

export const overlayVariants = cva(
  "fixed inset-0 z-9999 flex transition-opacity duration-350 ease-in-out",
  {
    variants: {
      isOpen: {
        true: "opacity-100",
        false: "opacity-0",
      },
      position: {
        left: "justify-start",
        right: "justify-end",
      },
    },
    defaultVariants: {
      isOpen: false,
      position: "right",
    },
  },
);

export const contentVariants = cva(
  "relative bg-white-500 h-full shadow-lg flex flex-col transition-transform duration-350 ease-in-out",
  {
    variants: {
      isOpen: {
        true: "translate-x-0",
        false: "",
      },
      position: {
        left: "",
        right: "",
      },
    },
    compoundVariants: [
      {
        isOpen: false,
        position: "left",
        class: "-translate-x-full",
      },
      {
        isOpen: false,
        position: "right",
        class: "translate-x-full",
      },
    ],
    defaultVariants: {
      isOpen: false,
      position: "right",
    },
  },
);

export const backdropVariants =
  "absolute inset-0 bg-neutral-950 opacity-60 transition-opacity duration-350 ease-in-out";

export const headerVariants =
  "flex items-center justify-between gap-120 p-4 border-b border-slate-200";

export const titleVariants = cva("text-fs-200 font-semibold text-slate-950", {
  variants: {
    hasSubtitle: {
      true: "mb-40",
      false: "",
    },
  },
});

export const subtitleVariants = "text-fs-120 font-regular text-slate-500";

export const contentBodyVariants = "flex-1 overflow-auto";

export const buttonContainerVariants = cva(
  "flex gap-120 p-4 border-t border-slate-200 bg-white-500",
  {
    variants: {
      buttonCount: {
        1: "justify-center",
        2: "justify-between",
      },
    },
    defaultVariants: {
      buttonCount: 2,
    },
  },
);
