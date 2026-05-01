import { cn } from "@/utils/cn";
import Button from "@cspl/button";
import { cva } from "class-variance-authority";
import React from "react";
// Background image handled through data contract

// Media interface following the design system pattern
export interface Media {
  id: string;
  url: string;
  type: "image" | "video";
  alt: string;
  fallbackUrl: string;
}

// Redirection interface following the design system pattern
export interface Redirection {
  action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
  data: {
    appRedirection?: string;
    url?: string;
  };
}

// CTA interface following the design system pattern
export interface CarOfTheDayCTA {
  text: string;
  redirection: Redirection;
}

// Configuration interface
export interface Configuration {
  aspectRatio: number;
  aspectRatioValue: string;
}

// Spec item interface
export interface SpecItem {
  title: string;
  subTitle: string;
}

// Price interface
export interface Price {
  value: string;
  textColor: string;
  bgMedia: Media;
}

// Main data contract interface
export interface CarOfTheDayData {
  title: string;
  subTitle: string;
  items: SpecItem[];
  listingImage: Media;
  bgMedia: Media;
  price: Price;
  configuration: Configuration;
  viewCta: CarOfTheDayCTA;
}

// Component props interface - spread data properties
export interface CarOfTheDayProps {
  /** Car title */
  title: string;
  /** Car subtitle */
  subTitle: string;
  /** Spec items array */
  items: SpecItem[];
  /** Car listing image */
  listingImage: Media;
  /** Background media */
  bgMedia: Media;
  /** Price information */
  price: Price;
  /** Component configuration */
  configuration: Configuration;
  /** Call to action */
  viewCta: CarOfTheDayCTA;
  /** Click handler for CTA */
  onViewCtaClick?: (e: React.MouseEvent, viewCta: CarOfTheDayCTA) => void;
  /** Additional CSS classes */
  className?: string;
}

// CVA variants for different elements
const containerVariants = cva(
  "flex flex-col w-full items-start justify-center px-none mt-160 mb-160 relative bg-white",
);

const backgroundVariants = cva("relative self-stretch w-full overflow-hidden");

const contentAreaVariants = cva(
  "flex flex-col w-[90%] items-center gap-160 absolute left-1/2 top-[48%] transform -translate-x-1/2",
);

const titleSectionVariants = cva(
  "flex flex-col items-center gap-80 w-full flex-none relative self-stretch",
);

const carTitleVariants = cva(
  "font-semibold text-white text-fs-190 text-center relative self-stretch",
);

const carSubtitleVariants = cva(
  "font-normal text-white text-fs-150 text-center relative self-stretch",
);

const priceContainerVariants = cva(
  "flex h-[1.6875rem] items-center justify-center gap-60 relative self-stretch w-full",
);

const priceTextVariants = cva(
  "relative w-fit font-semibold text-brand-blue-700 text-fs-170 text-center whitespace-nowrap",
);

const specsContainerVariants = cva(
  "flex flex-col items-start gap-80 relative self-stretch w-full flex-none",
);

const specsGridVariants = cva(
  "grid grid-cols-4 gap-80 h-760 relative self-stretch w-full",
);

const specCardVariants = cva(
  "flex flex-col h-760 items-center gap-80 pt-120 pr-60 pb-120 pl-60 relative rounded-t-xl bg-[linear-gradient(180deg,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0)_100%)]",
);

const specLabelVariants = cva(
  "text-white text-3xs relative self-stretch font-medium text-center",
);

const specValueVariants = cva(
  "text-white text-fs-110 overflow-hidden text-ellipsis line-clamp-2 relative self-stretch font-medium text-center",
);

// Button component is now imported from @cspl/button

// Header will be part of background image - no separate styling needed

const carImageVariants = cva(
  "max-w-full max-h-full w-auto h-auto aspect-[1.73] object-contain",
);

const priceBackgroundVariants = cva(
  "relative w-[8.8125rem] h-[1.6875rem] bg-cover bg-center bg-no-repeat",
  {
    variants: {},
    defaultVariants: {},
  },
);

const priceTextContainerVariants = cva(
  "gap-20 relative top-[0.125rem] flex justify-center items-center",
);

export const CarHighlightBanner = ({
  title,
  subTitle,
  items,
  listingImage,
  bgMedia,
  price,
  configuration,
  viewCta,
  onViewCtaClick,
  className,
}: CarOfTheDayProps): JSX.Element => {
  return (
    <div
      className={cn(containerVariants(), className)}
      data-model-id="354:37147"
    >
      <div
        className={backgroundVariants()}
        style={{
          aspectRatio: configuration.aspectRatioValue,
          backgroundImage: bgMedia?.url
            ? `url(${bgMedia.url}), linear-gradient(180deg,rgba(227,225,255,1) 0%,rgba(255,255,255,1) 40%)`
            : "linear-gradient(180deg,rgba(227,225,255,1) 0%,rgba(255,255,255,1) 40%)",
          backgroundSize: "cover, cover",
          backgroundPosition: "center, center",
          backgroundRepeat: "no-repeat, no-repeat",
          backgroundBlendMode: "normal",
        }}
      >
        <div className={contentAreaVariants()}>
          <div className={titleSectionVariants()}>
            <div className="flex flex-col items-center justify-center relative self-stretch w-full flex-none">
              <h1 className={carTitleVariants()}>{title}</h1>

              <p className={carSubtitleVariants()}>{subTitle}</p>
            </div>

            <div className={priceContainerVariants()}>
              <div className="rotate-180 relative w-720 h-px bg-[linear-gradient(90deg,rgba(255,255,255,0.3)_0%,rgba(217,217,217,0)_100%)]" />

              <div
                className={priceBackgroundVariants()}
                style={{
                  backgroundImage: `url(${price.bgMedia.url})`,
                  backgroundSize: "100% 100%",
                }}
              >
                <div className={priceTextContainerVariants()}>
                  <span
                    className={priceTextVariants()}
                    style={{ color: price.textColor }}
                  >
                    {price.value}
                  </span>
                </div>
              </div>

              <div className="relative w-720 h-px bg-[linear-gradient(90deg,rgba(255,255,255,0.3)_0%,rgba(217,217,217,0)_100%)]" />
            </div>
          </div>

          <div className={specsContainerVariants()}>
            <div className={specsGridVariants()}>
              {items.map((item, index) => (
                <div key={index} className={specCardVariants()}>
                  <div className={specLabelVariants()}>{item.title}</div>

                  <div className={specValueVariants()}>{item.subTitle}</div>
                </div>
              ))}
            </div>

            <Button
              cta={{
                text: viewCta.text,
                variant: "white",
                size: "medium",
              }}
              onClick={(e) => onViewCtaClick?.(e, viewCta)}
            />
          </div>
        </div>

        {/* Car image with padding - header will be part of background image */}
        <div className="absolute top-[8%] left-[10%] w-[80%] h-[40%] flex items-center justify-center">
          <img
            className={carImageVariants()}
            alt={listingImage.alt}
            src={listingImage.url || listingImage.fallbackUrl}
          />
        </div>
      </div>
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default CarHighlightBanner;
