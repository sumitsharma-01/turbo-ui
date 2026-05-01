import React from "react";
export interface FilterDropdownProps {
    /** The main text label to display */
    label?: string;
    /** Optional caption text (shown in smaller font) */
    caption?: string;
    /** Icon name from IcoMoon font (e.g., 'car-filled', 'home-round-door-filled') */
    icon?: string;
    /** Whether to show background for the icon */
    showIconBg?: boolean;
    /** Whether the dropdown is in selected state */
    selected?: boolean;
    /** Inverse theme for dark backgrounds */
    inverse?: boolean;
    /** Whether the dropdown is disabled */
    disabled?: boolean;
    /** Click handler called when dropdown is clicked */
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Additional CSS classes */
    className?: string;
    /** Unique identifier */
    id?: string;
}
declare const FilterDropdown: React.FC<FilterDropdownProps>;
export default FilterDropdown;
//# sourceMappingURL=index.d.ts.map