/* istanbul ignore file */
import { cn } from "@/utils/cn";
import React, { useEffect, useRef } from "react";
import { tileVariants } from "./styles";
import type { ChoiceTileProps } from "./types";

export const ChoiceTile: React.FC<ChoiceTileProps> = ({
  item,
  onItemClick,
  aspectRatioValue,
  fixedHeight,
  ImageLoader,
}) => {
  const tileRef = useRef<HTMLDivElement | HTMLAnchorElement>(null);

  // Scroll selected tile into view (horizontal only)
  useEffect(() => {
    if (item.isSelected && tileRef.current) {
      const element = tileRef.current;

      // Find scrollable container
      let container = element.parentElement;
      while (container) {
        const { overflowX } = window.getComputedStyle(container);
        if (overflowX === "scroll" || overflowX === "auto") {
          break;
        }
        container = container.parentElement;
      }

      if (container) {
        const elementRect = element.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();

        // Calculate how far the element is from the container's left edge
        const elementRelativeLeft = elementRect.left - containerRect.left;

        // Calculate centered position
        const elementCenter = elementRelativeLeft + elementRect.width / 2;
        const containerCenter = containerRect.width / 2;
        const scrollOffset = elementCenter - containerCenter;

        // Calculate new scroll position
        const newScrollLeft = container.scrollLeft + scrollOffset;

        // Clamp to valid range
        const maxScroll = container.scrollWidth - container.clientWidth;
        const targetScroll = Math.max(0, Math.min(newScrollLeft, maxScroll));

        container.scrollTo({
          left: targetScroll,
          behavior: "smooth",
        });
      }
    }
  }, [item.isSelected]);

  const deepLinkUrl =
    item.redirection?.action === "DEEP_LINK"
      ? ((item.redirection?.data as unknown as { url?: string })?.url ??
        undefined)
      : undefined;

  const Container: React.ElementType = deepLinkUrl ? "a" : "div";
  const mediaProps = {
    src: item.media?.url || "",
    alt: item.media?.alt || "",
    className: "absolute inset-0 w-full h-full object-cover rounded-160",
    loading:
      item.media?.lazy === false ? ("eager" as const) : ("lazy" as const),
    onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
      if (item.media?.fallbackUrl) {
        e.currentTarget.src = item.media.fallbackUrl;
      }
    },
  };

  return (
    <Container
      ref={tileRef as React.RefObject<HTMLDivElement & HTMLAnchorElement>}
      className={cn(tileVariants({ selected: !!item.isSelected }), fixedHeight)}
      {...(deepLinkUrl ? { href: deepLinkUrl } : {})}
      onClick={onItemClick}
      aria-label={item.media?.alt || item.title.text}
      style={
        !fixedHeight && aspectRatioValue
          ? {
              aspectRatio: aspectRatioValue,
            }
          : undefined
      }
    >
      {ImageLoader ? <ImageLoader {...mediaProps} /> : <img {...mediaProps} />}

      <div className="relative z-10 flex h-full w-full flex-col justify-end gap-20 p-80">
        <div className="flex items-start justify-between gap-40 w-full">
          <p
            className="text-fs-130 font-medium text-slate-900 line-clamp-1"
            style={{ color: item.title.properties?.titleColor }}
          >
            {item.title.text}
          </p>
          {item.cardProperties?.leftIcon && (
            <div className="relative w-160 h-160 flex-shrink-0">
              {ImageLoader ? (
                <ImageLoader
                  src={item.cardProperties.leftIcon}
                  alt=""
                  className="w-160 h-160 flex-shrink-0"
                />
              ) : (
                <img
                  src={item.cardProperties.leftIcon}
                  alt=""
                  className="w-160 h-160 flex-shrink-0"
                />
              )}
            </div>
          )}
        </div>
        {item.subTitle && (
          <p
            className="text-fs-130 font-medium text-slate-900 line-clamp-1"
            style={{ color: item.subTitle.properties?.subTitleColor }}
          >
            {item.subTitle.text}
          </p>
        )}
        {item.description && (
          <p
            className="text-3xs font-normal w-full line-clamp-1 text-slate-600"
            style={{
              color: item.description.properties?.descriptionColor,
            }}
          >
            {item.description.text}
          </p>
        )}
      </div>
    </Container>
  );
};

export type {
  CardProperties,
  ChoiceTileItem,
  ChoiceTileProps,
  Description,
  Media,
  Redirection,
  SubTitle,
  Title,
} from "./types";

export default ChoiceTile;
