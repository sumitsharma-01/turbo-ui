import type { CTAWithIcons, RedirectionAction, ShowroomCardProps } from "@cspl/showroom-card";
export interface CTA {
    text: string;
    redirection: RedirectionAction;
}
export interface WidgetHeader {
    title: string;
    subTitle: string;
    description: string;
    tag: string;
    cta: CTA;
}
export interface Configuration {
    backgroundColor: string;
    addExtraPadding: boolean;
    theme: "light" | "dark";
}
export interface ViewGA {
    eventAction: string;
    eventCategory: string;
    eventLabel: string;
}
export type ShowroomListingRedirectionTypes = "view-showroom";
export type ShowroomCardItem = ShowroomCardProps;
export interface ShowroomListingProps {
    widgetHeader?: WidgetHeader;
    configuration: Configuration;
    items: ShowroomCardItem[];
    viewGa?: ViewGA;
    className?: string;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    onItemClick?: (e: React.MouseEvent, item: ShowroomCardItem, index: number) => void;
    onPrimaryCtaClick?: (e: React.MouseEvent, item: ShowroomCardItem, index: number) => void;
    onSecondaryCtaClick?: (e: React.MouseEvent, item: ShowroomCardItem, index: number) => void;
    onTertiaryCtaClick?: (e: React.MouseEvent, item: ShowroomCardItem, index: number) => void;
    onView?: (item: ShowroomCardItem, index: number) => void;
}
export type { CTAWithIcons, RedirectionAction, ShowroomCardProps };
//# sourceMappingURL=types.d.ts.map