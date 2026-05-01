import { cva } from "class-variance-authority";

export const carouselVariants = cva(
  "relative overflow-visible mx-auto transform-gpu backface-hidden object-cover",
  {
    variants: {
      size: {
        sm: "w-1/2",
        md: "w-3/4",
        lg: "w-full",
      },
      padding: {
        none: "",
        top: "mt-160",
        all: "p-160",
      },
      marginBottom: {
        none: "",
        bottom: "mb-160",
      },
    },
    defaultVariants: {
      size: "md",
      padding: "none",
      marginBottom: "none",
    },
  },
);

export const slideVariants = cva(
  "absolute top-0 left-1/2 w-full h-auto will-change-transform transition-transform duration-500 ease-out transform-gpu flex items-center justify-center",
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
      heightMode: {
        fixed: "h-full",
        auto: "h-auto min-h-full",
      },
    },
    defaultVariants: {
      animation: "normal",
      transition: "smooth",
      heightMode: "fixed",
    },
  },
);
