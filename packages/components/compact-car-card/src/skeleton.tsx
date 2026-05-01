import React from "react";

/**
 * Skeleton loader for Compact Car Card
 * Matches the exact layout structure of the CompactCarCard
 * Total height: ~15.625rem (250px)
 */
/* istanbul ignore next */
const CompactCarCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border-hairline border-solid border-slate-200 h-[15.625rem] w-[14.625rem]">
      {/* Image section - 6.625rem */}
      <div className="relative w-full h-[6.625rem] bg-slate-100 overflow-hidden" />

      {/* Badges section - 1rem */}
      <div className="relative w-full h-[1rem] bg-white">
        <div className="w-full bg-white-500 h-160"></div>
      </div>

      {/* Content section - 6rem */}
      <div className="flex flex-col px-80 w-full h-[6rem] justify-start">
        {/* Car name and variant */}
        <div className="flex flex-col gap-40">
          <div className="h-[1.125rem] w-[10rem] bg-slate-200 rounded-60 animate-pulse" />
          <div className="h-[0.875rem] w-[8rem] bg-slate-200 rounded-60 animate-pulse" />
        </div>

        {/* Specs badges */}
        <div className="flex items-center gap-40 pt-60">
          <div className="h-[1rem] w-[2.5rem] bg-slate-200 rounded-60 animate-pulse" />
          <div className="h-[1rem] w-[2.5rem] bg-slate-200 rounded-60 animate-pulse" />
          <div className="h-[1rem] w-[2.5rem] bg-slate-200 rounded-60 animate-pulse" />
        </div>

        {/* Price section */}
        <div className="flex flex-col pt-40 gap-20">
          <div className="h-[1.125rem] w-[6rem] bg-slate-200 rounded-60 animate-pulse" />
          <div className="h-[0.75rem] w-[8rem] bg-slate-200 rounded-60 animate-pulse" />
        </div>
      </div>

      {/* Footer section - 1.5rem */}
      <div className="flex w-full h-240 gap-80 items-center justify-between py-20 px-80">
        <div className="h-[1.25rem] w-[8rem] bg-slate-200 rounded-40 animate-pulse" />
        <div className="h-[1rem] w-[4rem] bg-slate-200 rounded-40 animate-pulse" />
      </div>
    </div>
  );
};

export default CompactCarCardSkeleton;
