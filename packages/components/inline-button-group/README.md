# Inline Button Group

A lightweight group wrapper for rendering multiple `@cspl/button` instances inline with consistent spacing and alignment.

## Installation

```bash
npm install @cspl/inline-button-group
```

## Usage

```tsx
import InlineButtonGroup from "@cspl/inline-button-group";

<InlineButtonGroup
  buttons={[
    { text: "Primary", variant: "primary", size: "large" },
    { text: "Secondary", variant: "secondary", size: "large" },
  ]}
  onButtonClick={(e, item) => console.log("clicked", item)}
/>;
```

## Props

- buttons: Array of CTA objects compatible with `@cspl/button`
- onButtonClick: Click handler with `(event, ctaItem, index)` signature
- align: 'start' | 'center' | 'end' | 'between' (default: 'start')
- wrap: boolean (default: true)
