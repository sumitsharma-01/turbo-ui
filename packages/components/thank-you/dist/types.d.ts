export interface Media {
    id?: string;
    url: string;
    alt?: string;
    lazy?: boolean;
}
export interface ThankYouVariant {
    title?: string;
    description?: string;
    media?: Media;
    cta?: {
        text?: string;
    };
}
export interface ThankYouData {
    positive?: ThankYouVariant;
    negative?: ThankYouVariant;
    neutral?: ThankYouVariant;
    isSeo?: boolean;
}
export interface ThankYouConfiguration {
    theme?: "LIGHT" | "DARK" | "light" | "dark";
    backgroundColor?: string;
    isOpen?: boolean;
    addExtraPadding?: boolean;
}
export interface ThankYouContract {
    key: string;
    type: "THANK_YOU_WIDGET";
    data: ThankYouData;
}
export interface ThankYouDialogProps {
    contract?: ThankYouContract;
    data?: ThankYouData;
    variant?: "positive" | "negative" | "neutral";
    isOpen?: boolean;
    onClose?: () => void;
    onCtaClick?: () => void;
    id?: string;
    className?: string;
    /** Prevent background scroll when modal is open (default: true) */
    preventScroll?: boolean;
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
    }>;
}
//# sourceMappingURL=types.d.ts.map