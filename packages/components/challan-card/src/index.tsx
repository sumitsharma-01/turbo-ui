import React from "react";
import { cn } from "@/utils/cn";
import Checkbox from "@cspl/checkbox";
import LinkButton from "@cspl/link-button";
import { Button } from "@cspl/button";
import SliderCarousel from "@cspl/slider-carousel";
import type { ChallanCardProps } from "./types";
import {
  outerWrapperClass,
  cardBodyClass,
  topBarClass,
  topBarHeaderClass,
  topBarLabelClass,
  topBarValueClass,
  topBarSubtitleClass,
  topBarCheckboxClass,
  contentAreaClass,
  titleMediaRowClass,
  titleBlockClass,
  titleClass,
  mediaCarouselClass,
  mediaImageClass,
  topDashedDividerClass,
  descriptionSectionClass,
  descriptionClass,
  priceBlockClass,
  priceClass,
  helperTextClass,
  infoStripClass,
  infoStripIconClass,
  infoStripTextClass,
  paidViaSectionClass,
  paidViaLabelClass,
  paidViaImageClass,
  topBarHeaderContainerClass,
} from "./styles";
import IconButton from "../../icon-button/src";

const ChallanCard: React.FC<ChallanCardProps> = ({
  header,
  title,
  subTitle,
  mediaItems,
  description,
  priceSection,
  secondaryCta,
  primaryCta,
  paidViaSection,
  infoStrip,
  isActive = true,
  isSelected = false,
  showCheckbox = false,
  onCheckboxChange,
  onIconClick,
  onCardClick,
  className,
  ImageLoader,
}) => {
  const ImageComponent = ImageLoader || "img";
  const hasMedia = mediaItems && mediaItems.length > 0;

  const carouselItems = React.useMemo(() => {
    if (!mediaItems) return [];
    return mediaItems.map((item, index) => (
      <ImageComponent
        key={index}
        src={item.url}
        alt={item.alt}
        className={mediaImageClass()}
      />
    ));
  }, [mediaItems, ImageComponent]);

  return (
    <div
      data-testid="challan-card"
      role="article"
      aria-label={`Challan card: ${title}`}
      onClick={onCardClick}
      className="relative rounded-120"
      style={{
        backgroundColor: infoStrip?.backgroundColor || "#FFFFFF",
      }}
    >
      <div
        className={cn(
          outerWrapperClass({ selected: isSelected, isActive: isActive }),
          className,
        )}
        data-testid="challan-card-body"
      >
        {/* Card Body */}
        <div className={cardBodyClass()}>
          {/* Top Bar */}
          <div className={topBarClass()} data-testid="challan-top-bar">
            <div className={topBarHeaderContainerClass()}>
              <div className={topBarHeaderClass()}>
                <span
                  className={topBarLabelClass()}
                  data-testid="challan-header-label"
                >
                  {header.label}
                </span>
                <span
                  className={topBarValueClass()}
                  data-testid="challan-header-value"
                >
                  {header.value}
                </span>
                {header.icon && (
                  <IconButton
                    icon={header.icon}
                    theme="tertiary"
                    showBorder={false}
                    size="xs"
                    iconSize="xs"
                    onClick={(e) => {
                      e.stopPropagation();
                      onIconClick?.();
                    }}
                    ariaLabel={header.icon}
                    type="button"
                  />
                )}
              </div>
              {subTitle && (
                <span
                  className={topBarSubtitleClass()}
                  data-testid="challan-header-subtitle"
                >
                  {subTitle}
                </span>
              )}
            </div>
            {showCheckbox && (
              <div className={topBarCheckboxClass()}>
                <Checkbox
                  checked={isSelected}
                  size="xl"
                  onChange={(newChecked, event) => {
                    (event as React.MouseEvent)?.stopPropagation?.();
                    onCheckboxChange?.(newChecked);
                  }}
                />
              </div>
            )}
          </div>

          {/* Title + Media Content Area */}
          <div className={contentAreaClass()}>
            <div className={titleMediaRowClass()}>
              <div className={titleBlockClass()}>
                <p className={titleClass()} data-testid="challan-title">
                  {title}
                </p>
                {description && (
                  <p
                    className={descriptionClass()}
                    data-testid="challan-description"
                  >
                    {description}
                  </p>
                )}
              </div>
              {hasMedia && (
                <div
                  className={mediaCarouselClass()}
                  data-testid="challan-media"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  {carouselItems.length === 1 ? (
                    carouselItems[0]
                  ) : (
                    <SliderCarousel
                      items={carouselItems}
                      showDots={carouselItems.length > 1}
                      aspectRatioValue="1/1"
                      dotsConfiguration={{
                        gap: "gap-20",
                      }}
                    />
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Top Dashed Divider (full width) */}
          <div className={topDashedDividerClass()} />

          {/* Description + Price Section */}
          <div
            className={descriptionSectionClass()}
            data-testid="challan-description-section"
          >
            {secondaryCta && (
              <LinkButton
                size="sm"
                tone="neutral"
                underline
                widgetHeader={{
                  cta: {
                    text: secondaryCta.text,
                  },
                }}
                onLinkClick={(e) => {
                  e.stopPropagation();
                  secondaryCta.onClick?.(e);
                }}
              />
            )}
            {priceSection && (
              <div className={priceBlockClass()}>
                <span className={priceClass()} data-testid="challan-amount">
                  {priceSection.displayAmount}
                </span>
                {paidViaSection ? (
                  <div
                    className={paidViaSectionClass()}
                    data-testid="challan-paid-via"
                  >
                    <span
                      className={paidViaLabelClass()}
                      data-testid="challan-paid-via-label"
                    >
                      {paidViaSection.label}
                    </span>
                    <img
                      src={paidViaSection.media.url}
                      alt={paidViaSection.media.alt}
                      className={paidViaImageClass()}
                      data-testid="challan-paid-via-image"
                    />
                  </div>
                ) : priceSection.helperText ? (
                  <span
                    className={cn(
                      helperTextClass(),
                      priceSection.helperText.underline && "underline",
                    )}
                    data-testid="challan-helper-text"
                  >
                    {priceSection.helperText.label}
                  </span>
                ) : null}
              </div>
            )}
          </div>

          {primaryCta && (
            <div className="px-120 pb-120">
              <Button
                cta={{
                  text: primaryCta.text,
                  variant: primaryCta.variant || "secondary",
                  size: "small",
                  leadingIcon: primaryCta.leadingIcon,
                  trailingIcon: primaryCta.trailingIcon,
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  primaryCta.onClick?.(e);
                }}
              />
            </div>
          )}
        </div>

        {/* Info Strip */}
        {infoStrip && (
          <div
            className={infoStripClass()}
            style={{
              backgroundColor: infoStrip.backgroundColor,
              color: infoStrip.content.color,
            }}
            data-testid="challan-info-strip"
          >
            {infoStrip.icon && (
              <span
                className={cn(
                  "icon",
                  `icon-${infoStrip.icon}`,
                  infoStrip.icon,
                  infoStripIconClass(),
                )}
                data-testid="challan-info-strip-icon"
              />
            )}
            <span className={infoStripTextClass()}>
              {infoStrip.content.text}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChallanCard;

export type {
  ChallanCardProps,
  ChallanCardHeader,
  ChallanCardMediaItem,
  ChallanCardPriceSection,
  ChallanCardHelperText,
  ChallanCardSecondaryCta,
  ChallanCardPrimaryCta,
  ChallanCardPaidViaSection,
  ChallanCardInfoStrip,
  ChallanCardInfoStripContent,
} from "./types";
