export interface FooterLink {
    name: string;
    ctaType: "NAVIGATE" | "REDIRECT";
    relativeUrl: string;
}
export interface FooterGridItem {
    image?: {
        id: number;
        url: string;
        caption: string;
        alternativeText: string;
    };
    title: string;
    primaryCtaUrl: string;
    primaryCtaText?: string;
    primaryCtaType: "NAVIGATE" | "REDIRECT";
}
export interface FooterSubSection {
    id: number;
    name: string;
    title: string;
    sectionType: "WebLink" | "Grid" | "Content";
    sectionData?: FooterLink[] | FooterGridItem[] | null;
    subsectionOrder?: number | null;
    buNames: string[];
    statsig: boolean;
}
export interface FooterSection {
    id: number;
    name: string;
    title?: string;
    subtitle?: string;
    description?: string;
    sectionType: "Content";
    subSections?: FooterSubSection[];
    subsectionOrder?: number | null;
    image?: {
        caption: string;
        alternativeText?: string;
        url: string;
        mediaType?: string | null;
    };
    buNames: string[];
    statsig: boolean;
}
export interface FooterPageSection {
    displayOrder: number;
    pageSection: FooterSection;
}
export interface FooterProps {
    /** Structured footer data */
    pageSections: FooterPageSection[];
    /** Theme mode */
    theme?: "light" | "dark";
    /** Footer logo configuration */
    logo?: {
        url: string;
        alt: string;
    };
    /** Event handlers */
    onLinkClick?: (link: FooterLink | FooterGridItem) => void;
    onSocialClick?: (platform: string, url: string) => void;
    onAppLinkClick?: (platform: string, url: string) => void;
}
//# sourceMappingURL=types.d.ts.map