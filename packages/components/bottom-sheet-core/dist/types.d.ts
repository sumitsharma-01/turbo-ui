export interface BottomSheetCoreProps {
    isOpen?: boolean;
    onClose?: () => void;
    children: React.ReactNode;
    id?: string;
    className?: string;
    overlayClassName?: string;
    closeOnOverlayClick?: boolean;
    preventScroll?: boolean;
    onAnimationEnd?: () => void;
    backDropComponent?: React.ReactNode;
}
//# sourceMappingURL=types.d.ts.map