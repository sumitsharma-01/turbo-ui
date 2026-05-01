import React from "react";
import { type PaginationConfig } from "@cspl/pagination";
import { type CardBadge, type ContextualCardProps as ContextualCardItemProps, type CTA, type LeftBadge, type Media } from "@cspl/contextual-card";
export type { CardBadge, CTA, LeftBadge, Media, PaginationConfig };
export type ContextualCardItem = ContextualCardItemProps & {
    date?: string;
};
export interface PaginatedVerticalContextualCardsConfig {
    backgroundColor: string;
}
export interface PaginatedVerticalContextualCardsProps {
    configuration: PaginatedVerticalContextualCardsConfig;
    items: ContextualCardItem[];
    nextItems?: ContextualCardItem[];
    paginationConfig: PaginationConfig;
    action: {
        onCtaClick?: (e: React.MouseEvent<HTMLDivElement>, item: ContextualCardItem) => void;
        onIconButtonClick?: (e: React.MouseEvent<HTMLButtonElement>, item: ContextualCardItem) => void;
        onCardClick?: (e: React.MouseEvent<HTMLDivElement>, item: ContextualCardItem) => void;
    };
    onLoadMore?: () => void;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
    trim?: string;
    maxHeight?: string;
    gap?: string;
    /** Show border around each card */
    showCardBorder?: boolean;
    /** Callback fired when a card becomes visible in the viewport (for GA tracking) */
    onView?: (index: number, item: ContextualCardItem) => void;
    /** Additional props to pass to all ContextualCard components */
    contextualCardProps?: Partial<Omit<ContextualCardItemProps, "id" | "media" | "leftBadge" | "buName" | "buColor" | "title" | "subTitle" | "badges" | "cta">>;
}
declare const PaginatedVerticalContextualCards: React.FC<PaginatedVerticalContextualCardsProps>;
export default PaginatedVerticalContextualCards;
//# sourceMappingURL=index.d.ts.map