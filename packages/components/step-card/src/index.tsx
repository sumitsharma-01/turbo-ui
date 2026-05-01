import React from "react";
import { cn } from "@/utils/cn";
import type { StepCardProps } from "./types";
import {
  stepCardContainerClass,
  stepCardInnerClass,
  stepCardPreTitleClass,
  stepCardPreTitleIconClass,
  stepCardPreTitleTextClass,
  stepCardContentClass,
  stepCardTopRowClass,
  stepCardImageSlotClass,
  stepCardImageClass,
  stepCardBodyClass,
  stepCardTitleRowClass,
  stepCardTitleClass,
  stepCardDescriptionClass,
  stepCardBannerClass,
  stepCardChevronClass,
  stepCardCtaClass,
} from "./styles";
import IconButton from "@cspl/icon-button";
import LinkButton from "@cspl/link-button";
import Badge from "@cspl/badge";
import { Button } from "@cspl/button";

/**
 * Step Card Component
 *
 * A versatile card component for displaying step/task information with:
 * - Pre-title bar with icon, text, and optional link button
 * - Image slot (left side)
 * - Title with optional badge
 * - Description text (max 2 lines)
 * - Banner slot (optional, 3 sizes)
 * - Primary CTA button
 * - Right chevron for navigation (optional)
 * - Configurable box shadow
 *
 * @example
 * ```tsx
 * <StepCard
 *   title="Upload Documents"
 *   description="Please upload your documents to proceed"
 *   preTitle={{
 *     icon: "document-outline",
 *     text: "Step 1 of 3",
 *     linkButton: { cta: { text: "Skip" } }
 *   }}
 *   badge={{ text: "Required", variant: "warning" }}
 *   cta={{
 *     text: "Upload Now",
 *     variant: "primary",
 *     onClick: () => console.log("clicked")
 *   }}
 *   showChevron
 *   showShadow={false}
 *   media={{ url: "https://example.com/car.png", alt: "Car", fallbackUrl: "", type: "image" }}
 * />
 * ```
 */
const StepCard: React.FC<StepCardProps> = ({
  title,
  description,
  preTitle,
  badge,
  media,
  showChevron = false,
  onChevronClick,
  showShadow = true,
  banner,
  cta,
  className,
  ImageLoader,
}) => {
  return (
    <div
      className={cn(stepCardContainerClass({ showShadow }), className)}
      data-testid="step-card"
      role="article"
      aria-label={`Step card: ${title}`}
    >
      {/* Inner container */}
      <div className={stepCardInnerClass()}>
        {/* Pre-title bar */}
        {preTitle && (
          <div
            className={stepCardPreTitleClass({ hasBackground: true })}
            style={{
              backgroundColor: preTitle.backgroundColor,
            }}
            data-testid="step-card-pre-title"
          >
            {/* Leading icon */}
            {preTitle.icon && (
              <div className={stepCardPreTitleIconClass()}>
                <span
                  className={cn(
                    "icon",
                    `icon-${preTitle.icon}`,
                    preTitle.icon,
                    "text-base",
                  )}
                />
              </div>
            )}

            {/* Pre-title text */}
            <div
              className={stepCardPreTitleTextClass()}
              style={{ color: preTitle.textColor }}
            >
              {preTitle.text}
            </div>

            {/* Link button */}
            {preTitle.linkButton && (
              <LinkButton
                size="xs"
                tone="brand"
                widgetHeader={preTitle.linkButton}
              />
            )}
          </div>
        )}

        {/* Main content area */}
        <div className={stepCardContentClass()}>
          {/* Top row: Image and chevron */}
          <div className={stepCardTopRowClass()}>
            {/* Media slot */}
            {(media?.url || media?.fallbackUrl) && (
              <div
                className={stepCardImageSlotClass()}
                data-testid="step-card-image"
              >
                {ImageLoader ? (
                  <ImageLoader
                    src={media.url || media.fallbackUrl}
                    alt={media.alt}
                    className={stepCardImageClass()}
                  />
                ) : (
                  <img
                    src={media.url || media.fallbackUrl}
                    alt={media.alt}
                    className={stepCardImageClass()}
                  />
                )}
              </div>
            )}

            {/* Spacer */}
            <div className="flex-1" />

            {/* Right chevron for navigation */}
            {showChevron && (
              <div
                className={stepCardChevronClass()}
                data-testid="step-card-chevron"
              >
                <IconButton
                  icon="chevron-right-outline"
                  theme="white"
                  size="lg"
                  style="square"
                  showBorder={false}
                  onClick={onChevronClick}
                  ariaLabel="Navigate"
                />
              </div>
            )}
          </div>

          {/* Body section */}
          <div className={stepCardBodyClass()}>
            {/* Title row with badge */}
            <div className={stepCardTitleRowClass()}>
              <p className={stepCardTitleClass()} data-testid="step-card-title">
                {title}
              </p>

              {badge && (
                <Badge
                  text={badge.text}
                  variant={badge.variant || "information"}
                  appearance={badge.appearance || "subtle"}
                  size="2xs"
                  leadingIcon={
                    typeof badge.leadingIcon === "string" ? (
                      <span className={cn(badge.leadingIcon, "text-inherit")} />
                    ) : (
                      badge.leadingIcon
                    )
                  }
                  trailingIcon={
                    typeof badge.trailingIcon === "string" ? (
                      <span
                        className={cn(badge.trailingIcon, "text-inherit")}
                      />
                    ) : (
                      badge.trailingIcon
                    )
                  }
                />
              )}
            </div>

            {/* Description */}
            {description && (
              <p
                className={stepCardDescriptionClass()}
                data-testid="step-card-description"
              >
                {description}
              </p>
            )}
          </div>

          {/* Banner slot */}
          {banner && (
            <div
              className={stepCardBannerClass({ size: banner.size || "small" })}
              data-testid="step-card-banner"
            >
              {banner.content}
            </div>
          )}

          {/* Primary CTA button */}
          {cta && (
            <div className={stepCardCtaClass()}>
              <Button
                cta={{
                  ...cta,
                  size: cta.size || "medium",
                  variant: cta.variant || "primary",
                }}
                onClick={cta.onClick}
                disabled={cta.disabled}
                isLoading={cta.isLoading}
                loadingText={cta.loadingText}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StepCard;

export type {
  StepCardProps,
  StepCardPreTitle,
  StepCardBadge,
  StepCardBanner,
  StepCardBannerSize,
  StepCardCTA,
  Media,
} from "./types";
