# @cspl/tooltip

A flexible and accessible tooltip component for displaying contextual information on hover or focus.

## Installation

```bash
npm install @cspl/tooltip
```

## Usage

```tsx
import Tooltip from "@cspl/tooltip";

function MyComponent() {
  return (
    <Tooltip content="This is a tooltip" placement="top">
      <button>Hover me</button>
    </Tooltip>
  );
}
```

## Props

| Prop               | Type                                                                                                                                                                                                 | Default        | Description                                         |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- | --------------------------------------------------- |
| `content`          | `string \| React.ReactNode`                                                                                                                                                                          | -              | **Required.** The content to display in the tooltip |
| `children`         | `React.ReactElement`                                                                                                                                                                                 | -              | **Required.** The element that triggers the tooltip |
| `placement`        | `'top-center' \| 'top-left' \| 'top-right' \| 'bottom-center' \| 'bottom-left' \| 'bottom-right' \| 'left-center' \| 'left-top' \| 'left-bottom' \| 'right-center' \| 'right-top' \| 'right-bottom'` | `'top-center'` | Placement of the tooltip relative to trigger        |
| `variant`          | `'dark' \| 'light'`                                                                                                                                                                                  | `'dark'`       | Visual variant of the tooltip                       |
| `disabled`         | `boolean`                                                                                                                                                                                            | `false`        | Whether the tooltip is disabled                     |
| `showDelay`        | `number`                                                                                                                                                                                             | `200`          | Delay before showing tooltip (ms)                   |
| `hideDelay`        | `number`                                                                                                                                                                                             | `0`            | Delay before hiding tooltip (ms)                    |
| `className`        | `string`                                                                                                                                                                                             | -              | Additional className for the tooltip container      |
| `triggerClassName` | `string`                                                                                                                                                                                             | -              | Additional className for the trigger wrapper        |
| `showArrow`        | `boolean`                                                                                                                                                                                            | `true`         | Whether to show arrow/pointer                       |
| `offset`           | `number`                                                                                                                                                                                             | `8`            | Offset from trigger in pixels                       |
| `zIndex`           | `number`                                                                                                                                                                                             | `9999`         | Custom z-index                                      |

## Examples

### Basic Tooltip

```tsx
<Tooltip content="Save your changes">
  <button>Save</button>
</Tooltip>
```

### Different Placements

The tooltip supports 12 different placement options for precise positioning:

#### Top Placements

```tsx
<Tooltip content="Top Left" placement="top-left">
  <button>Hover me</button>
</Tooltip>

<Tooltip content="Top Center" placement="top-center">
  <button>Hover me</button>
</Tooltip>

<Tooltip content="Top Right" placement="top-right">
  <button>Hover me</button>
</Tooltip>
```

#### Bottom Placements

```tsx
<Tooltip content="Bottom Left" placement="bottom-left">
  <button>Hover me</button>
</Tooltip>

<Tooltip content="Bottom Center" placement="bottom-center">
  <button>Hover me</button>
</Tooltip>

<Tooltip content="Bottom Right" placement="bottom-right">
  <button>Hover me</button>
</Tooltip>
```

#### Left Placements

```tsx
<Tooltip content="Left Top" placement="left-top">
  <button>Hover me</button>
</Tooltip>

<Tooltip content="Left Center" placement="left-center">
  <button>Hover me</button>
</Tooltip>

<Tooltip content="Left Bottom" placement="left-bottom">
  <button>Hover me</button>
</Tooltip>
```

#### Right Placements

```tsx
<Tooltip content="Right Top" placement="right-top">
  <button>Hover me</button>
</Tooltip>

<Tooltip content="Right Center" placement="right-center">
  <button>Hover me</button>
</Tooltip>

<Tooltip content="Right Bottom" placement="right-bottom">
  <button>Hover me</button>
</Tooltip>
```

### Light Variant

```tsx
<Tooltip content="Light tooltip" variant="light">
  <button>Hover me</button>
</Tooltip>
```

### Without Arrow

```tsx
<Tooltip content="No arrow" showArrow={false}>
  <button>Hover me</button>
</Tooltip>
```

### Custom Delays

```tsx
<Tooltip content="Delayed tooltip" showDelay={500} hideDelay={200}>
  <button>Hover me</button>
</Tooltip>
```

### Disabled Tooltip

```tsx
<Tooltip content="Won't show" disabled>
  <button>Hover me</button>
</Tooltip>
```

### On Icon Buttons

```tsx
<Tooltip content="Edit">
  <button>
    <EditIcon />
  </button>
</Tooltip>
```

### With Custom Styling

```tsx
<Tooltip
  content="Custom styled"
  className="custom-tooltip-class"
  triggerClassName="custom-trigger-class"
>
  <button>Hover me</button>
</Tooltip>
```

## Smart Auto-Positioning

The tooltip automatically handles viewport constraints with intelligent fallback positioning:

### How it works:

1. **Primary Placement**: Tries to position tooltip in the requested direction
2. **Automatic Fallback**: If no space, automatically flips to opposite direction:
   - `top-*` → `bottom-*`
   - `bottom-*` → `top-*`
   - `left-*` → `right-*`
   - `right-*` → `left-*`
3. **Constraint Fallback**: If neither fits perfectly, constrains within viewport

### Example Scenarios:

```tsx
// Requested: top-center
// Near top of screen → Automatically shows as bottom-center
<Tooltip content="Auto-positioned" placement="top-center">
  <button>Near top edge</button>
</Tooltip>

// Requested: left-center
// Near left edge → Automatically shows as right-center
<Tooltip content="Auto-positioned" placement="left-center">
  <button>Near left edge</button>
</Tooltip>
```

This ensures tooltips are always visible and readable, regardless of trigger element position!

## Accessibility

The tooltip component follows WCAG accessibility guidelines:

- Uses proper ARIA attributes (`role="tooltip"`, `aria-describedby`, `aria-hidden`)
- Keyboard accessible via focus/blur events
- Works with screen readers
- Respects user motion preferences

## Features

- ✅ **12 placement options** for precise positioning (top-left/center/right, bottom-left/center/right, left-top/center/bottom, right-top/center/bottom)
- ✅ **Smart auto-positioning** - Automatically flips to opposite direction when no space available
- ✅ **Content-based width** - Automatically sizes to fit content
- ✅ **Lightweight** - No portal overhead, simple DOM structure
- ✅ Dark and light variants
- ✅ Optional arrow/pointer
- ✅ Customizable show/hide delays
- ✅ Keyboard accessible
- ✅ Screen reader friendly
- ✅ Fixed positioning with high z-index
- ✅ Viewport boundary detection
- ✅ Preserves child event handlers
- ✅ SSR compatible
- ✅ TypeScript support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
