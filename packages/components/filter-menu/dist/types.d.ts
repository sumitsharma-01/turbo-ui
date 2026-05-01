export interface FilterMenuItem {
    /** Unique identifier for the menu item */
    id: string;
    /** Label text to display */
    label: string;
    /** Optional description (e.g., "1 Selected") */
    description?: string;
    /** Whether this item is currently active/selected */
    active?: boolean;
    /** Whether filters have been applied to this item */
    filterApplied?: boolean;
    /** Item size - small (47px) or medium (63px) height */
    size?: "small" | "medium";
}
export interface FilterMenuProps {
    /** Array of menu items */
    items: FilterMenuItem[];
    /** Currently active item ID */
    activeItemId?: string;
    /** Click handler for menu items */
    onItemClick?: (event: React.MouseEvent<HTMLButtonElement>, item: FilterMenuItem) => void;
    /** Additional CSS classes */
    className?: string;
}
//# sourceMappingURL=types.d.ts.map