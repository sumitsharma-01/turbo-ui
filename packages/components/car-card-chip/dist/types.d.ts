export interface CarCardChipContent {
    text?: string;
    color?: string;
}
export interface CarCardChipProps {
    /** Background gradient colors (left → right) */
    bgColor?: string[];
    /** Border gradient colors (left → right) */
    borderColor?: string[];
    /** Text content */
    content: CarCardChipContent;
    /** Chip size */
    size?: "small" | "large";
    /** Optional icon URL */
    icon?: string;
    /** Whether to show the border around the chip */
    showBorder?: boolean;
    /** Optional click handler */
    onClick?: () => void;
}
//# sourceMappingURL=types.d.ts.map