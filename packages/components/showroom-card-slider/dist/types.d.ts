import type { WidgetHeader } from "@/utils/widget-header";
import type { CTAWithIcons, PrimaryCta, RedirectionAction, SecondaryCta, ShowroomCardProps as ShowroomCardItem, ShowroomStatus } from "@cspl/showroom-card";
export interface CTA {
    text: string;
    redirection: RedirectionAction;
}
export interface Configuration {
    backgroundColor: string;
    addExtraPadding: boolean;
    theme: "light" | "dark";
    cardsPerView?: number;
    showSideNavigation?: boolean;
    gap?: number;
}
export interface ViewGA {
    eventAction: string;
    eventCategory: string;
    eventLabel: string;
}
export type ShowroomCardSliderRedirectionTypes = "view-showroom";
export interface ShowroomCardSliderProps {
    widgetHeader?: WidgetHeader;
    configuration: Configuration;
    items: ShowroomCardItem[];
    redirectionLinks: Record<ShowroomCardSliderRedirectionTypes, string>;
    viewGa: ViewGA;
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
export type { CTAWithIcons, PrimaryCta, RedirectionAction, SecondaryCta, ShowroomCardItem, ShowroomStatus, WidgetHeader, };
//# sourceMappingURL=types.d.ts.map