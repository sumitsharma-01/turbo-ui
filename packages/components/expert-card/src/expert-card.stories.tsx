import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import ExpertCard from "./index";

const meta: Meta<typeof ExpertCard> = {
  title: "Components/ExpertCard",
  component: ExpertCard,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div style={{ width: "360px" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    title: { control: "object", description: "Title object: { text, color }" },
    subtitle: {
      control: "object",
      description: "Subtitle object: { text, color }",
    },
    leftImage: {
      control: "object",
      description: "Left image: { url, alt }",
    },
    rightImage: {
      control: "object",
      description: "Right image: { url, alt }",
    },
    badge: {
      control: "object",
      description:
        "Badge to render at right slot (can render alongside rightImage): { text, variant, appearance, size, borderRadius }",
    },
    details: {
      control: "object",
      description:
        "Array of detail items: { title, subtitle, leftIcon: { icon } }",
    },
    cta: {
      control: "object",
      description:
        "Array of CTA configs: { text, variant: 'primary'|'secondary'|'tertiary'|'descriptive'|'black'|'translucent'|'white' }",
    },
    borderColor: {
      control: "color",
      description: "Custom border color for the card container",
    },
    widgetHeader: {
      control: "object",
      description:
        "Optional widget header prop to render LineTitle: { title, subTitle, description, tag, cta }",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: { text: "Certified Expert" },
    subtitle: { text: "15+ years experience" },
    leftImage: { url: "https://picsum.photos/200", alt: "Expert" },
    rightImage: { url: "https://picsum.photos/220", alt: "Badge" },

    details: [
      {
        title: { text: "10+ years", color: "#462FF8" },
        subtitle: { text: "of experience", color: "#0A172F" },
        leftIcon: {
          icon: "new-car-filled",
          color: "#4031E5",
          background: "#E3E1FF",
        },
      },
      {
        title: { text: "50+ live demos", color: "#462FF8" },
        subtitle: { text: "delivered till date", color: "#0A172F" },
        leftIcon: {
          icon: "new-car-outline",
          color: "#4031E5",
          background: "#E3E1FF",
        },
      },
    ],

    cta: [
      {
        text: "Book now",
        variant: "primary",
        size: "medium",
        leadingIcon: "steering-wheel-car",
      },
      {
        text: "Call Expert",
        variant: "secondary",
        size: "medium",
        leadingIcon: "call-outline",
      },
    ],

    widgetHeader: {
      description: "Talk to an expert now",
      title: "Need some assistance?",
    },
  },
};

export const WithoutDetails: Story = {
  args: {
    title: { text: "Certified Expert" },
    subtitle: { text: "15+ years experience" },
    leftImage: { url: "https://picsum.photos/200", alt: "Expert" },
    rightImage: { url: "https://picsum.photos/220", alt: "Badge" },
    cta: [
      {
        text: "Book now",
        variant: "primary",
        size: "medium",
        leadingIcon: "steering-wheel-car",
      },
      {
        text: "Call Expert",
        variant: "secondary",
        size: "medium",
        leadingIcon: "call-outline",
      },
    ],
  },
};

export const LeftImageOnly: Story = {
  args: {
    title: { text: "Certified Expert" },
    subtitle: { text: "15+ years experience" },
    leftImage: { url: "https://picsum.photos/200", alt: "Expert" },
    cta: [
      {
        text: "Book now",
        variant: "primary",
        size: "medium",
        leadingIcon: "steering-wheel-car",
      },
      {
        text: "Call Expert",
        variant: "secondary",
        size: "medium",
        leadingIcon: "call-outline",
      },
    ],
  },
};

export const WithSingleCTA: Story = {
  args: {
    title: { text: "Certified Expert" },
    subtitle: { text: "15+ years experience" },
    leftImage: { url: "https://picsum.photos/200", alt: "Expert" },
    rightImage: { url: "https://picsum.photos/220", alt: "Badge" },
    cta: [
      {
        text: "Call Expert",
        variant: "secondary",
        size: "medium",
        leadingIcon: "call-outline",
      },
    ],
  },
};

export const LongTextEllipsis: Story = {
  args: {
    title: {
      text: "A very long professional title that should ellipsize gracefully in the available space without wrapping to the next line or breaking layout",
    },
    subtitle: {
      text: "Another long subtitle that demonstrates the overflow handling and keeps the layout tidy even with excessive text content",
    },
    leftImage: { url: "https://picsum.photos/225" },
  },
};

export const WithDisabledCTA: Story = {
  args: {
    title: { text: "Certified Expert" },
    subtitle: { text: "CTA disabled example" },
    leftImage: { url: "https://picsum.photos/200", alt: "Expert" },
    cta: [
      {
        text: "Disabled Action",
        variant: "primary",
        size: "medium",
        disabled: true,
      },
      {
        text: "Enabled Action",
        variant: "secondary",
        size: "medium",
        disabled: false,
      },
    ],
  },
};

export const WithSingleDisabledCTA: Story = {
  args: {
    title: { text: "Certified Expert" },
    subtitle: { text: "CTA disabled example" },
    leftImage: { url: "https://picsum.photos/200", alt: "Expert" },
    cta: [
      {
        text: "Disabled Action",
        variant: "primary",
        size: "medium",
        disabled: true,
      },
    ],
  },
};

export const WithBadge: Story = {
  args: {
    title: { text: "Certified Expert" },
    subtitle: { text: "Badge on right slot" },
    leftImage: { url: "https://picsum.photos/200", alt: "Expert" },
    badge: {
      text: "Top Rated",
      variant: "success",
      appearance: "stroke",
      size: "xs",
      borderRadius: "curve",
    },
    cta: [
      {
        text: "Book now",
        variant: "primary",
        size: "medium",
        leadingIcon: "steering-wheel-car",
      },
    ],
  },
};

export const WithRightImageAndBadge: Story = {
  args: {
    title: { text: "Certified Expert" },
    subtitle: { text: "Image and badge together" },
    leftImage: { url: "https://picsum.photos/200", alt: "Expert" },
    rightImage: { url: "https://picsum.photos/220", alt: "Badge" },
    badge: {
      text: "Top Rated",
      variant: "success",
      appearance: "fill",
      size: "xs",
      borderRadius: "curve",
    },
  },
};

export const WithWidgetHeader: Story = {
  args: {
    widgetHeader: {
      title: "Top Experts",
      subTitle: "Trusted Professionals",
      description: "Book a demo or get advice from our best experts.",
      tag: "Featured",
      cta: { text: "See all" },
    },
    title: { text: "Certified Expert" },
    subtitle: { text: "15+ years experience" },
    leftImage: { url: "https://picsum.photos/200" },
  },
};

export const WithCustomBorderColor: Story = {
  args: {
    title: { text: "Certified Expert" },
    subtitle: { text: "Custom border color" },
    leftImage: { url: "https://picsum.photos/200" },
    borderColor: "#D946EF",
  },
};
