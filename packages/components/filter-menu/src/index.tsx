import React from "react";
import { cn } from "@/utils/cn";
import {
  menuContainerVariants,
  menuItemVariants,
  labelVariants,
  descriptionVariants,
} from "./styles";
import type { FilterMenuProps } from "./types";

const FilterMenu: React.FC<FilterMenuProps> = ({
  items,
  activeItemId,
  onItemClick,
  className,
}) => {
  return (
    <div
      className={cn(menuContainerVariants(), className)}
      data-testid="filter-menu"
    >
      {items.map((item) => {
        const isActive =
          activeItemId !== undefined
            ? activeItemId === item.id
            : item.active || false;
        const size = item.size ?? "small";

        return (
          <button
            key={item.id}
            type="button"
            className={menuItemVariants({ active: isActive, size })}
            onClick={(e) => onItemClick?.(e, item)}
            aria-current={isActive ? "page" : undefined}
            data-testid={`filter-menu-item-${item.id}`}
          >
            <span className={labelVariants({ active: isActive, size })}>
              {item.label}
            </span>
            {item?.description && (
              <span className={descriptionVariants()}>{item.description}</span>
            )}
          </button>
        );
      })}
    </div>
  );
};

// Default export
export default FilterMenu;

// Named exports
export { FilterMenu };

// Export types
export type { FilterMenuProps, FilterMenuItem } from "./types";
