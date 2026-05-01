import React from "react";
interface Media {
    url: string;
    alt?: string;
    lazy?: boolean;
    trim?: string;
}
interface LeftBadge {
    iconBackgroundColor: string;
    icon?: string;
    text: string;
}
interface CardBadge {
    id: string;
    title: string;
}
interface CTA {
    text: string;
    redirection: Record<string, unknown>;
}
export interface ContextualCardProps {
    id: string;
    media: Media;
    leftBadge: LeftBadge;
    buName: string;
    buColor: string;
    title: string;
    subTitle: string;
    badges: CardBadge[];
    cta: CTA;
    className?: string;
    style?: React.CSSProperties;
    isSingleCard?: boolean;
    /** Show border around the card */
    showBorder?: boolean;
    onCardClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
    onCtaClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
    onIconButtonClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
declare const ContextualCard: React.FC<ContextualCardProps>;
export type { CardBadge, CTA, LeftBadge, Media };
export default ContextualCard;
//# sourceMappingURL=index.d.ts.map