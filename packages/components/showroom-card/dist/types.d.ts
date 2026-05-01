export interface RedirectionAction {
    action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
    data: Record<string, unknown>;
    ga: {
        eventAction: string;
        eventCategory: string;
        eventLabel: string;
    };
}
export interface Location {
    leftText: string;
    rightIcon: string;
    rightText: string;
}
export interface Media {
    alt: string;
    fallbackUrl: string;
    type: string;
    url?: string;
}
export interface PrimaryCta {
    redirection: RedirectionAction;
    text: string;
}
export interface SecondaryCta {
    leftIcon: string;
    redirection: RedirectionAction;
    text: string;
}
export interface ShowroomStatus {
    leftText: string;
    rightText: string;
    statusColor: string;
    statusColourForDarkTheme?: string;
}
export interface ViewGa {
    eventAction: string;
    eventCategory: string;
    eventLabel: string;
}
export interface CTAWithIcons {
    title: string;
    leftIcon: string;
    rightIcon: string;
    redirection: RedirectionAction;
}
export interface ShowroomCardProps {
    id: string;
    location: Location;
    locationRedirection: RedirectionAction;
    media: Media;
    numberOfCars: string;
    primaryCta: PrimaryCta;
    secondaryCta: SecondaryCta;
    showroomStatus: ShowroomStatus;
    viewGa: ViewGa;
    className?: string;
    title?: string;
    subTitle?: string;
    theme?: "light" | "dark";
    aspectRatio?: string;
    onItemClick?: (e: React.MouseEvent) => void;
    onPrimaryCtaClick?: (e: React.MouseEvent) => void;
    onSecondaryCtaClick?: (e: React.MouseEvent) => void;
    onTertiaryCtaClick?: (e: React.MouseEvent) => void;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
//# sourceMappingURL=types.d.ts.map