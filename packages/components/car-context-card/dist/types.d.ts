import type { ListCTA } from "@/utils/widget-header";
interface TextContentProps {
    text?: string;
    color?: string;
}
export type CarContextCardTone = "brand" | "neutral" | "inverse" | "error" | "grey";
export interface CarContextCardProps {
    title?: TextContentProps;
    subTitle?: TextContentProps;
    background?: string;
    borderColor?: string;
    media?: {
        url?: string;
        alt?: string;
        type?: "image" | "video";
        overlayImage?: string;
    };
    strip?: {
        text: string;
        color?: string;
        background?: string;
        borderColor?: string;
    };
    cta?: ListCTA;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    tone?: CarContextCardTone;
}
export {};
//# sourceMappingURL=types.d.ts.map