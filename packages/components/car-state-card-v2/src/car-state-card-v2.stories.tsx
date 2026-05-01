import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import CarStateCardV2 from "./index";

const meta: Meta<typeof CarStateCardV2> = {
  title: "Components/CarStateCardV2",
  component: CarStateCardV2,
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
    primaryTitle: { control: "object", description: "{ text, color }" },
    secondaryTitle: { control: "object", description: "{ text, color }" },
    subTitle: { control: "object", description: "{ text, color }" },
    media: {
      control: "object",
      description: "{ url, type?: 'image'|'video', alt }",
    },
    cornerBadge: { control: "object", description: "{ url }" },
    footer: {
      control: "object",
      description:
        "{ text?, otp?, cta?: Array<{ text, variant, size, leadingIcon, trailingIcon }> }",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    primaryTitle: { text: "Your video demo will", color: "#0A172F" },
    secondaryTitle: { text: "start at 3pm  tomorrow", color: "#368C61" },
    subTitle: { text: "We will assign you an expert soon", color: "#62748E" },
    cornerBadge: { url: "https://i.postimg.cc/1Rb8nMD9/Badge.png" },
    media: { url: "https://picsum.photos/480/270", type: "image", alt: "Car" },
    footer: {
      cta: [
        {
          text: "Book now",
          variant: "primary",
          size: "medium",
          leadingIcon: "shield-check-line",
        },
        {
          text: "Details",
          variant: "secondary",
          size: "medium",
          leadingIcon: "settings-gear-filled",
        },
      ],
    },
  },
};

export const WithBadge: Story = {
  args: {
    primaryTitle: { text: "Your video demo will", color: "#0A172F" },
    secondaryTitle: { text: "start at 3pm  tomorrow", color: "#368C61" },
    subTitle: { text: "We will assign you an expert soon", color: "#62748E" },
    cornerBadge: { url: "https://i.postimg.cc/1Rb8nMD9/Badge.png" },
    media: { url: "https://picsum.photos/480/270", type: "image", alt: "Car" },
    footer: {
      cta: [
        {
          text: "Book now",
          variant: "primary",
          size: "medium",
          leadingIcon: "shield-check-line",
        },
        {
          text: "Details",
          variant: "secondary",
          size: "medium",
          leadingIcon: "settings-gear-filled",
        },
      ],
    },
  },
};

export const VideoMedia: Story = {
  args: {
    primaryTitle: { text: "Your video demo will", color: "#0A172F" },
    secondaryTitle: { text: "start at 3pm  tomorrow", color: "#368C61" },
    subTitle: { text: "We will assign you an expert soon", color: "#62748E" },
    cornerBadge: { url: "https://i.postimg.cc/1Rb8nMD9/Badge.png" },
    media: {
      url: "https://www.w3schools.com/html/mov_bbb.mp4",
      type: "video",
      alt: "Car",
    },
    footer: {
      cta: [
        {
          text: "Book now",
          variant: "primary",
          size: "medium",
          leadingIcon: "shield-check-line",
        },
        {
          text: "Details",
          variant: "secondary",
          size: "medium",
          leadingIcon: "settings-gear-filled",
        },
      ],
    },
  },
};

export const WithSingleCTA: Story = {
  args: {
    primaryTitle: { text: "Your video demo will", color: "#0A172F" },
    secondaryTitle: { text: "start at 3pm  tomorrow", color: "#368C61" },
    subTitle: { text: "We will assign you an expert soon", color: "#62748E" },
    cornerBadge: { url: "https://i.postimg.cc/1Rb8nMD9/Badge.png" },
    media: { url: "https://picsum.photos/480/270", type: "image", alt: "Car" },
    footer: {
      cta: [
        {
          text: "Book now",
          variant: "primary",
          size: "medium",
          leadingIcon: "shield-check-line",
        },
      ],
    },
  },
};

