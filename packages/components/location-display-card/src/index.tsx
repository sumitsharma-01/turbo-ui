/* istanbul ignore file */
import Button from "@cspl/button";
import React from "react";
import {
  cardContainerClass,
  contentClass,
  ctaContainerClass,
  distanceClass,
  leftSectionClass,
  mainContainerClass,
  ratingClass,
  ratingIconClass,
  ratingTextClass,
  rightSectionClass,
  statusContainerClass,
  statusTextClass,
  subtitleClass,
  titleClass,
} from "./styles";
import type { LocationDisplayCardProps } from "./types";

const LocationDisplayCard: React.FC<LocationDisplayCardProps> = ({
  title,
  subtitle,
  distanceText,
  showroomStatus,
  primaryCta,
  secondaryCta,
  ratingData,
  onPrimaryCtaClick,
  onSecondaryCtaClick,
}) => {
  return (
    <div className={cardContainerClass}>
      <div className={contentClass}>
        <div className={mainContainerClass}>
          <div className={leftSectionClass}>
            <h3 className={titleClass}>{title}</h3>

            {subtitle && <p className={subtitleClass}>{subtitle}</p>}

            {distanceText && <p className={distanceClass}>{distanceText}</p>}

            {showroomStatus && (
              <div
                className={statusContainerClass}
                style={{ color: showroomStatus.statusColor }}
              >
                <span className={statusTextClass}>
                  <span style={{ color: showroomStatus.statusColor }}>
                    {showroomStatus.leftText}
                  </span>
                  {showroomStatus.rightText && (
                    <>
                      <span>•</span>
                      <span>{showroomStatus.rightText}</span>
                    </>
                  )}
                </span>
              </div>
            )}
          </div>

          {ratingData && ratingData.rating && (
            <div className={rightSectionClass}>
              <div className={ratingClass}>
                <img
                  src={ratingData.icon}
                  alt="rating"
                  className={ratingIconClass}
                />
                <span className={ratingTextClass}>{ratingData.rating}</span>
              </div>
            </div>
          )}
        </div>

        {(primaryCta || secondaryCta) && (
          <div className={ctaContainerClass}>
            {primaryCta && (
              <Button
                cta={{
                  text: primaryCta.text,
                  leadingIcon: primaryCta.leftIcon + " text-fs-170",
                  variant: primaryCta.variant || "secondary",
                  size: primaryCta.size || "medium",
                }}
                onClick={onPrimaryCtaClick}
              />
            )}
            {secondaryCta && (
              <Button
                cta={{
                  text: secondaryCta.text,
                  leadingIcon: secondaryCta.leftIcon + " text-fs-170",
                  variant: secondaryCta.variant || "secondary",
                  size: secondaryCta.size || "medium",
                }}
                onClick={onSecondaryCtaClick}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export type { LocationDisplayCardProps } from "./types";
export default LocationDisplayCard;
