# SegmentTabs Component

A lightweight, fully controlled segment control/tabs component. This is a purely presentational UI component - all state management is handled by the parent component.

## Features

- 🎨 Three variants: `light`, `dark`, and `brand`
- 📏 Three sizes: `sm`, `md`, `lg` (rem-based)
- 🎯 Icon support (leading and trailing)
- ♿ Accessibility support
- 🎭 Disabled state support
- 📱 Always full width and responsive
- 🎨 Customizable via className prop
- 🔄 Fully controlled - state managed by parent
- 📦 Built-in EmptyState component for tab content
- 🔵 Brand variant with brand blue active tab and white text

## Installation

```bash
npm install @cspl/segment-tabs
```

## Usage

### Backend-Driven Example with Empty States

If your backend returns tabs with `emptyData` for each tab:

```tsx
import { useState } from "react";
import SegmentTabs, { EmptyState, type SegmentTab } from "@cspl/segment-tabs";

// Example backend data structure
const backendTabs: SegmentTab[] = [
  {
    id: "94dbd659-8ea4-4a19-8b32-2171e9c97c54",
    key: "alerts",
    label: "Alerts",
    emptyData: {
      media: {
        url: "https://example.com/empty-alerts.png",
        aspectRatio: 1,
        type: "IMAGE",
      },
      title: "You're all caught up!",
      description:
        "There are no alerts right now. Check back later for updates.",
    },
  },
  {
    id: "35e65d27-0958-4690-917d-9830c10b5a21",
    key: "appointments",
    label: "Appointments",
    emptyData: {
      media: {
        url: "https://example.com/empty-appointments.png",
        aspectRatio: 1,
        type: "IMAGE",
      },
      title: "No upcoming appointments",
      description: "You don't have any appointments scheduled at the moment.",
    },
  },
];

function MyComponent() {
  const [activeTab, setActiveTab] = useState("alerts");
  const [tabContent, setTabContent] = useState({
    alerts: [],
    appointments: [],
    orders: [],
  });

  // Find the active tab data
  const currentTab = backendTabs.find(
    (tab) => (tab.key || tab.id) === activeTab,
  );

  return (
    <div>
      <SegmentTabs
        tabs={backendTabs}
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="mt-4">
        {/* Show empty state if no content and emptyData is available */}
        {tabContent[activeTab]?.length === 0 && currentTab?.emptyData ? (
          <EmptyState data={currentTab.emptyData} />
        ) : (
          <div>{/* Your actual tab content here */}</div>
        )}
      </div>
    </div>
  );
}
```

### Basic Example (Controlled Component)

```tsx
import { useState } from "react";
import SegmentTabs from "@cspl/segment-tabs";

const tabs = [
  { id: "tab1", label: "Tab 1" },
  { id: "tab2", label: "Tab 2" },
  { id: "tab3", label: "Tab 3" },
];

function MyComponent() {
  const [activeTab, setActiveTab] = useState("tab1");

  return (
    <SegmentTabs
      tabs={tabs}
      activeTabId={activeTab}
      onTabChange={setActiveTab}
    />
  );
}
```

### With Icons

```tsx
const tabsWithIcons = [
  { id: "home", label: "Home", leadingIcon: "home" },
  { id: "profile", label: "Profile", leadingIcon: "user" },
  { id: "settings", label: "Settings", trailingIcon: "gear" },
];

<SegmentTabs
  tabs={tabsWithIcons}
  activeTabId={activeTab}
  onTabChange={setActiveTab}
  variant="light"
  size="md"
/>;
```

### Variants

```tsx
// Light variant (default)
<SegmentTabs tabs={tabs} activeTabId={activeTab} onTabChange={setActiveTab} variant="light" />

// Dark variant
<SegmentTabs tabs={tabs} activeTabId={activeTab} onTabChange={setActiveTab} variant="dark" />

// Brand variant (active tab has brand blue background with white text, no border)
<SegmentTabs tabs={tabs} activeTabId={activeTab} onTabChange={setActiveTab} variant="brand" />
```

### Sizes

All sizes use rem-based units for consistent scaling:

```tsx
// Small (h-9, text-xs/sm)
<SegmentTabs tabs={tabs} activeTabId={activeTab} onTabChange={setActiveTab} size="sm" />

// Medium (h-9, text-sm) - default
<SegmentTabs tabs={tabs} activeTabId={activeTab} onTabChange={setActiveTab} size="md" />

// Large (h-10, text-base)
<SegmentTabs tabs={tabs} activeTabId={activeTab} onTabChange={setActiveTab} size="lg" />
```

### Rounded Variant

Apply fully rounded style (border-radius: 99px) to all elements:

```tsx
// Default (rounded-xl/rounded-2xl based on size)
<SegmentTabs tabs={tabs} activeTabId={activeTab} onTabChange={setActiveTab} />

// Fully rounded (rounded-full)
<SegmentTabs tabs={tabs} activeTabId={activeTab} onTabChange={setActiveTab} rounded={true} />
```

