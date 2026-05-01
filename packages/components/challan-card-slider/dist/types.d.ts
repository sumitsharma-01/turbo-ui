import type { ChallanCartCardItem } from "@cspl/challan-cart-card";
export type { ChallanCartCardItem as ChallanCardSliderItem };
export interface ChallanCardSliderProps {
    items: ChallanCartCardItem[];
    onAdd?: (item: ChallanCartCardItem) => void;
    onCopyId?: (item: ChallanCartCardItem) => void;
    className?: string;
}
//# sourceMappingURL=types.d.ts.map