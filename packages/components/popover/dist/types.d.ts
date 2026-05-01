import type { ReactNode, RefObject } from "react";
/** Arrow anchor position */
export type PopoverAnchorPosition = "left" | "center" | "right";
/** Popover horizontal position */
export type PopoverPosition = "left" | "center" | "right";
/** Button stack direction for footer */
export type PopoverButtonStack = "horizontal" | "vertical";
/** Header right action type */
export type PopoverHeaderAction = "close" | "link";
/** Popover button configuration */
export interface PopoverButton {
    /** Button text */
    text: string;
    /** Click handler */
    onClick?: () => void;
    /** Optional test id */
    testId?: string;
}
/** Popover header props */
export interface PopoverHeaderProps {
    /** Header title */
    title: string;
    /** Optional subtitle/description */
    subtitle?: string;
    /** Right side action type */
    actionType?: PopoverHeaderAction;
    /** Handler for close/link action */
    onActionClick?: () => void;
    /** Link button text (when actionType is 'link') */
    linkText?: string;
    /** Optional className */
    className?: string;
}
/** Popover footer props */
export interface PopoverFooterProps {
    /** Primary button configuration */
    primaryButton?: PopoverButton;
    /** Secondary button configuration (optional) */
    secondaryButton?: PopoverButton;
    /** Button stack direction */
    buttonStack?: PopoverButtonStack;
    /** Optional className */
    className?: string;
}
/** Main Popover component props */
export interface PopoverProps {
    /** Whether the popover is open */
    isOpen: boolean;
    /** Content to render inside the popover */
    children: ReactNode;
    /** Optional header configuration - if not provided, no header is shown */
    header?: PopoverHeaderProps;
    /** Optional footer configuration - if not provided, no footer is shown */
    footer?: PopoverFooterProps;
    /** Arrow anchor position */
    anchorPosition?: PopoverAnchorPosition;
    /** Whether to show the arrow anchor */
    showAnchor?: boolean;
    /** Optional className for the anchor arrow (for custom positioning) */
    anchorClassName?: string;
    /** Popover horizontal position relative to trigger */
    position?: PopoverPosition;
    /** Width of the popover - use Tailwind class like 'w-90' (default: w-90 = 360px) */
    widthClass?: string;
    /** Min height of the content area - use Tailwind class like 'min-h-70' (default: min-h-70 = 280px) */
    minHeightClass?: string;
    /** Called when popover should close (Escape key, click outside) */
    onClose?: () => void;
    /** Ref to exclude from click-outside detection */
    excludeFromClickOutside?: RefObject<HTMLElement>;
    /** Optional className for the popover wrapper */
    className?: string;
    /** Optional className for the content area */
    contentClassName?: string;
    /** Optional test id */
    testId?: string;
}
/** PopoverTrigger component props - wraps trigger element and popover */
export interface PopoverTriggerProps {
    /** Trigger element (button, icon, etc.) */
    trigger: ReactNode;
    /** Whether the popover is open (controlled) */
    isOpen?: boolean;
    /** Default open state (uncontrolled) */
    defaultOpen?: boolean;
    /** Called when open state changes */
    onOpenChange?: (isOpen: boolean) => void;
    /** Popover props (excluding isOpen, onClose, and children which are handled separately) */
    popoverProps?: Omit<PopoverProps, "isOpen" | "onClose" | "children">;
    /** Children to render in the popover content */
    children: ReactNode;
    /** Optional className for the trigger wrapper */
    triggerClassName?: string;
}
//# sourceMappingURL=types.d.ts.map