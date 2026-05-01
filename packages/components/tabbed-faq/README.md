# Tabbed FAQ Component

A comprehensive tabbed FAQ component for Turbo UI that combines tab navigation with accordion-style FAQ items. Supports HTML content in descriptions, leading icons, and both light and dark themes.

## Features

- 📑 **Tab Navigation**: Organize FAQs into multiple categories with horizontal scrolling tabs
- 🎨 **Rich HTML Content**: Support for HTML formatting in FAQ descriptions
- 🌗 **Theme Support**: Built-in light and dark theme variants
- 🎯 **Leading Icons**: Optional icons for visual categorization
- 📱 **Responsive**: Works seamlessly on mobile and desktop
- ♿ **Accessible**: Proper ARIA attributes and keyboard navigation
- 🎭 **Customizable**: Flexible styling with custom colors, gaps, and backgrounds

## Installation

```bash
npm install @cspl/tabbed-faq
```

## Usage

### Basic Example

```tsx
import TabbedFAQ from "@cspl/tabbed-faq";

const tabs = [
  {
    iid: "general-iid",
    text: "General",
    key: "general",
    icon: "help-circle-outline",
    id: "general",
    items: [
      {
        id: "1",
        title: "What is your return policy?",
        description:
          "<p>Our return policy allows returns within <strong>30 days</strong>.</p>",
      },
    ],
  },
  {
    iid: "payment-iid",
    text: "Payment",
    key: "payment",
    icon: "card-outline",
    id: "payment",
    items: [
      {
        id: "2",
        title: "What payment methods do you accept?",
        description:
          "<p>We accept all major <strong>credit cards</strong>.</p>",
      },
    ],
  },
];

function App() {
  return (
    <TabbedFAQ
      widgetHeader={{
        title: "Frequently Asked Questions",
      }}
      configuration={{
        theme: "light",
        gap: 16,
      }}
      tabs={tabs}
    />
  );
}
```

### With Leading Icons

```tsx
const tabs = [
  {
    iid: "vehicles-iid",
    text: "Vehicles",
    key: "vehicles",
    icon: "car-filled",
    id: "vehicles",
    items: [
      {
        id: "1",
        title: "Vehicle Information",
        description: "<p>Get detailed vehicle specs...</p>",
        leadingIcon: "car-filled",
        leadingIconColor: "#3C8BFB",
      },
    ],
  },
];

<TabbedFAQ tabs={tabs} configuration={{ theme: "light" }} />;
```

### Dark Theme

```tsx
<TabbedFAQ
  widgetHeader={{ title: "FAQ" }}
  configuration={{
    theme: "dark",
    backgroundColor: "#1f2937",
  }}
  tabs={tabs}
/>
```

### With Callbacks

```tsx
<TabbedFAQ
  tabs={tabs}
  onTabChange={(tabId) => console.log("Tab changed:", tabId)}
  onView={(item, index, tabId) => {
    console.log("FAQ viewed:", item.title);
  }}
/>
```

## Props

### TabbedFAQProps

| Prop            | Type                           | Default      | Description                                   |
| --------------- | ------------------------------ | ------------ | --------------------------------------------- |
| `tabs`          | `TabbedFAQTab[]`               | **required** | Array of tab objects with FAQ items           |
| `widgetHeader`  | `WidgetHeader`                 | `undefined`  | Optional header with title, subtitle, and CTA |
| `configuration` | `Configuration`                | `undefined`  | Theme, gap, and background color settings     |
| `className`     | `string`                       | `undefined`  | Additional CSS classes                        |
| `onView`        | `(item, index, tabId) => void` | `undefined`  | Callback when FAQ item is viewed              |
| `onTabChange`   | `(tabId) => void`              | `undefined`  | Callback when tab is changed                  |

### TabbedFAQTab

| Prop    | Type              | Description                     |
| ------- | ----------------- | ------------------------------- |
| `iid`   | `string`          | Internal identifier             |
| `text`  | `string`          | Tab label text                  |
| `key`   | `string`          | Unique key for the tab          |
| `icon`  | `string`          | Optional icon class name        |
| `id`    | `string`          | Tab identifier                  |
| `items` | `TabbedFAQItem[]` | Array of FAQ items for this tab |

### TabbedFAQItem

| Prop               | Type     | Description                              |
| ------------------ | -------- | ---------------------------------------- |
| `id`               | `string` | Unique identifier                        |
| `title`            | `string` | FAQ question/title                       |
| `description`      | `string` | HTML string for the answer               |
| `subTitle`         | `string` | Optional subtitle                        |
| `tag`              | `string` | Optional tag                             |
| `leadingIcon`      | `string` | Optional icon class name                 |
| `leadingIconColor` | `string` | Optional icon color (hex, rgb, or named) |

### Configuration

| Prop                 | Type                | Description                         |
| -------------------- | ------------------- | ----------------------------------- |
| `theme`              | `"light" \| "dark"` | Color theme                         |
| `gap`                | `number`            | Gap between accordion items (in px) |
| `backgroundColor`    | `string`            | Custom background color             |
| `openFirstByDefault` | `boolean`           | Open first FAQ item by default      |

## Examples

See [Storybook](./src/tabbed-faq.stories.tsx) for more examples.

## Testing

The component includes comprehensive test coverage. Run tests with:

```bash
npm test
```

## License

MIT
