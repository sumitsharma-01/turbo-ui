import React from "react";
import Button from "@cspl/button";
import type { ButtonCTA } from "@cspl/button";

interface Media {
  url?: string;
  type?: string;
  alt?: string;
  fallbackUrl?: string;
  id?: string;
}

interface TextField {
  text?: string;
}

interface Configuration {
  theme?: "dark" | "light";
}

interface Redirection {
  action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL" | string;
  data: Record<string, unknown>;
  ga: Record<string, unknown>;
}

interface CTA {
  text?: string;
  leftIcon?: string;
  rightIcon?: string;
  redirection?: Redirection;
  variant?: ButtonCTA["variant"];
}

export interface OfferDetailCardProps {
  /** Background media image */
  media?: Media;
  /** Optional logo image displayed at the top */
  logo?: Media;
  /** Configuration object */
  configuration?: Configuration;
  /** Optional left icon class name displayed before title */
  leftIcon?: string;
  /** Main title text */
  title?: TextField;
  /** Subtitle text below title */
  subtitle?: TextField;
  /** Body subtitle text above amount */
  bodySubtitle?: TextField;
  /** Amount text (e.g., "₹Amount") */
  amount?: TextField;
  /** Call-to-action button configuration */
  cta?: CTA;
  /** CTA button click handler */
  onCtaClick?: (
    event: React.MouseEvent<HTMLButtonElement>,
    redirection?: Redirection,
  ) => void;
  /** Card click handler */
  onCardClick?: () => void;
  /** Custom image loader component */
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

export type { Media, TextField, Configuration, Redirection, CTA };

const OfferDetailCard: React.FC<OfferDetailCardProps> = ({
  media,
  logo,
  leftIcon,
  title,
  subtitle,
  bodySubtitle,
  amount,
  cta,
  onCtaClick,
  onCardClick,
  ImageLoader,
}) => {
  const renderImage = React.useCallback(
    (imageMedia: Media, className: string) => {
      /* istanbul ignore next */
      const imageProps = {
        src: imageMedia?.url || "",
        alt: imageMedia?.alt || "",
        className,
        loading: "lazy" as const,
      };

      return ImageLoader ? (
        <ImageLoader {...imageProps} />
      ) : (
        <img {...imageProps} />
      );
    },
    [ImageLoader],
  );

  // Convert CTA to ButtonCTA format
  const buttonCTA: ButtonCTA = {
    text: cta?.text || "",
    variant: cta?.variant || "white",
    ...(cta?.leftIcon && { leadingIcon: cta?.leftIcon }),
    ...(cta?.rightIcon && { trailingIcon: cta?.rightIcon }),
  };

  return (
    <div
      className="relative w-full overflow-hidden px-120 py-120 flex flex-col justify-between"
      onClick={onCardClick}
      data-testid="offer-detail-card"
    >
      {/* Background Image - positioned absolutely at top */}
      <div className="relative w-full h-2400 rounded-160 overflow-hidden p-160 flex flex-col justify-between">
        {/* Background with fallback */}
        <div className="absolute top-0 left-0 w-full h-2400 rounded-160 bg-slate-200">
          {media?.url &&
            renderImage(media, "absolute inset-0 w-full h-full object-fill")}
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 flex flex-col justify-between h-full">
          {/* Top Section: Logo - maintains space even if empty */}
          <div className="h-320 w-840 flex items-center justify-start shrink-0">
            {logo?.url &&
              renderImage(logo, "max-w-full max-h-full object-contain")}
          </div>

          {/* Middle Section: Left Icon + Title + Subtitle - maintains space */}
          <div className="flex flex-col gap-40 shrink-0">
            <div className="flex items-center gap-40 min-h-[2rem]">
              {leftIcon && (
                <i
                  className={`${leftIcon} w-200 h-200 flex items-center justify-center shrink-0 text-white-500`}
                />
              )}
              {title?.text && (
                <p className="text-lg font-bold text-white-500 line-clamp-1">
                  {title.text}
                </p>
              )}
            </div>
            <div className="min-h-[1.5rem]">
              {subtitle?.text && (
                <p className="text-fs-130 font-normal text-white-500 line-clamp-1">
                  {subtitle.text}
                </p>
              )}
            </div>
          </div>

          {/* Bottom Section: Body Subtitle + Amount + CTA Button - maintains space */}
          <div className="flex flex-col gap-40 shrink-0">
            <div className="flex flex-col gap-40">
              <div className="min-h-[1rem]">
                {bodySubtitle?.text && (
                  <p className="text-2xs font-normal text-white-alpha-70 line-clamp-1">
                    {bodySubtitle.text}
                  </p>
                )}
              </div>
              <div className="min-h-[2.5rem]">
                {amount?.text && (
                  <p className="text-4xl font-bold text-white-500 line-clamp-1">
                    {amount.text}
                  </p>
                )}
              </div>
            </div>
            {cta?.text && (
              <Button
                cta={buttonCTA}
                onClick={(e) => onCtaClick?.(e, cta?.redirection)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default OfferDetailCard;
