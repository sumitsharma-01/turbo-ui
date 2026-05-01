export interface NavigateData {
    url: string;
    target?: HTMLAnchorElement["target"];
}
export interface Redirection {
    action: "DEEP_LINK" | "NAVIGATE" | "REDIRECT";
    data?: NavigateData;
    ga?: Record<string, unknown>;
}
export interface FooterV2Media {
    url: string;
    type: string;
    alt: string;
}
export interface FooterV2Logo {
    media?: FooterV2Media;
    title?: string;
    subTitle?: string;
    description?: string;
    textColor?: string;
    redirection?: Redirection;
}
export interface FooterV2Address {
    title?: string;
    text?: string;
}
export interface FooterV2Certification {
    title?: string;
    image?: {
        id?: number;
        url: string;
        caption?: string;
        alternativeText?: string;
    };
}
export interface FooterV2SocialLink {
    key?: string;
    icon?: string;
    redirection?: Redirection;
}
export interface FooterV2DownloadLink {
    media?: FooterV2Media;
    redirection?: Redirection;
}
export interface FooterV2Header {
    logo?: FooterV2Logo;
    address?: FooterV2Address;
    certification?: FooterV2Certification;
    socialLinks?: FooterV2SocialLink[];
    downloadLinks?: FooterV2DownloadLink[];
}
export interface FooterV2GeoItem {
    id?: number;
    label?: string;
    media?: FooterV2Media;
    redirection?: Redirection;
}
export interface FooterV2Geo {
    label?: string;
    items?: FooterV2GeoItem[];
    copyrightNotice?: string;
}
export interface FooterV2MenuLink {
    id?: string;
    label: string;
    redirection?: Redirection;
    isHighlighted?: boolean;
}
export interface FooterV2MenuItem {
    id?: string;
    title?: string;
    links?: FooterV2MenuLink[];
}
export interface FooterV2MenuData {
    items?: FooterV2MenuItem[][];
}
export interface FooterV2Configuration {
    theme?: "light" | "dark";
}
export interface FooterV2Data {
    header?: FooterV2Header;
    geo?: FooterV2Geo;
    footerData?: FooterV2MenuData;
    configuration?: FooterV2Configuration;
}
export interface FooterV2Widget {
    key?: string;
    type?: string;
    data: FooterV2Data;
    viewGa?: {
        eventAction?: string;
        eventCategory?: string;
        eventLabel?: string;
    };
}
export interface FooterV2ClickHandlers {
    /** Called when a menu link is clicked */
    onMenuLinkClick?: (link: FooterV2MenuLink, section: FooterV2MenuItem) => void;
    /** Called when a social link is clicked */
    onSocialLinkClick?: (link: FooterV2SocialLink, index: number) => void;
    /** Called when an app download link is clicked */
    onDownloadLinkClick?: (link: FooterV2DownloadLink, index: number) => void;
    /** Called when a geo/global item is clicked */
    onGeoItemClick?: (item: FooterV2GeoItem, index: number) => void;
    /** Called when the logo is clicked */
    onLogoClick?: (logo: FooterV2Logo) => void;
    /** Called when certification is clicked (if clickable) */
    onCertificationClick?: (certification: FooterV2Certification) => void;
    /** Called when the address section is clicked */
    onAddressClick?: (address: FooterV2Address) => void;
}
export interface FooterV2Props extends FooterV2ClickHandlers {
    /** FooterV2 widget data */
    data: FooterV2Data;
    /** Optional custom image loader for logo, app store, and global flag images */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        fill?: boolean;
        width?: number;
        height?: number;
    }>;
}
//# sourceMappingURL=types.d.ts.map