# @cspl/dynamic-tabbed-card-slider

A dynamic tabbed card slider component for Turbo UI that supports multiple card types including Car, Showroom, Video, Testimonial, and Blog cards.

## Installation

```bash
npm install @cspl/dynamic-tabbed-card-slider
```

## Usage

```tsx
import DynamicTabbedCardSlider from "@cspl/dynamic-tabbed-card-slider";
import { CardTypeEnum } from "@cspl/dynamic-tabbed-card-slider";

const tabs = [
  { id: "featured", key: "featured", name: "Featured", label: "Featured Cars" },
  { id: "luxury", key: "luxury", name: "Luxury", label: "Luxury Cars" },
];

const items = {
  featured: [
    // ... car items
  ],
  luxury: [
    // ... car items
  ],
};

<DynamicTabbedCardSlider
  type={CardTypeEnum.Car}
  tabs={tabs}
  items={items}
  configuration={{
    theme: "light",
    cardsPerView: 1.2,
    gap: 12,
  }}
/>;
```

## Props

### Main Props

- `type`: Card type (Car, Showroom, Video, Testimonial, Blog)
- `tabs`: Array of tab configurations
- `items`: Object with keys matching tab keys
- `widgetHeader`: Header configuration
- `cta`: Call-to-action button configuration
- `configuration`: Slider configuration options
- `ImageLoader`: Custom image loader component

### Event Handlers

- `onItemClick`: Called when a card is clicked
- `onChipClick`: Called when a tab is clicked
- `onPrimaryCtaClick`: Called when CTA button is clicked
- `onView`: Called when a card comes into view

## Card Types

- **Car**: Display car listings with details
- **Showroom**: Display showroom locations
- **Video**: Display video cards with fullscreen player
- **Testimonial**: Display customer testimonials
- **Blog**: Display blog post cards

## Configuration Options

```tsx
{
  theme?: 'light' | 'dark' | string;
  backgroundColor?: string;
  cardsPerView?: number;
  gap?: number;
  addExtraPadding?: boolean;
  aspectRatioValue?: string;
  widthRatio?: number;
}
```

## License

MIT
