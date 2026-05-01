import type { Mode } from "@/utils/mode";
import type React from "react";
export type TextField = {
    text?: string;
};
export type Media = {
    url?: string;
    type?: string;
    alt?: string;
    fallbackUrl?: string;
    id?: string | number;
    lazy?: boolean;
    videoUrl?: string;
    thumbnailUrl?: string;
};
export interface Redirection {
    action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data: Record<string, unknown>;
    ga: Record<string, unknown>;
}
export type SliderGridCTA = {
    text?: string;
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
    leftIcon?: string;
    rightIcon?: string;
    redirection?: Redirection;
};
export type WidgetHeader = {
    title?: string;
    subTitle?: string;
    description?: string;
    tag?: string;
    cta?: SliderGridCTA;
    textMode?: Mode;
};
export type TextAlignment = "center" | "left";
export type SliderGridConfiguration = {
    aspectRatioValue?: string;
    aspectRatio?: number;
    gap?: number;
    theme?: "light" | "dark" | string;
    addExtraPadding?: boolean;
    backgroundColor?: string;
    cardsPerView?: number;
    itemTheme?: Mode;
    textPlacement?: "inside" | "outside";
    /** Text alignment for title and description. Default: "center" */
    textAlignment?: TextAlignment;
    /** Whether to show left/right padding. Default: true */
    showPadding?: boolean;
    /** HTML tag for item title (default: "p") */
    itemTitleTypography?: string;
    /** HTML tag for item subTitle (default: "p") */
    itemSubTitleTypography?: string;
    /** HTML tag for item description (default: "p") */
    itemDescriptionTypography?: string;
};
export type SliderGridItem = {
    id?: string | number;
    media?: Media | null;
    title?: TextField | null;
    subTitle?: TextField | null;
    description?: TextField | null;
    tag?: TextField | null;
    redirection?: Redirection;
    videoUrl?: string;
    thumbnailUrl?: string;
};
export interface SliderGridProps {
    widgetHeader?: WidgetHeader;
    configuration?: SliderGridConfiguration;
    items?: (SliderGridItem | undefined)[][];
    cta?: SliderGridCTA;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    onItemClick?: (e: React.MouseEvent<HTMLDivElement>, item: SliderGridItem, rowIndex: number, itemIndex: number) => void;
    onPrimaryCtaClick?: () => void;
    onView?: (item: (SliderGridItem | undefined)[], index: number) => void;
    showSideNavigation?: boolean;
}
//# sourceMappingURL=types.d.ts.map