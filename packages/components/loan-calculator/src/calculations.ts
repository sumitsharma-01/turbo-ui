import type {
  LoanCalculatorValues,
  EstimatedAmount,
  BreakdownItem,
  Country,
  LoanPeriodFrequency,
  CalculatorField,
  BreakdownStaticRowItem,
} from "./types";
import { getDefaultValues } from "./countryConfig";

const removeNilValues = (obj: Record<string, number>) =>
  Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== null && v !== undefined),
  );

/**
 * Default calculation function - exported for testing
 *
 * Handles two calculation types based on fields present:
 * 1. Standard EMI (India/Australia): Uses loanAmount, depositAmount, interestRate, tenure
 * 2. Affordability (UAE): Uses salary, existingLoan, creditCardLimit
 *
 * The calculation type is auto-detected based on which fields have values.
 */
export const defaultCalculateEstimate = (
  values: LoanCalculatorValues,
  period: LoanPeriodFrequency,
): LoanCalculatorValues => {
  const {
    loanAmount = 0,
    depositAmount = 0,
    interestRate = 7.5,
    tenure = 5,
    salary = 0,
    existingLoan = 0,
    creditCardLimit = 0,
    dbrPercentage = 0.5,
    creditCardFactor = 0.05,
    emiValue,
  } = values;

  if (emiValue) {
    return { emiValue };
  }

  const useAffordabilityCalculation = salary > 0 && loanAmount === 0;

  if (useAffordabilityCalculation) {
    const maxMonthlyCapacity = salary * dbrPercentage;
    const creditCardObligation = creditCardLimit * creditCardFactor;
    const maxEMI = maxMonthlyCapacity - existingLoan - creditCardObligation;

    return {
      emiValue: Math.max(0, Math.round(maxEMI)),
    };
  }

  const principal = loanAmount - depositAmount;

  if (principal <= 0 || tenure <= 0 || interestRate <= 0) {
    return { emiValue: 0 };
  }

  const monthlyRate = interestRate / 100 / 12;
  const numberOfPayments = tenure * 12;

  // EMI calculation using standard formula
  const powFactor = Math.pow(1 + monthlyRate, numberOfPayments);
  const denominator = powFactor - 1;

  if (denominator === 0) {
    return { emiValue: 0 };
  }

  const emi = (principal * monthlyRate * powFactor) / denominator;

  if (!Number.isFinite(emi)) {
    return { emiValue: 0 };
  }

  const payment =
    period === "week"
      ? emi / 4.33 // Weekly payment (assuming 4.33 weeks per month)
      : emi;

  return {
    emiValue: Math.round(payment),
  };
};

const getLabelFromFields = (
  key: string,
  fields?: CalculatorField[],
): string => {
  if (!fields) return "";
  const field = fields.find((f) => f.key === key);
  return field?.item_data?.label || "";
};

const formatBreakdownValue = (
  breakdownRow: BreakdownStaticRowItem,
  values: LoanCalculatorValues,
  currencySymbol: string,
): string => {
  const {
    prefix = "",
    valueKey,
    totalValueKeys,
    suffix = "",
    key,
    isCurrency = false,
    isRounded = false,
    isTotal = false,
  } = breakdownRow;

  let value: number = 0;

  // Handle computed sum values using totalValueKeys
  if (isTotal && totalValueKeys) {
    if (totalValueKeys.add?.length > 0) {
      value =
        totalValueKeys.add.reduce((sum, fieldKey) => {
          const fieldValue =
            values[fieldKey as keyof LoanCalculatorValues] || 0;
          return sum + fieldValue;
        }, 0) || 0;
    }
    if (totalValueKeys.subtract?.length > 0) {
      value =
        value -
        totalValueKeys.subtract.reduce((sum, fieldKey) => {
          const fieldValue =
            values[fieldKey as keyof LoanCalculatorValues] || 0;
          return sum + fieldValue;
        }, 0);
    }
  } else {
    // Single field value
    value =
      (valueKey
        ? values[valueKey as keyof LoanCalculatorValues]
        : values[key as keyof LoanCalculatorValues]) || 0;
  }

  const valueStr =
    value !== null && value !== undefined
      ? (isRounded ? Math.round(value) : value)?.toLocaleString()
      : "";

  return `${prefix}${isCurrency ? currencySymbol : ""}${valueStr}${suffix}`;
};

// Default breakdown calculation - uses configurable labels - exported for testing
export const defaultCalculateBreakdown = (
  values: LoanCalculatorValues,
  currencySymbol: string,
  breakdownStaticRows?: BreakdownStaticRowItem[],
  fields?: CalculatorField[],
): BreakdownItem[] => {
  if (!breakdownStaticRows || breakdownStaticRows.length === 0) {
    return [];
  }

  const breakdown: BreakdownItem[] = [];

  for (const row of breakdownStaticRows) {
    let label = row?.label || getLabelFromFields(row.key, fields);

    if (!label) {
      continue; // Skip if no label found
    }

    if (row.key === "interestAmount" || row.valueKey === "interestAmount") {
      label += " (" + values.interestRate + "% p.a)";
    }
    const value = formatBreakdownValue(row, values, currencySymbol);

    breakdown.push({
      label,
      value,
      isTotal: row?.isTotal || false,
    });
  }

  return breakdown;
};

// Helper function to initialize values - extracted for testability
export const initializeValues = (
  country: Country,
  initialValues?: Partial<LoanCalculatorValues>,
  customFields?: CalculatorField[],
): LoanCalculatorValues => {
  const defaults = getDefaultValues(country);

  // If custom fields are provided, also initialize values from them
  if (customFields && customFields.length > 0) {
    const customDefaults: Record<string, number> = {};
    customFields.forEach((field) => {
      if (field.item_data?.defaultValue != null) {
        customDefaults[field.key] = field.item_data.defaultValue;
      }
    });
    const res = {
      ...removeNilValues(defaults),
      ...removeNilValues(customDefaults),
      ...removeNilValues(initialValues ?? {}),
    };
    return res;
  }

  return { ...defaults, ...initialValues };
};

// Helper function to compute estimated amount - extracted for testability
export const computeEstimatedAmount = (
  values: LoanCalculatorValues,
  period: LoanPeriodFrequency,
  currency: string,
  calculateEstimate?: (
    values: LoanCalculatorValues,
    period: LoanPeriodFrequency,
  ) => EstimatedAmount,
): EstimatedAmount => {
  let res: EstimatedAmount = {
    period,
    currency,
    ...values,
  };
  if (calculateEstimate) {
    res = { ...res, ...calculateEstimate(values, period) };
  } else {
    res = { ...res, ...defaultCalculateEstimate(values, period) };
  }
  return res;
};

// Helper function to compute breakdown - extracted for testability
export const computeBreakdown = (
  values: LoanCalculatorValues,
  currencySymbol: string,

  calculateBreakdown?: (
    values: LoanCalculatorValues,
    currencySymbol: string,
    breakdownStaticRows?: BreakdownStaticRowItem[],
    fields?: CalculatorField[],
  ) => BreakdownItem[],

  breakdownStaticRows?: BreakdownStaticRowItem[],
  fields?: CalculatorField[],
): BreakdownItem[] => {
  let res: BreakdownItem[] = [];
  if (calculateBreakdown) {
    res = [
      ...calculateBreakdown(
        values,
        currencySymbol,
        breakdownStaticRows,
        fields,
      ),
    ];
  }
  res = [
    ...defaultCalculateBreakdown(
      values,
      currencySymbol,
      breakdownStaticRows,
      fields,
    ),
    ...res,
  ];

  return res;
};
