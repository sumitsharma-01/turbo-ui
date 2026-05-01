import React from "react";
export interface NoDataFoundConfiguration {
    backgroundColor?: string;
}
export interface NoDataFoundItem {
    title?: {
        text: string;
        properties?: Record<string, unknown>;
    };
    subtitle?: {
        text: string;
        properties?: Record<string, unknown>;
    };
    cta?: {
        text: string;
        redirection?: {
            action: string;
            data: Record<string, unknown>;
        };
    };
    secondaryCta?: {
        text: string;
        redirection?: {
            action: string;
            data: Record<string, unknown>;
        };
    };
    media?: {
        url: string;
        alt?: string;
    };
}
export interface NoDataFoundProps {
    configuration?: NoDataFoundConfiguration;
    item: NoDataFoundItem;
    onPrimaryCtaClick?: (e: React.MouseEvent, item: NoDataFoundItem) => void;
    onSecondaryCtaClick?: (e: React.MouseEvent, item: NoDataFoundItem) => void;
    className?: string;
}
declare const NoDataFound: React.FC<NoDataFoundProps>;
export default NoDataFound;
//# sourceMappingURL=index.d.ts.map