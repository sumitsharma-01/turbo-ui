import React from "react";
import { cva } from "class-variance-authority";

type CarTagPillVariant =
  | "primary"
  | "success"
  | "warning"
  | "neutral"
  | "error"
  | "pink"
  | "info"
  | "bright-blue";

const carTagPillVariants = cva(
  "inline-flex items-center justify-center font-medium whitespace-nowrap leading-[14px] text-[9px] rounded-tr-[8px] px-[6px] py-[1px]",
  {
    variants: {
      variant: {
        primary: "bg-brand-blue-400 text-white",
        success: "bg-green-600 text-white",
        warning: "bg-amber-300 text-slate-900",
        neutral: "bg-slate-500 text-white",
        error: "bg-red-700 text-white",
        pink: "bg-pink-500 text-white",
        info: "bg-brand-blue-400 text-white",
        "bright-blue": "bg-bright-blue-500 text-white",
      },
    },
    defaultVariants: {
      variant: "success",
    },
  },
);

interface CarTagPillProps {
  label: string;
  variant?: string;
}

const CarTagPill: React.FC<CarTagPillProps> = ({ label, variant }) => {
  const safeVariant = (variant as CarTagPillVariant) || "success";

  return (
    <div className={carTagPillVariants({ variant: safeVariant })}>{label}</div>
  );
};

export default CarTagPill;
