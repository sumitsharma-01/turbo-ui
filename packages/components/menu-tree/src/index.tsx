"use client";

import React, { useCallback, useState } from "react";
import { cn } from "@/utils/cn";
import { getIconClass } from "@/packages/theme/src";
import type { IconName } from "@/packages/theme/src";
import type { MediaConfig } from "@/utils/content-types";
import {
  menuTreeContainerVariants,
  menuTreeHeaderVariants,
  headerContentWrapperVariants,
  headerTextWrapperVariants,
  headingVariants,
  subheadingVariants,
  chevronIconVariants,
  menuContentVariants,
  l2SectionVariants,
  l2HeadingVariants,
  l2LabelVariants,
  l3ListContainerVariants,
  l3ListItemVariants,
  l3ItemLabelVariants,
  redirectArrowVariants,
  dividerVariants,
  l3GridContainerVariants,
  l3GridRowVariants,
  l3GridItemVariants,
  gridLogoContainerVariants,
  gridItemLabelVariants,
  listItemWithIconVariants,
  listItemContentVariants,
  badgeContainerVariants,
  badgeTextVariants,
  chevronRightVariants,
} from "./styles";

/* ─── Types ─── */

/** Individual L3 list item */
export interface MenuTreeL3Item {
  /** Unique identifier */
  id: string;
  /** Display label */
  label: string;
  /** Whether to show the redirect arrow icon */
  showRedirectArrow?: boolean;
  /** Icon name for the redirect arrow (default: "arrow-up-right-outline") */
  redirectArrowIconName?: IconName;
  /** Click handler */
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

/** Individual L3 grid item (e.g. brand logo) */
export interface MenuTreeGridItem {
  /** Unique identifier */
  id: string;
  /** Display label */
  label: string;
  /** Media for the circular logo */
  media?: MediaConfig;
  /** Click handler */
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

/** L2 section configuration */
export interface MenuTreeL2Section {
  /** Unique identifier */
  id: string;
  /** Section heading label */
  label: string;
  /** Whether this section is expanded */
  expanded?: boolean;
  /** Whether to show the L2 heading (default: true). When false, L3 items render directly without a collapsible heading. */
  showHeading?: boolean;
  /** Content type for L3 items */
  contentType?: "list" | "grid";
  /** L3 list items (when contentType is "list") */
  listItems?: MenuTreeL3Item[];
  /** L3 grid items (when contentType is "grid") */
  gridItems?: MenuTreeGridItem[];
  /** Number of columns for grid layout (default: 3) */
  gridColumns?: number;
}

/** Menu tree header configuration */
export interface MenuTreeHeaderConfig {
  /** Header icon name from IcoMoon */
  iconName?: IconName;
  /** Header icon URL (alternative to iconName) */
  iconUrl?: string;
  /** Heading text */
  heading: string;
  /** Subheading text */
  subheading?: string;
}

/** Standalone list item (with icon, heading, subheading, badge, chevron right) */
export interface MenuTreeListItemConfig {
  /** Unique identifier */
  id: string;
  /** Icon name */
  iconName?: IconName;
  /** Icon URL (alternative to iconName) */
  iconUrl?: string;
  /** Heading text */
  heading: string;
  /** Subheading text */
  subheading?: string;
  /** Badge text */
  badge?: string;
  /** Icon name for the navigation chevron (default: "chevron-right-outline") */
  chevronIconName?: IconName;
  /** Click handler */
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

export interface MenuTreeProps {
  /** Header configuration */
  header: MenuTreeHeaderConfig;
  /** L2 sections */
  sections?: MenuTreeL2Section[];
  /** Whether the tree is expanded */
  expanded?: boolean;
  /** Show divider between sections */
  showDivider?: boolean;
  /** Toggle expand/collapse callback */
  onToggle?: (expanded: boolean) => void;
  /** L2 section toggle callback */
  onSectionToggle?: (sectionId: string, expanded: boolean) => void;
  /** Icon name for expand/collapse chevron in header & L2 headings (default: "chevron-down-large-outline") */
  expandIconName?: IconName;
  /** Default icon name for L3 list item redirect arrows (default: "arrow-up-right-outline") */
  redirectArrowIconName?: IconName;
  /** Custom className */
  className?: string;
  /** Custom image loader component */
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
  >;
}

/**
 * MenuTreeHeader — Top-level header with icon, heading, subheading, and chevron
 */
const MenuTreeHeader: React.FC<{
  header: MenuTreeHeaderConfig;
  expanded?: boolean;
  onToggle?: () => void;
  expandIconName?: IconName;
  ImageLoader?: MenuTreeProps["ImageLoader"];
}> = ({
  header,
  expanded,
  onToggle,
  expandIconName = "chevron-down-large-outline",
  ImageLoader,
}) => (
  <div
    className={menuTreeHeaderVariants()}
    role="button"
    tabIndex={0}
    aria-expanded={expanded}
    onClick={onToggle}
    data-testid="menu-tree-header"
  >
    {header.iconUrl ? (
      ImageLoader ? (
        <ImageLoader
          src={header.iconUrl}
          alt=""
          className="size-240 object-contain"
        />
      ) : (
        <img src={header.iconUrl} alt="" className="size-240 object-contain" />
      )
    ) : header.iconName ? (
      <i className={getIconClass(header.iconName, "2xl")} aria-hidden="true" />
    ) : null}
    <div className={headerContentWrapperVariants()}>
      <div className={headerTextWrapperVariants()}>
        <p className={headingVariants()}>{header.heading}</p>
        {header.subheading && (
          <p className={subheadingVariants()}>{header.subheading}</p>
        )}
      </div>
      <i
        className={cn(
          getIconClass(expandIconName, "base"),
          chevronIconVariants({ expanded }),
        )}
        aria-hidden="true"
      />
    </div>
  </div>
);

/**
 * L2 heading — Section label with collapsible chevron
 */
const L2Heading: React.FC<{
  label: string;
  expanded?: boolean;
  onToggle?: () => void;
  expandIconName?: IconName;
}> = ({
  label,
  expanded,
  onToggle,
  expandIconName = "chevron-down-large-outline",
}) => (
  <div
    className={l2HeadingVariants()}
    role="button"
    tabIndex={0}
    aria-expanded={expanded}
    onClick={onToggle}
    data-testid="menu-tree-l2-heading"
  >
    <p className={l2LabelVariants()}>{label}</p>
    <i
      className={cn(
        getIconClass(expandIconName, "base"),
        chevronIconVariants({ expanded }),
      )}
      aria-hidden="true"
    />
  </div>
);

/**
 * L3 list item — Individual link item with optional redirect arrow
 */
const L3ListItem: React.FC<{
  item: MenuTreeL3Item;
  defaultRedirectArrowIconName?: IconName;
}> = ({ item, defaultRedirectArrowIconName = "arrow-up-right-outline" }) => {
  const arrowIconName =
    item.redirectArrowIconName ?? defaultRedirectArrowIconName;
  return (
    <div
      className={l3ListItemVariants()}
      role="button"
      tabIndex={0}
      onClick={item.onClick}
      data-testid="menu-tree-l3-item"
    >
      <p className={l3ItemLabelVariants()}>{item.label}</p>
      {item.showRedirectArrow !== false && (
        <div className={redirectArrowVariants()}>
          <i
            className={getIconClass(arrowIconName, "base")}
            aria-hidden="true"
          />
        </div>
      )}
    </div>
  );
};

/**
 * L3 list — Container for multiple L3 list items
 */
const L3List: React.FC<{
  items: MenuTreeL3Item[];
  defaultRedirectArrowIconName?: IconName;
  indented?: boolean;
}> = ({ items, defaultRedirectArrowIconName, indented }) => (
  <div
    className={l3ListContainerVariants({ indented: indented !== false })}
    data-testid="menu-tree-l3-list"
  >
    {items.map((item) => (
      <L3ListItem
        key={item.id}
        item={item}
        defaultRedirectArrowIconName={defaultRedirectArrowIconName}
      />
    ))}
  </div>
);

/**
 * L3 grid item — Circular logo with label
 */
const L3GridItem: React.FC<{
  item: MenuTreeGridItem;
  ImageLoader?: MenuTreeProps["ImageLoader"];
}> = ({ item, ImageLoader }) => (
  <div
    className={l3GridItemVariants()}
    role="button"
    tabIndex={0}
    onClick={item.onClick}
    data-testid="menu-tree-grid-item"
  >
    <div className={gridLogoContainerVariants()}>
      {item.media?.url ? (
        ImageLoader ? (
          <ImageLoader
            src={item.media.url}
            alt={item.media.alt || item.label}
            className="h-480 w-640 shrink-0 object-contain"
            onError={(e) => {
              if (item.media?.fallbackUrl) {
                (e.currentTarget as HTMLImageElement).src =
                  item.media.fallbackUrl;
              }
            }}
          />
        ) : (
          <img
            src={item.media.url}
            alt={item.media.alt || item.label}
            className="h-480 w-640 shrink-0 object-contain"
            onError={(e) => {
              if (item.media?.fallbackUrl) {
                (e.currentTarget as HTMLImageElement).src =
                  item.media.fallbackUrl;
              }
            }}
          />
        )
      ) : null}
    </div>
    <p className={gridItemLabelVariants()}>{item.label}</p>
  </div>
);

/**
 * L3 grid — Container for grid items arranged in rows
 */
const L3Grid: React.FC<{
  items: MenuTreeGridItem[];
  columns?: number;
  ImageLoader?: MenuTreeProps["ImageLoader"];
}> = ({ items, columns = 3, ImageLoader }) => {
  // Split items into rows based on column count
  const rows: MenuTreeGridItem[][] = [];
  for (let i = 0; i < items.length; i += columns) {
    rows.push(items.slice(i, i + columns));
  }

  return (
    <div className={l3GridContainerVariants()} data-testid="menu-tree-l3-grid">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className={l3GridRowVariants()}>
          {row.map((item) => (
            <L3GridItem key={item.id} item={item} ImageLoader={ImageLoader} />
          ))}
          {/* Fill empty slots in last row to maintain grid alignment */}
          {row.length < columns &&
            Array.from({ length: columns - row.length }).map((_, i) => (
              <div key={`empty-${i}`} className="flex-1 min-w-0" />
            ))}
        </div>
      ))}
    </div>
  );
};

