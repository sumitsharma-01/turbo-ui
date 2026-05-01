import React from "react";
import { cn } from "@/utils/cn";
import Text from "@cspl/text";
import LinkButton from "@cspl/link-button";
import Divider from "@cspl/divider";
import Badge from "@cspl/badge";
import type { InfoTileProps, InfoTileLeftSideConfig } from "./types";
import {
  containerVariants,
  leftSideVariants,
  infoMessageVariants,
} from "./styles";

const LeftSide: React.FC<{
  config: InfoTileLeftSideConfig;
  ImageLoader?: InfoTileProps["ImageLoader"];
}> = ({ config, ImageLoader }) => {
  switch (config.type) {
    case "avatar": {
      const initial = config.name?.trim()
        ? config.name.trim().charAt(0).toUpperCase()
        : "?";
      const commonImageProps = config.imageUrl
        ? {
            src: config.imageUrl,
            alt: config.name?.trim() || "Avatar",
            className: "h-full w-full object-cover",
            "data-testid": "info-tile-avatar-image",
          }
        : null;
      return (
        <span
          className={cn(
            leftSideVariants({ type: "avatar" }),
            "bg-slate-900 text-white font-semibold text-fs-150 uppercase select-none",
          )}
          data-testid="info-tile-avatar"
        >
          {commonImageProps ? (
            ImageLoader ? (
              <ImageLoader {...commonImageProps} />
            ) : (
              <img {...commonImageProps} />
            )
          ) : (
            <span data-testid="info-tile-avatar-initial">{initial}</span>
          )}
        </span>
      );
    }
    case "media": {
      const commonImageProps = {
        src: config.src,
        alt: config.alt || "",
        className: "h-full w-full object-cover",
        "data-testid": "info-tile-media-image",
      };
      return (
        <div
          className={leftSideVariants({ type: "media" })}
          data-testid="info-tile-media"
        >
          {ImageLoader ? (
            <ImageLoader {...commonImageProps} />
          ) : (
            <img {...commonImageProps} />
          )}
        </div>
      );
    }
    case "icon":
      return (
        <div
          className={leftSideVariants({ type: "icon" })}
          data-testid="info-tile-icon"
        >
          {config.icon}
        </div>
      );
    case "icon-container":
      return (
        <div
          className={cn(
            leftSideVariants({ type: "icon-container" }),
            "flex items-center justify-center",
            config.containerClassName,
          )}
          data-testid="info-tile-icon-container"
        >
          <div className="size-240 flex items-center justify-center">
            {config.icon}
          </div>
        </div>
      );
    default:
      return null;
  }
};

const InfoTile: React.FC<InfoTileProps> = ({
  overheadText,
  heading,
  subtitle,
  badge,
  infoMessage,
  infoMessageType = "negative",
  linkButton,
  onLinkButtonClick,
  leftSide,
  rightSide,
  onRightSideClick,
  trailingIcon,
  trailingIconColor,
  trailingIconOnClick,
  divider = false,
  insideCard = false,
  onClick,
  className,
  ImageLoader,
}) => {
  const showTrailingIcon = trailingIcon !== "";
  const resolvedTrailingIconClass = showTrailingIcon
    ? trailingIcon || "chevron-right-outline"
    : undefined;

  const handleTrailingIconClick = React.useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      event.stopPropagation();
      trailingIconOnClick?.(event);
    },
    [trailingIconOnClick],
  );

  return (
    <div
      className={cn(containerVariants({ insideCard }), className)}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      data-testid="info-tile-container"
    >
      {leftSide && (
        <div className="flex items-start shrink-0 self-stretch">
          <LeftSide config={leftSide} ImageLoader={ImageLoader} />
        </div>
      )}

      <div className="flex flex-col flex-1 min-w-0 gap-120">
        <div className="flex gap-120 items-center w-full">
          {/* Content area */}
          <div
            className="flex flex-col flex-1 min-w-0 gap-40 justify-center"
            data-testid="info-tile-content"
          >
            {overheadText && (
              <Text
                text={overheadText}
                as="p"
                className="text-fs-110 font-medium leading-[14px] text-lego-color-text-secondary-rest truncate font-geist"
                data-testid="info-tile-overhead"
              />
            )}

            <div className="flex flex-col gap-40 w-full">
              <div className="flex gap-80 items-center w-full">
                <Text
                  text={heading}
                  as="p"
                  className="text-fs-150 font-medium leading-[20px] text-lego-color-text-primary-rest whitespace-nowrap font-geist"
                  data-testid="info-tile-heading"
                />
                {badge && (
                  <span data-testid="info-tile-badge" className="shrink-0">
                    <Badge {...badge} />
                  </span>
                )}
              </div>

              {subtitle && (
                <Text
                  text={subtitle}
                  as="p"
                  className="text-fs-130 font-normal leading-[18px] text-lego-color-text-secondary-rest line-clamp-2 font-geist"
                  data-testid="info-tile-subtitle"
                />
              )}
            </div>

            {infoMessage && (
              <Text
                text={infoMessage}
                as="p"
                className={cn(
                  infoMessageVariants({ type: infoMessageType }),
                  "font-geist",
                )}
                data-testid="info-tile-info-message"
              />
            )}

            {linkButton && (
              <div className="pt-40" data-testid="info-tile-link-button">
                <LinkButton
                  size="sm"
                  tone="brand"
                  widgetHeader={linkButton}
                  onLinkClick={onLinkButtonClick}
                />
              </div>
            )}
          </div>

          {/* Right side action */}
          {rightSide && (
            <div
              className="shrink-0 flex items-start"
              data-testid="info-tile-right-side"
            >
              <LinkButton
                size="sm"
                tone="brand"
                widgetHeader={rightSide}
                onLinkClick={onRightSideClick}
              />
            </div>
          )}
        </div>

        {divider && !insideCard && (
          <div data-testid="info-tile-divider">
            <Divider className="border-b-lego-color-surface-secondary-rest" />
          </div>
        )}
      </div>

      {showTrailingIcon && (
        <div
          className="flex items-center shrink-0 size-200 justify-center"
          data-testid="info-tile-trailing-icon"
          onClick={trailingIconOnClick ? handleTrailingIconClick : undefined}
        >
          <i
            className={cn(
              resolvedTrailingIconClass,
              "w-200 h-200 text-lego-color-text-secondary-rest",
            )}
            style={trailingIconColor ? { color: trailingIconColor } : undefined}
          />
        </div>
      )}
    </div>
  );
};

export default InfoTile;

export type {
  InfoTileProps,
  InfoTileLeftSideConfig,
  InfoTileAvatarConfig,
  InfoTileMediaConfig,
  InfoTileIconConfig,
  InfoTileIconContainerConfig,
  InfoTileInfoMessageType,
} from "./types";
