import { cva } from "class-variance-authority";

export const carouselVariants = cva(
  "relative overflow-visible mx-auto transform-gpu backface-hidden object-cover",
  {
    variants: {
      theme: {
        light: "bg-white-500 text-neutral-900",
        dark: "bg-neutral-950 text-white-500",
      },
      size: {
        sm: "w-1/2",
        md: "w-3/4",
        lg: "w-full",
      },
      padding: {
        none: "",
        top: "pt-160",
        all: "p-160",
      },
    },
    defaultVariants: {
      theme: "light",
      size: "md",
      padding: "none",
    },
  },
);

export const slideVariants = cva(
  "absolute top-0 left-0 w-full will-change-transform transition-transform duration-500 ease-out transform-gpu",
  {
    variants: {
      animation: {
        fast: "duration-300",
        normal: "duration-500",
        slow: "duration-700",
      },
      transition: {
        smooth: "ease-out",
        bounce: "ease-in-out",
        sharp: "ease-in",
      },
    },
    defaultVariants: {
      animation: "normal",
      transition: "smooth",
    },
  },
);

export const imageVariants = cva(
  "w-full h-full object-cover select-none cursor-pointer",
  {
    variants: {
      rounded: {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
      },
      hover: {
        none: "",
        scale: "hover:scale-105 transition-transform duration-200",
        brightness: "hover:brightness-110 transition-all duration-200",
        opacity: "hover:opacity-90 transition-opacity duration-200",
      },
    },
    defaultVariants: {
      rounded: "md",
      hover: "scale",
    },
  },
);
