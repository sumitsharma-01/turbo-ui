import type React from "react";
export interface CaDetailsProps {
    media: {
        url: string;
        alt?: string;
    };
    id?: string;
    title?: string;
    subTitle?: string;
    orderId?: string;
    price?: {
        discounted?: string;
        original?: string;
    };
    isChecked?: boolean;
}
export type RightAction = {
    type: "checkbox";
    onSelectionChange?: (selectedItems: CaDetailsProps[], updatedData: CaDetailsProps[]) => void;
} | {
    type: "radio";
    groupName?: string;
    onSelectionChange?: (selectedItems: CaDetailsProps[], updatedData: CaDetailsProps[]) => void;
} | {
    type: "icon";
    icon?: React.ReactNode;
    onClick: (data: CaDetailsProps, index: number) => void;
};
export interface HeaderConfig {
    selectionLabel?: (count: number) => string;
}
export interface ImageLoaderProps {
    src: string;
    alt: string;
    className?: string;
}
export interface CarSelectCardProps {
    data: CaDetailsProps;
    index: number;
    ImageLoader?: React.ComponentType<ImageLoaderProps>;
    onSelectionChange: (checked: boolean, index: number) => void;
    rightAction?: RightAction;
}
export interface CarListCardProps {
    data?: CaDetailsProps[];
    ImageLoader?: React.ComponentType<ImageLoaderProps>;
    rightAction?: RightAction;
    headerConfig?: HeaderConfig;
}
//# sourceMappingURL=types.d.ts.map