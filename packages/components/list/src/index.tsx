/* istanbul ignore file - added for now */
import icons from "@/packages/theme/src/icons";
import { pxToRem } from "@/packages/theme/src";
import { cn } from "@/utils/cn";
import { Modes } from "@/utils/mode";
import {
  lineTitleWrapperClass,
  buttonWrapperClass,
} from "@/utils/widget-common-styles";
import Button from "@cspl/button";
import IconButton from "@cspl/icon-button";
import LineTitle from "@cspl/line-title";
import Badge from "@cspl/badge";
import React, { useCallback, useMemo } from "react";
import type { ListItem, ListProps, ListSize, RowProps } from "./types";

import {
  contentColClass,
  imageSizeClass,
  rootClass,
  rowClass,
  rowSubtitleClass,
  rowTitleClass,
} from "./styles";
import type { TextProperties } from "./types";

const applyCharacterLimit = (
  text: string | undefined,
  properties?: TextProperties,
): string => {
  if (!text) return "";

  if (properties?.characterLimit && text.length > properties.characterLimit) {
    return text.substring(0, properties.characterLimit) + "...";
  }

  return text;
};

const getLineClampStyles = (lineLimit?: number): React.CSSProperties => {
  if (!lineLimit) return {};

  return {
    WebkitLineClamp: lineLimit,
    overflow: "hidden",
  };
};

const Row: React.FC<RowProps> = ({
  item,
  mode,
  index,
  size,
  onItemClick,
  aspectRatioValue,
  showBorder,
  ImageLoader,
  itemTitleTypography,
  itemDescriptionTypography,
}) => {
  const TitleTag = (itemTitleTypography || "h3") as keyof JSX.IntrinsicElements;
  const DescriptionTag = (itemDescriptionTypography ||
    "p") as keyof JSX.IntrinsicElements;
  const imageSource = item.media?.url;
  const imageAlt =
    item.media?.alt ?? item.description?.text ?? item.title?.text ?? "";

  const handleRowClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement | HTMLAnchorElement>) => {
      onItemClick?.(e, item, index);
    },
    [item, onItemClick, index],
  );

  const deepLinkData =
    item.redirection?.action === "DEEP_LINK"
      ? ((item.redirection?.data as unknown as {
          url?: string;
          target?: string;
        }) ?? null)
      : null;

  const Container: React.ElementType = deepLinkData ? "a" : "div";

  const commonProps = useMemo(
    () => ({
      src: imageSource || "",
      alt: imageAlt,
      className: "object-cover w-full h-full",
      onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
        if (item.media?.fallbackUrl) {
          e.currentTarget.src = item.media.fallbackUrl;
        }
      },
    }),
    [imageSource, imageAlt, item.media?.fallbackUrl],
  );

  const imageElement = useMemo(() => {
    return ImageLoader ? (
      <ImageLoader {...commonProps} />
    ) : (
      <img {...commonProps} />
    );
  }, [ImageLoader, commonProps]);

  return (
    <Container
      role="button"
      className={cn(
        rowClass({
          itemMode: mode,
          size,
          showBorder,
        }),
        "overflow-hidden w-full",
        deepLinkData && "cursor-pointer",
        "clickBlur",
      )}
      aria-label={item.title?.text || "List item"}
      onClick={handleRowClick}
      {...(deepLinkData
        ? { href: deepLinkData.url, target: deepLinkData.target }
        : {})}
    >
      <div className="flex flex-col items-center justify-center overflow-hidden rounded-l-160 shrink-0 h-full">
        {imageSource ? (
          <div
            className={cn(
              imageSizeClass({ aspectRatio: aspectRatioValue }),
              ImageLoader && "relative",
            )}
          >
            {imageElement}
          </div>
        ) : (
          <div
            className={cn(
              "bg-white border border-dashed border-drive-pink-300 grid place-items-center",
              imageSizeClass({ aspectRatio: aspectRatioValue }),
            )}
          ></div>
        )}
      </div>

      <div className="flex items-center gap-80 space-between flex-1">
        <div className={contentColClass({ size })}>
          {item?.tag?.text && (
            <Badge
              appearance="stroke"
              size="xs"
              text={applyCharacterLimit(item?.tag?.text, item?.tag?.properties)}
              variant="success"
            />
          )}
          <TitleTag
            className={rowTitleClass({ textMode: mode, size })}
            style={{
              ...getLineClampStyles(item.title?.properties?.lineLimit),
              ...(item.title?.color && { color: item.title.color }),
            }}
          >
            {applyCharacterLimit(item.title?.text, item.title?.properties)}
          </TitleTag>
          {item.description?.text ? (
            <DescriptionTag
              className={rowSubtitleClass({
                textMode: mode,
                size,
              })}
              style={{
                ...getLineClampStyles(item.description?.properties?.lineLimit),
                ...(item.description?.color && {
                  color: item.description.color,
                }),
              }}
            >
              {applyCharacterLimit(
                item.description?.text,
                item.description?.properties,
              )}
            </DescriptionTag>
          ) : null}
        </div>

        {item.icon && icons.isValidIconName(item.icon) ? (
          <div className="ml-auto shrink-0">
            <IconButton
              ariaLabel="View item details"
              theme={mode}
              showBorder={false}
              onClick={(e) => {
                e.stopPropagation();
              }}
              type="button"
            >
              <span
                className={cn(
                  icons.getIconClass(item.icon),
                  mode === Modes.Dark ? "text-white/80" : "text-slate-500",
                )}
              />
            </IconButton>
          </div>
        ) : null}
      </div>
    </Container>
  );
};

