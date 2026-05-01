import { cn } from "@/utils/cn";
import { cva } from "class-variance-authority";
import React from "react";
import type { CardContentData } from "./types";

interface ColumnProps extends CardContentData {
  className?: string;
}

const pointerIconClass = cva(
  "text-fs-130 inline-flex items-center h-100 w-100 mr-60",
);

/**
 * Generates border styles using gradient backgrounds on the container
 * Uses multiple background layers to create left and right borders
 * @returns Object with className and style for border styling
 */
const generateBorderStyles = (): {
  className: string;
  style: React.CSSProperties;
} => {
  // Border height percentage - increased to 70% for longer borders
  const borderHeightPercent = 70;

  // Left border gradient: white at top, opacity decreases, transparent after borderHeightPercent%
  const leftBorderGradient = `linear-gradient(to bottom, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.4) 30%, rgba(255,255,255,0.2) 50%, transparent ${borderHeightPercent}%)`;

  // Right border gradient: same as left
  const rightBorderGradient = `linear-gradient(to bottom, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.4) 30%, rgba(255,255,255,0.2) 50%, transparent ${borderHeightPercent}%)`;

  // Create borders using background-image with multiple layers
  const borderStyle: React.CSSProperties = {
    backgroundImage: `${leftBorderGradient}, ${rightBorderGradient}`,
    backgroundSize: `1px ${borderHeightPercent}%, 1px ${borderHeightPercent}%`,
    backgroundPosition: "left top, right top",
    backgroundRepeat: "no-repeat, no-repeat",
  };

  return {
    className: "relative",
    style: borderStyle,
  };
};

// const columnVariants = cva(
//   "flex flex-col w-[8.0625rem] h-[13.625rem] items-center relative rounded-2xl overflow-hidden border-t border-gray-300 [&>*]:relative [&>*]:z-[3]",
//   {
//     variants: {
//       type: {
//         bad: `
//           before:content-['']
//           before:absolute
//           before:top-0
//           before:left-1/2
//           before:-translate-x-1/2
//           before:w-[40%]
//           before:h-[35%]
//           before:[background:linear-gradient(180deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0)_100%)]
//           before:[clip-path:polygon(0%_0%,100%_0%,50%_100%)]
//           before:z-[1]
//           before:pointer-events-none
//           after:content-['']
//           after:absolute
//           after:top-0
//           after:left-0
//           after:right-0
//           after:h-[70%]
//           after:[clip-path:polygon(0%_0%,100%_0%,100%_70%,0%_70%)]
//           after:[background-image:linear-gradient(to_bottom,rgba(255,255,255,0.4)_0%,rgba(0,0,0,1)_70%,rgba(0,0,0,1)_100%),linear-gradient(to_bottom,rgba(255,255,255,0.4)_0%,rgba(0,0,0,1)_70%,rgba(0,0,0,1)_100%)]
//           after:[background-size:1px_100%,1px_100%]
//           after:[background-position:left_top,right_top]
//           after:[background-repeat:no-repeat,no-repeat]
//           after:pointer-events-none
//           after:z-[2]
//           [box-shadow:inset_0_-1px_0_0_black]
//         `,
//         good: `
//           after:content-['']
//           after:absolute
//           after:top-0
//           after:left-0
//           after:w-px
//           after:h-[70%]
//           after:[clip-path:polygon(0%_0%,100%_0%,100%_70%,0%_70%)]
//           after:[background:linear-gradient(to_bottom,rgba(255,255,255,0.4)_0%,rgba(0,0,0,1)_70%,rgba(0,0,0,1)_100%)]
//           after:pointer-events-none
//           after:z-[2]
//           before:content-['']
//           before:absolute
//           before:top-0
//           before:right-0
//           before:w-px
//           before:h-[70%]
//           before:[clip-path:polygon(0%_0%,100%_0%,100%_70%,0%_70%)]
//           before:[background:linear-gradient(to_bottom,rgba(255,255,255,0.4)_0%,rgba(0,0,0,1)_70%,rgba(0,0,0,1)_100%)]
//           before:pointer-events-none
//           before:z-[2]
//           [box-shadow:inset_0_-1px_0_0_black]
//         `,
//       },
//     },
//     defaultVariants: {
//       type: "good",
//     },
//   },
// );

const columnVariants = cva(
  "flex flex-col w-[8.0625rem] h-[13.625rem] items-center relative rounded-2xl overflow-hidden border-t border-gray-300 [&>*]:relative [&>*]:z-[3]",
  {
    variants: {
      type: {
        bad: "",
        good: "",
      },
    },
    defaultVariants: {
      type: "good",
    },
  },
);

const headingVariants = cva(
  "relative flex-1 mt-[-1px] font-semibold text-white text-fs-110 text-center line-clamp-1",
);

const subheadingVariants = cva(
  "relative self-stretch opacity-60 font-medium text-white-alpha-60 text-fs-110 text-center line-clamp-1",
);

const valueVariants = cva(
  "relative self-stretch font-semibold text-slate-200 text-fs-130 text-center line-clamp-1",
);

const conclusionVariants = cva(
  "relative w-fit mt-[-1px] font-semibold text-red-400 text-fs-130 whitespace-nowrap",
);

export const Column: React.FC<ColumnProps> = ({
  title,
  values,
  finalPrice,
  type = "good",
  className,
}) => {
  const { value: finalValue, color, icon } = finalPrice || {};
  const borderStyles = generateBorderStyles();

  return (
    <div
      className={cn(
        columnVariants({ type }),
        borderStyles.className,
        className,
      )}
      style={borderStyles.style}
    >
      {/* Heading */}
      <div className="flex items-center justify-center gap-2.5 px-1.5 py-2.5 relative self-stretch w-full flex-[0_0_auto] rounded-lg">
        <div className={cn(headingVariants())}>{title}</div>
      </div>

      {/* Sections */}
      {values?.map((item, index) => {
        return (
          <div
            key={`section-${index}`}
            className="flex flex-col items-center justify-center px-1.5 py-[3px] relative flex-1 self-stretch w-full grow rounded-lg"
          >
            <div className={cn(subheadingVariants())}>{item?.title}</div>
            <div className={cn(valueVariants())}>{item?.value}</div>
          </div>
        );
      })}

      {/* Conclusion */}
      <div className="flex flex-col min-h-[2.375rem] items-center justify-center gap-0.5 px-[1.0625rem] py-1.5 pb-2 relative self-stretch w-full rounded-lg">
        <div className="inline-flex items-center justify-center gap-0.5 relative flex-[0_0_auto] ml-[-0.625rem] mr-[-0.625rem]">
          <div
            className={cn(conclusionVariants())}
            style={{ color: color || "white" }}
          >
            {icon && (
              <span className={cn(pointerIconClass(), icon)} aria-hidden />
            )}
            {finalValue}
          </div>
        </div>
      </div>
    </div>
  );
};
