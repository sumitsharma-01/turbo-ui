/* istanbul ignore file - added for now */

import { cn } from "@/utils/cn";
import Badge from "@cspl/badge";
import IconButton from "@cspl/icon-button";
import LinkButton from "@cspl/link-button";
import { cva } from "class-variance-authority";
import React from "react";

// Interfaces aligned with ContextualCardSlider contract
interface Media {
  url: string;
  alt?: string;
  lazy?: boolean;
  trim?: string;
}

interface LeftBadge {
  iconBackgroundColor: string;
  icon?: string;
  text: string;
}

interface CardBadge {
  id: string;
  title: string;
}

interface CTA {
  text: string;
  redirection: Record<string, unknown>;
}

const imageContainerVariants = cva(
  "flex flex-col items-center gap-2 shrink-0 justify-center",
  {
    variants: {
      isSingleCard: {
        true: "px-3",
        false: "px-1",
      },
      hasLeftBadge: {
        true: "",
        false: "!px-0",
      },
    },
    defaultVariants: {
      isSingleCard: true,
      hasLeftBadge: true,
    },
  },
);

const LeftBadgeComponent: React.FC<LeftBadge> = ({
  iconBackgroundColor,
  icon,
  text,
}) => {
  if (!icon) {
    return (
      <Badge text={text} variant="warning" size="xs" appearance="subtle" />
    );
  }

  return (
    <div className="flex items-center rounded-sm font-medium border-hairline border-slate-400 overflow-hidden w-fit h-5">
      <div
        className="w-[11px] h-5 flex items-center justify-center"
        style={{ backgroundColor: iconBackgroundColor }}
      >
        <i className={`${icon} text-white-500`} style={{ fontSize: "10px" }} />
      </div>
      {text && (
        <p className="p-0.75 bg-white-500 text-2xs font-medium text-slate-900">
          {text}
        </p>
      )}
    </div>
  );
};

// Props interface aligned with ContextualCardSlider contract
export interface ContextualCardProps {
  id: string;
  media: Media;
  leftBadge: LeftBadge;
  buName: string;
  buColor: string;
  title: string;
  subTitle: string;
  badges: CardBadge[];
  cta: CTA;
  className?: string;
  style?: React.CSSProperties;
  isSingleCard?: boolean;
  /** Show border around the card */
  showBorder?: boolean;
  onCardClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  onCtaClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  onIconButtonClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

const ContextualCard: React.FC<ContextualCardProps> = ({
  media,
  leftBadge,
  buName,
  buColor,
  title,
  subTitle,
  badges,
  cta,
  className,
  style,
  isSingleCard = true,
  showBorder = false,
  onCardClick,
  onCtaClick,
  onIconButtonClick,
  ImageLoader,
}) => {
  const commonProps = React.useMemo(() => {
    return {
      src: media?.url || "",
      alt: media?.alt || "",
      className: "w-full h-full object-contain",
      ...(media?.lazy !== undefined && {
        loading: (media.lazy ? "lazy" : "eager") as "lazy" | "eager",
      }),
      ...(media.trim && { trim: media.trim }),
      onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
        if (media?.url) {
          e.currentTarget.src = media.url;
        }
      },
    };
  }, [media?.url, media?.alt, media?.lazy, media?.trim]);

  const imageElement = React.useMemo(() => {
    return ImageLoader ? (
      <ImageLoader {...commonProps} />
    ) : (
      <img {...commonProps} />
    );
  }, [ImageLoader, commonProps]);

  const hasLeftBadge = Boolean(leftBadge?.text || leftBadge?.icon);

  return (
    <div
      className={cn(
        "relative bg-white-500 rounded-2xl overflow-hidden flex h-full",
        isSingleCard && "h-36",
        showBorder && "border border-slate-200 md:border-slate-300",
        className,
      )}
      style={style}
      data-testid="contextual-card"
      onClick={onCardClick}
    >
      <div className={imageContainerVariants({ isSingleCard, hasLeftBadge })}>
        <div
          className={cn(
            "relative rounded-lg overflow-hidden",
            hasLeftBadge
              ? "w-21.5 h-17 md:w-28"
              : "w-23.5 min-h-17 h-full md:w-34",
          )}
        >
          {imageElement}
        </div>
        {hasLeftBadge && (
          <LeftBadgeComponent
            iconBackgroundColor={leftBadge?.iconBackgroundColor}
            icon={leftBadge?.icon}
            text={leftBadge?.text}
          />
        )}
      </div>
      <div className="bg-slate-50 w-full pt-[9px] h-full flex flex-col justify-between">
        <div className="flex flex-col gap-1.5 items-start pl-2 pr-3">
          <div>
            <p
              className="text-3xs font-medium leading-[130%]"
              style={{ color: buColor }}
            >
              {buName}
            </p>
            <p className="font-semibold text-fs-150 leading-[140%] text-slate-900 line-clamp-2">
              {title}
            </p>
            <p className="font-medium text-fs-110 leading-[130%] text-slate-500">
              {subTitle}
            </p>
          </div>
          {badges && badges.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-2">
              {badges.map((badge) => (
                <Badge
                  key={badge.id}
                  text={badge.title}
                  size="2xs"
                  appearance="stroke"
                  variant="neutral"
                />
              ))}
            </div>
          )}
        </div>
        <div className="border-t-hairline border-solid border-slate-200">
          <div
            className="flex items-center justify-between p-2 pt-1.25"
            onClick={onCtaClick}
          >
            <LinkButton
              widgetHeader={{ cta: { text: cta.text } }}
              size="sm"
              tone="brand"
            />
            <div className="w-200 h-200 rounded-full flex items-center justify-center bg-brand-blue-300">
              <IconButton
                ariaLabel={cta.text}
                theme="light"
                showBorder={false}
                onClick={onIconButtonClick}
              >
                <span className="text-white-500 arrow-right-outline w-10 h-10 flex items-center justify-center" />
              </IconButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Export the new interfaces for use by ContextualCardSlider
export type { CardBadge, CTA, LeftBadge, Media };

// Default export for convenience (still tree-shakable)
export default ContextualCard;
