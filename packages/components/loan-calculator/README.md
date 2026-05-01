# @cspl/loan-calculator

A comprehensive loan calculator widget component with country-specific configurations for India, Australia, and UAE.

## Features

- 🌍 **Multi-country support**: India, Australia, and UAE configurations with country-specific fields
- 🎚️ **Interactive sliders**: Dynamic range inputs with custom SVG handles
- 💰 **Real-time calculations**: Instant repayment amount calculations
- 📊 **Detailed breakdown**: Shows loan amount, deposit, interest, tenure, and total
- 🎨 **Fully customizable**: Configurable labels, icons, calculations, and styling
- 📝 **Form data callbacks**: CTA buttons return complete form data for API submission
- 🖼️ **Background patterns**: Support for custom background images
- 💱 **Currency icons**: Built-in Rupee, Dollar, and Dirham icons
- ♿ **Accessible**: Full keyboard navigation and ARIA support
- 📱 **Responsive**: Mobile-first design using design tokens

## Installation

```bash
npm install @cspl/loan-calculator
```

## Usage

### Basic Example

```tsx
import LoanCalculator from "@cspl/loan-calculator";

function App() {
  return (
    <LoanCalculator
      country="india"
      widgetHeader={{
        title: "Loan Calculator",
        description: "Calculate your loan repayment",
      }}
      primaryCta={{
        text: "Apply Now",
        variant: "primary",
      }}
    />
  );
}
```

### With Form Data Callback

The CTA callbacks now return complete form data, making it easy to submit to your API:

```tsx
import LoanCalculator from "@cspl/loan-calculator";
import type { LoanCalculatorFormData } from "@cspl/loan-calculator";

function App() {
  const handleApply = (
    formData: LoanCalculatorFormData,
    event: React.MouseEvent,
  ) => {
    console.log("Form values:", formData.values);
    console.log("Estimated amount:", formData.estimatedAmount);
    console.log("Breakdown:", formData.breakdown);
    console.log("Country:", formData.country);

    // Submit to API
    submitLoanApplication({
      loanAmount: formData.values.loanAmount,
      depositAmount: formData.values.depositAmount,
      tenure: formData.values.tenure,
      interestRate: formData.values.interestRate,
      estimatedRepayment: formData.estimatedAmount.value,
    });
  };

  return (
    <LoanCalculator
      country="india"
      onPrimaryCta={handleApply}
      primaryCta={{ text: "Apply Now" }}
    />
  );
}
```

### With Configurable Labels

Customize all text labels for localization or branding:

```tsx
<LoanCalculator
  country="australia"
  labels={{
    estimatedAmountLabel: "Your weekly repayment",
    estimatedAmountSubtext: "@7.5% comparison rate",
    period: "week",
    currencySymbol: "$",
    breakdownLabels: {
      loanAmount: "Car's drive-away price",
      depositAmount: "Your deposit",
      interestAmount: "Total interest",
      interestRate: "Interest rate (p.a.)",
      tenure: "Loan term",
      total: "Total repayable",
    },
    breakdownValueFormat: {
      depositPrefix: "+ ",
    },
  }}
/>
```

### With Background Pattern

Add a custom background image:

```tsx
<LoanCalculator
  country="india"
  backgroundPatternUrl="/images/loan-calculator-pattern.png"
/>
```

### With Custom Fields

Override the default country configuration with custom fields:

```tsx
<LoanCalculator
  country="india"
  fields={[
    {
      id: "loanAmount",
      type: "slider",
      visible: true,
      config: {
        label: "Loan Amount",
        icon: "currency-rupees-filled",
        min: 10000,
        max: 500000,
        step: 5000,
        defaultValue: 100000,
        prefix: "₹",
        showTooltip: true,
        tooltipText: "Select your desired loan amount",
      },
    },
    {
      id: "tenure",
      type: "slider",
      visible: true,
      config: {
        label: "Loan Tenure",
        icon: "clock-timer-outline",
        min: 1,
        max: 7,
        step: 1,
        defaultValue: 5,
        suffix: " years",
        hideInput: true, // Shows slider only, no input field
      },
    },
  ]}
/>
```

### Full Example with All Props

