"use client";

import React, { useCallback } from "react";
import { cn } from "@/utils/cn";
import Checkbox from "@cspl/checkbox";
import type { AccordionMenuProps, AccordionMenuItem } from "./types";
import {
  containerVariants,
  rowItemVariants,
  contentWrapperVariants,
  iconContainerVariants,
  labelVariants,
  subTextVariants,
  descriptionVariants,
  captionVariants,
  toggleButtonVariants,
  chevronIconVariants,
  dividerVariants,
  nestedContainerVariants,
  nestedDescriptionVariants,
  labelWrapperVariants,
  expandWrapperVariants,
  expandContentVariants,
} from "./styles";

/**
 * Chevron icon for expand/collapse button using icon font
 */
const ChevronIcon: React.FC<{ className?: string }> = ({ className }) => (
  <i
    className={cn("chevron-down-large-outline", className)}
    aria-hidden="true"
  />
);

/**
 * Nested item row component
 */
interface NestedItemRowProps {
  item: AccordionMenuItem;
  onCheckboxClick?: (checked: boolean) => void;
  parentDisabled: boolean;
}

const NestedItemRow: React.FC<NestedItemRowProps> = ({
  item,
  onCheckboxClick,
  parentDisabled,
}) => {
  const isDisabled = parentDisabled || item.disabled;

  const handleCheckboxChange = (checked: boolean) => {
    onCheckboxClick?.(checked);
  };

  const handleRowClick = () => {
    if (isDisabled) return;
    onCheckboxClick?.(!item.selected);
  };

  return (
    <div
      className={cn(rowItemVariants(), !isDisabled && "cursor-pointer")}
      data-testid="accordion-nested-row"
      onClick={handleRowClick}
    >
      <div
        className="flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <Checkbox
          checked={item.selected}
          disabled={isDisabled}
          onChange={handleCheckboxChange}
          id={`checkbox-${item.id}`}
          size="md"
          className="focus:outline-none focus:ring-0 focus:ring-offset-0"
        />
      </div>
      <div className={labelWrapperVariants()}>
        <div className={contentWrapperVariants()}>
          {item.icon && (
            <div className={iconContainerVariants()}>
              {item.icon.url ? (
                <img
                  src={item.icon.url}
                  alt=""
                  className="size-full object-contain"
                  aria-hidden="true"
                />
              ) : item.icon.name ? (
                <i
                  className={cn(item.icon.name, "text-slate-900")}
                  style={
                    item.icon.color ? { color: item.icon.color } : undefined
                  }
                  aria-hidden="true"
                />
              ) : null}
            </div>
          )}
          <p
            className={labelVariants({
              shortLabel: item.label?.text?.length < 3,
            })}
          >
            {item.label?.text}
          </p>
          {item.subText && (
            <p className={subTextVariants()}>{item.subText.text}</p>
          )}
          {item.caption && item.caption.length > 0 && (
            <p className={captionVariants()}>{item.caption[0].text}</p>
          )}
        </div>
        {item.description && (
          <p className={nestedDescriptionVariants()}>{item.description.text}</p>
        )}
      </div>
    </div>
  );
};

/**
 * AccordionMenu Component
 *
 * An expandable menu component with checkbox selection support.
 * Features:
 * - Expandable/collapsible header with nested items
 * - Checkbox selection for header and individual items
 * - Indeterminate state when some children are selected
 * - Visual states based on expanded and selected status
 *
 * @example
 * ```tsx
 * <AccordionMenu
 *   id="cities"
 *   header={{
 *     id: "delhi",
 *     label: { text: "Delhi" },
 *     description: { text: "NCR" },
 *     caption: [{ text: "(388)" }]
 *   }}
 *   items={[
 *     { id: "south", label: { text: "South Delhi" }, caption: [{ text: "(120)" }] },
 *     { id: "north", label: { text: "North Delhi" }, caption: [{ text: "(98)" }] },
 *   ]}
 *   expanded={true}
 *   onToggle={(id, expanded) => console.log(id, expanded)}
 *   onChildSelect={(accordionId, childId, selected) => console.log(accordionId, childId, selected)}
 * />
 * ```
 */
