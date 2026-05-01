import React from "react";
import type { AlertStatus, AlertBackground, AlertPosition } from "./styles";
export interface AlertAction {
    text: string;
    onClick?: () => void;
}
export interface AlertDesktopProps {
    title: string;
    description?: string;
    status?: AlertStatus;
    background?: AlertBackground;
    position?: AlertPosition;
    showActions?: boolean;
    linkButton1?: AlertAction;
    linkButton2?: AlertAction;
    onClose?: () => void;
    className?: string;
    isOpen?: boolean;
    autoDismiss?: boolean;
}
declare const AlertDesktop: React.FC<AlertDesktopProps>;
export type { AlertStatus, AlertBackground, AlertPosition };
export default AlertDesktop;
//# sourceMappingURL=index.d.ts.map