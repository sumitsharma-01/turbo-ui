import type { Country, CalculatorField } from "./types";

export const countryConfigurations: Record<Country, CalculatorField[]> = {
  india: [
    {
      key: "loanAmount",
      visible: true,
      type: "slider",
      item_data: {
        label: "Loan amount",
        icon: "currency-rupees-filled",
        min: 2000,
        max: 200000,
        step: 1000,
        defaultValue: 6000,
        prefix: "₹ ",
        info: "Enter the loan amount you need",
      },
    },
    {
      key: "depositAmount",
      visible: true,
      type: "slider",
      item_data: {
        label: "Deposit amount",
        icon: "currency-rupees-filled",
        min: 2000,
        max: 200000,
        step: 1000,
        defaultValue: 6000,
        prefix: "₹ ",
        info: "Enter your deposit amount",
      },
    },
    {
      key: "interestAmount",
      visible: true,
      type: "slider",
      item_data: {
        label: "Interest amount",
        icon: "currency-rupees-filled",
        min: 2000,
        max: 200000,
        step: 1000,
        defaultValue: 6000,
        prefix: "₹ ",
        info: "Enter the interest amount",
      },
    },
    {
      key: "tenure",
      visible: true,
      type: "slider",
      item_data: {
        label: "Tenure",
        icon: "clock-timer-outline",
        min: 3,
        max: 7,
        step: 1,
        defaultValue: 5,
        suffix: " years",
        info: "Select loan tenure",
      },
    },
    {
      key: "interestRate",
      visible: true,
      type: "slider",
      item_data: {
        label: "Interest rate",
        icon: "percent-sales-outline",
        min: 7,
        max: 30,
        step: 0.5,
        defaultValue: 20,
        suffix: "%",
        info: "Current interest rate",
      },
    },
  ],
  australia: [
    {
      key: "loanAmount",
      visible: true,
      type: "slider",
      item_data: {
        label: "Car's drive-away Price",
        icon: "currency-dollar-money-filled",
        min: 2000,
        max: 200000,
        step: 100,
        defaultValue: 3600,
        prefix: "$ ",
        info: "Enter the car's drive-away price",
      },
    },
    {
      key: "depositAmount",
      visible: true,
      type: "slider",
      item_data: {
        label: "Deposit amount",
        min: 2000,
        max: 200000,
        step: 100,
        defaultValue: 3600,
        prefix: "$ ",
        icon: "currency-dollar-money-filled",
        info: "Enter your deposit amount",
      },
    },
    {
      key: "tenure",
      visible: true,
      type: "slider",
      item_data: {
        label: "Term of loan (years)",
        icon: "clock-timer-outline",
        min: 3,
        max: 7,
        step: 1,
        defaultValue: 4,
        suffix: " years",
        info: "Select loan tenure",
      },
    },
    {
      key: "interestRate",
      visible: true,
      type: "slider",
      item_data: {
        label: "Interest rate",
        icon: "percent-sales-outline",
        min: 7,
        max: 30,
        step: 0.5,
        defaultValue: 20,
        suffix: "%",
        info: "Current interest rate",
      },
    },
  ],
  uae: [
    {
      key: "salary",
      visible: true,
      type: "slider",
      item_data: {
        label: "Monthly Salary",
        icon: "currency-dirham-money-filled",
        min: 3000,
        max: 200000,
        step: 1000,
        defaultValue: 37900,
        prefix: "AED ",
        info: "Your monthly salary",
      },
    },
    {
      key: "existingLoan",
      visible: true,
      type: "slider",
      item_data: {
        label: "Current EMIs\n( Existing loans )",
        icon: "currency-dirham-money-filled",
        min: 0,
        max: 200000,
        step: 1000,
        defaultValue: 37900,
        prefix: "AED ",
        info: "Your existing loan EMIs",
      },
    },
    {
      key: "creditCardLimit",
      visible: true,
      type: "slider",
      item_data: {
        label: "Total Card Limit (All cards)",
        icon: "currency-dirham-money-filled",
        min: 0,
        max: 500000,
        step: 1000,
        defaultValue: 437900,
        prefix: "AED ",
        info: "Your total credit card limit",
      },
    },
  ],
};

export const getCurrencySymbol = (country: Country): string => {
  const symbols: Record<Country, string> = {
    india: "₹",
    australia: "$",
    uae: "AED ",
  };
  return symbols[country];
};

export const getDefaultValues = (country: Country) => {
  const fields = countryConfigurations[country];
  const values: Record<string, number> = {};

  fields.forEach((field) => {
    values[field.key] = field.item_data.defaultValue;
  });

  return values;
};
