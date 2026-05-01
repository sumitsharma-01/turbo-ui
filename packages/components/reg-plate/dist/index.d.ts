import React from "react";
import type { Mode } from "@/utils/mode";
export type RegPlateSize = "sm" | "md" | "lg";
export interface RegPlateProps {
    /** Registration number text to display */
    text: string;
    /** Theme variant - light or dark */
    theme?: Mode;
    /** Size variant - sm, md, or lg */
    size?: RegPlateSize;
}
declare const RegPlate: React.FC<RegPlateProps>;
export default RegPlate;
//# sourceMappingURL=index.d.ts.map