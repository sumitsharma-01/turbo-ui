import React, { useCallback } from "react";
import icons from "@/packages/theme/src/icons";
import { cn } from "@/utils/cn";
import { Modes } from "@/utils/mode";
import { lineTitleWrapperClass } from "@/utils/widget-common-styles";
import LineTitle from "@cspl/line-title";
import LinkButton from "@cspl/link-button";
import type {
  InfoListCardItem,
  InfoListCardLink,
  InfoListCardProps,
} from "./types";
import {
  containerClass,
  contentClass,
  descriptionClass,
  dividerClass,
  dividerLineClass,
  linkClass,
  linkIconClass,
  linksClass,
  rowClass,
  slotClass,
  slotIconClass,
  slotImageContainerClass,
  slotImageClass,
  textWrapperClass,
  titleClass,
  outerContainerClass,
} from "./styles";

const getDeepLinkData = (
  redirection?:
    | InfoListCardItem["redirection"]
    | InfoListCardLink["redirection"],
) => {
  if (redirection?.action !== "DEEP_LINK") {
    return null;
  }

  return (
    (redirection.data as { url?: string; target?: string } | undefined) || null
  );
};

const LinkAction: React.FC<{
  link: InfoListCardLink;
  theme: "light" | "dark";
}> = ({ link, theme }) => {
  const deepLinkData = getDeepLinkData(link.redirection);
  const rightIcon =
    link.rightIcon && icons.isValidIconName(link.rightIcon)
      ? link.rightIcon
      : "arrow-right-outline";
  const label = link.text || "Link button";

  return (
    <LinkButton
      className={cn(linkClass(), !deepLinkData?.url && "cursor-default")}
      size="sm"
      tone={theme === Modes.Dark ? "inverse" : "brand"}
      widgetHeader={{
        cta: {
          text: label,
          trailingIcon: rightIcon,
          redirection: link.redirection,
        },
      }}
      onLinkClick={(event) => {
        if (!deepLinkData?.url) {
          event.preventDefault();
        }
        event.stopPropagation();
      }}
      trailingIconClass={linkIconClass({ theme })}
      underline={Boolean(link.underline)}
    />
  );
};

const Row: React.FC<{
  item: InfoListCardItem;
  index: number;
  maxLinksPerRow: number;
  theme: "light" | "dark";
  onItemClick?: InfoListCardProps["onItemClick"];
}> = ({ item, index, maxLinksPerRow, theme, onItemClick }) => {
  const deepLinkData = getDeepLinkData(item.redirection);
  const isRowInteractive = Boolean(onItemClick || deepLinkData?.url);
  const slotIconName = item.icon?.name || item.slotIcon;
  const slotIcon =
    slotIconName && icons.isValidIconName(slotIconName)
      ? slotIconName
      : "placeholder-generate-outline";
  const slotImageSource = item.media?.url ?? item.slotImage;
  const slotImage =
    typeof slotImageSource === "string" ? slotImageSource.trim() : "";
  const slotImageAlt = item.media?.alt || "slot image";
  const showSlot = item.showSlot ?? true;
  const subTitle = item.subTitle || item.description;
  const links = (item.ctas || item.links || []).slice(
    0,
    Math.max(0, maxLinksPerRow),
  );
  const slotStyle =
    !slotImage && item.icon?.bgColor
      ? {
          backgroundColor: item.icon.bgColor,
          borderColor: item.icon.bgColor,
        }
      : undefined;
  const slotIconStyle = item.icon?.color
    ? { color: item.icon.color }
    : undefined;

  const handleRowClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      onItemClick?.(item, index, event);
      if (!onItemClick && deepLinkData?.url) {
        window.open(deepLinkData.url, deepLinkData.target || "_self");
      }
    },
    [deepLinkData?.target, deepLinkData?.url, index, item, onItemClick],
  );

  return (
    <div
      className={cn(rowClass(), isRowInteractive && "cursor-pointer clickBlur")}
      onClick={handleRowClick}
      role={isRowInteractive ? "button" : undefined}
      data-testid="info-list-card-row"
    >
      {showSlot && (
        <div
          className={slotImage ? slotImageContainerClass() : slotClass()}
          style={slotStyle}
          data-testid="info-list-card-slot"
        >
          {slotImage ? (
            <img
              src={slotImage}
              alt={slotImageAlt}
              className={slotImageClass()}
              loading="lazy"
            />
          ) : (
            <i
              className={cn(
                "icon",
                icons.getIconClass(slotIcon),
                slotIcon,
                slotIconClass(),
              )}
              style={slotIconStyle}
            />
          )}
        </div>
      )}

      <div className={contentClass()}>
        <div className={textWrapperClass()}>
          {item.title?.text && (
            <p
              className={titleClass({ theme })}
              style={item.title.color ? { color: item.title.color } : undefined}
            >
              {item.title.text}
            </p>
          )}
          {subTitle?.text && (
            <p
              className={descriptionClass({ theme })}
              style={subTitle.color ? { color: subTitle.color } : undefined}
            >
              {subTitle.text}
            </p>
          )}
        </div>

        {links.length > 0 && (
          <div className={linksClass()}>
            {links.map((link, linkIndex) => (
              <LinkAction
                key={`${item.id || index}-${linkIndex}`}
                link={link}
                theme={theme}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const InfoListCard: React.FC<InfoListCardProps> = ({
  widgetHeader,
  configuration,
  items,
  className,
  maxLinksPerRow = 2,
  onItemClick,
}) => {
  const theme = configuration?.theme === Modes.Dark ? Modes.Dark : Modes.Light;
  const hasWidgetHeader = Boolean(
    widgetHeader && Object.keys(widgetHeader).length,
  );

  return (
    <div className={outerContainerClass()}>
      {hasWidgetHeader && (
        <div className={lineTitleWrapperClass({ spacing: "normal" })}>
          <LineTitle widgetHeader={widgetHeader} mode={theme} />
        </div>
      )}
      <div
        className={cn(containerClass({ theme }), className)}
        data-testid="info-list-card-container"
      >
        {items.map((item, index) => (
          <React.Fragment key={item.id ?? index}>
            {index > 0 && (
              <div className={dividerClass()}>
                <div className={dividerLineClass({ theme })} />
              </div>
            )}
            <Row
              item={item}
              index={index}
              maxLinksPerRow={maxLinksPerRow}
              theme={theme}
              onItemClick={onItemClick}
            />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default InfoListCard;
export type {
  InfoListCardConfiguration,
  InfoListCardCta,
  InfoListCardItem,
  InfoListCardLink,
  InfoListCardProps,
} from "./types";
