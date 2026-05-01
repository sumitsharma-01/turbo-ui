import { cn } from "@/utils/cn";
import Divider from "@cspl/divider";
import FieldLabel from "@cspl/field-label";
import LinkButton from "@cspl/link-button";
import React, { useState, useRef, useEffect } from "react";
import type { FeedbackCardProps } from "./types";
import {
  resolveMode,
  getBackgroundStyle,
  getUserInitials,
  getRatingType,
} from "./utils";
import {
  containerClass,
  contentWrapperClass,
  cardContainerClass,
  headerSectionClass,
  userSectionClass,
  avatarImageClass,
  avatarInitialsClass,
  avatarInitialsTextClass,
  userInfoClass,
  userTitleClass,
  userDescriptionClass,
  ratingSectionClass,
  ratingContainerClass,
  ratingDescriptionClass,
  bodySectionClass,
  bodyHeaderClass,
  bodyDescriptionWrapperClass,
  bodyDescriptionClass,
  helperTextClass,
  starRatingContainerClass,
} from "./styles";

interface StarRatingProps {
  rating: number;
  maxStars?: number;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, maxStars = 5 }) => {
  const stars = React.useMemo(() => {
    const starElements = [];

    for (let i = 1; i <= maxStars; i++) {
      let starIcon: string;

      if (rating >= i) {
        starIcon = "empty-full-rating";
      } else if (rating >= i - 0.5) {
        starIcon = "haft-rating";
      } else {
        starIcon = "empty-full-rating text-slate-300";
      }

      starElements.push(
        <i
          key={i}
          className={cn("text-orange-500 md:text-fs-240", starIcon)}
          aria-hidden="true"
        />,
      );
    }

    return starElements;
  }, [rating, maxStars]);

  return (
    <div
      className={starRatingContainerClass()}
      role="img"
      aria-label={`${rating} out of ${maxStars} stars`}
    >
      {stars}
    </div>
  );
};

/**
 * RatingTag component with color-coded background based on rating value
 * - Green (3.5 - 5.0): Good/Trusted
 * - Orange (2.5 - 3.4): Average
 * - Red (0.0 - 2.4): Poor
 */
interface RatingTagProps {
  rating: number;
}

const RatingTag: React.FC<RatingTagProps> = ({ rating }) => {
  const ratingType = getRatingType(rating);

  const bgColorClass = {
    good: "bg-green-600",
    average: "bg-amber-500",
    bad: "bg-red-700",
  }[ratingType];

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full text-white font-medium px-2 py-0.5 gap-0.5 text-fs-110 md:text-fs-130",
        bgColorClass,
      )}
    >
      <span>{rating.toFixed(1)}</span>
    </div>
  );
};