export const WithoutFooterCTA: Story = {
  args: {
    primaryTitle: { text: "Your video demo will", color: "#0A172F" },
    secondaryTitle: { text: "start at 3pm  tomorrow", color: "#368C61" },
    subTitle: { text: "We will assign you an expert soon", color: "#62748E" },
    cornerBadge: { url: "https://i.postimg.cc/1Rb8nMD9/Badge.png" },
    media: { url: "https://picsum.photos/480/270", type: "image", alt: "Car" },
  },
};

export const LongTextEllipsis: Story = {
  args: {
    primaryTitle: {
      text: "A very long state label that should ellipsize gracefully in the available space without wrapping to the next line or breaking layout",
    },
    subTitle: {
      text: "Another long subtitle that demonstrates the overflow handling and keeps the layout tidy even with excessive text content",
    },
    media: { url: "https://picsum.photos/480/270", type: "image" },
  },
};

export const WithDisabledCTA: Story = {
  args: {
    primaryTitle: { text: "Your video demo will", color: "#0A172F" },
    secondaryTitle: { text: "start at 3pm tomorrow", color: "#368C61" },
    subTitle: { text: "CTA disabled example", color: "#62748E" },
    media: { url: "https://picsum.photos/480/270", type: "image", alt: "Car" },
    footer: {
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
  },
};

export const WithSingleDisabledCTA: Story = {
  args: {
    primaryTitle: { text: "Your video demo will", color: "#0A172F" },
    secondaryTitle: { text: "start at 3pm tomorrow", color: "#368C61" },
    subTitle: { text: "CTA disabled example", color: "#62748E" },
    media: { url: "https://picsum.photos/480/270", type: "image", alt: "Car" },
    footer: {
      cta: [
        {
          text: "Disabled Action",
          variant: "primary",
          size: "medium",
          disabled: true,
        },
      ],
    },
  },
};

export const WithInfo: Story = {
  args: {
    primaryTitle: { text: "Your video demo will", color: "#0A172F" },
    secondaryTitle: { text: "start at 3pm  tomorrow", color: "#368C61" },
    subTitle: { text: "We will assign you an expert soon", color: "#62748E" },
    cornerBadge: { url: "https://i.postimg.cc/1Rb8nMD9/Badge.png" },
    media: { url: "https://picsum.photos/480/270", type: "image", alt: "Car" },
    footer: {
      info: [
        {
          icon: {
            name: "zap-line",
            color: "#4031E5",
            background: "#F6F5FF",
          },
          title: { text: "4 years", color: "#4031E5" },
          subtitle: { text: "of experience", color: "#0A172F" },
        },
        {
          icon: {
            name: "zap-line",
            color: "#4031E5",
            background: "#F6F5FF",
          },
          title: { text: "4 years", color: "#4031E5" },
          subtitle: { text: "of experience", color: "#0A172F" },
        },
      ],
    },
  },
};

export const WithOtp: Story = {
  args: {
    primaryTitle: { text: "Your video demo will", color: "#0A172F" },
    secondaryTitle: { text: "start at 3pm  tomorrow", color: "#368C61" },
    subTitle: { text: "We will assign you an expert soon", color: "#62748E" },
    cornerBadge: { url: "https://i.postimg.cc/1Rb8nMD9/Badge.png" },
    media: { url: "https://picsum.photos/480/270", type: "image", alt: "Car" },
    footer: {
      otp: {
        value: "1234",
        title: "Pin for this test drive",
        length: 4,
      },
    },
  },
};

export const WithAmount: Story = {
  args: {
    primaryTitle: { text: "Your video demo will", color: "#0A172F" },
    secondaryTitle: { text: "start at 3pm  tomorrow", color: "#368C61" },
    subTitle: { text: "We will assign you an expert soon", color: "#62748E" },
    cornerBadge: { url: "https://i.postimg.cc/1Rb8nMD9/Badge.png" },
    media: { url: "https://picsum.photos/480/270", type: "image", alt: "Car" },
    footer: {
      amount: {
        title: "Total Amount",
        subTitle: "₹5,000",
        cta: {
          text: "Pay token",
          variant: "primary",
          size: "medium",
          disabled: false,
        },
      },
    },
  },
};
