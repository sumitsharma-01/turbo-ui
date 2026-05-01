import type { ReactNode } from "react";
export interface DrawerButton {
    text: string;
    type?: "primary" | "secondary";
    disabled?: boolean;
    onClick?: () => void;
}
export interface DrawerProps {
    isOpen: boolean;
    onClose?: () => void;
    title?: string;
    subTitle?: string;
    children?: ReactNode;
    buttons?: DrawerButton[];
    width?: string | number;
    id?: string;
    position?: "left" | "right";
}
//# sourceMappingURL=types.d.ts.map