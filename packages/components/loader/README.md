# @cspl/loader

A customizable loader/spinner component for React applications.

## Installation

```bash
npm install @cspl/loader
```

## Usage

```tsx
import Loader from '@cspl/loader';

// Basic usage
<Loader />

// With size and color
<Loader size="lg" color="primary" />

// With overlay (fullscreen loading)
<Loader overlay={true} size="lg" color="white" />

// Custom overlay background
<Loader
  overlay={true}
  overlayBg="rgba(255, 255, 255, 0.9)"
  color="primary"
/>
```

## Props

| Prop        | Type                             | Default                | Description                                          |
| ----------- | -------------------------------- | ---------------------- | ---------------------------------------------------- |
| `size`      | `"sm" \| "md" \| "lg" \| "xl"`   | `"md"`                 | Size of the loader                                   |
| `color`     | `"primary" \| "white" \| "dark"` | `"primary"`            | Color of the loader                                  |
| `className` | `string`                         | `undefined`            | Custom className for additional styling              |
| `overlay`   | `boolean`                        | `false`                | Whether to show loader in overlay mode               |
| `overlayBg` | `string`                         | `"rgba(0, 0, 0, 0.5)"` | Overlay background color (only when overlay is true) |

## Examples

### Basic Loader

```tsx
<Loader />
```

### Large Loader

```tsx
<Loader size="lg" />
```

### White Loader (for dark backgrounds)

```tsx
<Loader color="white" />
```

### Fullscreen Overlay

```tsx
<Loader overlay={true} size="lg" color="white" />
```

### In-Content Loading

```tsx
<div className="w-full h-[300px] flex items-center justify-center">
  <Loader size="md" />
</div>
```

### Conditional Loading

```tsx
{
  isLoading && <Loader overlay={true} />;
}
```

## Accessibility

The Loader component is fully accessible:

- Uses `role="status"` for screen readers
- Includes `aria-label="Loading"` for context
- Contains visually hidden text "Loading..." for screen readers

## License

MIT
