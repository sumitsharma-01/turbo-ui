import React from "react";
import type { WidgetHeader } from "../../choice-list/src";
export interface AddressCardProps {
    /** Optional unique identifier for the card */
    id?: string;
    /** The title/name of the address location */
    title: string;
    /** The detailed address text */
    subTitle?: string;
    /** Optional subTitle text for additional info */
    leftIconText?: string;
    /** Click handler for the card */
    onClick?: (event: React.MouseEvent<HTMLDivElement>, item?: AddressCardProps) => void;
    /** Left icon - icon name string */
    leftIcon?: string;
    /** Right icon - icon name string */
    rightIcon?: string;
    /** Widget header configuration for the card */
    widgetHeader?: WidgetHeader;
}
export interface IconProps {
    icon?: string;
    iconType?: "left" | "right";
}
//# sourceMappingURL=types.d.ts.map