export interface ChallanCartListExtraItem {
    label: {
        text: string;
    };
    value: {
        text: string;
        color?: string;
    };
    icon?: {
        name: string;
        action: string;
    };
    sheetDetails?: Record<string, unknown>;
}
export interface ChallanCartListItemCta {
    text: string;
    action: string;
}
export interface ChallanCartListItemHeader {
    label: string;
    value: string;
    cta?: ChallanCartListItemCta;
}
export interface ChallanCartListItem {
    id: string;
    header: ChallanCartListItemHeader;
    title: {
        text: string;
    };
    amount: {
        text: string;
        value?: number;
    };
    extraItems?: ChallanCartListExtraItem[];
}
export interface ChallanCartListInfoStrip {
    label: {
        text: string;
    };
}
export interface ChallanCartListProps {
    items: ChallanCartListItem[];
    infoStrip?: ChallanCartListInfoStrip;
    className?: string;
    pendingRemovalIds?: string[];
    sheetDetails?: Record<string, unknown>;
    challanType?: string;
    onRemoveChallan?: (id: string, sheetDetails: Record<string, unknown> | undefined, item: ChallanCartListItem, challanType?: string) => void;
    onIconClick?: (action: string, sheetDetails: ChallanCartListExtraItem["sheetDetails"], challanType?: string) => void;
}
//# sourceMappingURL=types.d.ts.map