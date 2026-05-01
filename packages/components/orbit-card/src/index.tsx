/* istanbul ignore file - added for now */

import { cn } from "@/utils/cn";
import { Modes } from "@/utils/mode";
import Button, { type ButtonCTA } from "@cspl/button";
import LineTitle from "@cspl/line-title";
import OrbitSliderCard from "@cspl/orbit-slider-card";
import Slider from "@cspl/slider";
import React, { useState } from "react";
import {
  bgWrapperClass,
  headerVariants,
  imageClass,
  sliderItemsClass,
  wrapperClass,
} from "./styles";
import type { OrbitCardProps } from "./types";

const OrbitCard: React.FC<OrbitCardProps> = ({
  widgetHeader,
  sliderItems = [],
  media,
  cta,
  redirectionLinks,
  onClick,
  onPimaryCtaClick,
  onPrevious,
  onNext,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const addVehicleCta = {
    text: cta?.text || "Manage this car",
    size: "medium",
    variant: "white",
  } as ButtonCTA;

  const handlePrevious = (e: React.MouseEvent<HTMLButtonElement>) => {
    const idx = currentIndex === 0 ? sliderItems.length - 1 : currentIndex - 1;
    setCurrentIndex(idx);
    onPrevious?.(e, sliderItems[idx], idx);
  };

  const handleNext = (e: React.MouseEvent<HTMLButtonElement>) => {
    const idx = currentIndex === sliderItems.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(idx);
    onNext?.(e, sliderItems[idx], idx);
  };

  const currentSliderItem = sliderItems[currentIndex];
  const hasSliderItems = sliderItems.length > 0;
  const hasHeader = Boolean(
    widgetHeader?.title || widgetHeader?.subTitle || widgetHeader?.description,
  );

  return (
    <div className="relative bg-brand-blue-500 my-160">
      <div className={wrapperClass({ hasHeader: hasHeader ?? false })}>
        {/* Widget Header */}
        {widgetHeader && Object.keys(widgetHeader)?.length && (
          <div className={cn(headerVariants({ hasTag: !!widgetHeader.tag }))}>
            <LineTitle widgetHeader={widgetHeader} mode={Modes.Dark} />
          </div>
        )}

        <div className="flex flex-col gap-2 relative px-120">
          {/* Registration Number Plate */}
          {hasSliderItems && currentSliderItem && (
            <div className="w-23 h-200 flex items-center rounded-sm overflow-hidden border-[0.5px] border-brand-blue-200 mx-auto">
              <div className="flex items-center justify-center px-0.5 py-0.75 bg-white h-full w-2.25">
                <img
                  src="https://static-cdn.cars24.com/qa/cms/2025/08/21/aad64109-1025-419f-a941-8a170ec15ab6Capa_1.svg"
                  className="min-w-1.75 min-h-1.75"
                  alt="reg no"
                />
              </div>
              <div className="flex items-center justify-center w-full h-full py-0.75">
                <p className="font-medium text-2xs text-white-500 leading-[140%]">
                  {currentSliderItem.registrationNumber}
                </p>
              </div>
            </div>
          )}

          {/* Vehicle Image with Navigation Arrows */}
          {hasSliderItems && currentSliderItem && (
            <div
              className={sliderItemsClass({
                hasHeader: hasHeader ?? false,
              })}
            >
              {/* Left Navigation Arrow */}
              {sliderItems.length > 1 && (
                <button
                  onClick={handlePrevious}
                  className="focus:outline-none hover:opacity-80 transition-opacity flex-shrink-0"
                  aria-label="Previous vehicle"
                >
                  <img
                    src="https://static-cdn.cars24.com/qa/cms/2025/08/21/5c7a5422-8368-4fc7-a6e5-f605a26ac17bIcon%20Button%20%281%29.png"
                    alt="previous"
                    className="w-280 h-280"
                  />
                </button>
              )}

              {/* Vehicle Image */}
              <div className="flex-1 flex items-center justify-center">
                <img
                  src={currentSliderItem.vehicleImage}
                  alt={`Vehicle ${currentSliderItem.registrationNumber}`}
                  className={imageClass({
                    hasHeader: hasHeader ?? false,
                  })}
                />
              </div>

              {/* Right Navigation Arrow */}
              {sliderItems.length > 1 && (
                <button
                  onClick={handleNext}
                  className="focus:outline-none hover:opacity-80 transition-opacity flex-shrink-0"
                  aria-label="Next vehicle"
                >
                  <img
                    src="https://static-cdn.cars24.com/qa/cms/2025/08/21/5c7a5422-8368-4fc7-a6e5-f605a26ac17bIcon%20Button%20%281%29.png"
                    alt="next"
                    className="w-280 h-280 rotate-180"
                  />
                </button>
              )}

              {media && (
                <img
                  src={media.url}
                  alt="grid"
                  className={bgWrapperClass({
                    hasHeader: hasHeader ?? false,
                  })}
                  loading={media.lazy ? "lazy" : "eager"}
                />
              )}
            </div>
          )}

          {/* Slider Actions - OrbitSliderCard Components */}
          {hasSliderItems && currentSliderItem && currentSliderItem.actions && (
            <Slider cardsPerView={4} gap="0.75rem" edgeGap="0.75rem">
              {currentSliderItem.actions.map((action, actionIndex) => (
                <OrbitSliderCard
                  key={`${currentSliderItem.registrationNumber}-${action.id || actionIndex}`}
                  title={action.title}
                  caption={action.caption}
                  description={action.description}
                  tag={
                    action.tag
                      ? {
                          children: action.tag.text,
                        }
                      : undefined
                  }
                  cta={
                    action.cta
                      ? {
                          text: action.cta.text,
                          redirection: redirectionLinks?.["view-all"] || "",
                          rightIcon: action.cta.rightIcon,
                        }
                      : undefined
                  }
                  onClick={
                    action.cta && onClick
                      ? (e) => {
                          onClick(e, action || {});
                        }
                      : () => {}
                  }
                />
              ))}
            </Slider>
          )}
        </div>

        <div className="mt-3 px-120">
          <Button
            cta={addVehicleCta}
            onClick={(e) => {
              onPimaryCtaClick?.(e, currentSliderItem, currentIndex);
            }}
            // onClick={() => {
            //   window.location.href = redirectionLinks?.["add-vehicle"] || "";
            // }}
          />
        </div>
      </div>
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default OrbitCard;
