import React from "react";
import icons from "@/packages/theme/src/icons";
import type { IconName } from "@/packages/theme/src/icons";
import { Actions } from "@/utils/action";
import { cn } from "@/utils/cn";
import Button from "@cspl/button";
import LineTitle from "@cspl/line-title";
import {
  badgeClass,
  badgeIconClass,
  badgeMediaClass,
  badgeTextClass,
  bottomSectionClass,
  containerClass,
  contentSectionClass,
  descriptionClass,
  dividerLineClass,
  dividerWrapClass,
  infoStripClass,
  infoStripIconClass,
  infoStripTextClass,
  profileContentClass,
  profileRowClass,
  slotClass,
  slotIconClass,
  slotIconWrapClass,
  slotImageClass,
  textBlockClass,
  titleClass,
  widgetContainerClass,
  widgetHeaderWrapClass,
} from "./styles";
import type {
  ExpertDetailsCardCTAButton,
  ExpertDetailsCardProps,
  Redirection,
} from "./types";

const MAX_VISIBLE_ITEMS = 1;
const DEFAULT_INFO_STRIP_ICON = "info-filled";
const DEFAULT_SLOT_ICON = "sparkle-filled";
const DEFAULT_BADGE_ICON = "shield-check-filled";

const getDeepLinkData = (
  redirection?: Redirection,
): { url?: string; target?: string } | null => {
  if (redirection?.action !== Actions.DEEP_LINK) return null;

  return (
    (redirection.data as { url?: string; target?: string } | undefined) ?? null
  );
};

const getPhoneData = (
  redirection?: Redirection,
): { appRedirection?: string; phone?: string; url?: string } | null => {
  if (redirection?.action !== "PHONE_CALL") return null;

  return (
    (redirection.data as
      | { appRedirection?: string; phone?: string; url?: string }
      | undefined) ?? null
  );
};

const getSafeIconName = (
  iconName?: string,
  fallback?: string,
): IconName | undefined => {
  if (iconName && icons.isValidIconName(iconName)) return iconName;
  if (fallback && icons.isValidIconName(fallback)) return fallback;
  return undefined;
};

const getSafeIconNameWithFallback = (
  iconName: string | undefined,
  fallback: IconName,
): IconName => getSafeIconName(iconName, fallback) as IconName;

const openDeepLink = (redirection?: Redirection) => {
  const phoneData = getPhoneData(redirection);
  const phoneValue =
    phoneData?.phone || phoneData?.appRedirection || phoneData?.url;

  if (phoneValue) {
    window.open(`tel:${phoneValue}`, "_self");
    return;
  }

  const deepLinkData = getDeepLinkData(redirection);

  if (!deepLinkData?.url) return;

  window.open(deepLinkData.url, deepLinkData.target || "_self");
};

const getOptionalIconClass = (iconName?: string): string | undefined => {
  const safeIconName = getSafeIconName(iconName);
  return safeIconName ? icons.getIconClass(safeIconName) : undefined;
};

