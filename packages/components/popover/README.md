# @cspl/popover

A reusable Popover component with configurable header, footer, and content slot for Turbo UI.

## Features

- **Configurable Header**: Title, optional subtitle, and right action (close icon or link button)
- **Content Slot**: Accepts any React children for flexible content
- **Content Height**: Min height 280px (`min-h-70`), max height ~434px (`max-h-108`) with scroll
- **Configurable Footer**: One or two buttons with horizontal/vertical stacking
- **Single Button**: Takes 100% width when only one button is provided
- **Arrow Anchor**: Pointing arrow positioned left, center, or right
- **Position**: Popover can be positioned left, center, or right relative to trigger
- **PopoverTrigger**: Wrapper component for easy trigger handling (like Activity Panel)
- **Click Outside & Escape**: Automatically closes on click outside or Escape key

## Installation

```bash
npm install @cspl/popover
```

## Usage

### With PopoverTrigger (Recommended)

Similar to how the Activity Panel works in rooftop-banner-desktop:

```tsx
import { PopoverTrigger } from "@cspl/popover";
import IconButton from "@cspl/icon-button";

function MyComponent() {
  return (
    <PopoverTrigger
      trigger={
        <IconButton
          icon="bell-outline"
          theme="light"
          size="xl"
          aria-label="Notifications"
        />
      }
      popoverProps={{
        header: {
          title: "My Activity",
          subtitle: "Recent items",
          actionType: "close",
        },
        footer: {
          primaryButton: { text: "View All", onClick: handleViewAll },
          secondaryButton: { text: "Close" },
        },
        anchorPosition: "right",
        position: "right",
      }}
    >
      <YourContentHere />
    </PopoverTrigger>
  );
}
```

### Controlled Popover

For full control over open/close state:

```tsx
import { Popover } from "@cspl/popover";
import IconButton from "@cspl/icon-button";
import { useState, useRef } from "react";

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={buttonRef} className="relative inline-block">
      <IconButton icon="bell-outline" onClick={() => setIsOpen(!isOpen)} />

      <Popover
        isOpen={isOpen}
        header={{
          title: "My Activity",
          subtitle: "Recent items",
          actionType: "close",
          onActionClick: () => setIsOpen(false),
        }}
        footer={{
          primaryButton: { text: "View All", onClick: handleViewAll },
          secondaryButton: { text: "Close", onClick: () => setIsOpen(false) },
        }}
        onClose={() => setIsOpen(false)}
        excludeFromClickOutside={buttonRef}
        anchorPosition="right"
        position="right"
      >
        <YourContentHere />
      </Popover>
    </div>
  );
}
```

### Header Variations

```tsx
// With close button (default)
<Popover
  isOpen={isOpen}
  header={{
    title: "Notifications",
    actionType: "close",
    onActionClick: handleClose,
  }}
>
  ...
</Popover>

// With link button
<Popover
  isOpen={isOpen}
  header={{
    title: "Orders",
    subtitle: "Recent purchases",
    actionType: "link",
    linkText: "See All",
    onActionClick: handleSeeAll,
  }}
>
  ...
</Popover>

// No header
<Popover isOpen={isOpen}>
  <div className="p-4">
    <h4>Custom Header</h4>
    ...
  </div>
</Popover>
```

### Footer Variations

```tsx
// Two buttons (horizontal by default)
footer={{
  primaryButton: { text: "Continue", onClick: handleContinue },
  secondaryButton: { text: "Cancel", onClick: handleCancel },
}}

// Single button (takes 100% width)
footer={{
  primaryButton: { text: "Got it", onClick: handleAcknowledge },
}}

// Vertical button stack
footer={{
  primaryButton: { text: "Accept & Continue" },
  secondaryButton: { text: "Maybe Later" },
  buttonStack: "vertical",
}}
```

### Custom Width

```tsx
// Default width is w-90 (360px)
<Popover isOpen={isOpen} widthClass="w-90">...</Popover>

// Custom wider popover
<Popover isOpen={isOpen} widthClass="w-120">...</Popover>
```

## Content Height

