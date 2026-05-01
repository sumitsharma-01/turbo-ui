import React from "react";
import { type IconName } from "@cspl/theme";
export type ImageLoaderProps = {
    src: string;
    alt: string;
    className?: string;
};
export interface SelectionCardBadge {
    text: string;
}
export interface SelectionCardLogo {
    url: string;
    alt?: string;
}
export interface SelectionCardProps {
    /** Provider / insurer name displayed in the card title */
    providerName: string;
    /** Whether this card is currently selected */
    isSelected?: boolean;
    /** Optional badge shown next to the provider name (e.g. "Top pick") */
    badge?: SelectionCardBadge;
    /** Up to 3 feature bullet points */
    features?: string[];
    /** Provider logo image */
    logo?: SelectionCardLogo;
    /** Radio input group name */
    name?: string;
    /** Radio input value */
    value?: string;
    /** Called when the radio selection changes */
    onChange?: (selected: boolean) => void;
    /** Icon name for feature bullet points (from @cspl/theme). Defaults to "check-filled" */
    featureIcon?: IconName;
    className?: string;
    ImageLoader?: React.ComponentType<ImageLoaderProps>;
}
declare const SelectionCard: React.FC<SelectionCardProps>;
export default SelectionCard;
//# sourceMappingURL=index.d.ts.map