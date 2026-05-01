import { cn } from "@/utils/cn";
import { widgetContainerClass } from "@/utils/widget-common-styles";
import { lineTitleWrapperClass } from "@/utils/widget-common-styles";
import type { WidgetHeader } from "@/utils/widget-header";
import LineTitle from "@cspl/line-title";
import Slider from "@cspl/slider";
import React, { useCallback, useMemo } from "react";

export interface SeoSectionLinkGroupProps {
  widgetHeader: WidgetHeader;
  items: SeoSectionLinkGroupItem[];
  configuration?: {
    pageLength?: number;
    theme?: "light" | "dark";
  };
  onItemClick?: (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: SeoSectionLinkGroupItem,
    chunkIndex: number,
    itemIndex: number,
  ) => void;
  baseUrl?: string;
}

export interface SeoSectionLinkGroupItem {
  url: string;
  description: string;
}

// Utility function to chunk array into groups of specified size
const chunkArray = <T,>(array: T[], chunkSize: number): T[][] => {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    chunks.push(array.slice(i, i + chunkSize));
  }
  return chunks;
};

const SeoSectionLinkGroup: React.FC<SeoSectionLinkGroupProps> = ({
  widgetHeader,
  items,
  configuration,
  onItemClick,
  baseUrl = "https://www.cars24.com",
}) => {
  const isDarkTheme = configuration?.theme === "dark";
  const itemChunks = useMemo(
    () => chunkArray(items, configuration?.pageLength ?? 10),
    [items, configuration?.pageLength],
  );

  // Handle item click - similar to other components
  const handleItemClick = useCallback(
    (
      e: React.MouseEvent<HTMLAnchorElement>,
      item: SeoSectionLinkGroupItem,
      chunkIndex: number,
      itemIndex: number,
    ) => {
      onItemClick?.(e, item, chunkIndex, itemIndex);
    },
    [onItemClick],
  );

  // Common function to render a single item
  const renderItem = (
    item: SeoSectionLinkGroupItem,
    index: string,
    chunkIndex: number,
    itemIndex: number,
  ) => (
    <a
      key={index}
      href={`${baseUrl}/${item.url}`}
      target="_blank"
      className="flex items-center gap-1"
      onClick={(e) => handleItemClick(e, item, chunkIndex, itemIndex)}
    >
      <span
        className={cn(
          "icon",
          `icon-map-outline`,
          `map-outline`,
          isDarkTheme ? "text-white" : "text-slate-700",
        )}
      />
      <p
        className={cn(
          "text-sm font-normal truncate",
          isDarkTheme ? "text-white" : "text-slate-700",
        )}
      >
        {item.description}
      </p>
    </a>
  );

  if (items.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        widgetContainerClass({
          padding: "default",
          theme: isDarkTheme ? "dark" : "light",
        }),
        isDarkTheme ? "bg-black" : "bg-white",
      )}
    >
      <div className={lineTitleWrapperClass({ spacing: "normal" })}>
        <LineTitle
          widgetHeader={widgetHeader}
          mode={isDarkTheme ? "dark" : "light"}
        />
      </div>
      <Slider cardsPerView={1} gap="1rem" showDots={true} mode={"light"}>
        {itemChunks.map((chunk, chunkIndex) => (
          <div key={chunkIndex} className="flex flex-col gap-160">
            {chunk.map((item, itemIndex) =>
              renderItem(
                item,
                `${item.description}-${chunkIndex}-${itemIndex}`,
                chunkIndex,
                itemIndex,
              ),
            )}
          </div>
        ))}
      </Slider>
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default SeoSectionLinkGroup;
