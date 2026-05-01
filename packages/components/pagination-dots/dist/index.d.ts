import React from "react";
import { type Mode } from "@/utils/mode";
export interface PaginationDotsProps {
    total: number;
    current: number;
    onDotClick: (index: number) => void;
    theme?: Mode;
    maxVisibleDots?: number;
    className?: string;
}
declare const PaginationDots: React.FC<PaginationDotsProps>;
export default PaginationDots;
//# sourceMappingURL=index.d.ts.map