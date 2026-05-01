export interface AddonBadgeConfig {
    text: string;
    icon?: string;
    variant?: string;
}
export interface AddonLineItem {
    settlementType: string;
    isSelected: boolean;
    label: {
        text: string;
    };
    amount: {
        text: string;
    };
    badge?: AddonBadgeConfig;
    action: string;
    enabled?: boolean;
}
export interface AddonCardProps {
    items: AddonLineItem[];
    onSelect?: (item: AddonLineItem, type?: string) => void;
    className?: string;
    type?: string;
}
//# sourceMappingURL=types.d.ts.map