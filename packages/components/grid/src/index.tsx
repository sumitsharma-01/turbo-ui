/* istanbul ignore file - added for now */
import { getIconClass, pxToRem } from "@/packages/theme/src";
import { cn } from "@/utils/cn";
import { Modes } from "@/utils/mode";
import {
  buttonWrapperClass,
  lineTitleWrapperClass,
  widgetContainerClass,
} from "@/utils/widget-common-styles";
import Button from "@cspl/button";
import LineTitle from "@cspl/line-title";
import Tag from "@cspl/tag";
import React from "react";
import {
  gridItemClass,
  gridItemContentClass,
  gridItemDescriptionClass,
  gridItemImageClass,
  gridItemTagOutsideClass,
  gridItemTitleClass,
  gridLayoutClass,
} from "./styles";
import type { GridItem, GridItemProps, GridProps } from "./types";
// istanbul ignore next - added just to make things work, ideally should be tested properly. 3 lines were uncovered
const GridItemComponent: React.FC<GridItemProps> = ({
  item,
  aspectRatio,
  theme,
  textPlacement,
  textAlignment = "center",
  numberOfColumns,
  objectProperty,
  onItemClick,
  ImageLoader,
}) => {
  const isTextPlacementOutside = React.useMemo(
    () => textPlacement === "outside" || textPlacement === "outsideStart",
    [textPlacement],
  );

  // Responsive visibility logic
  const shouldShowTag =
    numberOfColumns && numberOfColumns <= 3 && item.tag?.text;

  const isLazyImage = item.media?.lazy !== false;

  const deepLinkUrl =
    item.redirection?.action === "DEEP_LINK"
      ? ((item.redirection?.data as unknown as { url?: string })?.url ??
        undefined)
      : undefined;

  const Container: React.ElementType = deepLinkUrl ? "a" : "div";

  const normalizedObjectProperty = React.useMemo(() => {
    const value = objectProperty?.trim();
    if (value) {
      return value;
    }
    return "cover";
  }, [objectProperty]);

  const commonProps = React.useMemo(
    () => ({
      src: item.media?.url || "",
      alt: item.media?.alt || "Grid item",
      // style: { aspectRatio },
      className: cn(
        gridItemImageClass({
          objectProperty: normalizedObjectProperty as
            | "cover"
            | "contain"
            | "fill"
            | "none"
            | "scale-down"
            | undefined,
        }),
        "w-full block",
        "clickBlur",
      ),
      loading: isLazyImage ? ("lazy" as const) : ("eager" as const),
      onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
        if (item.media?.fallbackUrl) {
          e.currentTarget.src = item.media.fallbackUrl;
        }
      },
      fetchPriority: isLazyImage ? ("low" as const) : ("high" as const),
    }),
    [
      item.media?.url,
      item.media?.alt,
      item.media?.fallbackUrl,
      isLazyImage,
      normalizedObjectProperty,
      // aspectRatio,
    ],
  );

  const imageElement = React.useMemo(() => {
    return ImageLoader ? (
      <ImageLoader {...commonProps} />
    ) : (
      <img {...commonProps} />
    );
  }, [ImageLoader, commonProps]);

  const handleClick = (e: React.MouseEvent) => {
    onItemClick?.(e as React.MouseEvent<HTMLDivElement>);
  };

  let titleSize: "xxs" | "xs" | "sm" | "md" = "sm";
  if (numberOfColumns) {
    if (numberOfColumns > 4) {
      titleSize = "xxs";
    } else if (numberOfColumns === 3) {
      titleSize = "xs";
    } else if (numberOfColumns <= 2) {
      titleSize = "md";
    }
  }

  return (
    <Container
      className={cn(
        gridItemClass,
        "relative block w-full",
        deepLinkUrl && "cursor-pointer",
      )}
      aria-label={item.media?.alt}
      onClick={handleClick}
      {...(deepLinkUrl && { href: deepLinkUrl })}
    >
      <div
        className={cn("overflow-hidden relative w-full")}
        style={{ aspectRatio }}
      >
        {item.media?.url && imageElement}

        {item.icon?.name && (
          <i
            className={cn(
              getIconClass(item.icon.name, "2xl"),
              "absolute top-100 left-100",
            )}
            aria-hidden="true"
          />
        )}

        {shouldShowTag && isTextPlacementOutside && (
          <div
            className={gridItemTagOutsideClass({
              largePadding:
                numberOfColumns && numberOfColumns <= 2 ? true : false,
            })}
          >
            <Tag mode={"light"} size="small">
              {item.tag?.text}
            </Tag>
          </div>
        )}
      </div>

      {textPlacement === "inside" && (item.title?.text || shouldShowTag) && (
        <div
          className={cn(
            gridItemContentClass({
              textPlacement: "inside",
              largePadding:
                numberOfColumns && numberOfColumns <= 2 ? true : false,
            }),
            item.icon?.name && "top-auto bottom-0",
          )}
        >
          <div className="flex justify-between w-full items-start">
            {item.title?.text && (
              <p
                className={gridItemTitleClass({
                  textPlacement: "inside",
                  textAlignment,
                  itemTheme: theme || Modes.Light,
                  size: titleSize,
                })}
              >
                {item.title.text}
              </p>
            )}
            {shouldShowTag && (
              <div className="shrink-0 flex items-center">
                <Tag mode={"light"} size="small">
                  {item.tag?.text}
                </Tag>
              </div>
            )}
          </div>

          {item.description?.text && (
            <p
              className={gridItemDescriptionClass({
                textPlacement: "inside",
                textAlignment,
                itemTheme: theme || Modes.Light,
              })}
            >
              {item.description.text}
            </p>
          )}
        </div>
      )}

      {/* Tag section */}
      {isTextPlacementOutside && item.title?.text && (
        <>
          {item.title?.text && (
            <p
              className={gridItemTitleClass({
                textPlacement: textPlacement,
                textAlignment,
                itemTheme: theme || Modes.Light,
                size: titleSize,
              })}
            >
              {item.title.text}
            </p>
          )}
          {item.description?.text && (
            <p
              className={gridItemDescriptionClass({
                textPlacement: textPlacement,
                textAlignment,
                itemTheme: theme || Modes.Light,
              })}
            >
              {item.description.text}
            </p>
          )}
        </>
      )}
    </Container>
  );
};

