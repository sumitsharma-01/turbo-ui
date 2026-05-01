import { type VariantProps } from "class-variance-authority";
import * as React from "react";
type SnackbarTitle = {
    text: string;
    color: string;
};
type SnackbarCta = {
    leftIcon?: string;
    redirection?: {
        action?: string;
        data?: Record<string, unknown>;
        ga?: {
            eventAction?: string;
            eventLabel?: string;
        };
        pageUrl?: string;
        showBlockingDeferredLoader?: {
            loadingText?: string;
        };
    };
    title?: string;
    text?: string;
};
type SnackbarProps = {
    id?: string;
    title: SnackbarTitle;
    description: string;
    carImage?: string;
    imageAlt?: string;
    themeColor?: string;
    cta?: SnackbarCta;
    onClose?: () => void;
    onAction?: () => void;
    /**
     * Optional tuple of [startColor, endColor] for the bottom accent rail.
     * Colors are injected into a 90deg linear-gradient with fixed stops
     * at 25.96% and 100% respectively.
     */
    linearGradient?: [string, string];
};
declare const snackbarVariants: (props?: import("class-variance-authority/types").ClassProp | undefined) => string;
declare const Snackbar: React.FC<SnackbarProps & VariantProps<typeof snackbarVariants>>;
export default Snackbar;
//# sourceMappingURL=index.d.ts.map