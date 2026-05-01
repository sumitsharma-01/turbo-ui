import type { ReactNode } from "react";
export interface ModalProps {
    isOpen: boolean;
    onClose?: () => void;
    title?: string;
    children?: ReactNode;
    width?: string | number;
    contentHeight?: string | number;
    contentMaxHeight?: string | number;
    className?: string;
    childrenClassName?: string;
    id?: string;
    /** Prevent background scroll when modal is open (default: true) */
    preventScroll?: boolean;
}
//# sourceMappingURL=types.d.ts.map