```tsx
import LoanCalculator from "@cspl/loan-calculator";
import type { LoanCalculatorFormData } from "@cspl/loan-calculator";

function App() {
  const handleChange = (values) => {
    console.log("Calculator values changed:", values);
  };

  const handleApply = (formData: LoanCalculatorFormData) => {
    console.log("Submitting loan application:", formData);
  };

  const handleLearnMore = (formData: LoanCalculatorFormData) => {
    console.log("Learn more clicked with data:", formData);
  };

  return (
    <LoanCalculator
      country="india"
      initialValues={{
        loanAmount: 50000,
        depositAmount: 10000,
        interestRate: 12,
        tenure: 5,
      }}
      widgetHeader={{
        title: "Car Loan Calculator",
        description: "Calculate your car loan repayment",
        tag: "New",
      }}
      primaryCta={{
        text: "Apply Now",
        variant: "primary",
      }}
      secondaryCta={{
        text: "Learn More",
        variant: "secondary",
      }}
      disclaimer="Terms and conditions apply. Interest rates are subject to change."
      complianceLogo={{
        url: "/path/to/logo.png",
        alt: "Company Logo",
        width: 85,
        height: 24,
      }}
      showComplianceLogo={true}
      backgroundPatternUrl="/images/pattern.png"
      labels={{
        estimatedAmountLabel: "Your repayment amount is",
        period: "week",
        currencySymbol: "₹",
      }}
      onChange={handleChange}
      onPrimaryCta={handleApply}
      onSecondaryCta={handleLearnMore}
    />
  );
}
```

## Country Variants

### India

```tsx
<LoanCalculator country="india" />
// Shows: Loan amount (₹), Deposit amount (₹), Tenure (years), Interest rate (%)
// Currency: ₹ (Rupee icon)
// Default period: week
```

### Australia

```tsx
<LoanCalculator country="australia" />
// Shows: Car's drive-away price ($), Deposit amount ($), Term of loan (years), Interest rate (%)
// Currency: $ (Dollar icon)
// Default period: week
```

### UAE

```tsx
<LoanCalculator country="uae" />
// Shows: Monthly salary (AED), Existing EMI (AED)
// Currency: AED (Dirham icon)
// Default period: month
```

## Custom Calculations

```tsx
import LoanCalculator from "@cspl/loan-calculator";

function App() {
  const customCalculate = (values) => {
    // Your custom calculation logic
    const principal = values.loanAmount - values.depositAmount;
    const monthlyRate = values.interestRate / 100 / 12;
    const months = values.tenure * 12;
    const emi =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    return {
      value: Math.round(emi / 4.33), // Weekly payment
      currency: "$",
      period: "week",
      interestRate: values.interestRate,
    };
  };

  const customBreakdown = (values) => {
    const principal = values.loanAmount - values.depositAmount;
    const totalInterest =
      (principal * values.interestRate * values.tenure) / 100;

    return [
      { label: "Loan Amount", value: `$${values.loanAmount.toLocaleString()}` },
      { label: "Deposit", value: `$${values.depositAmount.toLocaleString()}` },
      {
        label: "Interest",
        value: `$${Math.round(totalInterest).toLocaleString()}`,
      },
      {
        label: "Total",
        value: `$${Math.round(principal + totalInterest).toLocaleString()}`,
        isTotal: true,
      },
    ];
  };

  return (
    <LoanCalculator
      country="australia"
      calculateEstimate={customCalculate}
      calculateBreakdown={customBreakdown}
    />
  );
}
```

## Props