const FeedbackCard: React.FC<FeedbackCardProps> = ({
  widgetHeader,
  configuration,
  properties,
  helperText,
  onBodyToggle,
  className,
  cardClassName,
  titleClassName,
  descriptionClassName,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [needsCollapsing, setNeedsCollapsing] = useState(true);
  const descriptionRef = useRef<HTMLDivElement>(null);

  const resolvedMode = resolveMode(configuration?.theme);
  const bgStyle = getBackgroundStyle(configuration?.backgroundColor);

  const { user, rating, body } = properties || {};
  const { isRequired, showDivider = false } = configuration || {};
  const userInitials = getUserInitials(user?.title);

  // Detect if content is actually being truncated
  useEffect(() => {
    if (body?.collapse && descriptionRef.current && !isExpanded) {
      const el = descriptionRef.current;
      // Only set to false if we can confirm content fits (both values must be non-zero)
      // In JSDOM, both are 0, so we keep the default true to maintain test compatibility
      if (el.scrollHeight > 0 && el.clientHeight > 0) {
        setNeedsCollapsing(el.scrollHeight > el.clientHeight);
      }
    }
  }, [body?.description, body?.collapse, isExpanded]);

  const handleBodyToggle = () => {
    const newExpandedState = !isExpanded;
    setIsExpanded(newExpandedState);
    onBodyToggle?.(newExpandedState);
  };

  const shouldShowCollapseButton =
    needsCollapsing && body?.description && body?.collapse && !isExpanded;

  return (
    <div className={cn(containerClass(), className)} style={bgStyle}>
      {widgetHeader?.title && (
        <FieldLabel
          label={widgetHeader.title}
          isRequired={isRequired}
          theme={resolvedMode}
        />
      )}

      <div className={contentWrapperClass()}>
        <div className={cn(cardContainerClass(), cardClassName)}>
          {/* Header section: User info + Rating (side by side on desktop) */}
          <div className={headerSectionClass()}>
            {user && (
              <div className={userSectionClass()}>
                {user.media?.url ? (
                  <img
                    src={user.media.url}
                    {...(user.media.alt && { alt: user.media.alt })}
                    className={avatarImageClass()}
                    loading="lazy"
                  />
                ) : userInitials ? (
                  <div className={avatarInitialsClass()}>
                    <span className={avatarInitialsTextClass()}>
                      {userInitials}
                    </span>
                  </div>
                ) : (
                  <div className={avatarInitialsClass()}>
                    <span
                      className={cn(
                        "icon",
                        "icon-ownership-line",
                        "ownership-line",
                        "text-white",
                        "text-2xl",
                      )}
                      aria-hidden="true"
                    />
                  </div>
                )}

                <div className={userInfoClass()}>
                  {user.title && (
                    <p className={userTitleClass()}>{user.title}</p>
                  )}
                  {user.description && (
                    <p className={userDescriptionClass()}>{user.description}</p>
                  )}
                </div>
              </div>
            )}

            {rating && (
              <div className={ratingSectionClass()}>
                <div className={ratingContainerClass()}>
                  <StarRating rating={rating.star} />
                  {rating.star > 0 && <RatingTag rating={rating.star} />}
                </div>
                {rating.description && (
                  <p className={ratingDescriptionClass()}>
                    {rating.description}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Divider between header and body (desktop only by default) */}
          {showDivider && body && (
            <div className="hidden md:block">
              <Divider />
            </div>
          )}

          {/* Body section */}
          {body && (
            <div className={bodySectionClass()}>
              {(() => {
                const { header, description, collapse } = body;
                return (
                  <>
                    {header && (
                      <h5 className={cn(bodyHeaderClass(), titleClassName)}>
                        {header}
                      </h5>
                    )}

                    {description && (
                      <div className={bodyDescriptionWrapperClass()}>
                        <div
                          ref={!isExpanded ? descriptionRef : undefined}
                          className={cn(
                            bodyDescriptionClass({
                              expanded: isExpanded,
                            }),
                            descriptionClassName,
                          )}
                        >
                          {description}
                        </div>

                        {collapse && needsCollapsing && (
                          <>
                            {isExpanded && collapse.lessCtaText && (
                              <div>
                                <LinkButton
                                  size="xs"
                                  tone="brand"
                                  className="md:text-fs-150"
                                  widgetHeader={{
                                    cta: {
                                      text: collapse.lessCtaText,
                                    },
                                  }}
                                  onLinkClick={(e) => {
                                    e.preventDefault();
                                    handleBodyToggle();
                                  }}
                                />
                              </div>
                            )}
                            {shouldShowCollapseButton &&
                              collapse.moreCtaText && (
                                <div>
                                  <LinkButton
                                    size="xs"
                                    tone="brand"
                                    className="md:text-fs-150"
                                    widgetHeader={{
                                      cta: {
                                        text: collapse.moreCtaText,
                                      },
                                    }}
                                    onLinkClick={(e) => {
                                      e.preventDefault();
                                      handleBodyToggle();
                                    }}
                                  />
                                </div>
                              )}
                          </>
                        )}
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          )}
        </div>

        {helperText && <p className={helperTextClass()}>{helperText}</p>}
      </div>
    </div>
  );
};

export default FeedbackCard;
export { FeedbackCard };
export type {
  FeedbackCardProps,
  FeedbackCardData,
  FeedbackCardConfiguration,
  FeedbackCardProperties,
  Media,
} from "./types";
