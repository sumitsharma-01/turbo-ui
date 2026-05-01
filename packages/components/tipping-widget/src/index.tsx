import { cn } from "@/utils/cn";
import { Modes } from "@/utils/mode";
import Button from "@cspl/button";
import Chip from "@cspl/chip";
import { StarRating } from "@cspl/ratings-widget";
import { getIconClass, isValidIconName, type IconName } from "@cspl/theme";
import type React from "react";
import {
  chipClass,
  chipsGridClass,
  containerClass,
  ctaWrapperClass,
  dividerClass,
  mediaIconClass,
  mediaIconWrapperClass,
  ratingSectionClass,
  ratingTitleClass,
  ratingTitleRowClass,
  requiredAsteriskClass,
  starRatingWrapperClass,
  tipHeaderClass,
  tipSectionClass,
  tipSubtitleClass,
  tipTextWrapperClass,
  tipTitleClass,
  widgetContainerClass,
} from "./styles";
import type { TippingWidgetChip, TippingWidgetProps } from "./types";

const ICON_ALIASES: Record<string, IconName> = {
  gift: "gift-1-present-filled",
};

const resolveIconName = (iconName?: string): IconName | undefined => {
  if (!iconName) {
    return undefined;
  }

  const normalizedIconName = ICON_ALIASES[iconName] ?? (iconName as IconName);

  return isValidIconName(normalizedIconName) ? normalizedIconName : undefined;
};

const TippingWidget: React.FC<TippingWidgetProps> = ({
  data,
  ratingSection: ratingSectionProp,
  tipSection: tipSectionProp,
  cta: ctaProp,
  selectedRating,
  selectedChipValue,
  showCta = false,
  onRatingClick,
  onChipClick,
  onCtaClick,
  className,
  ...props
}) => {
  const ratingSection = data?.ratingSection ?? ratingSectionProp;
  const tipSection = data?.tipSection ?? tipSectionProp;
  const cta = data?.cta ?? ctaProp;

  const hasRatingSection = Boolean(ratingSection);
  const hasTipSection = Boolean(tipSection);
  const hasCta = Boolean(showCta && cta?.text);

  if (!hasRatingSection && !hasTipSection && !hasCta) {
    return null;
  }

  const maxRating = Math.max(1, ratingSection?.maxRating ?? 5);
  const resolvedRating = selectedRating ?? ratingSection?.rating ?? 0;
  const chipCount = tipSection?.chips?.length ?? 0;

  const chipColumns = (() => {
    if (chipCount <= 1) return 1;
    if (chipCount === 2) return 2;
    if (chipCount === 3) return 3;
    return 4;
  })();

  const tipIconName = resolveIconName(tipSection?.media?.name);
  const ctaIconName = resolveIconName(cta?.rightIcon);
  const ctaText = cta?.text || "";

  const tipIconColor = tipSection?.media?.color || tipSection?.media?.iconColor;

  const handleChipClick = (chip: TippingWidgetChip, index: number) => {
    onChipClick?.(chip, index);
  };

  return (
    <div className={cn(widgetContainerClass(), className)} {...props}>
      <div className={containerClass()}>
        {hasRatingSection && (
          <div className={ratingSectionClass()}>
            {ratingSection?.title?.text && (
              <div className={ratingTitleRowClass()}>
                <h3
                  className={ratingTitleClass()}
                  style={
                    ratingSection.title.color
                      ? { color: ratingSection.title.color }
                      : undefined
                  }
                >
                  {ratingSection.title.text}
                </h3>
                {ratingSection.required && (
                  <span className={requiredAsteriskClass()} aria-hidden="true">
                    *
                  </span>
                )}
              </div>
            )}

            <div
              className={starRatingWrapperClass()}
              data-testid="rating-stars"
            >
              <StarRating
                value={resolvedRating}
                onChange={onRatingClick}
                mode={Modes.Light}
                scale={maxRating}
              />
            </div>
          </div>
        )}

        {hasRatingSection && hasTipSection && (
          <div className={dividerClass()} />
        )}

        {hasTipSection && (
          <div className={tipSectionClass()}>
            <div className={tipHeaderClass()}>
              {tipIconName && (
                <div className={mediaIconWrapperClass()}>
                  <i
                    className={cn(getIconClass(tipIconName), mediaIconClass())}
                    style={tipIconColor ? { color: tipIconColor } : undefined}
                    aria-hidden="true"
                  />
                </div>
              )}

              <div className={tipTextWrapperClass()}>
                {tipSection?.title?.text && (
                  <h3
                    className={tipTitleClass()}
                    style={
                      tipSection.title.color
                        ? { color: tipSection.title.color }
                        : undefined
                    }
                  >
                    {tipSection.title.text}
                  </h3>
                )}

                {tipSection?.subtitle?.text && (
                  <p
                    className={tipSubtitleClass()}
                    style={
                      tipSection.subtitle.color
                        ? { color: tipSection.subtitle.color }
                        : undefined
                    }
                  >
                    {tipSection.subtitle.text}
                  </p>
                )}
              </div>
            </div>

            {!!tipSection?.chips?.length && (
              <div className={chipsGridClass({ columns: chipColumns })}>
                {tipSection.chips.map((chip, index) => (
                  <Chip
                    key={`${chip.value}-${index}`}
                    id={chip.value}
                    label={chip.label}
                    active={selectedChipValue === chip.value}
                    size="medium"
                    className={chipClass()}
                    onChipClick={() => handleChipClick(chip, index)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {hasCta && (
          <div className={ctaWrapperClass()}>
            <Button
              cta={{
                text: ctaText,
                variant: "primary",
                size: "medium",
                trailingIcon: ctaIconName
                  ? getIconClass(ctaIconName)
                  : cta?.rightIcon,
              }}
              onClick={onCtaClick}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default TippingWidget;
export { TippingWidget };
export type {
  TippingWidgetChip,
  TippingWidgetContract,
  TippingWidgetCta,
  TippingWidgetData,
  TippingWidgetProps,
  TippingWidgetRatingSection,
  TippingWidgetTipSection,
} from "./types";
