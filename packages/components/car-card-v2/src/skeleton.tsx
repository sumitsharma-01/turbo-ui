import React from "react";
import { cn } from "@/utils/cn";

/**
 * Skeleton loader for Car Card V2
 * Matches the exact layout structure from Figma design
 * Total height: 296px (18.5rem)
 */
/* istanbul ignore next */
interface CarCardV2SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

const CarCardV2Skeleton: React.FC<CarCardV2SkeletonProps> = ({
  className,
  ...props
}) => {
  return (
    <div
      data-testid="car-card-v2-skeleton"
      className={cn(
        "bg-white rounded-2xl overflow-hidden shadow-[0px_0px_12px_0px_rgba(0,0,0,0.06)] h-[20.25rem]",
        className,
      )}
      {...props}
    >
      {/* Image section - 162px = 10.125rem */}
      <div className="relative w-full h-[10.125rem] bg-slate-100 overflow-hidden" />

      {/* Body section - 134px = 8.375rem */}
      <div className="flex flex-col w-full h-[8.375rem]">
        {/* Details section with top padding for badge space */}
        <div className="flex flex-col gap-80 h-[6.25rem] w-full pt-[1.625rem]">
          {/* Name and Price row - 63px */}
          <div className="flex justify-between px-120">
            {/* Car Name and Tags - left side */}
            <div className="flex flex-col gap-80 w-[13rem]">
              <div className="h-[2.1875rem] w-full bg-slate-200 rounded-60 animate-pulse" />
              <div className="h-[1.25rem] w-[12.3125rem] bg-slate-200 rounded-60 animate-pulse" />
            </div>

            {/* Price Subheading - right side */}
            <div className="flex flex-col w-[6.1875rem] h-[3.75rem]">
              <div className="h-[2rem] w-full bg-slate-200 rounded-60 animate-pulse" />
            </div>
          </div>

          {/* Assurance strip placeholder - 26px */}
          <div className="h-[3.3125rem] w-full bg-slate-100" />
        </div>

        {/* CTA section - 34px = 2.125rem */}
        <div className="flex items-center h-[2.125rem] border-t border-slate-200">
          {/* Free test drive button */}
          <div className="flex items-center justify-center flex-1 h-full">
            <div className="h-160 w-[7.0625rem] bg-slate-200 rounded-120 animate-pulse" />
          </div>

          {/* Divider */}
          <div className="w-px h-full bg-slate-200" />

          {/* View Details button */}
          <div className="flex items-center justify-center flex-1 h-full">
            <div className="h-160 w-[6.125rem] bg-slate-200 rounded-120 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarCardV2Skeleton;
