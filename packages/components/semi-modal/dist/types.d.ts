import React from "react";
export interface MediaProps {
    url: string;
    alt?: string;
}
export interface ButtonProps {
    text: string;
    type?: "PRIMARY" | "SECONDARY";
    redirection?: Record<string, unknown>;
    onClick?: () => void;
    disabled?: boolean;
}
export interface CtaFooterProps {
    align?: "horizontal" | "vertical";
    buttons?: ButtonProps[];
}
export interface SemiModalProps {
    id?: string;
    isOpen?: boolean;
    onClose?: () => void;
    media?: MediaProps;
    title?: string;
    description?: string;
    contentSlot?: React.ReactNode;
    ctaFooter?: CtaFooterProps;
    errorText?: string;
    showDragHandle?: boolean;
    /**
     * @deprecated This prop is no longer used. The modal now automatically handles height with a max of 90vh.
     * The content slot will become scrollable when needed. This prop is kept for backward compatibility and will be ignored.
     */
    contentSlotMaxHeight?: number | string;
}
//# sourceMappingURL=types.d.ts.map