### Full Width

The component is always full width by default.

### With Disabled Tabs

```tsx
const tabsWithDisabled = [
  { id: "tab1", label: "Active" },
  { id: "tab2", label: "Normal" },
  { id: "tab3", label: "Disabled", disabled: true },
];

<SegmentTabs
  tabs={tabsWithDisabled}
  activeTabId={activeTab}
  onTabChange={setActiveTab}
/>;
```

## Props

### SegmentTabsProps

| Prop          | Type                           | Default      | Description                                     |
| ------------- | ------------------------------ | ------------ | ----------------------------------------------- |
| `tabs`        | `SegmentTab[]`                 | **required** | Array of tab objects                            |
| `activeTabId` | `string`                       | **required** | Currently active tab id (controlled)            |
| `onTabChange` | `(tabId: string) => void`      | **required** | Callback when a tab is clicked                  |
| `variant`     | `'light' \| 'dark' \| 'brand'` | `'light'`    | Visual style variant                            |
| `size`        | `'sm' \| 'md' \| 'lg'`         | `'md'`       | Size variant (rem-based)                        |
| `rounded`     | `boolean`                      | `false`      | Apply fully rounded style (border-radius: 99px) |
| `className`   | `string`                       | -            | Additional CSS class                            |

### SegmentTab

| Prop           | Type             | Required | Description                                     |
| -------------- | ---------------- | -------- | ----------------------------------------------- |
| `id`           | `string`         | ✅       | Unique identifier for the tab (can be UUID)     |
| `key`          | `string`         | -        | Alternative key identifier (e.g., "alerts")     |
| `label`        | `string`         | ✅       | Label text to display                           |
| `name`         | `string`         | -        | Optional name field (for backend compatibility) |
| `leadingIcon`  | `string`         | -        | Leading icon as string                          |
| `trailingIcon` | `string`         | -        | Trailing icon as string                         |
| `disabled`     | `boolean`        | -        | Whether the tab is disabled                     |
| `emptyData`    | `EmptyStateData` | -        | Empty state configuration for the tab           |

### EmptyStateProps

| Prop        | Type             | Required | Description                                  |
| ----------- | ---------------- | -------- | -------------------------------------------- |
| `data`      | `EmptyStateData` | ✅       | Empty state data (media, title, description) |
| `className` | `string`         | -        | Additional CSS class for the empty state     |

### EmptyStateData

| Prop          | Type              | Required | Description                         |
| ------------- | ----------------- | -------- | ----------------------------------- |
| `media`       | `EmptyStateMedia` | ✅       | Media configuration for empty state |
| `title`       | `string`          | ✅       | Title/heading for the empty state   |
| `description` | `string`          | ✅       | Description/subheading text         |

### EmptyStateMedia

| Prop          | Type      | Required | Description                               |
| ------------- | --------- | -------- | ----------------------------------------- |
| `url`         | `string`  | ✅       | URL of the image                          |
| `aspectRatio` | `number`  | ✅       | Aspect ratio of the image (e.g., 1, 16/9) |
| `type`        | `"IMAGE"` | ✅       | Type of media (currently only IMAGE)      |

## EmptyState Component

The `EmptyState` component is included to display empty tab content with an image, title, and description.

### Using EmptyState

```tsx
import { EmptyState } from "@cspl/segment-tabs";

const emptyStateData = {
  media: {
    url: "https://example.com/empty-state.png",
    aspectRatio: 1,
    type: "IMAGE" as const,
  },
  title: "You're all caught up!",
  description: "There are no alerts right now. Check back later for updates.",
};

<EmptyState data={emptyStateData} />;
```

### EmptyState with Custom Styling

```tsx
<EmptyState data={emptyStateData} className="bg-gray-50 rounded-lg p-8" />
```

### Conditional Empty State Rendering

```tsx
function TabContent({ items, emptyData }) {
  if (items.length === 0 && emptyData) {
    return <EmptyState data={emptyData} />;
  }

  return (
    <div>
      {items.map((item) => (
        <div key={item.id}>{item.content}</div>
      ))}
    </div>
  );
}
```

## Styling

The component uses Tailwind CSS utility classes with rem-based sizing for consistency. Customize via the `className` prop:

```tsx
<SegmentTabs
  tabs={tabs}
  activeTabId={activeTab}
  onTabChange={setActiveTab}
  className="shadow-lg"
/>
```

## State Management

This is a fully controlled component - you must manage the active tab state in your parent component. The component only handles the UI presentation and click events.

## Accessibility

- Uses semantic `button` elements for tabs
- Proper `disabled` attribute for disabled tabs
- Labels are wrapped in `span` tags for proper text rendering
- Keyboard navigation support (built-in button behavior)

## License

MIT
