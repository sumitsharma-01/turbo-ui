export interface ToastProps {
    /** The main text content of the toast */
    text: string;
    /** Left icon className (e.g., 'bell-filled', 'car-filled') */
    leftIcon?: string;
    /** Right icon className (e.g., 'cross-large-filled') */
    rightIcon?: string;
    /** Click handler for the left icon */
    leftIconClick?: () => void;
    /** Click handler for the right icon */
    rightIconClick?: () => void;
    /** Whether the toast should automatically dismiss. Default: true */
    autoDismiss?: boolean;
    /** Delay in milliseconds before auto-dismissing. Default: 4000 */
    dismissDelay?: number;
    /** Whether the toast is currently visible */
    isOpen?: boolean;
    /** Callback when toast is closed/dismissed */
    onClose?: () => void;
    /** Portal container ID. Default: "toast-portal" */
    id?: string;
    /** Maximum width of the toast. Can be any CSS value. Default: "90vw" */
    maxWidth?: string;
    /** Number of lines to clamp the text. Default: 1 */
    lineClamp?: number;
}
export interface ToastPortalProps {
    id: string;
    children: React.ReactNode;
}
//# sourceMappingURL=types.d.ts.map