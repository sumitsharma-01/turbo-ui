import type React from "react";
export interface ChallanCardHeader {
    label: string;
    value: string;
    icon?: string;
    subtitle?: string;
}
export interface ChallanCardMediaItem {
    url: string;
    alt: string;
}
export interface ChallanCardHelperText {
    label: string;
    underline?: boolean;
}
export interface ChallanCardPriceSection {
    displayAmount: string;
    helperText?: ChallanCardHelperText;
}
export interface ChallanCardSecondaryCta {
    text: string;
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}
export interface ChallanCardPrimaryCta {
    text: string;
    variant?: "primary" | "secondary" | "tertiary" | "descriptive" | "black" | "translucent" | "white";
    leadingIcon?: string;
    trailingIcon?: string;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}
export interface ChallanCardInfoStripContent {
    text: string;
    color: string;
}
export interface ChallanCardInfoStrip {
    icon?: string;
    backgroundColor?: string;
    content: ChallanCardInfoStripContent;
}
export interface ChallanCardPaidViaSection {
    label: string;
    media: {
        url: string;
        alt: string;
    };
}
export interface ChallanCardProps {
    header: ChallanCardHeader;
    title: string;
    subTitle?: string;
    mediaItems?: ChallanCardMediaItem[];
    description: string;
    priceSection?: ChallanCardPriceSection;
    secondaryCta?: ChallanCardSecondaryCta;
    primaryCta?: ChallanCardPrimaryCta;
    paidViaSection?: ChallanCardPaidViaSection;
    infoStrip?: ChallanCardInfoStrip;
    isSelected?: boolean;
    isActive?: boolean;
    showCheckbox?: boolean;
    onCheckboxChange?: (selected: boolean) => void;
    onIconClick?: () => void;
    onCardClick?: () => void;
    className?: string;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
//# sourceMappingURL=types.d.ts.map