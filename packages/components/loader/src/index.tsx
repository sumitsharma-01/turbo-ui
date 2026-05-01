/* istanbul ignore file */
import { cn } from "@/utils/cn";
import { cva } from "class-variance-authority";
import React from "react";
import type { LoaderProps } from "./types";

const loaderVariants = cva(
  "inline-block animate-spin rounded-full border-solid",
  {
    variants: {
      size: {
        sm: "h-160 w-160 border-[3px]",
        md: "h-240 w-240 border-[3px]",
        lg: "h-320 w-320 border-[4px]",
        xl: "h-400 w-400 border-[5px]",
      },
      color: {
        primary: "border-brand-blue-200 border-t-brand-blue-300",
        white: "border-white-alpha-30 border-t-white-500",
        dark: "border-slate-300 border-t-slate-900",
      },
    },
    defaultVariants: {
      size: "md",
      color: "primary",
    },
  },
);

const Loader: React.FC<LoaderProps> = ({
  size = "md",
  color = "primary",
  className,
  overlay = false,
  overlayBg = "rgba(0, 0, 0, 0.5)",
  overlayPosition = "fixed",
}) => {
  const spinner = (
    <div
      className={cn(loaderVariants({ size, color }), className)}
      role="status"
      aria-label="Loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );

  if (overlay) {
    return (
      <div
        className={cn(
          "inset-0 z-50 flex items-center justify-center rounded-120",
          overlayPosition === "fixed" ? "fixed" : "absolute",
        )}
        style={{ backgroundColor: overlayBg }}
      >
        {spinner}
      </div>
    );
  }

  return spinner;
};

export type { LoaderProps };
export default Loader;
export { Loader };
