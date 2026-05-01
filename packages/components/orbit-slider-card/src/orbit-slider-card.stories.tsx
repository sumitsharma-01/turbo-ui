import type { Meta, StoryObj } from "@storybook/react-vite";
import OrbitSliderCard from "./index";

const meta: Meta<typeof OrbitSliderCard> = {
  title: "Components/OrbitSliderCard",
  component: OrbitSliderCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
**OrbitSliderCard Specifications:**

- **Title**: 12px medium font, 8-10 characters max (1 word), should contain primary keyword
- **Caption**: 9px regular font, 18-20 characters max (e.g., "Updated on Date")
- **Tag**: 7-8 characters max, optional
- **Icon**: 18x18px size 
- **Description**: 14px medium font, 10-12 characters max
- **CTA Button**: Small size, 18-20 characters max
        `,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description:
        "Title text (12px medium, 8-10 chars, 1 word with primary keyword)",
    },
    caption: {
      control: { type: "text" },
      description:
        'Caption text (9px regular, 18-20 chars, typically "Updated on Date")',
    },
    description: {
      control: { type: "text" },
      description: "Description text (14px medium, 10-12 chars)",
    },
    tag: {
      control: { type: "object" },
      description: "Tag props (7-8 chars max, optional)",
    },
    cta: {
      control: { type: "object" },
      description: "CTA button (small size, 18-20 chars max)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Core Examples
export const Default: Story = {
  args: {
    title: "BMW X3", // 6 chars - optimal
    caption: "Updated 2 hours ago", // 19 chars - within limit
    tag: { children: "HOT" }, // 3 chars - within limit
    description: "Great deals", // 11 chars - within limit
    cta: { text: "View car details" }, // 17 chars - within limit
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default example with all props within recommended character limits.",
      },
    },
  },
};

export const MaximumLengths: Story = {
  args: {
    title: "Honda City", // 10 chars - maximum
    caption: "Updated 10 hours ago", // 20 chars - maximum
    tag: { children: "FEATURED" }, // 8 chars - maximum
    description: "Amazing cars", // 12 chars - maximum
    cta: { text: "View all car models" }, // 20 chars - maximum
  },
  parameters: {
    docs: {
      description: {
        story: "Example showing maximum character limits for all text fields.",
      },
    },
  },
};

export const MinimalLengths: Story = {
  args: {
    title: "Car", // 3 chars - minimal
    caption: "Updated now", // 11 chars - minimal
    tag: { children: "NEW" }, // 3 chars - minimal
    description: "Best price", // 10 chars - minimal
    cta: { text: "Buy now" }, // 7 chars - minimal
  },
  parameters: {
    docs: {
      description: {
        story: "Example with shorter text content within specifications.",
      },
    },
  },
};
