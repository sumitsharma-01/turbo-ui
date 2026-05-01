import React from "react";
import { cn } from "@/utils/cn";
import { Modes } from "@/utils/mode";
import LineTitle from "@cspl/line-title";
import type {
  InternalListCardProps,
  InternalListCardWidgetProps,
  InternalListCardPointer,
  CTA,
  LinkCTA,
} from "./types";
import {
  cardContainerClass,
  cardWrapperClass,
  mediaSlotClass,
  rightContainerClass,
  titleContainerClass,
  bodyContainerClass,
  titleClass,
  pointersContainerClass,
  pointerRowClass,
  pointerIconClass,
  pointerTextClass,
  chevronClass,
  bottomBarClass,
  linkButtonClass,
  linkButtonTextClass,
  linkButtonIconClass,
  actionButtonClass,
  cornerTagContainerClass,
  cornerTagClass,
  cornerTagTextClass,
  widgetContainerClass,
  cardsGridClass,
  pointerBadgeClass,
  pointerBadgeTextClass,
} from "./styles";

// Corner badge tail SVG component - creates the downward triangle arrow
const CornerTagTail: React.FC<{
  bgColor?: string;
}> = ({ bgColor }) => {
  return (
    <svg
      width="8"
      height="8"
      viewBox="0 0 8 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 block -mt-px rotate-90"
    >
      <path d="M0 0H8L0 8Z" fill={bgColor || "var(--color-drive-pink-50)"} />
    </svg>
  );
};

const PointerItem: React.FC<{
  pointer: InternalListCardPointer;
}> = ({ pointer }) => {
  const { text, properties, badge } = pointer;
  const leftIcon = properties?.leftIcon || "check-round-filled";

  // Determine if we should use custom colors for badge
  const hasCustomBadgeColors = Boolean(
    badge?.properties?.bgColor || badge?.properties?.color,
  );

  return (
    <div className={pointerRowClass()}>
      <i
        className={cn("icon", `icon-${leftIcon}`, leftIcon, pointerIconClass())}
      />
      <span
        className={pointerTextClass()}
        style={properties?.color ? { color: properties.color } : undefined}
      >
        {text}
      </span>
      {badge?.badgeText && (
        <div
          className={cn(
            hasCustomBadgeColors
              ? "flex gap-20 items-center justify-center h-200 px-60 py-0 rounded-full"
              : pointerBadgeClass({ variant: "success" }),
          )}
          style={
            hasCustomBadgeColors
              ? {
                  backgroundColor: badge.properties?.bgColor,
                  color: badge.properties?.color,
                }
              : undefined
          }
        >
          <span className={pointerBadgeTextClass()}>{badge.badgeText}</span>
        </div>
      )}
    </div>
  );
};

const BottomBar: React.FC<{
  cta?: CTA;
  linkCta?: LinkCTA;
}> = ({ cta, linkCta }) => {
  // Determine if link CTA should be shown
  const showLinkCta = Boolean(linkCta?.text || linkCta?.redirection?.url);

  // Determine if primary CTA should be shown
  const showCta = Boolean(cta?.redirection?.url);

  // Don't render bottom bar if neither CTA is visible
  if (!showLinkCta && !showCta) {
    return null;
  }

  return (
    <div className={bottomBarClass()}>
      {showLinkCta && (
        <a
          className={linkButtonClass()}
          href={linkCta?.redirection?.url || "#"}
          target="_blank"
          rel="noopener noreferrer"
          role="button"
          tabIndex={0}
        >
          {linkCta?.leftIcon && (
            <i
              className={cn(
                "icon",
                `icon-${linkCta.leftIcon}`,
                linkCta.leftIcon,
                linkButtonIconClass(),
              )}
            />
          )}
          {linkCta?.primaryIcon && (
            <i
              className={cn(
                "icon",
                `icon-${linkCta.primaryIcon}`,
                linkCta.primaryIcon,
                linkButtonIconClass(),
              )}
            />
          )}
          {linkCta?.text && (
            <span className={linkButtonTextClass()}>{linkCta.text}</span>
          )}
          {linkCta?.rightIcon && (
            <i
              className={cn(
                "icon",
                `icon-${linkCta.rightIcon}`,
                linkCta.rightIcon,
                linkButtonIconClass(),
              )}
            />
          )}
        </a>
      )}
      {showCta && (
        <a
          className={actionButtonClass({ variant: "brand" })}
          href={cta?.redirection?.url}
          target="_blank"
          rel="noopener noreferrer"
          role="button"
          tabIndex={0}
          aria-label="Action"
        >
          {cta?.leftIcon && (
            <i
              className={cn(
                "icon",
                `icon-${cta.leftIcon}`,
                cta.leftIcon,
                "size-100",
              )}
            />
          )}
          {cta?.rightIcon ? (
            <i
              className={cn(
                "icon",
                `icon-${cta.rightIcon}`,
                cta.rightIcon,
                "size-100",
              )}
            />
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="white"
              className="size-3"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          )}
        </a>
      )}
    </div>
  );
};