const AccordionMenu: React.FC<AccordionMenuProps> = ({
  id,
  header,
  items = [],
  expanded = false,
  headerSelected = false,
  onToggle,
  onHeaderSelect,
  onChildSelect,
  disabled = false,
  width,
}) => {
  // Determine if header should show indeterminate state
  const hasSelectedChildren = items.some((child) => child.selected);
  const allChildrenSelected =
    items.length > 0 && items.every((child) => child.selected);
  const isIndeterminate = hasSelectedChildren && !allChildrenSelected;

  // Handle header checkbox change
  const handleHeaderCheckboxChange = useCallback(
    (checked: boolean) => {
      /* istanbul ignore if -- defensive check, disabled buttons shouldn't fire onClick */
      if (disabled) return;
      onHeaderSelect?.(id, checked);
    },
    [disabled, id, onHeaderSelect],
  );

  // Handle nested child checkbox click
  const handleChildCheckboxClick = useCallback(
    (childId: string, currentSelected: boolean) => {
      /* istanbul ignore if -- defensive check, disabled buttons shouldn't fire onClick */
      if (disabled) return;
      onChildSelect?.(id, childId, !currentSelected);
    },
    [disabled, id, onChildSelect],
  );

  // Handle expand/collapse toggle
  const handleToggle = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      /* istanbul ignore if -- defensive check, disabled buttons shouldn't fire onClick */
      if (disabled) return;
      onToggle?.(e, header);
    },
    [disabled, header, onToggle],
  );

  // Determine if component is selected (header selected or has selected children)
  const isSelected = headerSelected || hasSelectedChildren;

  return (
    <div
      className={containerVariants({ expanded, selected: isSelected })}
      style={
        width
          ? { width: typeof width === "number" ? `${width}px` : width }
          : undefined
      }
      data-testid="accordion-menu"
      data-expanded={expanded}
      data-selected={isSelected}
    >
      {/* Header Row */}
      <div
        className={cn(rowItemVariants(), "cursor-pointer")}
        data-testid="accordion-header-row"
        onClick={() => {
          if (disabled) return;
          const nextChecked = !(headerSelected || allChildrenSelected);
          onHeaderSelect?.(id, nextChecked);
        }}
      >
        <div
          className="flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <Checkbox
            checked={headerSelected || allChildrenSelected}
            indeterminate={isIndeterminate}
            disabled={disabled}
            onChange={handleHeaderCheckboxChange}
            id={`checkbox-header-${id}`}
            size="md"
            className="focus:outline-none focus:ring-0 focus:ring-offset-0"
          />
        </div>
        <div className={contentWrapperVariants()}>
          {header.icon && (
            <div className={iconContainerVariants()}>
              {header.icon.url ? (
                <img
                  src={header.icon.url}
                  alt=""
                  className="size-full object-contain"
                  aria-hidden="true"
                />
              ) : header.icon.name ? (
                <i
                  className={cn(header.icon.name, "text-slate-900")}
                  style={
                    header.icon.color ? { color: header.icon.color } : undefined
                  }
                  aria-hidden="true"
                />
              ) : null}
            </div>
          )}
          <p
            className={labelVariants({
              shortLabel: header.label.text.length < 3,
            })}
          >
            {header.label.text}
          </p>
          {header.subText && (
            <p className={subTextVariants()}>{header.subText.text}</p>
          )}
          {header.description && (
            <p className={descriptionVariants()}>{header.description.text}</p>
          )}
          {header.caption && header.caption.length > 0 && (
            <p className={captionVariants()}>{header.caption[0].text}</p>
          )}
        </div>
        {items.length > 0 && (
          <div
            className={toggleButtonVariants()}
            aria-hidden="true"
            data-testid="accordion-toggle"
            onClick={(e) => {
              e.stopPropagation();
              handleToggle(e);
            }}
          >
            <ChevronIcon className={chevronIconVariants({ expanded })} />
          </div>
        )}
      </div>

      {/* Expanded Content with Animation */}
      {items.length > 0 && (
        <div
          className={expandWrapperVariants({ expanded })}
          data-testid="accordion-expand-wrapper"
        >
          <div className={expandContentVariants()}>
            <div
              className={dividerVariants()}
              data-testid="accordion-divider"
            />
            <div
              className={nestedContainerVariants()}
              data-testid="accordion-nested-container"
            >
              {items.map((child) => (
                <NestedItemRow
                  key={child.id}
                  item={child}
                  parentDisabled={disabled}
                  onCheckboxClick={() =>
                    handleChildCheckboxClick(child.id, child.selected ?? false)
                  }
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export type { AccordionMenuProps, AccordionMenuItem } from "./types";
export default AccordionMenu;
