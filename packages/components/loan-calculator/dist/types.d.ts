import React from "react";
import type { Mode } from "@/utils/mode";
import type { ButtonCTA } from "@cspl/button";
export type Country = "india" | "australia" | "uae";
export type Media = {
    url?: string;
    type?: string;
    alt?: string;
    fallbackUrl?: string;
    id?: string;
};
export interface SliderFieldConfig {
    label: string;
    icon?: string;
    min: number;
    max: number;
    step: number;
    defaultValue: number;
    prefix?: string;
    suffix?: string;
    info?: string;
    /** Hide input field, show slider only */
    hideInput?: boolean;
}
export interface CalculatorField {
    key: string;
    visible: boolean;
    type?: "slider" | "input";
    item_data: SliderFieldConfig;
}
export interface BreakdownItem {
    label: string;
    value: string | number;
    isTotal?: boolean;
}
export type LoanPeriodFrequency = "week" | "month";
export interface LoanCalculatorValues {
    loanAmount?: number;
    depositAmount?: number;
    interestAmount?: number;
    salary?: number;
    existingLoan?: number;
    creditCardLimit?: number;
    tenure?: number;
    interestRate?: number;
    emiValue?: number;
    dbrPercentage?: number;
    creditCardFactor?: number;
}
export type EstimatedAmount = LoanCalculatorValues & {
    period: LoanPeriodFrequency;
    currency: string;
};
/** Form data passed to CTA callbacks */
export interface LoanCalculatorFormData {
    /** Current calculator values */
    values: LoanCalculatorValues;
    /** Calculated estimated amount */
    estimatedAmount: EstimatedAmount;
    /** Breakdown items */
    breakdown: BreakdownItem[];
    /** Country variant */
    country: Country;
}
export interface LoanCalculatorConfiguration {
    /** Theme mode for the widget (light/dark) */
    theme?: Mode;
    /** Background color for the widget container */
    backgroundColor?: string;
    backgroundImage?: Media;
    /** Whether to add extra top/bottom padding around the widget */
    addExtraPadding?: boolean;
    /** Background pattern image */
    backgroundPattern?: Media;
    /** Show/hide compliance logo */
    showComplianceLogo?: boolean;
}
export interface BreakdownStaticRowItem {
    key: string;
    prefix?: string;
    valueKey?: keyof LoanCalculatorValues;
    totalValueKeys?: {
        add: (keyof LoanCalculatorValues)[];
        subtract: (keyof LoanCalculatorValues)[];
    };
    suffix?: string;
    isCurrency?: boolean;
    isRounded?: boolean;
    label?: string;
    isTotal?: boolean;
}
export interface LoanCalculatorVariant {
    country: Country;
    currency?: {
        currencyIcon: string;
    };
    /** Initial values for calculator fields */
    initialValues?: LoanCalculatorValues;
    /** Widget header configuration */
    /** Primary CTA button */
    primaryCta?: ButtonCTA;
    /** Secondary CTA button */
    secondaryCta?: ButtonCTA;
    /** Disclaimer text */
    disclaimer?: string;
    /** Compliance logo */
    complianceLogo?: Media;
    /** Configurable text labels */
    labels?: {
        /** Label for estimated amount section (e.g., "Your repayment amount is", "Max EMI") */
        estimatedAmountLabel?: string;
        /** Subtext below the amount (e.g., "based on your budget", "@{rate}% rate of interest") */
        estimatedAmountSubtext?: string;
    };
    breakdownDisplay?: {
        show: true;
        staticRows: BreakdownStaticRowItem[];
    };
    /** Custom fields configuration - overrides country defaults */
    fields?: CalculatorField[];
    emiPreset?: {
        interestRate: number;
        period: LoanPeriodFrequency;
    };
    /**
     * Minimum required gap between `loanAmount` and `depositAmount`.
     * Enforced as: `loanAmount - depositAmount >= minLoanAmountAfterDeposit`.
     *
     * Defaults to `2000`.
     */
    minLoanAmountAfterDeposit?: number;
}
export interface LoanCalculatorProps {
    widgetHeader?: {
        title?: string;
        titleIcon?: string;
        subTitle?: string;
        description?: string;
        tag?: string;
        subTitleColor?: string;
    };
    configuration: LoanCalculatorConfiguration;
    countryData: LoanCalculatorVariant;
    /** Callback when calculator values change */
    onChange?: (values: LoanCalculatorValues) => void;
    /** Callback when primary CTA is clicked - receives form data */
    onPrimaryCta?: (formData: LoanCalculatorFormData, event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Callback when secondary CTA is clicked - receives form data */
    onSecondaryCta?: (formData: LoanCalculatorFormData, event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Custom calculation function - if not provided, uses default calculation */
    calculateEstimate?: (values: LoanCalculatorValues, period: LoanPeriodFrequency) => EstimatedAmount;
    /** Custom breakdown calculation - if not provided, uses default breakdown */
    calculateBreakdown?: (values: LoanCalculatorValues) => BreakdownItem[];
    /** Additional CSS classes */
    className?: string;
    /** Image loader component for compliance logo */
    ImageLoader?: React.ComponentType<{
        src: string;
        alt: string;
        width?: number;
        height?: number;
        className?: string;
    }>;
}
export interface RangeInputProps {
    label: string;
    value: number;
    min: number;
    max: number;
    step: number;
    unit?: string;
    prefix?: string;
    suffix?: string;
    icon?: string;
    showTooltip?: boolean;
    tooltipText?: string;
    onChange: (value: number) => void;
    className?: string;
    /** Hide input field, show slider only */
    hideInput?: boolean;
}
//# sourceMappingURL=types.d.ts.map