/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import { Modes } from "@/utils/mode";
import RegPlate from "@cspl/reg-plate";
import LinkButton from "@cspl/link-button";
import type { CarHeroDisplayCardProps } from "./types";
import {
  containerVariants,
  contentContainerVariants,
  topRowVariants,
  logoSlotVariants,
  linkButtonContainerVariants,
  titleVariants,
  regPlateContainerVariants,
  imageSlotVariants,
} from "./styles";

/**
 * Car Hero Display Card Component
 *
 * A card component designed to display car information with:
 * - Logo slot (top-left)
 * - Optional link button (top-right)
 * - Title text (max 35 characters, 1 line)
 * - Optional registration plate (bottom-left)
 * - Image slot (bottom-right)
 *
 * @example
 * ```tsx
 * <CarHeroDisplayCard
 *   title="2019 Honda Civic EXL"
 *   regPlateText="DL 10 CQ7291"
 *   logo={<img src="logo.png" alt="Honda" />}
 *   imageContent={<img src="car.png" alt="Honda Civic" />}
 *   linkButton={{
 *     cta: {
 *       text: "View Details",
 *       leadingIcon: "arrow-right-outline",
 *     }
 *   }}
 *   theme="light"
 * />
 * ```
 */
const CarHeroDisplayCard: React.FC<CarHeroDisplayCardProps> = ({
  title,
  regPlateText,
  logo,
  imageContent,
  linkButton,
  onLinkClick,
  theme = Modes.Light,
  className,
}) => {
  return (
    <div
      className={cn(containerVariants({ theme }), className)}
      data-testid="car-hero-display-card"
      role="article"
      aria-label={`Car hero display: ${title}`}
    >
      {/* Main content area: logo, title, link button */}
      <div className={contentContainerVariants()}>
        {/* Top row: Logo and Link Button */}
        <div className={topRowVariants()}>
          {/* Logo slot */}
          <div className={logoSlotVariants()}>{logo}</div>

          {/* Link button container */}
          {linkButton && (
            <div className={linkButtonContainerVariants()}>
              <LinkButton
                size="xs"
                tone="brand"
                widgetHeader={linkButton}
                onLinkClick={onLinkClick}
              />
            </div>
          )}
        </div>

        {/* Title */}
        <p className={titleVariants({ theme })}>{title}</p>
      </div>

      {/* Registration plate (bottom-left) */}
      {regPlateText && (
        <div className={regPlateContainerVariants()}>
          <RegPlate text={regPlateText} theme={theme} />
        </div>
      )}

      {/* Image slot (bottom-right) */}
      {imageContent && (
        <div className={imageSlotVariants()}>{imageContent}</div>
      )}
    </div>
  );
};

export default CarHeroDisplayCard;

export type { CarHeroDisplayCardProps } from "./types";
