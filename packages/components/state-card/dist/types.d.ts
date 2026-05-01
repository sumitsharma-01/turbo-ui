import type React from "react";
import type { IconName } from "@cspl/theme";
import type { LinkButtonProps } from "@cspl/link-button";
import type { IconConfig, TextConfig } from "@/utils/content-types";
import type { WidgetHeader } from "@/utils/widget-header";
export type StateCardStatus = "default" | "ongoing" | "success" | "disabled" | "error" | "warning";
export type StateCardSize = "small" | "medium" | "large";
export type StateCardVariant = "active" | "completed" | "upcoming" | "error" | "warning";
export type StateCardConnectorVariant = "start" | "middle" | "end";
export type StateCardRowVisibility = "steady" | "enter" | "exit";
export type StateCardTextContent = string | TextConfig;
export type StateCardIconContent = IconName | IconConfig;
export interface StateCardCTA extends Omit<LinkButtonProps, "widgetHeader" | "onLinkClick"> {
    text?: StateCardTextContent;
    title?: StateCardTextContent;
    icon?: StateCardIconContent;
    rightIcon?: StateCardIconContent;
    redirection?: unknown;
}
export interface StateCardItem {
    id?: string;
    key?: string;
    title?: StateCardTextContent;
    state?: StateCardTextContent;
    subtitle?: StateCardTextContent;
    description?: StateCardTextContent;
    /**
     * Step visual variant.
     * @deprecated Passing start|middle|end here is deprecated. Use connectorVariant for connector position.
     */
    variant?: StateCardVariant | StateCardConnectorVariant;
    connectorVariant?: StateCardConnectorVariant;
    /** @deprecated Use variant */
    status?: StateCardStatus;
    isActive?: boolean;
    icon?: StateCardIconContent;
    size?: StateCardSize;
    cta?: StateCardCTA;
}
export type CollapsedWindowMode = "previous-current-next" | "previous-current" | "previous-two-current";
export interface StateCardConfiguration {
    size?: StateCardSize;
}
export type StateCardWidgetHeader = Omit<WidgetHeader, "cta"> & {
    cta?: WidgetHeader["cta"] & {
        expandedText?: string;
    };
};
export interface UpperZoneStateCardConfiguration extends StateCardConfiguration {
    /** @deprecated Parent-level size is redundant for upper zone and is ignored */
    size?: StateCardSize;
    backgroundColor?: string;
    maxCollapsedItems?: number;
    /** @deprecated Use selectedIndex on UpperZoneStateCardProps */
    selectedStepIndex?: number;
    collapsedWindowMode?: CollapsedWindowMode;
    defaultExpanded?: boolean;
    isExpanded?: boolean;
    showToggle?: boolean;
}
export interface StateCardProps {
    items: StateCardItem[];
    widgetHeader?: StateCardWidgetHeader;
    configuration?: StateCardConfiguration;
    /** @deprecated Use configuration.size */
    size?: StateCardSize;
    className?: string;
    selectedIndex?: number;
    rowStateById?: Partial<Record<string, StateCardRowVisibility>>;
    onCtaClick?: (event: React.MouseEvent<HTMLButtonElement>, item: StateCardItem, index: number) => void;
}
export interface UpperZoneStateCardProps extends StateCardProps {
    configuration?: UpperZoneStateCardConfiguration;
    selectedIndex?: number;
    /** @deprecated Use widgetHeader.title */
    title?: string;
    /** @deprecated Use widgetHeader.cta?.text */
    toggleText?: string;
    /** @deprecated Use configuration.maxCollapsedItems */
    maxCollapsedItems?: number;
    /** @deprecated Use selectedIndex */
    selectedStepIndex?: number;
    /** @deprecated Use configuration.collapsedWindowMode */
    collapsedWindowMode?: CollapsedWindowMode;
    /** @deprecated Use configuration.defaultExpanded */
    defaultExpanded?: boolean;
    /** @deprecated Use configuration.isExpanded */
    isExpanded?: boolean;
    /** @deprecated Use configuration.showToggle */
    showToggle?: boolean;
    /** @deprecated Parent-level size is redundant for upper zone and is ignored */
    size?: StateCardSize;
    onToggle?: (nextExpandedState: boolean) => void;
}
//# sourceMappingURL=types.d.ts.map