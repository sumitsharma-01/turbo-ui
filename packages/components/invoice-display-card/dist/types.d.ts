export interface InvoiceItem {
    title: string;
    description?: string;
    value: string;
    showInfoIcon?: boolean;
    onInfoClick?: () => void;
}
export interface InvoiceTotal {
    label: string;
    value: string;
}
export interface InvoiceDisplayCardProps {
    items: InvoiceItem[];
    total?: InvoiceTotal;
    className?: string;
    testId?: string;
}
//# sourceMappingURL=types.d.ts.map