const List: React.FC<ListProps> = (props) => {
  const {
    widgetHeader,
    configuration,
    items,
    cta,
    ImageLoader,
    onItemClick,
    onPrimaryCtaClick,
  } = props;

  // Compute mode/background with prop precedence
  const resolvedMode = useMemo(() => {
    const theme = configuration?.theme?.toLowerCase();
    return theme === Modes.Dark ? Modes.Dark : Modes.Light;
  }, [configuration?.theme]);

  const backgroundColor = configuration?.backgroundColor;

  const bgStyle = useMemo(() => {
    const style: React.CSSProperties = backgroundColor
      ? { backgroundColor }
      : {};
    return style;
  }, [backgroundColor]);

  const primaryButtonText = cta?.text;
  const showPrimary = useMemo(() => !!primaryButtonText, [primaryButtonText]);

  const defaultRowMode = configuration?.itemTheme ?? resolvedMode;

  const aspectRatioValue =
    configuration?.aspectRatioValue === "4/3" ? "4/3" : "1/1"; // fallback to 1/1

  const computedSize: ListSize = useMemo(() => {
    return aspectRatioValue === "4/3" ? "small" : "large";
  }, [aspectRatioValue]);

  const columns = configuration?.numberOfColumns || 1;
  const gap = configuration?.gap || 10;
  const gridStyle = useMemo(
    () => ({
      gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
      gap: pxToRem(gap),
    }),
    [columns, gap],
  );

  return (
    <section
      className={cn(
        rootClass({
          theme: resolvedMode,
          addExtraPadding: !!configuration?.addExtraPadding,
        }),
      )}
      style={bgStyle}
    >
      {widgetHeader && Object.keys(widgetHeader)?.length && (
        <div className={lineTitleWrapperClass({ spacing: "normal" })}>
          <LineTitle widgetHeader={widgetHeader} mode={resolvedMode} />
        </div>
      )}

      <div className="grid" style={gridStyle}>
        {(items || []).map((item: ListItem, idx: number) => (
          <Row
            key={item.id ?? idx}
            item={item}
            mode={defaultRowMode}
            showBorder={configuration?.theme === Modes.Light}
            index={idx}
            size={computedSize}
            aspectRatioValue={aspectRatioValue}
            onItemClick={onItemClick}
            ImageLoader={ImageLoader}
            itemTitleTypography={configuration?.itemTitleTypography}
            itemDescriptionTypography={configuration?.itemDescriptionTypography}
          />
        ))}
      </div>

      {showPrimary && primaryButtonText ? (
        <div className={buttonWrapperClass({ spacing: "top" })}>
          <Button
            cta={{
              ...cta,
              size: "medium",
              variant: resolvedMode === Modes.Light ? "primary" : "white",
              text: primaryButtonText,
            }}
            onClick={onPrimaryCtaClick}
          />
        </div>
      ) : null}
    </section>
  );
};

export default List;
