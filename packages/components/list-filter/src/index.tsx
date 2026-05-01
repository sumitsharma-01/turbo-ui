import React, { useCallback } from "react";
import Checkbox from "@cspl/checkbox";
import RadioButton from "@cspl/radio-button";
import {
  containerVariants,
  contentWrapperVariants,
  labelContainerVariants,
  labelVariants,
  subTextVariants,
  ratingContainerVariants,
  starVariants,
  mediaImageVariants,
  captionVariants,
  descriptionVariants,
  itemRowVariants,
  itemTextVariants,
} from "./styles";
import type { ListFilterProps } from "./types";

/**
 * Star Rating Component
 * Supports full, half, and empty stars with proper colors
 */
interface StarRatingProps {
  rating: number;
  maxRating?: number;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, maxRating = 5 }) => {
  const stars = React.useMemo(() => {
    const starElements = [];

    for (let i = 1; i <= maxRating; i++) {
      let starIcon: string;

      if (rating >= i) {
        // Full star - orange
        starIcon = "empty-full-rating text-amber-400";
      } else if (rating >= i - 0.5) {
        // Half star - orange
        starIcon = "haft-rating text-amber-400";
      } else {
        // Empty star - slate-300
        starIcon = "empty-full-rating text-slate-300";
      }

      starElements.push(
        <i
          key={i}
          className={`${starVariants()} ${starIcon}`}
          data-testid={`star-${i - 1}`}
          aria-hidden="true"
        />,
      );
    }

    return starElements;
  }, [rating, maxRating]);

  return (
    <div
      className={ratingContainerVariants()}
      data-testid="list-filter-rating"
      role="img"
      aria-label={`${rating} out of ${maxRating} stars`}
    >
      {stars}
    </div>
  );
};

/**
 * ListFilter Component
 *
 * A selectable filter item with checkbox or radio button, optional star rating, icon, caption, and description.
 * Used in filter lists and menus.
 *
 * @example
 * ```tsx
 * <ListFilter
 *   id="filter-1"
 *   label={{ text: "Label" }}
 *   description={{ text: "Description" }}
 *   caption={[{ text: "(388)" }]}
 *   showRating={true}
 *   rating={3}
 *   configuration={{ variant: "checkbox" }}
 *   selected={false}
 *   onClick={(id, selected) => console.log(id, selected)}
 * />
 * ```
 */
const ListFilter: React.FC<ListFilterProps> = ({
  id,
  label,
  subText,
  description,
  items = [],
  caption,
  showRating = false,
  rating = 0,
  media,
  selected = false,
  disabled = false,
  configuration,
  onClick,
  className,
  width,
}) => {
  // Determine variant from configuration
  const variant = configuration?.variant || "checkbox";
  const shouldShowDescription = description !== undefined;
  const shouldShowItems = items.length > 0;

  // Handle container click
  const handleClick = useCallback(() => {
    /* istanbul ignore if -- defensive check, disabled buttons shouldn't fire onClick */
    if (disabled) return;
    onClick?.(id, !selected);
  }, [disabled, id, selected, onClick]);

  // Handle checkbox/radio change
  const handleSelectionChange = useCallback(
    (newChecked: boolean) => {
      /* istanbul ignore if -- defensive check, disabled buttons shouldn't fire onClick */
      if (disabled) return;
      onClick?.(id, newChecked);
    },
    [disabled, id, onClick],
  );

  return (
    <div
      className={`${containerVariants({ selected, disabled })} ${className || ""}`}
      style={
        width
          ? { width: typeof width === "number" ? `${width}px` : width }
          : undefined
      }
      onClick={handleClick}
      data-testid="list-filter"
      data-selected={selected}
      data-disabled={disabled}
      data-variant={variant}
      role="option"
      aria-selected={selected}
      aria-disabled={disabled}
    >
      {/* Selection Control - Checkbox or Radio */}
      {variant === "radio" ? (
        <RadioButton
          checked={selected}
          disabled={disabled}
          id={`${id}-radio`}
          name={id}
          size="md"
          onChange={handleSelectionChange}
          className="focus:outline-none focus:ring-0 focus:ring-offset-0"
        />
      ) : (
        <Checkbox
          checked={selected}
          disabled={disabled}
          id={`${id}-checkbox`}
          size="md"
          onChange={(checked, event) => {
            event.stopPropagation();
            handleSelectionChange(checked);
          }}
          className="focus:outline-none focus:ring-0 focus:ring-offset-0"
        />
      )}

      {/* Content */}
      <div className={contentWrapperVariants()}>
        {/* Label Row */}
        <div className={labelContainerVariants()}>
          <p className={labelVariants()} data-testid="list-filter-label">
            {label.text}
          </p>

          {/* SubText - shown inline after label */}
          {subText && (
            <p className={subTextVariants()} data-testid="list-filter-subtext">
              {subText.text}
            </p>
          )}

          {/* Star Rating */}
          {showRating && <StarRating rating={rating} />}

          {/* Media Image */}
          {media && (
            <img
              src={media.url}
              alt={media.alt || ""}
              className={mediaImageVariants()}
              data-testid="list-filter-media"
            />
          )}

          {/* Caption */}
          {caption && caption.length > 0 && (
            <p className={captionVariants()} data-testid="list-filter-caption">
              {caption.map((item, index) => (
                <React.Fragment key={index}>
                  {index > 0 && " • "}
                  {item.text}
                </React.Fragment>
              ))}
            </p>
          )}
        </div>

        {/* Description / Bullet items */}
        {shouldShowDescription && (
          <p
            className={descriptionVariants()}
            data-testid="list-filter-description"
          >
            {description?.text}
          </p>
        )}

        {shouldShowItems &&
          items.map((item, index) => {
            const itemText = typeof item === "string" ? item : item.text;
            const itemColor = typeof item === "object" ? item.color : undefined;

            return (
              <div
                key={index}
                className={itemRowVariants()}
                data-testid="list-filter-item"
              >
                <p
                  className={itemTextVariants()}
                  style={itemColor ? { color: itemColor } : undefined}
                >
                  {itemText}
                </p>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export type {
  ListFilterProps,
  ListFilterVariant,
  ListFilterConfiguration,
  LabelConfig,
  SubTextConfig,
  DescriptionConfig,
  ItemConfig,
  CaptionConfig,
  MediaConfig,
} from "./types";
export default ListFilter;
