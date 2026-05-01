/* istanbul ignore file */
import { pxToRem } from "@cspl/theme";
import { cn } from "@/utils/cn";
import {
  buttonWrapperClass,
  lineTitleWrapperClass,
  widgetContainerClass,
} from "@/utils/widget-common-styles";
import Button from "@cspl/button";
import LineTitle from "@cspl/line-title";
import Slider from "@cspl/slider";
import Tag from "@cspl/tag";
import React, { useCallback } from "react";
import {
  descriptionClass,
  imageClass,
  overlayContainerClass,
  rootClass,
  titleClass,
} from "./styles";
import type { SliderGridItem, SliderGridProps } from "./types";

// Re-export types for convenience
export type {
  Media,
  Redirection,
  SliderGridConfiguration,
  SliderGridCTA,
  SliderGridItem,
  SliderGridProps,
  TextAlignment,
  TextField,
  WidgetHeader,
} from "./types";
export { SliderGrid };

export type TitleSize = "sm" | "md" | "xs";
export type DesktopSize = "sm" | "md" | "lg" | "xs";

// Simple card component for individual items (following list pattern)
const SliderGridCard: React.FC<{
  item: SliderGridItem;
  onItemClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  textPlacement?: "inside" | "outside";
  textAlignment?: "center" | "left";
  itemTheme?: string;
  aspectRatio?: string;
  titleSize?: TitleSize;
  desktopSize?: DesktopSize;
  cardsPerView?: number;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
  titleTypography?: string;
  subTitleTypography?: string;
  descriptionTypography?: string;
}> = ({
  item,
  itemTheme,
  aspectRatio,
  titleSize,
  desktopSize,
  cardsPerView,
  ImageLoader,
  textPlacement,
  textAlignment = "center",
  onItemClick,
  titleTypography,
  subTitleTypography,
  descriptionTypography,
}) => {
  const insideDefault = "h3";
  const outsideDefault = "p";
  const TitleTag = (titleTypography ||
    (textPlacement === "inside"
      ? insideDefault
      : outsideDefault)) as keyof JSX.IntrinsicElements;
  const SubTitleTag = (subTitleTypography ||
    (textPlacement === "inside"
      ? insideDefault
      : outsideDefault)) as keyof JSX.IntrinsicElements;
  const DescriptionTag = (descriptionTypography ||
    "p") as keyof JSX.IntrinsicElements;

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      onItemClick?.(e as React.MouseEvent<HTMLDivElement>);
    },
    [onItemClick],
  );

  const deepLinkUrl =
    item.redirection?.action === "DEEP_LINK"
      ? ((item.redirection?.data as unknown as { url?: string })?.url ??
        undefined)
      : undefined;

  const Container: React.ElementType = deepLinkUrl ? "a" : "div";

  const commonProps = React.useMemo(
    () => ({
      src: item.media?.url || "",
      alt: item.media?.alt || "",
      className: imageClass({ cardsPerView12: cardsPerView === 12 }),
      loading:
        item.media?.lazy === false ? ("eager" as const) : ("lazy" as const),
      onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
        if (item.media?.fallbackUrl) {
          e.currentTarget.src = item.media.fallbackUrl;
        }
      },
    }),
    [item.media, cardsPerView], // include cardsPerView for objectFit change
  );

  const imageElement = React.useMemo(() => {
    return ImageLoader ? (
      <ImageLoader {...commonProps} />
    ) : (
      <img {...commonProps} />
    );
  }, [ImageLoader, commonProps]);

  return (
    <Container
      className={cn(
        "relative w-full block flex-1",
        deepLinkUrl && "cursor-pointer",
        "clickBlur",
        textPlacement === "outside" ? "flex flex-col" : "overflow-hidden",
      )}
      aria-label={item.media?.alt}
      href={deepLinkUrl || ""}
      onClick={handleClick}
    >
      {/* Image container with aspect ratio */}
      <div className="relative w-full overflow-hidden" style={{ aspectRatio }}>
        {imageElement}

        {/* Content overlay for inside placement */}
        {textPlacement === "inside" && (
          <div
            className={overlayContainerClass({
              largePadding: cardsPerView && cardsPerView < 3 ? true : false,
              textPlacement,
            })}
          >
            {/* Content - left side */}
            {/* Title */}
            <div className="flex justify-between w-full gap-40">
              <div className="w-full">
                {item.title?.text && (
                  <TitleTag
                    className={titleClass({
                      textPlacement: "inside",
                      textAlignment,
                      itemTheme,
                      size: titleSize,
                      desktopSize,
                    })}
                  >
                    {item.title?.text}
                  </TitleTag>
                )}
                {item.subTitle?.text && (
                  <SubTitleTag
                    className={titleClass({
                      textPlacement: "inside",
                      textAlignment,
                      itemTheme,
                      size: titleSize,
                      desktopSize,
                    })}
                  >
                    {item.subTitle?.text}
                  </SubTitleTag>
                )}
              </div>
              {/* Tag - right side */}
              {item.tag?.text && (
                <div className="shrink-0 flex align-start">
                  <Tag mode="light" size="small">
                    {item.tag.text}
                  </Tag>
                </div>
              )}
            </div>

            {/* Description */}
            {item.description?.text && (
              <DescriptionTag
                className={descriptionClass({
                  textPlacement: "inside",
                  textAlignment,
                  itemTheme,
                  size: titleSize,
                  desktopSize,
                })}
              >
                {item.description.text}
              </DescriptionTag>
            )}
          </div>
        )}

        {textPlacement === "outside" && item.tag?.text && (
          <div
            className={overlayContainerClass({
              largePadding: cardsPerView && cardsPerView < 3 ? true : false,
              textPlacement,
            })}
          >
            <Tag mode="light" size="small">
              {item.tag.text}
            </Tag>
          </div>
        )}
      </div>

      {/* Content below image for outside placement */}
      {textPlacement === "outside" && (
        <>
          {/* Title */}
          {item.title?.text && (
            <TitleTag
              className={titleClass({
                textPlacement: "outside",
                textAlignment,
                itemTheme,
                size: titleSize,
                desktopSize,
              })}
            >
              {item.title?.text}
            </TitleTag>
          )}
          {item.description?.text && (
            <DescriptionTag
              className={cn(
                descriptionClass({
                  textPlacement: "outside",
                  textAlignment,
                  itemTheme,
                  size: titleSize,
                  desktopSize,
                }),
              )}
            >
              {item.description.text}
            </DescriptionTag>
          )}
        </>
      )}
    </Container>
  );
};

