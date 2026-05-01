import React from "react";
import Checkbox from "@cspl/checkbox";
import RadioButton from "@cspl/radio-button";
import Text from "@cspl/text";
import type { FilterCardProps } from "./types";
import {
  cardContainerVariants,
  contentContainerVariants,
  contentWrapperVariants,
  badgeContainerVariants,
  labelContainerVariants,
  labelLineVariants,
  titleVariants,
  captionVariants,
  descriptionContainerVariants,
  descriptionVariants,
  itemRowVariants,
  itemTextVariants,
  mediaContainerVariants,
} from "./styles";
import { cn } from "@/utils/cn";

const FilterCard: React.FC<FilterCardProps> = ({
  title,
  caption,
  description,
  items = [],
  config,
  media,
  mediaRedirection,
  badge,
  ImageLoader,
  selected = false,
  disabled = false,
  onClick,
  onMediaClick,
  onChange,
  id,
  name,
  className,
}) => {
  // Determine size and variant from config
  const size = config?.size || "small";
  const variant = config?.variant || "checkbox";

  // Determine line clamping based on size
  const getTitleLineClamp = (): 1 | 2 | 3 | 4 => {
    return size === "large" ? 4 : 1;
  };

  const getDescriptionLineClamp = (): 1 | 2 => {
    return size === "medium" ? 2 : 1;
  };

  const getItemLineClamp = (): 1 | 2 | 3 => {
    return 1;
  };

  const finalTitleLineClamp = getTitleLineClamp();
  const finalDescriptionLineClamp = getDescriptionLineClamp();
  const finalItemLineClamp = getItemLineClamp();

  // For small/medium sizes, description takes precedence over items
  // For large size, items are always shown (description is ignored)
  const shouldShowDescription =
    description && (size === "small" || size === "medium");
  const shouldShowItems =
    size === "large"
      ? items.length > 0
      : items.length > 0 && !shouldShowDescription;
  const handleCardClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;

    // Toggle selection on card click
    const newSelected = !selected;
    onChange?.(newSelected, event);
    onClick?.(event);
  };

  const handleSelectionChange = (
    newChecked: boolean,
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.MouseEvent<HTMLDivElement>,
  ) => {
    /* istanbul ignore next: defensive guard - Checkbox/RadioButton already handles disabled */
    if (disabled) return;
    onChange?.(newChecked, event as React.MouseEvent<HTMLDivElement>);
  };

  const handleMediaClick = (event: React.MouseEvent<HTMLDivElement>) => {
    onMediaClick?.(event, { media, mediaRedirection });
  };

  // Compute background style for media container (bgColor only)
  const getMediaBackgroundStyle = (): React.CSSProperties | undefined => {
    if (media?.bgColor) {
      return {
        background: media.bgColorSecondary
          ? `linear-gradient(to bottom, ${media.bgColor}, ${media.bgColorSecondary})`
          : media.bgColor,
      };
    }

    return undefined;
  };

  const mediaBackgroundStyle = getMediaBackgroundStyle();

  // Render media image element
  const renderMedia = () => {
    if (!media?.url) return null;

    const imgProps = {
      src: media.url,
      alt: media.alt || "",
      className: "w-full h-full object-cover",
      loading: (media.lazy !== false ? "lazy" : "eager") as "lazy" | "eager",
    };

    return ImageLoader ? <ImageLoader {...imgProps} /> : <img {...imgProps} />;
  };

  // Render badge image element
  const renderBadge = () => {
    if (!badge?.url) return null;

    const imgProps = {
      src: badge.url,
      alt: badge.alt || "Badge",
      className: "h-full object-contain",
      loading: (badge.lazy !== false ? "lazy" : "eager") as "lazy" | "eager",
    };

    return ImageLoader ? <ImageLoader {...imgProps} /> : <img {...imgProps} />;
  };

  return (
    <div
      className={`${cardContainerVariants({ selected, disabled, size })} ${className || ""}`}
      onClick={handleCardClick}
      role={variant === "radio" ? "radio" : "checkbox"}
      aria-checked={selected}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      data-testid="filter-card"
    >
      {/* Left Content Section */}
      <div className={contentContainerVariants()}>
        <div className={contentWrapperVariants()}>
          {/* Checkbox/Radio and Badge Row */}
          <div className="flex gap-60 items-start shrink-0">
            {/* Selection Control */}
            {variant === "checkbox" ? (
              <Checkbox
                checked={selected}
                disabled={disabled}
                id={id}
                size="md"
                onChange={handleSelectionChange}
                className="focus:outline-none focus:ring-0 focus:ring-offset-0"
              />
            ) : (
              <RadioButton
                checked={selected}
                disabled={disabled}
                id={id}
                name={name}
                size="md"
                onChange={handleSelectionChange}
                className="focus:outline-none focus:ring-0 focus:ring-offset-0"
              />
            )}

            {/* Badge - renders on right side of checkbox */}
            {badge && (
              <div
                className={badgeContainerVariants()}
                data-testid="filter-card-badge"
              >
                {renderBadge()}
              </div>
            )}
          </div>

          {/* Label and Content */}
          <div className={labelContainerVariants()}>
            {/* Title Line */}
            <div className={labelLineVariants()}>
              <p className={titleVariants({ lineClamp: finalTitleLineClamp })}>
                {title}
              </p>
            </div>

            {/* Description and Items */}
            {(shouldShowDescription || shouldShowItems) && (
              <div className={descriptionContainerVariants()}>
                {/* Single line description - takes precedence for small/medium */}
                {shouldShowDescription && (
                  <p
                    className={descriptionVariants({
                      lineClamp: finalDescriptionLineClamp,
                    })}
                  >
                    {description}
                  </p>
                )}

                {/* Bullet items - shown when no description or for large size */}
                {shouldShowItems &&
                  items.map((item, index) => {
                    const itemText =
                      typeof item === "string" ? item : item.text;
                    const itemColor =
                      typeof item === "object" ? item.color : undefined;

                    return (
                      <div key={index} className={itemRowVariants()}>
                        <p
                          className={itemTextVariants({
                            lineClamp: finalItemLineClamp,
                          })}
                          style={itemColor ? { color: itemColor } : undefined}
                        >
                          {itemText}
                        </p>
                      </div>
                    );
                  })}
              </div>
            )}

            {caption && caption.length > 0 && (
              <p className={cn(captionVariants(), "flex gap-40")}>
                {caption.map((item, index) => (
                  <Text key={index} text={item.text} color={item.color} />
                ))}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Right Media Section */}
      <div
        className={mediaContainerVariants()}
        style={mediaBackgroundStyle}
        data-testid="filter-card-media"
        onClick={onMediaClick ? handleMediaClick : undefined}
      >
        {renderMedia()}
      </div>
    </div>
  );
};

// Default export
export default FilterCard;

// Named exports
export { FilterCard };

// Export types
export type {
  FilterCardProps,
  ItemConfig,
  FilterCardConfig,
  FilterCardSize,
  FilterCardVariant,
} from "./types";
