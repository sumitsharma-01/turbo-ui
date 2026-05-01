# PaymentDetailsCard

A card component for displaying payment breakup/charges and total.

## Installation

```bash
npm install @cspl/payment-details-card
```

## Usage

```tsx
import React from "react";
import PaymentDetailsCard from "@cspl/payment-details-card";

export default function Example() {
  return (
    <PaymentDetailsCard
      heading="Payment Details"
      breakupSection={[
        {
          key: "charges",
          list: [
            { label: "Base price", value: "₹10,000" },
            {
              label: "Convenience fee",
              value: "₹499",
              badge: { text: "waived" },
            },
          ],
        },
        {
          key: "taxes",
          list: [{ label: "GST", value: "₹2,000" }],
        },
      ]}
      breakupTotal={{
        label: "Total",
        value: "₹12,499",
        badge: { text: "Paid", variant: "success", size: "xs" },
      }}
    />
  );
}
```

## Props

Refer to `src/types.ts` for full type definitions.