The popover content area has built-in height constraints using Tailwind classes:

- **Minimum height**: `min-h-70` (280px) - ensures consistent appearance even with little content
- **Maximum height**: `max-h-108` (~434px) - content scrolls when exceeding this height

```tsx
// Content will scroll when exceeding max height
<Popover isOpen={isOpen} header={{ title: "All Items" }}>
  <div className="p-3">
    {items.map(item => <ItemCard key={item.id} {...item} />)}
  </div>
</Popover>

// Empty state will maintain minimum height
<Popover isOpen={isOpen} header={{ title: "Activity" }}>
  <div className="flex items-center justify-center h-full">
    <p className="text-slate-500">No recent activity</p>
  </div>
</Popover>
```

## Props

### PopoverTriggerProps

| Prop               | Type                                        | Default  | Description                          |
| ------------------ | ------------------------------------------- | -------- | ------------------------------------ |
| `trigger`          | `ReactNode`                                 | required | Trigger element (button, icon, etc.) |
| `isOpen`           | `boolean`                                   | -        | Controlled open state                |
| `defaultOpen`      | `boolean`                                   | `false`  | Default open state (uncontrolled)    |
| `onOpenChange`     | `(isOpen: boolean) => void`                 | -        | Called when open state changes       |
| `popoverProps`     | `Omit<PopoverProps, 'isOpen' \| 'onClose'>` | -        | Props to pass to Popover             |
| `children`         | `ReactNode`                                 | required | Content to render in popover         |
| `triggerClassName` | `string`                                    | -        | Custom class for trigger wrapper     |

### PopoverProps

| Prop                      | Type                            | Default     | Description                         |
| ------------------------- | ------------------------------- | ----------- | ----------------------------------- |
| `isOpen`                  | `boolean`                       | required    | Whether the popover is open         |
| `children`                | `ReactNode`                     | required    | Content to render                   |
| `header`                  | `PopoverHeaderProps`            | -           | Header configuration                |
| `footer`                  | `PopoverFooterProps`            | -           | Footer configuration                |
| `anchorPosition`          | `'left' \| 'center' \| 'right'` | `'center'`  | Arrow position                      |
| `showAnchor`              | `boolean`                       | `true`      | Whether to show arrow               |
| `position`                | `'left' \| 'center' \| 'right'` | `'right'`   | Popover horizontal position         |
| `widthClass`              | `string`                        | `'w-90'`    | Tailwind width class                |
| `onClose`                 | `() => void`                    | -           | Called when popover should close    |
| `excludeFromClickOutside` | `RefObject<HTMLElement>`        | -           | Ref to exclude from click detection |
| `className`               | `string`                        | -           | Custom class for wrapper            |
| `contentClassName`        | `string`                        | -           | Custom class for content area       |
| `testId`                  | `string`                        | `'popover'` | Test ID for testing                 |

### PopoverHeaderProps

| Prop            | Type                | Default      | Description          |
| --------------- | ------------------- | ------------ | -------------------- |
| `title`         | `string`            | required     | Header title         |
| `subtitle`      | `string`            | -            | Optional subtitle    |
| `actionType`    | `'close' \| 'link'` | `'close'`    | Right action type    |
| `onActionClick` | `() => void`        | -            | Action click handler |
| `linkText`      | `string`            | `'View All'` | Link button text     |
| `className`     | `string`            | -            | Custom class         |

### PopoverFooterProps

| Prop              | Type                         | Default        | Description             |
| ----------------- | ---------------------------- | -------------- | ----------------------- |
| `primaryButton`   | `PopoverButton`              | -              | Primary button config   |
| `secondaryButton` | `PopoverButton`              | -              | Secondary button config |
| `buttonStack`     | `'horizontal' \| 'vertical'` | `'horizontal'` | Button layout           |
| `className`       | `string`                     | -              | Custom class            |

### PopoverButton

| Prop      | Type         | Description   |
| --------- | ------------ | ------------- |
| `text`    | `string`     | Button text   |
| `onClick` | `() => void` | Click handler |
| `testId`  | `string`     | Test ID       |
