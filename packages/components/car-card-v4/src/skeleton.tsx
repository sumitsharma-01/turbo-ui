import React from "react";

/**
 * Skeleton loader for Car Card V4 - Small variant
 * Matches small card layout: image + title + price/EMI + business tag
 */
/* istanbul ignore next */
export const CarCardV4SmallSkeleton: React.FC = () => {
  return (
    <div className="bg-white border-[0.5px] border-slate-300 rounded-xl overflow-hidden shadow-[0_1px_3px_0_rgba(0,0,0,0.10),0_1px_2px_-1px_rgba(0,0,0,0.10)] w-[10rem] h-auto">
      {/* Image section */}
      <div className="relative w-full h-22.5 bg-slate-100 animate-pulse" />

      {/* Body section */}
      <div className="flex flex-col w-full px-2 pt-1 pb-2 gap-1.5">
        {/* Title */}
        <div className="h-4 w-full bg-slate-200 rounded-sm animate-pulse" />

        {/* Price + EMI row */}
        <div className="flex items-center gap-1">
          <div className="h-4 w-12 bg-slate-200 rounded-sm animate-pulse" />
          <div className="h-3.5 w-10 bg-slate-200 rounded-sm animate-pulse" />
        </div>

        {/* Business tag placeholder */}
        <div className="h-3.5 w-16 bg-slate-200 rounded-sm animate-pulse" />
      </div>
    </div>
  );
};

/**
 * Skeleton loader for Car Card V4 - Medium/Large variant
 * Matches medium/large card layout: image + title/subtitle + badges + USP + pricing + assurance + CTAs + footer
 */
/* istanbul ignore next */
export const CarCardV4MediumLargeSkeleton: React.FC<{
  cardSize?: "medium" | "large";
}> = ({ cardSize = "medium" }) => {
  const config = {
    medium: { width: "w-61.25", imageHeight: "h-26.5" },
    large: { width: "w-75.5", imageHeight: "h-42.5" },
  };
  const { width, imageHeight } = config[cardSize];

  return (
    <div
      className={`bg-white border-[0.5px] border-slate-200 rounded-2xl overflow-hidden shadow-[0_0_0.75rem_0_rgba(0,0,0,0.06)] ${width} h-auto`}
    >
      {/* Image section */}
      <div
        className={`relative w-full ${imageHeight} bg-slate-100 animate-pulse`}
      />

      {/* Body section */}
      <div className="flex flex-col w-full px-3 py-2 gap-1.5">
        {/* Title + Subtitle */}
        <div className="flex flex-col gap-0.5 w-full">
          <div className="h-5 w-3/4 bg-slate-200 rounded-sm animate-pulse" />
          <div className="h-4 w-1/2 bg-slate-200 rounded-sm animate-pulse" />
        </div>

        {/* Badges row */}
        <div className="flex items-center gap-1">
          <div className="h-5 w-12 bg-slate-200 rounded-md animate-pulse" />
          <div className="h-5 w-10 bg-slate-200 rounded-md animate-pulse" />
          <div className="h-5 w-14 bg-slate-200 rounded-md animate-pulse" />
          <div className="h-5 w-11 bg-slate-200 rounded-md animate-pulse" />
        </div>

        {/* USP placeholder */}
        <div className="h-4 w-1/3 bg-slate-200 rounded-full animate-pulse" />

        {/* Pricing */}
        <div className="flex flex-col gap-0.5 w-full">
          {/* Price + discount row */}
          <div className="flex items-center gap-1">
            <div className="h-5 w-20 bg-slate-200 rounded-sm animate-pulse" />
            <div className="h-3.5 w-12 bg-slate-200 rounded-2xl animate-pulse" />
          </div>
          {/* EMI row */}
          <div className="h-4 w-28 bg-slate-200 rounded-sm animate-pulse" />
        </div>
      </div>

      {/* Assurance strip */}
      <div className="h-5 w-full bg-slate-100 animate-pulse" />

      {/* CTA section */}
      <div className="flex items-center border-t border-slate-200 w-full leading-[14px]">
        <div className="flex items-center justify-center flex-1 px-2 py-1.5">
          <div className="h-4 w-24 bg-slate-200 rounded-sm animate-pulse" />
        </div>
        <div className="w-[0.5px] h-8 bg-slate-200" />
        <div className="flex items-center justify-center flex-1 px-2 py-1.5">
          <div className="h-4 w-20 bg-slate-200 rounded-sm animate-pulse" />
        </div>
      </div>

      {/* Footer section */}
      <div className="flex items-center justify-between border-t border-slate-200 px-2 py-2 w-full bg-linear-to-r from-white to-[#edebff]">
        <div className="h-4 w-24 bg-slate-200 rounded-sm animate-pulse" />
        <div className="h-4 w-12 bg-slate-200 rounded-sm animate-pulse" />
      </div>
    </div>
  );
};

/**
 * Skeleton loader for Car Card V4 List Layout
 * Matches the horizontal list card structure
 */
/* istanbul ignore next */
export const CarCardV4ListSkeleton: React.FC = () => {
  return (
    <div className="flex flex-col items-start overflow-clip relative rounded-xl shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]">
      {/* Body Row */}
      <div className="bg-white flex items-start w-full">
        {/* Thumbnail */}
        <div className="flex flex-col h-22 items-start pl-2 py-2 shrink-0">
          <div className="bg-slate-200 h-19 w-134 rounded-lg animate-pulse" />
        </div>

        {/* Content */}
        <div className="flex flex-[1_0_0] flex-col gap-1.5 items-start pb-1 pl-1.5 pr-2 pt-2">
          {/* Title */}
          <div className="flex flex-col gap-0.5 w-full">
            <div className="h-4.5 w-3/4 bg-slate-200 rounded-sm animate-pulse" />
            <div className="h-4.25 w-1/2 bg-slate-200 rounded-sm animate-pulse" />
          </div>
          {/* Price */}
          <div className="flex flex-col gap-0.5 w-full">
            <div className="h-4 w-2/3 bg-slate-200 rounded-sm animate-pulse" />
            <div className="h-4.25 w-1/2 bg-slate-200 rounded-sm animate-pulse" />
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="bg-white flex items-center gap-1 px-3 py-1 w-full">
        <div className="h-5 w-14 bg-slate-200 rounded-md animate-pulse" />
        <div className="h-5 w-9 bg-slate-200 rounded-md animate-pulse" />
        <div className="h-5 w-18 bg-slate-200 rounded-md animate-pulse" />
        <div className="h-5 w-16 bg-slate-200 rounded-md animate-pulse" />
      </div>

      {/* Footer */}
      <div className="bg-slate-50 border-t border-[#e2e8f0] flex items-center gap-1 px-3 py-1 w-full">
        <div className="h-4 w-2/3 bg-slate-200 rounded-sm animate-pulse" />
        <div className="h-4 w-15 bg-slate-200 rounded-sm animate-pulse ml-auto" />
      </div>
    </div>
  );
};