/**
 * Standalone list item — Used for navigable items with icon, heading, subheading, badge
 */
export const MenuTreeListItem: React.FC<{
  item: MenuTreeListItemConfig;
  ImageLoader?: MenuTreeProps["ImageLoader"];
}> = ({ item, ImageLoader }) => {
  const chevronIcon = item.chevronIconName ?? "chevron-right-outline";
  return (
    <div
      className={listItemWithIconVariants()}
      role="button"
      tabIndex={0}
      onClick={item.onClick}
      data-testid="menu-tree-list-item"
    >
      {item.iconUrl ? (
        ImageLoader ? (
          <ImageLoader
            src={item.iconUrl}
            alt=""
            className="size-240 object-contain"
          />
        ) : (
          <img src={item.iconUrl} alt="" className="size-240 object-contain" />
        )
      ) : item.iconName ? (
        <i className={getIconClass(item.iconName, "2xl")} aria-hidden="true" />
      ) : null}

      <div className={listItemContentVariants()}>
        <div className={headerTextWrapperVariants()}>
          <p className={headingVariants()}>{item.heading}</p>
          {item.subheading && (
            <p className={subheadingVariants()}>{item.subheading}</p>
          )}
        </div>
        {item.badge && (
          <div className={badgeContainerVariants()}>
            <p className={badgeTextVariants()}>{item.badge}</p>
          </div>
        )}
        <div className={chevronRightVariants()}>
          <i className={getIconClass(chevronIcon, "base")} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};

/* ─── Main Component ─── */

/**
 * MenuTree Component
 *
 * A hierarchical navigation menu tree with expandable sections.
 * Supports L2 headings with L3 content (list or grid layout).
 *
 * @example
 * ```tsx
 * <MenuTree
 *   header={{
 *     iconName: "car-front-view",
 *     heading: "Buy Car",
 *     subheading: "Explore cars",
 *   }}
 *   sections={[
 *     {
 *       id: "brands",
 *       label: "Popular Brands",
 *       contentType: "list",
 *       listItems: [
 *         { id: "1", label: "Maruti Suzuki" },
 *         { id: "2", label: "Hyundai" },
 *       ],
 *     },
 *   ]}
 *   expanded={true}
 * />
 * ```
 */
const MenuTree: React.FC<MenuTreeProps> = ({
  header,
  sections = [],
  expanded: controlledExpanded,
  showDivider = true,
  onToggle,
  onSectionToggle,
  expandIconName,
  redirectArrowIconName,
  className,
  ImageLoader,
}) => {
  const [internalExpanded, setInternalExpanded] = useState(false);
  const isExpanded = controlledExpanded ?? internalExpanded;

  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >(() => {
    const initial: Record<string, boolean> = {};
    sections.forEach((section) => {
      initial[section.id] = section.expanded ?? false;
    });
    return initial;
  });

  const handleToggle = useCallback(() => {
    const next = !isExpanded;
    setInternalExpanded(next);
    onToggle?.(next);
  }, [isExpanded, onToggle]);

  const handleSectionToggle = useCallback(
    (sectionId: string) => {
      setExpandedSections((prev) => {
        const next = !prev[sectionId];
        onSectionToggle?.(sectionId, next);
        return { ...prev, [sectionId]: next };
      });
    },
    [onSectionToggle],
  );

  return (
    <div
      className={cn(menuTreeContainerVariants(), className)}
      data-testid="menu-tree"
      data-expanded={isExpanded}
    >
      {/* Header */}
      <MenuTreeHeader
        header={header}
        expanded={isExpanded}
        onToggle={handleToggle}
        expandIconName={expandIconName}
        ImageLoader={ImageLoader}
      />

      {/* Expandable menu content */}
      {isExpanded && sections.length > 0 && (
        <div className={menuContentVariants()} data-testid="menu-tree-content">
          {sections.map((section) => {
            const hasHeading = section.showHeading !== false;
            const isSectionExpanded = hasHeading
              ? (expandedSections[section.id] ?? false)
              : true;

            return (
              <React.Fragment key={section.id}>
                <div className={l2SectionVariants()}>
                  {hasHeading && (
                    <L2Heading
                      label={section.label}
                      expanded={isSectionExpanded}
                      onToggle={() => handleSectionToggle(section.id)}
                      expandIconName={expandIconName}
                    />
                  )}

                  {isSectionExpanded && (
                    <>
                      {section.contentType === "grid" && section.gridItems ? (
                        <L3Grid
                          items={section.gridItems}
                          columns={section.gridColumns}
                          ImageLoader={ImageLoader}
                        />
                      ) : section.listItems ? (
                        <L3List
                          items={section.listItems}
                          defaultRedirectArrowIconName={redirectArrowIconName}
                          indented={hasHeading}
                        />
                      ) : null}
                    </>
                  )}
                </div>
              </React.Fragment>
            );
          })}
        </div>
      )}

      {/* Divider always visible at the bottom */}
      {showDivider && (
        <div className={dividerVariants()} data-testid="menu-tree-divider" />
      )}
    </div>
  );
};

export default MenuTree;
