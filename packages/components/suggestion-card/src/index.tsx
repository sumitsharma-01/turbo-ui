import React from "react";
import Badge from "@cspl/badge";
import { cn } from "@/utils/cn";
import type { SuggestionCardProps } from "./types";
import {
  contentWrapperClass,
  innerContentClass,
  mainContentClass,
  imageContainer,
  textContentClass,
  titleRowClass,
  titleClass,
  supportingTextClass,
  chevronWrapperClass,
  chevronClass,
  borderWrapperClass,
  leadingIconContainer,
} from "./styles";

const SuggestionCard: React.FC<SuggestionCardProps> = ({
  title,
  supportingText,
  badgeText,
  leadingIcon,
  media,
  ImageLoader,
  trailingIcon,
  trailingIconColor,
  trailingIconOnClick,
  onClick,
  isSelected = false,
  multiLine = false,
  showBorder = true,
  borderColor,
  backgroundColor,
}) => {
  const badgeVariant = isSelected ? "information" : "neutral";
  const handleTrailingIconClick = React.useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      event.stopPropagation();
      trailingIconOnClick?.(event);
    },
    [trailingIconOnClick],
  );
  const commonImageProps = media
    ? {
        src: media.url,
        alt: media.alt,
        className: cn("w-full h-full object-cover rounded-40", media.className),
        loading: (media.lazy === false ? "eager" : "lazy") as "lazy" | "eager",
        "data-testid": "suggestion-card-image",
      }
    : null;

  return (
    <div
      className={contentWrapperClass({ selected: isSelected })}
      onClick={onClick}
      data-testid="suggestion-card"
      role="button"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div
        className={innerContentClass({ selected: isSelected, showBorder })}
        style={{
          ...(borderColor ? { borderColor } : {}),
          ...(backgroundColor ? { backgroundColor } : {}),
        }}
      >
        <div className={borderWrapperClass()}>
          <div className={mainContentClass()}>
            {leadingIcon && (
              <div
                className={leadingIconContainer()}
                data-testid="leading-icon"
              >
                {leadingIcon}
              </div>
            )}
            {commonImageProps && (
              <div className={imageContainer()} data-testid="image-container">
                {ImageLoader ? (
                  <ImageLoader {...commonImageProps} />
                ) : (
                  <img {...commonImageProps} />
                )}
              </div>
            )}

            <div className={textContentClass()}>
              <div className={titleRowClass()}>
                <p className={titleClass({ multiLine })} data-testid="title">
                  {title}
                </p>
                {badgeText && (
                  <div className="shrink-0" data-testid="badge">
                    <Badge text={badgeText} variant={badgeVariant} size="2xs" />
                  </div>
                )}
              </div>

              {supportingText && (
                <p
                  className={supportingTextClass()}
                  data-testid="supporting-text"
                >
                  {supportingText}
                </p>
              )}
            </div>
          </div>

          <div
            className={chevronWrapperClass()}
            data-testid="trailing-icon"
            onClick={trailingIconOnClick ? handleTrailingIconClick : undefined}
          >
            <i
              className={`${trailingIcon || "chevron-right-outline"} ${chevronClass()}`}
              style={
                trailingIconColor ? { color: trailingIconColor } : undefined
              }
              data-testid="chevron-icon"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuggestionCard;
