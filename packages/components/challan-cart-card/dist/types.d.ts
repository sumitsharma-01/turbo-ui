export interface ChallanCartCardHeader {
    label: {
        text: string;
    };
    value: {
        text: string;
    };
    subTitle: {
        text: string;
    };
    icon?: {
        name: string;
        action: string;
    };
    cta?: {
        text: string;
        action: string;
    };
}
export interface ChallanCartCardItem {
    id: string;
    header: ChallanCartCardHeader;
    title: {
        text: string;
    };
    subTitle: {
        text: string;
    };
}
export interface ChallanCartCardProps {
    item: ChallanCartCardItem;
    onAdd?: (item: ChallanCartCardItem) => void;
    onCopyId?: (item: ChallanCartCardItem) => void;
    className?: string;
}
//# sourceMappingURL=types.d.ts.map