import { cn } from "@/utils/cn";
import type { WidgetHeader } from "@/utils/widget-header";
import Button from "@cspl/button";
import BrandCard, { type BrandItem } from "@cspl/brand-card";
import LineTitle from "@cspl/line-title";
import SearchInput from "@cspl/search-input";
import React from "react";
import type { ButtonCTA } from "@cspl/button";

export interface BrandCardGroupProps {
  widgetHeader?: WidgetHeader;
  items: BrandItem[][];
  searchBar?: {
    visible?: boolean;
    placeholder?: string;
    value?: string;
    onChange?: (value: string) => void;
    onSearch?: (value: string) => void;
  };
  cta?: {
    text: string;
    onClick?: (
      event: React.MouseEvent<HTMLButtonElement>,
      cta: ButtonCTA,
    ) => void;
    variant?: "primary" | "secondary";
  };
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
  onBrandClick?: (
    event: React.MouseEvent<HTMLDivElement>,
    brand: BrandItem,
    index: number,
  ) => void;
}

const BrandCardGroup: React.FC<BrandCardGroupProps> = ({
  widgetHeader,
  items,
  searchBar,
  cta,
  ImageLoader,
  onBrandClick,
}) => {
  const handleBrandClick = (
    event: React.MouseEvent<HTMLDivElement>,
    brand: BrandItem,
    index: number,
  ) => {
    onBrandClick?.(event, brand, index);
  };

  const renderBrandRow = (rowItems: BrandItem[]) => {
    if (!rowItems || rowItems.length === 0) return null;

    return (
      <div className="w-full max-w-full gap-3 flex flex-row flex-nowrap pr-3">
        {rowItems.map((item, index) => (
          <BrandCard
            key={index}
            {...item}
            ImageLoader={ImageLoader}
            onClick={(e) => handleBrandClick(e, item, index)}
          />
        ))}
      </div>
    );
  };

  return (
    <div
      className={cn(
        "flex flex-col items-start gap-3 pl-3 pt-3 pb-3 justify-center relative bg-white overflow-hidden",
      )}
    >
      <div className="pr-3">
        <LineTitle widgetHeader={widgetHeader} />
      </div>

      {searchBar?.visible && (
        <div className="w-full pr-3">
          <SearchInput
            placeholder={searchBar.placeholder || "Search"}
            value={searchBar.value}
            onChange={searchBar.onChange}
            onSearchClick={searchBar.onSearch}
            size="small"
          />
        </div>
      )}

      {items?.length > 0 && (
        <div className="w-full max-w-full overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <div className="flex flex-col gap-3">
            {items.map((rowItems, rowIndex) => (
              <React.Fragment key={rowIndex}>
                {renderBrandRow(rowItems)}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {cta?.text && (
        <div className="pr-3 w-full">
          <Button
            cta={{
              size: "medium",
              ...cta,
            }}
            onClick={(e) => cta.onClick?.(e, cta)}
          />
        </div>
      )}
    </div>
  );
};

export { BrandCard };
export default BrandCardGroup;