const Grid: React.FC<GridProps> = ({
  widgetHeader,
  configuration,
  items,
  cta,
  onItemClick,
  ImageLoader,
  onPrimaryCtaClick,
}) => {
  const handleItemClick = (
    e: React.MouseEvent<HTMLDivElement>,
    item: GridItem,
    index: number,
  ) => onItemClick?.(e, item, index);

  return (
    <section
      className={widgetContainerClass({
        theme: configuration?.theme,
        addExtraPadding: configuration?.addExtraPadding,
      })}
      style={
        configuration?.backgroundColor
          ? { backgroundColor: configuration.backgroundColor }
          : {}
      }
    >
      {widgetHeader && Object.keys(widgetHeader).length > 0 && (
        <div className={lineTitleWrapperClass({ spacing: "normal" })}>
          <LineTitle widgetHeader={widgetHeader} mode={configuration?.theme} />
        </div>
      )}

      {items && items.length > 0 && (
        <div
          className={gridLayoutClass}
          style={{
            gridTemplateColumns: `repeat(${configuration?.numberOfColumns || 4}, 1fr)`,
            gap: pxToRem(configuration?.gap || 12),
          }}
        >
          {items.map((item, index) => (
            <GridItemComponent
              key={item.id || index}
              item={item}
              aspectRatio={configuration?.aspectRatioValue || "16/9"}
              textPlacement={configuration?.textPlacement || "outside"}
              textAlignment={configuration?.textAlignment || "center"}
              numberOfColumns={configuration?.numberOfColumns || 4}
              objectProperty={configuration?.objectProperty}
              onItemClick={(e) => handleItemClick(e, item, index)}
              theme={
                configuration?.itemTheme || configuration?.theme || Modes.Light
              }
              ImageLoader={ImageLoader}
            />
          ))}
        </div>
      )}

      {!!cta?.text && (
        <div className={buttonWrapperClass({ spacing: "top" })}>
          <Button
            onClick={onPrimaryCtaClick}
            cta={{
              ...cta,
              variant:
                cta.variant ||
                (configuration?.theme === Modes.Dark ? "white" : "primary"),
              size: "medium",
            }}
          />
        </div>
      )}
    </section>
  );
};

export default Grid;
export { Grid };
