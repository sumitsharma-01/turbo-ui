import type { LoanCalculatorValues, EstimatedAmount, BreakdownItem, Country, LoanPeriodFrequency, CalculatorField, BreakdownStaticRowItem } from "./types";
/**
 * Default calculation function - exported for testing
 *
 * Handles two calculation types based on fields present:
 * 1. Standard EMI (India/Australia): Uses loanAmount, depositAmount, interestRate, tenure
 * 2. Affordability (UAE): Uses salary, existingLoan, creditCardLimit
 *
 * The calculation type is auto-detected based on which fields have values.
 */
export declare const defaultCalculateEstimate: (values: LoanCalculatorValues, period: LoanPeriodFrequency) => LoanCalculatorValues;
export declare const defaultCalculateBreakdown: (values: LoanCalculatorValues, currencySymbol: string, breakdownStaticRows?: BreakdownStaticRowItem[], fields?: CalculatorField[]) => BreakdownItem[];
export declare const initializeValues: (country: Country, initialValues?: Partial<LoanCalculatorValues>, customFields?: CalculatorField[]) => LoanCalculatorValues;
export declare const computeEstimatedAmount: (values: LoanCalculatorValues, period: LoanPeriodFrequency, currency: string, calculateEstimate?: (values: LoanCalculatorValues, period: LoanPeriodFrequency) => EstimatedAmount) => EstimatedAmount;
export declare const computeBreakdown: (values: LoanCalculatorValues, currencySymbol: string, calculateBreakdown?: (values: LoanCalculatorValues, currencySymbol: string, breakdownStaticRows?: BreakdownStaticRowItem[], fields?: CalculatorField[]) => BreakdownItem[], breakdownStaticRows?: BreakdownStaticRowItem[], fields?: CalculatorField[]) => BreakdownItem[];
//# sourceMappingURL=calculations.d.ts.map