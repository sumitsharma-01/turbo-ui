import React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/utils/cn";
import type { Mode } from "@/utils/mode";
import { Modes } from "@/utils/mode";
import { getIconClass } from "@/packages/theme/src";

export type RegPlateSize = "sm" | "md" | "lg";

export interface RegPlateProps {
  /** Registration number text to display */
  text: string;
  /** Theme variant - light or dark */
  theme?: Mode;
  /** Size variant - sm, md, or lg */
  size?: RegPlateSize;
}

const containerVariants = cva(
  "inline-flex items-center overflow-hidden border-solid",
  {
    variants: {
      theme: {
        [Modes.Light]: "border-slate-900",
        [Modes.Dark]: "border-white-500",
      },
      size: {
        sm: "h-200 rounded-40 border-[0.5px]",
        md: "h-240 rounded-60 border-1",
        lg: "h-[2.375rem] rounded-80 border-[1.5px]",
      },
    },
    defaultVariants: {
      theme: Modes.Light,
      size: "sm",
    },
  },
);

const badgeContainerVariants = cva(
  "flex items-center justify-center self-stretch bg-brand-blue-400",
  {
    variants: {
      size: {
        sm: "p-20",
        md: "p-40",
        lg: "p-60",
      },
    },
    defaultVariants: {
      size: "sm",
    },
  },
);

const iconVariants = cva("text-white-500", {
  variants: {
    size: {
      sm: "text-3xs",
      md: "text-2xs",
      lg: "text-sm",
    },
  },
  defaultVariants: {
    size: "sm",
  },
});

const textContainerVariants = cva(
  "flex items-center justify-center gap-100 border-l-[0.5px] border-solid self-stretch",
  {
    variants: {
      theme: {
        [Modes.Light]: "bg-white-500 text-slate-900",
        [Modes.Dark]: "bg-slate-900 text-white-500",
      },
      size: {
        sm: "py-20 px-80",
        md: "py-20 px-40",
        lg: "py-80 px-40",
      },
    },
    defaultVariants: {
      theme: Modes.Light,
      size: "sm",
    },
  },
);

const textVariants = cva("whitespace-nowrap tracking-wider", {
  variants: {
    size: {
      sm: "text-3xs font-medium",
      md: "text-fs-130 font-semibold",
      lg: "text-fs-150 font-semibold",
    },
  },
  defaultVariants: {
    size: "sm",
  },
});

const RegPlate: React.FC<RegPlateProps> = ({
  text,
  theme = Modes.Light,
  size = "sm",
}) => {
  return (
    <div className={cn(containerVariants({ theme, size }))}>
      {/* Badge with chakra icon */}
      <div className={badgeContainerVariants({ size })}>
        <i className={cn(getIconClass("chakra"), iconVariants({ size }))} />
      </div>
      {/* Text container */}
      <div className={textContainerVariants({ theme, size })}>
        <span className={textVariants({ size })}>{text}</span>
      </div>
    </div>
  );
};

export default RegPlate;
