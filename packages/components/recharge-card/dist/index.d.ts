import React from "react";
export interface RechargeInfo {
    title: string;
    logo?: string;
    subtitle: string;
    description: string;
}
export interface AmountInputField {
    label: string;
    placeholder: string;
    defaultValue?: number;
    min?: number;
    max?: number;
    errorMessage?: string;
    minErrorMessage?: string;
    maxErrorMessage?: string;
}
export interface PreSetAmountChip {
    amount: number;
}
export interface BalanceInfo {
    label: string;
    balance: number;
    trailingIcon?: string;
    isLowBalance?: boolean;
}
export interface ErrorStateMedia {
    url: string;
    alt?: string;
    fallbackUrl?: string;
    lazy?: boolean;
}
export interface ErrorStateConfiguration {
    aspectRatio?: string;
    objectProperty?: "cover" | "contain" | "fill" | "none" | "scale-down";
}
export interface ErrorState {
    title: string;
    description: string;
    media?: ErrorStateMedia;
    configuration?: ErrorStateConfiguration;
}
export type ImageLoaderProps = React.ImgHTMLAttributes<HTMLImageElement> & {
    src: string;
    alt: string;
};
export interface RechargeCardConfiguration {
    /** Theme for the widget container */
    theme?: "light" | "dark";
    /** Whether to add extra vertical padding */
    addExtraPadding?: boolean;
    /** Custom background color */
    backgroundColor?: string;
    size?: "medium" | "large";
}
export interface RechargeCardProps {
    rechargeInfo: RechargeInfo;
    balanceInfo: BalanceInfo;
    amountInputField: AmountInputField;
    preSetAmountChips: PreSetAmountChip[];
    isError?: boolean;
    errorState?: ErrorState;
    onAmountChange?: (amount: number) => void;
    /** Callback when refresh balance button is clicked */
    onRefreshBalance?: () => void;
    /** Callback when validation error changes */
    onValidationError?: (error: boolean) => void;
    /** Configuration for the widget container */
    configuration?: RechargeCardConfiguration;
    className?: string;
    isRefetching?: boolean;
    ImageLoader?: React.ComponentType<ImageLoaderProps>;
}
declare const RechargeCard: React.FC<RechargeCardProps>;
export default RechargeCard;
//# sourceMappingURL=index.d.ts.map