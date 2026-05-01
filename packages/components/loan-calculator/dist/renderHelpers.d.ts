import type { BreakdownItem, CalculatorField, LoanCalculatorValues } from "./types";
export declare const renderBreakdownItems: (breakdown: BreakdownItem[]) => import("react/jsx-runtime").JSX.Element[];
export declare const renderCalculatorFields: (fields: CalculatorField[], values: LoanCalculatorValues, onValueChange: (fieldId: string, value: number) => void) => (import("react/jsx-runtime").JSX.Element | null)[];
export declare const renderBreakdownItem: (item: BreakdownItem, index: number, breakdownLength: number) => import("react/jsx-runtime").JSX.Element;
export declare const createFieldOnChangeHandler: (fieldId: string, onValueChange: (fieldId: string, value: number) => void) => (value: number) => void;
export declare const renderCalculatorField: (field: CalculatorField, values: LoanCalculatorValues, onValueChange: (fieldId: string, value: number) => void) => import("react/jsx-runtime").JSX.Element | null;
//# sourceMappingURL=renderHelpers.d.ts.map