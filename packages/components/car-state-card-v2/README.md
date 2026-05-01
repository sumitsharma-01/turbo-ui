# @cspl/car-state-card-v2

A React component for displaying car state information with media, badges, details, and action buttons.

## Installation

```bash
npm install @cspl/car-state-card-v2
```

## Usage

```tsx
import CarStateCardV2 from "@cspl/car-state-card-v2";

function App() {
  return (
    <CarStateCardV2
      primaryTitle={{ text: "Your video demo will", color: "#0A172F" }}
      secondaryTitle={{ text: "start at 3pm tomorrow", color: "#368C61" }}
      subTitle={{ text: "We will assign you an expert soon", color: "#62748E" }}
      cornerBadge={{ url: "https://example.com/badge.png" }}
      media={{ url: "https://example.com/car.jpg", type: "image", alt: "Car" }}
      footer={{
        cta: [
          {
            text: "Book now",
            variant: "primary",
            size: "medium",
          },
        ],
      }}
      onCTAClick={(e, cta) => console.log("CTA clicked:", cta)}
    />
  );
}
```

## Features

- **Multiple title types**: Primary, secondary, and subtitle support
- **Media support**: Both image and video types
- **Corner badge**: Display status badges
- **Footer sections**:
  - CTA buttons (single or multiple)
  - Info items with icons
  - OTP display
  - Amount display with payment CTA
- **Custom ImageLoader**: Support for custom image loading components
- **Customizable styling**: Border color and text colors
- **TypeScript**: Full type safety

## Props

See the component's TypeScript definitions for detailed prop types.

## Version

0.1.0 - Initial release forked from car-state-card
