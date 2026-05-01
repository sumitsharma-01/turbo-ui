import React from "react";
import { Slotmain } from "./Slotmain";
import { Divider } from "./Divider";

export interface CardContentItem {
  title: string;
  subTitle: string;
  price: string;
  image: {
    aspectRatio?: number;
    aspectRatioValue?: string;
    url?: string;
    altText?: string;
  };
}

export interface Savings {
  title: string;
  price: string;
}

export interface MultiComparisonCardProps {
  cardContent: CardContentItem[];
  savings: Savings;
  backgroundGradientColors?: string[];
  className?: string;
}

const MultiComparisonCard = ({
  cardContent = [],
  savings,
  backgroundGradientColors = [],
  className,
}: MultiComparisonCardProps): JSX.Element => {
  const hasCustomGradient = Boolean(backgroundGradientColors?.length);
  const defaultGradient =
    "bg-[linear-gradient(358deg,rgba(6,6,6,0)_0%,rgba(42,42,42,0.48)_48%,rgba(81,81,81,1)_100%),linear-gradient(0deg,rgba(0,0,0,1)_0%,rgba(0,0,0,1)_100%)]";
  const gradientStyle = hasCustomGradient
    ? {
        background: `linear-gradient(339deg, ${backgroundGradientColors?.join(", ")})`,
      }
    : undefined;

  return (
    <div
      className={`flex flex-col w-full max-w-[18rem] min-w-[16rem] h-72 items-start justify-end relative top-5 left-5 rounded-[20px] overflow-hidden ${
        !hasCustomGradient ? defaultGradient : ""
      } ${className || ""}`}
      style={gradientStyle}
    >
      <div className="flex flex-col items-center justify-center gap-2 px-4 py-0 relative flex-1 self-stretch w-full grow">
        {/* Map through cardContent array */}
        {cardContent.map((item, index) => (
          <React.Fragment key={index}>
            {/* Card Section */}
            <div className="flex items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
              <Slotmain
                className="!h-[83px] !left-[unset] !w-[124px] !top-[unset]"
                imageUrl={item.image?.url}
                imageAlt={item.image?.altText}
              />

              <div className="flex flex-col items-end justify-center gap-1 relative flex-1 grow">
                <div className="flex flex-col gap-1 items-start relative self-stretch w-full flex-[0_0_auto]">
                  {item.title && (
                    <div className="mt-[-1px] text-white-alpha-50 relative self-stretch font-medium text-fs-110 text-right line-clamp-1">
                      {item.title}
                    </div>
                  )}
                  {item.subTitle && (
                    <div className="text-white-alpha-80 relative self-stretch font-medium text-fs-110 text-right line-clamp-1">
                      {item.subTitle}
                    </div>
                  )}
                </div>

                {item.price && (
                  <div className="relative self-stretch h-5 font-semibold text-fs-170 text-white text-right whitespace-nowrap overflow-hidden text-ellipsis">
                    {item.price}
                  </div>
                )}
              </div>
            </div>

            {/* Divider - Add after each item if there's a next item */}
            {index < cardContent.length - 1 && <Divider />}
          </React.Fragment>
        ))}
      </div>

      {/* ----------- Conclusion Section (Savings) ----------- */}
      {savings && (
        <div className="flex items-center justify-center gap-2 px-0 py-3 relative self-stretch w-full bg-white-alpha-30">
          {savings.title && (
            <div className="font-medium text-fs-130 text-white whitespace-nowrap">
              {savings.title}
            </div>
          )}
          {savings.price && (
            <div className="mt-[-1.01px] font-semibold text-fs-170 text-white whitespace-nowrap">
              {savings.price}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MultiComparisonCard;
