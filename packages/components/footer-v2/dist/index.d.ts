import React from "react";
import type { FooterV2Props, FooterV2Data, FooterV2SocialLink, FooterV2DownloadLink, FooterV2Certification, FooterV2Address } from "./types";
declare const AddressSection: React.FC<{
    title?: string;
    text?: string;
    theme: "light" | "dark";
    address?: FooterV2Address;
    onAddressClick?: (address: FooterV2Address) => void;
}>;
declare const CertificationSection: React.FC<{
    certification?: FooterV2Certification;
    theme: "light" | "dark";
    className?: string;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        fill?: boolean;
        width?: number;
        height?: number;
    }>;
}>;
declare const SocialAppSection: React.FC<{
    socialLinks?: FooterV2SocialLink[];
    downloadLinks?: FooterV2DownloadLink[];
    theme: "light" | "dark";
    className?: string;
    onSocialLinkClick?: (link: FooterV2SocialLink, index: number) => void;
    onDownloadLinkClick?: (link: FooterV2DownloadLink, index: number) => void;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        fill?: boolean;
        width?: number;
        height?: number;
    }>;
}>;
declare const FooterV2: React.FC<FooterV2Props>;
export default FooterV2;
export { FooterV2, type FooterV2Props, type FooterV2Data, SocialAppSection, CertificationSection, AddressSection, };
export type { FooterV2ClickHandlers, FooterV2MenuLink, FooterV2MenuItem, FooterV2SocialLink, FooterV2DownloadLink, FooterV2GeoItem, FooterV2Logo, FooterV2Certification, FooterV2Address, } from "./types";
//# sourceMappingURL=index.d.ts.map