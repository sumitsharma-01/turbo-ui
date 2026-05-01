import type { ButtonCTA } from "@cspl/button";
import type { MediaConfig } from "@/utils/content-types";
import type { WidgetHeader } from "@/utils/widget-header";
export interface PopupSheetConfiguration {
    orientation?: "Vertical" | "Horizontal" | "Image outside";
    size?: "S" | "M" | "L" | "XL";
    showImage?: boolean;
    showContent?: boolean;
    showScrollBar?: boolean;
    bottomCta?: boolean;
}
export interface PopupSheetProps {
    id?: string;
    isOpen?: boolean;
    onClose?: () => void;
    configuration?: PopupSheetConfiguration;
    widgetHeader?: WidgetHeader;
    media?: MediaConfig;
    iframeUrl?: string;
    primaryCta?: ButtonCTA;
    secondaryCta?: ButtonCTA;
    primaryCtaClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    secondaryCtaClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    className?: string;
}
//# sourceMappingURL=types.d.ts.map