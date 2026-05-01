# @cspl/loan-amount-selector

Circular interactive loan amount selector component with draggable slider and scale markers.

## Features

- 🎯 Interactive circular slider with drag support
- 📱 Touch-enabled for mobile devices
- 📐 **Fully responsive** - automatically adapts to mobile and desktop screens
- 🎨 Light and dark theme support
- 🔢 Configurable scale markers (8, 12, 16, or 20 nodes)
- 💰 Customizable currency symbol
- ⌨️ Optional manual entry button
- 📏 Configurable size with proportional scaling
- ♿ Accessible and keyboard-friendly
- 🎭 Smooth animations and transitions

## Installation

```bash
npm install @cspl/loan-amount-selector
```

## Usage

```tsx
import LoanAmountSelector from "@cspl/loan-amount-selector";

function App() {
  const [amount, setAmount] = useState(2500000);

  return (
    <LoanAmountSelector
      configuration={{
        minAmount: 100000,
        maxAmount: 5000000,
        amount: amount,
        nodeCount: 20,
        currencySymbol: "₹",
        manualEntryText: "Enter manually",
        theme: "light",
      }}
      onChange={(newAmount) => setAmount(newAmount)}
      onManualEntryClick={() => console.log("Manual entry clicked")}
    />
  );
}
```

## Responsive Design

The component is **fully responsive** and follows mobile-first design principles:

### Automatic Responsive Sizing

Size presets automatically adapt to screen sizes:

| Size     | Mobile (<768px) | Desktop (≥768px) |
| -------- | --------------- | ---------------- |
| `small`  | 140px           | 150px            |
| `medium` | 180px           | 200px            |
| `large`  | 280px           | 400px            |

### Responsive Features

- **Gauge size**: Automatically scales down on mobile for better fit
- **Text size**: Uses responsive font sizes (e.g., `text-fs-200 md:text-fs-240`)
- **Spacing**: Adjusts padding and margins for optimal mobile layout
- **Touch targets**: Optimized for finger-friendly mobile interactions

### Custom Size

If you use `customSize`, the responsive behavior is disabled and the gauge will use the exact pixel size specified across all screen sizes.

## Props

### LoanAmountSelectorConfiguration

| Prop              | Type                             | Default      | Description                                                                   |
| ----------------- | -------------------------------- | ------------ | ----------------------------------------------------------------------------- |
| `minAmount`       | `number`                         | Required     | Minimum loan amount                                                           |
| `maxAmount`       | `number`                         | Required     | Maximum loan amount                                                           |
| `amount`          | `number`                         | Required     | Current selected amount                                                       |
| `nodeCount`       | `8 \| 12 \| 16 \| 20`            | `20`         | Number of scale markers on the circular slider                                |
| `currencySymbol`  | `string`                         | `"₹"`        | Currency symbol to display                                                    |
| `manualEntryText` | `string`                         | `undefined`  | Text for manual entry button. If provided, the manual entry button shows.     |
| `theme`           | `"light" \| "dark"`              | `"light"`    | Theme mode                                                                    |
| `size`            | `"small" \| "medium" \| "large"` | `"medium"`   | Preset size variant (responsive: mobile=140/180/280px, desktop=150/200/400px) |
| `customSize`      | `number`                         | `undefined`  | Custom size in pixels (overrides size preset and disables responsive sizing)  |
| `textSize`        | `"small" \| "medium" \| "large"` | matches size | Text size variant (defaults to match gauge size)                              |

### LoanAmountSelectorProps

| Prop                 | Type                              | Description                           |
| -------------------- | --------------------------------- | ------------------------------------- |
| `configuration`      | `LoanAmountSelectorConfiguration` | Configuration object                  |
| `onChange`           | `(amount: number) => void`        | Callback when amount changes          |
| `onManualEntryClick` | `() => void`                      | Callback when manual entry is clicked |
| `className`          | `string`                          | Additional CSS classes                |

## Examples

### With 16 Nodes

```tsx
<LoanAmountSelector
  configuration={{
    minAmount: 100000,
    maxAmount: 5000000,
    amount: 2500000,
    nodeCount: 16,
  }}
/>
```

### Dark Theme

```tsx
<LoanAmountSelector
  configuration={{
    minAmount: 100000,
    maxAmount: 5000000,
    amount: 2500000,
    theme: "dark",
  }}
/>
```

### Without Manual Entry

```tsx
<LoanAmountSelector
  configuration={{
    minAmount: 100000,
    maxAmount: 5000000,
    amount: 2500000,
  }}
/>
```

### Small Size

```tsx
<LoanAmountSelector
  configuration={{
    minAmount: 100000,
    maxAmount: 5000000,
    amount: 2500000,
    size: "small", // Responsive: 140px mobile, 150px desktop
  }}
/>
```

### Large Size

```tsx
<LoanAmountSelector
  configuration={{
    minAmount: 100000,
    maxAmount: 5000000,
    amount: 2500000,
    size: "large", // Responsive: 280px mobile, 400px desktop
  }}
/>
```

### Custom Size (Precise Control)

```tsx
<LoanAmountSelector
  configuration={{
    minAmount: 100000,
    maxAmount: 5000000,
    amount: 2500000,
    customSize: 250, // Fixed 250px size (disables responsive behavior)
  }}
/>
```

### Custom Text Size

```tsx
<LoanAmountSelector
  configuration={{
    minAmount: 100000,
    maxAmount: 5000000,
    amount: 2500000,
    size: "large", // Large gauge (400px with 40px text)
    textSize: "small", // But small text (19px)
  }}
/>
```

## Design Tokens

The component uses design tokens from `@cspl/theme` for consistent styling:

- Spacing: `gap-80`, `mt-80`
- Colors: `text-slate-900`, `bg-slate-50`, `border-brand-blue-300`
- Typography: `text-fs-160`, `font-bold`
- Border radius: `rounded-full`, `rounded-120`

## Accessibility

- Fully keyboard accessible
- Touch-enabled for mobile devices
- Smooth drag interactions with visual feedback
- Semantic HTML structure

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)
