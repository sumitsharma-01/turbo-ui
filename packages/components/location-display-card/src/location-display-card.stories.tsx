import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import LocationDisplayCard from "./index";

const meta: Meta<typeof LocationDisplayCard> = {
  title: "Components/LocationDisplayCard",
  component: LocationDisplayCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-[360px]">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "Main title text",
    },
    subtitle: {
      control: { type: "text" },
      description: "Subtitle/address text",
    },
    distanceText: {
      control: { type: "text" },
      description: "Distance information",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "CARS24 Hub, Spaze Platinum Tower, Gurugram",
    subtitle:
      "Basement 3, Spaze Platinum Tower, Sector 47, Gurugram, Haryana 122018",
    distanceText: "4.5 Km from Connaught Place",
    showroomStatus: {
      leftText: "Open",
      rightText: "Closes at 8:00 PM",
      statusColor: "#22c55e",
    },
    primaryCta: {
      text: "Call now",
      leftIcon: "call-outline",
    },
    secondaryCta: {
      text: "Directions",
      leftIcon: "store-filled",
    },
    ratingData: {
      icon: "https://www.google.com/favicon.ico",
      rating: "4.4",
    },
  },
};

export const WithRating: Story = {
  args: {
    title: "CARS24 Hub, Connaught Place",
    subtitle: "Shop No. 12, Connaught Place, New Delhi, Delhi 110001",
    distanceText: "2.1 Km from your location",
    showroomStatus: {
      leftText: "Open",
      rightText: "Closes at 9:00 PM",
      statusColor: "#22c55e",
    },
    primaryCta: {
      text: "Call now",
      leftIcon: "call-outline",
    },
    secondaryCta: {
      text: "Directions",
      leftIcon: "store-filled",
    },
    ratingData: {
      icon: "https://www.google.com/favicon.ico",
      rating: "4.7",
    },
  },
};

export const ClosedStatus: Story = {
  args: {
    title: "CARS24 Service Center, Noida",
    subtitle: "Plot No. 45, Sector 62, Noida, Uttar Pradesh 201301",
    distanceText: "12 Km from your location",
    showroomStatus: {
      leftText: "Closed",
      rightText: "Opens at 10:00 AM",
      statusColor: "#ef4444",
    },
    primaryCta: {
      text: "Call now",
      leftIcon: "call-outline",
    },
    secondaryCta: {
      text: "Directions",
      leftIcon: "store-filled",
    },
    ratingData: {
      icon: "https://www.google.com/favicon.ico",
      rating: "4.2",
    },
  },
};

export const MinimalInfo: Story = {
  args: {
    title: "CARS24 Hub, Bangalore",
    subtitle: "123 Main Street, Koramangala, Bangalore 560034",
    distanceText: "5 Km away",
    primaryCta: {
      text: "Call now",
    },
  },
};

export const WithEventHandlers: Story = {
  args: {
    title: "CARS24 Hub, Mumbai",
    subtitle: "Andheri East, Mumbai, Maharashtra 400069",
    distanceText: "3.2 Km from your location",
    showroomStatus: {
      leftText: "Open",
      rightText: "Closes at 7:00 PM",
      statusColor: "#22c55e",
    },
    primaryCta: {
      text: "Call now",
      leftIcon: "call-outline",
    },
    secondaryCta: {
      text: "Directions",
      leftIcon: "store-filled",
    },
    ratingData: {
      icon: "https://www.google.com/favicon.ico",
      rating: "4.5",
    },
    onPrimaryCtaClick: () => alert("Calling showroom..."),
    onSecondaryCtaClick: () => alert("Opening directions..."),
  },
  parameters: {
    docs: {
      description: {
        story: "Example with click handlers for the CTA buttons.",
      },
    },
  },
};
