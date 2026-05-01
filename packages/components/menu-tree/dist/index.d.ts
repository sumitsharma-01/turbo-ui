import React from "react";
import type { IconName } from "@/packages/theme/src";
import type { MediaConfig } from "@/utils/content-types";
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
    /** Optional href for SEO — renders item as <a> tag when provided */
    href?: string;
    /** Anchor target (e.g., "_blank"). Only used when href is provided. */
    target?: string;
    /** Anchor rel attribute (e.g., "noopener noreferrer"). Only used when href is provided. */
    rel?: string;
    /** Click handler */
    onClick?: (e: React.MouseEvent<HTMLElement>) => void;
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
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
/**
 * Standalone list item — Used for navigable items with icon, heading, subheading, badge
 */
export declare const MenuTreeListItem: React.FC<{
    item: MenuTreeListItemConfig;
    ImageLoader?: MenuTreeProps["ImageLoader"];
}>;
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
declare const MenuTree: React.FC<MenuTreeProps>;
export default MenuTree;
//# sourceMappingURL=index.d.ts.map