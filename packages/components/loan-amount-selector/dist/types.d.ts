export type LoanAmountSelectorSize = "small" | "medium" | "large";
export type LoanAmountSelectorTextSize = "small" | "medium" | "large";
export interface LoanAmountSelectorConfiguration {
    /** Minimum loan amount */
    minAmount: number;
    /** Maximum loan amount */
    maxAmount: number;
    /** Current selected amount */
    amount: number;
    /** Number of scale markers (nodes) on the circular slider (8, 12, 16, or 20) */
    nodeCount?: 8 | 12 | 16 | 20;
    /** Currency symbol to display */
    currencySymbol?: string;
    /** Text for manual entry button. If provided, the manual entry button will be shown. */
    manualEntryText?: string;
    /** Theme mode */
    theme?: "light" | "dark";
    /**
     * Preset size variant for the gauge - automatically responsive
     * Mobile: small=140px, medium=180px, large=280px
     * Desktop (md+): small=150px, medium=200px, large=400px
     */
    size?: LoanAmountSelectorSize;
    /** Custom size in pixels (overrides size preset and disables responsive sizing) */
    customSize?: number;
    /** Text size variant (defaults to match gauge size, automatically responsive) */
    textSize?: LoanAmountSelectorTextSize;
}
export interface LoanAmountSelectorProps {
    /** Configuration for the loan amount selector */
    configuration: LoanAmountSelectorConfiguration;
    /** Callback when amount changes */
    onChange?: (amount: number) => void;
    /** Callback when manual entry is clicked */
    onManualEntryClick?: () => void;
    /** Additional CSS classes */
    className?: string;
}
//# sourceMappingURL=types.d.ts.map