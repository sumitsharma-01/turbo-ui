# Rotating Carousel

A modern, responsive carousel component built with React, TypeScript, and CVA (Class Variance Authority). Features smooth animations, drag/swipe support, and extensive customization through variants.

## Features

- 🎠 **Smooth Animations** - Hardware-accelerated transitions with drag support
- 📱 **Touch Support** - Drag gestures on desktop and mobile devices
- 🎯 **CVA Variants** - Size, aspect ratio, rounded corners, and shadows
- ♻️ **Auto-play** - Configurable timing with pause on interaction
- 🎨 **Responsive** - Flexible width and height control with max-width constraints
- ⚡ **Performance** - Optimized rendering with animation conflict prevention

## Installation

```bash
npm install @your-org/rotating-carousel class-variance-authority clsx tailwind-merge
```

## Basic Usage

```tsx
import RotatingCarousel from "@your-org/rotating-carousel";

const images = [
  "https://example.com/image1.jpg",
  "https://example.com/image2.jpg",
  "https://example.com/image3.jpg",
];

function App() {
  return (
    <RotatingCarousel
      images={images}
      autoPlay={true}
      interval={3000}
      size="lg"
      aspectRatio="16/9"
      rounded="lg"
      shadow="md"
    />
  );
}
```

## Props

| Prop          | Type                                               | Default      | Description                                          |
| ------------- | -------------------------------------------------- | ------------ | ---------------------------------------------------- |
| `images`      | `string[]`                                         | **Required** | Array of image URLs                                  |
| `interval`    | `number`                                           | `3000`       | Auto-play interval in milliseconds                   |
| `autoPlay`    | `boolean`                                          | `false`      | Enable/disable auto-play                             |
| `slideWidth`  | `string`                                           | `'75%'`      | Width of the carousel (e.g., '75%', '400px', '50vw') |
| `size`        | `"sm" \| "md" \| "lg" \| "xl" \| "full"`           | `"lg"`       | CVA size variant with max-width constraints          |
| `aspectRatio` | `"16/9" \| "1/1" \| "3/4"`                         | `undefined`  | CVA aspect ratio variant                             |
| `rounded`     | `"none" \| "sm" \| "md" \| "lg" \| "xl" \| "full"` | `undefined`  | CVA rounded corners variant                          |
| `shadow`      | `"none" \| "sm" \| "md" \| "lg" \| "xl"`           | `undefined`  | CVA shadow variant                                   |
| `onChange`    | `(index: number) => void`                          | `() => {}`   | Callback when slide index changes (drag or autoplay) |
| `className`   | `string`                                           | `undefined`  | Additional CSS classes                               |

## CVA Variants

### **Size Options (with max-width constraints):**

- **`"sm"`**: max-width 384px
- **`"md"`**: max-width 448px
- **`"lg"`**: max-width 512px (default)
- **`"xl"`**: max-width 576px
- **`"full"`**: full width, no constraints

### **Aspect Ratio Options:**

- **`"16/9"`**: 16:9 landscape
- **`"1/1"`**: 1:1 square
- **`"3/4"`**: 3:4 portrait

### **Rounded Options:**

- **`"none"`**: No border radius
- **`"sm"`**: Small rounded corners
- **`"md"`**: Medium rounded corners
- **`"lg"`**: Large rounded corners
- **`"xl"`**: Extra large rounded corners
- **`"full"`**: Fully rounded

### **Shadow Options:**

- **`"none"`**: No shadow
- **`"sm"`**: Small shadow
- **`"md"`**: Medium shadow
- **`"lg"`**: Large shadow
- **`"xl"`**: Extra large shadow

## Advanced Usage

### CVA Variant Combinations

```tsx
<RotatingCarousel
  images={images}
  size="xl"
  aspectRatio="1/1"
  rounded="xl"
  shadow="lg"
  slideWidth="50%"
  autoPlay={false}
/>
```

### Event Handlers & Drag Interaction

```tsx
<RotatingCarousel
  images={images}
  onChange={(index) => console.log("Current slide:", index)}
  autoPlay={true}
  interval={5000}
  className="my-custom-carousel"
/>
```

### Responsive Sizing

The component combines CVA size constraints with flexible slideWidth values:

- **slideWidth units**: `"75%"`, `"100%"`, `"50vw"`, `"400px"`, `"20rem"`
- **CVA size constraints**: Automatic max-width based on size variant
- **Percentage support**: Proper parent width context for percentage values

## Examples

### Compact Square Gallery

```tsx
<RotatingCarousel
  images={images}
  size="sm"
  aspectRatio="1/1"
  rounded="md"
  shadow="sm"
  slideWidth="300px"
/>
```

### Hero Carousel

```tsx
<RotatingCarousel
  images={images}
  size="full"
  aspectRatio="16/9"
  rounded="none"
  shadow="xl"
  slideWidth="100%"
  autoPlay={true}
  interval={4000}
/>
```

### Mobile-Optimized Portrait

```tsx
<RotatingCarousel
  images={images}
  size="md"
  aspectRatio="3/4"
  rounded="lg"
  shadow="md"
  slideWidth="90%"
/>
```

## User Interactions

### Drag/Swipe Navigation

- **Desktop**: Click and drag to navigate between slides
- **Mobile**: Touch and swipe gestures
- **Threshold**: 10% drag distance required to trigger slide change
- **Smooth animations**: Hardware-accelerated transitions during drag

### Auto-play Behavior

- **Pauses** automatically during user interaction
- **Resumes** after drag/interaction ends
- **Configurable** interval timing
- **Respectful** of user preferences

### Performance Features

- **Animation throttling**: Prevents conflicting animations
- **RequestAnimationFrame**: Smooth 60fps performance
- **Memory management**: Proper cleanup of timers and event listeners

## Browser Support

- ✅ Modern browsers (Chrome, Firefox, Safari, Edge)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)
- ✅ Touch devices with gesture support
- ✅ CSS aspect-ratio support (fallback via CVA)
- ✅ Pointer events API for optimal touch handling

## Dependencies

- **React** 18+
- **TypeScript** 4.5+
- **Tailwind CSS** 3.0+
- **class-variance-authority** for variant management
- **clsx** & **tailwind-merge** for className handling

## License

MIT