const CornerTag: React.FC<{
  text: string;
  bgColor?: string;
  textColor?: string;
  icon?: string;
}> = ({ text, bgColor, textColor, icon }) => {
  const hasCustomColors = Boolean(bgColor || textColor);

  return (
    <div className={cornerTagContainerClass()}>
      <div
        className={cn(
          hasCustomColors
            ? "flex items-center gap-1 justify-center px-2 py-1 rounded-0.5 shadow-sm"
            : cornerTagClass(),
          icon && "gap-1",
        )}
        style={
          hasCustomColors
            ? {
                backgroundColor: bgColor,
                color: textColor,
              }
            : undefined
        }
      >
        {icon && (
          <i
            className={cn("icon", `icon-${icon}`, icon, "size-140 shrink-0")}
          />
        )}
        <span className={cornerTagTextClass()}>{text}</span>
      </div>
      <CornerTagTail bgColor={bgColor} />
    </div>
  );
};

const InternalListCard: React.FC<InternalListCardProps> = ({
  media,
  mediaConfiguration,
  // configuration is available for future theme handling
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  configuration: _configuration,
  title,
  cta,
  pointers = [],
  linkCta,
  mediaSlot,
  ImageLoader,
  onClick,
  className,
  showTag = true,
}) => {
  const hasMedia = Boolean(mediaSlot || media?.url);

  const renderMedia = () => {
    if (mediaSlot) {
      return mediaSlot;
    }

    if (media?.url) {
      const imgProps = {
        src: media.url,
        alt: media.alt || title.text,
        className: "w-full h-full object-cover",
        loading: "lazy" as const,
      };

      if (ImageLoader) {
        return <ImageLoader {...imgProps} />;
      }

      return <img {...imgProps} />;
    }

    return (
      <span className="font-medium text-fs-110 leading-150 text-drive-pink-400 whitespace-nowrap">
        ↳ Replace content
      </span>
    );
  };

  const aspectRatioStyle: React.CSSProperties | undefined =
    mediaConfiguration?.aspectRatio
      ? { aspectRatio: mediaConfiguration.aspectRatio }
      : { aspectRatio: "103/184" };

  return (
    <div
      className={cn(
        cardContainerClass({ interactive: Boolean(onClick) }),
        "h-[208px]",
        className,
      )}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      data-testid="internal-list-card"
    >
      <div className={cardWrapperClass()}>
        <div
          className={cn(
            mediaSlotClass({ hasContent: hasMedia }),
            !hasMedia && "p-100",
          )}
          style={aspectRatioStyle}
          data-testid="media-slot"
        >
          {renderMedia()}
        </div>
        <div className={rightContainerClass()}>
          <div className={titleContainerClass()}>
            <div className={bodyContainerClass()}>
              <h5
                className={titleClass()}
                data-testid="card-title"
                style={
                  title.properties?.lineLimit
                    ? {
                        display: "-webkit-box",
                        WebkitLineClamp: title.properties.lineLimit,
                        WebkitBoxOrient: "vertical" as const,
                        overflow: "hidden",
                      }
                    : undefined
                }
              >
                {title.text}
              </h5>
              {pointers.length > 0 && (
                <div className={pointersContainerClass()}>
                  {pointers.map((pointer, index) => (
                    <PointerItem key={pointer.id || index} pointer={pointer} />
                  ))}
                </div>
              )}
            </div>
            <i
              className={cn(
                "icon icon-chevron-right chevron-right",
                chevronClass(),
              )}
            />
          </div>

          <BottomBar cta={cta} linkCta={linkCta} />
        </div>
      </div>

      {showTag && media?.tag && (
        <CornerTag
          text={media.tag}
          bgColor={media.tagBgColor}
          textColor={media.tagTextColor}
          icon={media.tagIcon}
        />
      )}
    </div>
  );
};

const InternalListCardWidget: React.FC<InternalListCardWidgetProps> = ({
  widgetHeader,
  cards,
  columns = 2,
  showHeader = true,
  mode = Modes.Light,
  className,
}) => {
  return (
    <div className={cn(widgetContainerClass(), mode, className)}>
      {showHeader && widgetHeader && (
        <LineTitle widgetHeader={widgetHeader} mode={mode} />
      )}

      <div className={cardsGridClass({ columns })}>
        {cards.map((card, index) => (
          <InternalListCard key={card.id || index} {...card} />
        ))}
      </div>
    </div>
  );
};

// Default export for convenience
export default InternalListCard;

// Named exports
export { InternalListCard, InternalListCardWidget };

// Export types
export type {
  InternalListCardProps,
  InternalListCardWidgetProps,
  InternalListCardData,
  InternalListCardPointer,
  CTA,
  LinkCTA,
  Media,
  MediaConfiguration,
  Configuration,
  Title,
  TextProperties,
  Badge,
  BadgeProperties,
  Redirection,
} from "./types";