const SliderGrid: React.FC<SliderGridProps> = (props) => {
  const {
    widgetHeader,
    configuration,
    items,
    cta,
    ImageLoader,
    onPrimaryCtaClick,
    onItemClick,
    onView,
    showSideNavigation,
  } = props;

  const handleItemClick = useCallback(
    (
      e: React.MouseEvent<HTMLDivElement>,
      item: SliderGridItem,
      rowIndex: number,
      itemIndex: number,
    ) => {
      onItemClick?.(e, item, rowIndex, itemIndex);
    },
    [onItemClick],
  );

  const handleView = useCallback(
    (columnIndex: number) => {
      // Get all items from column index across all rows
      const columnItems =
        items?.map((row) => row[columnIndex]).filter(Boolean) || [];
      onView?.(columnItems, columnIndex);
    },
    [items, onView],
  );

  const {
    aspectRatioValue = "16/9",
    gap = 16,
    cardsPerView = 2.5,
    textPlacement = "outside",
    textAlignment = "center",
    showPadding = true,
    itemTitleTypography,
    itemSubTitleTypography,
    itemDescriptionTypography,
  } = configuration ?? {};

  // Mobile logic (original, unchanged)
  let titleSize: TitleSize = "sm";
  if (cardsPerView < 2) {
    titleSize = "xs";
  } else if (cardsPerView < 3) {
    titleSize = "md";
  }

  // Desktop logic (new)
  let desktopSize: DesktopSize = "sm";
  if (cardsPerView < 3) {
    desktopSize = "lg";
  } else if (cardsPerView >= 3 && cardsPerView < 4) {
    desktopSize = "md";
  } else if (cardsPerView >= 4 && cardsPerView < 6) {
    desktopSize = "sm";
  } else {
    desktopSize = "xs";
  }

  const gapValue = pxToRem(gap);
  const slideBy = cardsPerView >= 10 ? Math.ceil(cardsPerView) : 1;

  return (
    <section
      className={cn(
        widgetContainerClass({
          theme: configuration?.theme as "light" | "dark",
          addExtraPadding: configuration?.addExtraPadding,
          padding: showPadding ? "custom" : "no",
        }),
        "py-120",
        rootClass(),
      )}
      style={{ backgroundColor: configuration?.backgroundColor }}
    >
      {/* Header Section using LineTitle component */}
      {widgetHeader && Object.keys(widgetHeader)?.length && (
        <div className={lineTitleWrapperClass({ spacing: "normal" })}>
          <LineTitle
            widgetHeader={widgetHeader}
            mode={configuration?.theme as "light" | "dark"}
          />
        </div>
      )}

      {/* Slider Section - Vertical Card Stacks */}
      <Slider
        cardsPerView={cardsPerView}
        gap={gapValue}
        edgeGap="0.75rem"
        slideBy={slideBy}
        onView={handleView}
        controls={{
          showControls: showSideNavigation,
          showGradient: showSideNavigation,
          showShadow: true,
        }}
      >
        {Array.from({
          length: items ? Math.max(...items.map((row) => row.length)) : 0,
        }).map((_, slideIndex) => (
          <div
            key={slideIndex}
            className="flex flex-col w-full h-full"
            style={{ gap: gapValue }}
          >
            {items
              ?.map((rowItems, rowIndex) => {
                const item = rowItems[slideIndex];
                if (!item) return null;
                return (
                  <SliderGridCard
                    key={`${rowIndex}-${item.id}`}
                    item={item}
                    onItemClick={(e) =>
                      handleItemClick(e, item, rowIndex, slideIndex)
                    }
                    textPlacement={textPlacement}
                    textAlignment={textAlignment}
                    itemTheme={configuration?.itemTheme ?? configuration?.theme}
                    aspectRatio={aspectRatioValue}
                    titleSize={titleSize}
                    desktopSize={desktopSize}
                    cardsPerView={cardsPerView}
                    ImageLoader={ImageLoader}
                    titleTypography={itemTitleTypography}
                    subTitleTypography={itemSubTitleTypography}
                    descriptionTypography={itemDescriptionTypography}
                  />
                );
              })
              .filter(Boolean)}
          </div>
        ))}
      </Slider>

      {/* Bottom CTA (following list pattern) */}
      {!!cta?.text && (
        <div className={buttonWrapperClass({ spacing: "top" })}>
          <Button
            onClick={onPrimaryCtaClick}
            cta={{
              ...cta,
              text: cta.text || "",
              variant:
                cta.variant ||
                (configuration?.theme === "dark" ? "white" : "primary"),
              size: "medium",
              disableFocusShadow: true,
            }}
          />
        </div>
      )}
    </section>
  );
};

export default SliderGrid;
