# Form Widget Component

A flexible, data-driven form widget component for car valuation and registration. The component renders sections sequentially based on the data provided, making it highly customizable without predefined variants.

## Features

- **Data-Driven Rendering**: Component renders sections based on what data is provided
- **Registration Number Input**: Uses `InputRegNo` component for India/Australia styles
- **Registration Chips**: Quick selection chips for repeated users
- **State Selection**: Grid of state choice chips
- **Email Input**: Optional email field for report delivery
- **Brand Selection**: Grid layout for brand selection with icons
- **Trust Badge**: Display trust metrics and statistics
- **Multiple CTAs**: Primary, secondary, and download report actions
- **Responsive**: Mobile-first design with proper spacing

## Usage

The component is completely data-driven - it renders sections in sequence based on what props you provide. No variants needed!

```tsx
import FormWidget from '@cspl/form-widget';

// Australia Sell - Simple form with state and brand selection
<FormWidget
  title="Unlock your car's best price"
  regNumber={{
    placeholder: "ENTER REGO • VIN"
  }}
  selectState={{
    title: "Select state",
    stateChoices: [
      { id: "vic", label: "VIC" },
      { id: "nsw", label: "NSW" },
      { id: "qld", label: "QLD" },
    ]
  }}
  selectBrand={{
    title: "Select your brand",
    cta: {
      text: "View all brands",
      rightIcon: "chevron-right-outline"
    },
    brandChoices: [
      { id: "honda", label: "Honda", icon: "icon-honda" },
      { id: "volkswagen", label: "Volkswagen", icon: "icon-volkswagen" },
    ]
  }}
  cta={{ text: "Start valuation" }}
  onRegNumberChange={(value) => console.log(value)}
  onPrimaryCtaClick={(value) => console.log('Submit:', value)}
  onStateChoiceClick={(stateId) => console.log('State:', stateId)}
  onBrandChoiceClick={(brandId) => console.log('Brand:', brandId)}
/>

// India Challan - With registration chips for repeated users
<FormWidget
  title="Get challan details"
  configuration={{ isRepeatedUser: true }}
  regNumber={{
    leadingIcon: "icon-india-flag",
    leadingIconBackgroundColor: "bg-brand-blue-300",
    placeholder: "DL 03 AB XXXX",
    helperText: "This is the same as your registration number",
    regNumberList: [
      { logo: "icon-car", label: "DL 8C BB 3456" },
      { logo: "icon-car", label: "DL 8C BB 3457" },
    ]
  }}
  cta={{ text: "Get challan details" }}
  tryWithPhoneNumberCta={{ text: "Try with phone number" }}
  trustBadge={{
    icon: "icon-traffic-light",
    amount: "₹96,45,37,740",
    description: "settled in challans, trusted by India's responsible citizens"
  }}
  onRegistrationChipClick={(chipId) => console.log('Chip:', chipId)}
/>

// CHR with Email - Check history report
<FormWidget
  title="Check history in minutes"
  regNumber={{
    placeholder: "ENTER REGO • VIN"
  }}
  selectState={{
    title: "Select state",
    stateChoices: [...]
  }}
  emailInput={{
    placeholder: "Enter email address",
    helperText: "We will send your report to your email"
  }}
  cta={{ text: "Get report" }}
  downloadReportCta={{ text: "Download sample report" }}
  onEmailChange={(email) => console.log('Email:', email)}
  onDownloadReportClick={() => console.log('Download clicked')}
/>
```

## Props

### FormWidgetProps

| Prop                   | Type                        | Description                        |
| ---------------------- | --------------------------- | ---------------------------------- |
| `widgetHeader`         | `FormWidgetHeader`          | Header configuration with title    |
| `configuration`        | `FormWidgetConfiguration`   | Main configuration object          |
| `cta`                  | `FormWidgetCTA`             | Primary call-to-action button      |
| `secondaryCta`         | `FormWidgetCTA`             | Secondary CTA (link button)        |
| `value`                | `string`                    | Input field value                  |
| `onInputChange`        | `(value: string) => void`   | Input change handler               |
| `onInputFocus`         | `() => void`                | Input focus handler                |
| `onInputBlur`          | `() => void`                | Input blur handler                 |
| `onPrimaryCtaClick`    | `() => void`                | Primary CTA click handler          |
| `onSecondaryCtaClick`  | `() => void`                | Secondary CTA click handler        |
| `onVrnChipClick`       | `(chipId: string) => void`  | VRN chip click handler             |
| `onStateChoiceClick`   | `(stateId: string) => void` | State choice click handler         |
| `onBrandChoiceClick`   | `(brandId: string) => void` | Brand choice click handler         |
| `onViewAllBrandsClick` | `() => void`                | View all brands link click handler |
| `className`            | `string`                    | Custom CSS class                   |

### FormWidgetConfiguration

| Prop                | Type                     | Default   | Description                            |
| ------------------- | ------------------------ | --------- | -------------------------------------- |
| `theme`             | `"light" \| "dark"`      | `"light"` | Theme variant                          |
| `country`           | `"India" \| "Australia"` | `"India"` | Country variant                        |
| `isLoggedIn`        | `boolean`                | `false`   | Whether user is logged in (India only) |
| `placeholder`       | `string`                 | -         | Input placeholder text                 |
| `helperText`        | `string`                 | -         | Helper text below input                |
| `vrnChips`          | `VRNChip[]`              | `[]`      | VRN chips for India logged-in variant  |
| `stateChoices`      | `StateChoice[]`          | `[]`      | State choices for Australia            |
| `brandChoices`      | `BrandChoice[]`          | `[]`      | Brand selection options                |
| `showViewAllBrands` | `boolean`                | `true`    | Show "View all brands" link            |

## Variants

### India - Logged Out

Default variant with:

- Number plate input (India style)
- Helper text
- Primary CTA button
- Secondary CTA link
- Brand selection grid

### India - Logged In

Enhanced variant with:

- Number plate input (India style)
- Helper text
- VRN chips for quick selection
- Primary CTA button
- Secondary CTA link
- Brand selection grid

### Australia

Australia-specific variant with:

- Number plate input (Australia style with screws)
- State selection chips
- Primary CTA button
- Brand selection grid

## Components Used

- `@cspl/button` - Primary CTA buttons
- `@cspl/chip` - VRN and state selection chips
- `@cspl/link-button` - Secondary CTA links
- `@cspl/slider-grid` - (Available for future enhancements)

## Styling

The component uses CVA (Class Variance Authority) for styling with design tokens from the theme system. All spacing, colors, and typography follow the project's design system.

## Accessibility

- Semantic HTML structure
- Proper ARIA labels
- Keyboard navigation support
- Focus management

## Testing

Run tests with:

```bash
npm run test:component form-widget
```

## Storybook

View component stories:

```bash
npm run storybook
```

Stories include:

- India Logged In
- India Logged Out
- Australia Sell
- With Active Selections
- Australia With Active State