const ExpertDetailsCard: React.FC<ExpertDetailsCardProps> = ({
  widgetHeader,
  media,
  badgeMedia,
  title,
  description,
  infoStrip,
  cta,
  ctas,
  className,
  ImageLoader,
  onCTAButtonClick,
}) => {
  const ImageComponent = ImageLoader || "img";
  const [isBadgeImageErrored, setIsBadgeImageErrored] = React.useState(false);

  React.useEffect(() => {
    setIsBadgeImageErrored(false);
  }, [badgeMedia?.url]);
  const ctaItems = (ctas?.length ? ctas : cta ? [cta] : []).slice(
    0,
    MAX_VISIBLE_ITEMS,
  );
  const primaryCta = ctaItems[0];
  const hasCta = Boolean(primaryCta);

  const slotImageUrl = media?.url;
  const slotImageAlt = media?.alt || title?.text || "expert-image";
  const hasSlotImage = Boolean(slotImageUrl);
  const slotIcon = getSafeIconNameWithFallback(undefined, DEFAULT_SLOT_ICON);

  const infoStripIcon = getSafeIconNameWithFallback(
    infoStrip?.icon?.name,
    DEFAULT_INFO_STRIP_ICON,
  );
  const infoStripText = infoStrip?.stripText?.text;
  const infoStripTextColor = infoStrip?.stripText?.color;
  const infoStripIconColor = infoStrip?.icon?.color;
  const hasInfoStrip = Boolean(infoStripText);
  const badgeLabel = badgeMedia?.alt;
  const badgeImageUrl = badgeMedia?.url;
  const hasBadge = Boolean(badgeImageUrl || badgeLabel);
  const shouldShowBadgeImage = Boolean(badgeImageUrl && !isBadgeImageErrored);
  const badgeIcon = getSafeIconNameWithFallback(undefined, DEFAULT_BADGE_ICON);
  const hasBottomSection = hasInfoStrip || hasCta;
  const resolvedLeadingIcon = primaryCta
    ? getOptionalIconClass(primaryCta.leadingIcon)
    : undefined;
  const resolvedTrailingIcon = primaryCta
    ? getOptionalIconClass(primaryCta.trailingIcon)
    : undefined;
  const primaryButtonCta = primaryCta
    ? {
        ...primaryCta,
        text: primaryCta.text || "",
        variant: primaryCta.variant ?? "primary",
        size: primaryCta.size ?? "medium",
        leadingIcon: resolvedLeadingIcon,
        trailingIcon: resolvedTrailingIcon,
      }
    : null;

  const handleCTAButtonClick = (
    button: ExpertDetailsCardCTAButton,
    index: number,
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    if (onCTAButtonClick) {
      onCTAButtonClick(button, index, event);
      return;
    }

    openDeepLink(button.redirection);
  };

  return (
    <div className={widgetContainerClass()}>
      {widgetHeader?.text ? (
        <div
          className={widgetHeaderWrapClass()}
          data-testid="expert-details-widget-header"
        >
          <LineTitle
            widgetHeader={{
              title: widgetHeader.text,
              titleColor: widgetHeader.color,
            }}
          />
        </div>
      ) : null}

      <div
        className={cn(containerClass(), className)}
        data-testid="expert-details-card"
      >
        <div className={contentSectionClass({ hasBottomSection })}>
          <div className={profileRowClass()}>
            <div className={slotClass()}>
              {hasSlotImage ? (
                <ImageComponent
                  src={slotImageUrl as string}
                  alt={slotImageAlt}
                  className={slotImageClass()}
                  data-testid="expert-details-slot-image"
                />
              ) : (
                <span
                  className={slotIconWrapClass()}
                  data-testid="expert-details-slot-icon"
                >
                  <i
                    className={cn(
                      icons.getIconClass(slotIcon, "xl"),
                      slotIconClass(),
                    )}
                  />
                </span>
              )}
            </div>

            <div className={profileContentClass()}>
              <div className={textBlockClass()}>
                {hasBadge ? (
                  <div
                    className={badgeClass()}
                    data-testid="expert-details-badge"
                  >
                    {shouldShowBadgeImage ? (
                      <ImageComponent
                        src={badgeImageUrl as string}
                        alt=""
                        aria-hidden="true"
                        className={badgeMediaClass()}
                        data-testid="expert-details-badge-media"
                        onError={() => setIsBadgeImageErrored(true)}
                      />
                    ) : (
                      <i
                        className={cn(
                          icons.getIconClass(badgeIcon),
                          badgeIconClass(),
                        )}
                        data-testid="expert-details-badge-icon"
                      />
                    )}
                    {badgeLabel ? (
                      <span className={badgeTextClass()}>{badgeLabel}</span>
                    ) : null}
                  </div>
                ) : null}

                {title?.text ? (
                  <p className={titleClass()} style={{ color: title.color }}>
                    {title.text}
                  </p>
                ) : null}

                {description?.text ? (
                  <p
                    className={descriptionClass()}
                    style={{ color: description.color }}
                  >
                    {description.text}
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          {hasBottomSection ? (
            <div className={dividerWrapClass()}>
              <div className={dividerLineClass()} />
            </div>
          ) : null}
        </div>

        {hasBottomSection ? (
          <div
            className={bottomSectionClass()}
            data-testid="expert-details-bottom-section"
          >
            {hasInfoStrip ? (
              <div
                className={infoStripClass()}
                data-testid="expert-details-info-strip"
              >
                <span
                  className={cn(
                    icons.getIconClass(infoStripIcon),
                    infoStripIconClass(),
                  )}
                  style={
                    infoStripIconColor
                      ? { color: infoStripIconColor }
                      : undefined
                  }
                  data-testid="expert-details-info-strip-icon"
                />
                <p
                  className={infoStripTextClass()}
                  style={
                    infoStripTextColor
                      ? { color: infoStripTextColor }
                      : undefined
                  }
                >
                  {infoStripText}
                </p>
              </div>
            ) : null}

            {hasCta && primaryCta && primaryButtonCta ? (
              <div className="w-full">
                <Button
                  cta={primaryButtonCta}
                  disabled={Boolean(primaryCta.disabled)}
                  onClick={(event) =>
                    handleCTAButtonClick(primaryCta, 0, event)
                  }
                />
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default ExpertDetailsCard;
export type { ExpertDetailsCardProps } from "./types";
