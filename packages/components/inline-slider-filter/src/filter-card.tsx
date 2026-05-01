import { cn } from "@/utils/cn";
import React from "react";
import { createImageElement } from "./image-loader-helper";
import {
  filterCardCaptionVariants,
  filterCardContentContainerVariants,
  filterCardIconContainerVariants,
  filterCardLabelVariants,
  filterCardVariants,
} from "./styles";
import type { FilterItem } from "./types";

export interface FilterCardProps {
  item: FilterItem;
  selected?: boolean;
  inverse?: boolean;
  onClick?: () => void;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

const FilterCard: React.FC<FilterCardProps> = ({
  item,
  selected = false,
  inverse = false,
  onClick,
  ImageLoader,
}) => {
  const showIconBg = item.showIconBg !== false; // default true like FilterChip

  return (
    <a
      className={filterCardVariants({ selected, inverse })}
      onClick={(e) => {
        e.preventDefault();
        onClick?.();
      }}
      href={item?.seoLink as string | undefined}
    >
      {/* Icon Container */}
      {(item.icon || item.customIcon) && (
        <div
          className={filterCardIconContainerVariants({
            showIconBg,
            size: !item.icon && item.customIcon ? "large" : "small",
          })}
        >
          {item.customIcon ? (
            createImageElement(ImageLoader, {
              src: item.customIcon,
              alt: "",
              className: "w-480 h-360 object-fill",
            })
          ) : (
            <i className={cn(item.icon, "w-160 h-160")} />
          )}
        </div>
      )}

      {/* Label and Caption */}
      <div className={filterCardContentContainerVariants()}>
        <p className={filterCardLabelVariants({ inverse, selected })}>
          {item.label || item.display}
        </p>
        {(item.caption || item.count) && (
          <span className={filterCardCaptionVariants({ inverse, selected })}>
            {item.caption || item.count}
          </span>
        )}
      </div>
    </a>
  );
};

export default FilterCard;