| Prop                   | Type                                                | Default      | Description                                             |
| ---------------------- | --------------------------------------------------- | ------------ | ------------------------------------------------------- |
| `country`              | `"india" \| "australia" \| "uae"`                   | **Required** | Country variant determining which fields are shown      |
| `initialValues`        | `LoanCalculatorValues`                              | -            | Initial values for calculator fields                    |
| `widgetHeader`         | `WidgetHeader`                                      | -            | Header configuration with title, description, etc.      |
| `primaryCta`           | `ButtonCTA`                                         | -            | Primary call-to-action button                           |
| `secondaryCta`         | `ButtonCTA`                                         | -            | Secondary call-to-action button                         |
| `disclaimer`           | `string`                                            | -            | Disclaimer text shown at bottom                         |
| `complianceLogo`       | `ComplianceLogo`                                    | -            | Compliance logo configuration                           |
| `showComplianceLogo`   | `boolean`                                           | `true`       | Show/hide compliance logo                               |
| `backgroundPatternUrl` | `string`                                            | -            | URL for background pattern image                        |
| `labels`               | `Labels`                                            | -            | Configurable text labels (see Labels type below)        |
| `fields`               | `CalculatorField[]`                                 | -            | Custom fields configuration, overrides country defaults |
| `onChange`             | `(values: LoanCalculatorValues) => void`            | -            | Callback when calculator values change                  |
| `onPrimaryCta`         | `(formData: LoanCalculatorFormData, event) => void` | -            | Callback when primary CTA is clicked with form data     |
| `onSecondaryCta`       | `(formData: LoanCalculatorFormData, event) => void` | -            | Callback when secondary CTA is clicked with form data   |
| `calculateEstimate`    | `(values) => EstimatedAmount`                       | -            | Custom calculation function                             |
| `calculateBreakdown`   | `(values) => BreakdownItem[]`                       | -            | Custom breakdown calculation                            |
| `className`            | `string`                                            | -            | Additional CSS classes                                  |
| `ImageLoader`          | `React.ComponentType`                               | -            | Custom image loader component                           |

## Types

```typescript
type Country = "india" | "australia" | "uae";

interface LoanCalculatorValues {
  loanAmount?: number;
  depositAmount?: number;
  interestAmount?: number;
  salary?: number;
  existingLoan?: number;
  creditCardLimit?: number;
  tenure?: number;
  interestRate?: number;
}

interface EstimatedAmount {
  value: number;
  currency: string;
  period: string;
  interestRate: number;
}

interface BreakdownItem {
  label: string;
  value: string | number;
  isTotal?: boolean;
}

/** Form data passed to CTA callbacks */
interface LoanCalculatorFormData {
  values: LoanCalculatorValues;
  estimatedAmount: EstimatedAmount;
  breakdown: BreakdownItem[];
  country: Country;
}

interface Labels {
  estimatedAmountLabel?: string;
  estimatedAmountSubtext?: string;
  period?: string;
  currencySymbol?: string;
  breakdownLabels?: {
    loanAmount?: string;
    depositAmount?: string;
    interestAmount?: string;
    interestRate?: string;
    tenure?: string;
    total?: string;
  };
  breakdownValueFormat?: {
    depositPrefix?: string;
  };
}

interface SliderFieldConfig {
  label: string;
  icon?: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  prefix?: string;
  suffix?: string;
  showTooltip?: boolean;
  tooltipText?: string;
  hideInput?: boolean;
}

interface CalculatorField {
  id: string;
  type: "slider" | "input";
  config: SliderFieldConfig;
  visible: boolean;
}
```

## Exported Icons

The component exports currency icons that can be used separately:

```tsx
import {
  RupeeIcon,
  DollarOutlineIcon,
  DollarFilledIcon,
  DirhamOutlineIcon,
  DirhamFilledIcon,
} from "@cspl/loan-calculator";

// Use in your components
<DollarOutlineIcon className="w-6 h-6 text-slate-900" />;
```

## Available Icons for Fields

Use these icon names in the `config.icon` property:

| Icon Name                      | Description                         |
| ------------------------------ | ----------------------------------- |
| `currency-rupees-filled`       | Indian Rupee symbol                 |
| `currency-dollar-money-filled` | US Dollar symbol                    |
| `currency-dirham-money-filled` | UAE Dirham symbol                   |
| `clock-timer-outline`          | Clock/Timer icon (for tenure)       |
| `percent-sales-outline`        | Percentage icon (for interest rate) |
| `info-outline`                 | Information icon (for tooltips)     |

## Design Tokens

This component uses design tokens from `@cspl/theme` for consistent styling:

- **Colors**: `slate-*`, `brand-blue-*`, `bright-blue-*`, `white-*`
- **Spacing**: Token-based spacing (e.g., `gap-120`, `p-80`)
- **Typography**: `text-fs-*` for font sizes, `leading-*` for line heights
- **Shadows**: `shadow-input`, `shadow-button-primary-inset`
- **Border Radius**: `rounded-*` tokens

## Accessibility

- Full keyboard navigation support
- ARIA labels for all interactive elements
- Screen reader friendly
- Focus management
- High contrast support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
