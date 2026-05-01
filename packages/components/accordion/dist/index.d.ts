import React from "react";
export interface AccordionProps {
    title: string;
    description: React.ReactNode;
    isOpen?: boolean;
    defaultOpen?: boolean;
    onToggle?: (isOpen: boolean) => void;
    disabled?: boolean;
    className?: string;
    theme?: "light" | "dark";
    leadingIcon?: string;
    leadingIconColor?: string;
}
declare const Accordion: React.FC<AccordionProps>;
export default Accordion;
//# sourceMappingURL=index.d.ts.map