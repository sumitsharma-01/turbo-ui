import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import BookingDetailCard from "./index";

const meta: Meta<typeof BookingDetailCard> = {
  title: "Components/BookingDetailCard",
  component: BookingDetailCard,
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
    data: {
      control: "object",
      description: "Data object containing items and ctas arrays",
    },
    widgetHeader: {
      control: "object",
      description:
        "Optional widget header prop to render LineTitle: { title, subTitle, description, tag, cta }",
    },
    position: {
      control: "number",
      description: "Position of the widget for analytics",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    data: {
      items: [
        {
          media: {
            type: "icon",
            icon: { name: "calendar-outline", color: "#4031E5" },
          },
          title: { text: "Saturday, 25 Feb 2026" },
          subTitle: { text: "10:00 AM - 11:00 AM" },
        },
        {
          media: {
            type: "icon",
            icon: { name: "location-outline", color: "#4031E5" },
          },
          title: { text: "CARS24 Hub, Bangalore" },
          subTitle: { text: "Whitefield Main Road" },
        },
        {
          media: {
            type: "icon",
            icon: { name: "car-outline", color: "#4031E5" },
          },
          title: { text: "Hyundai Creta 2022" },
          subTitle: { text: "SX (O) Diesel" },
        },
      ],
      ctas: [
        { text: "Reschedule", variant: "secondary" },
        { text: "Cancel Booking", variant: "tertiary" },
      ],
    },
  },
};

export const WithWidgetHeader: Story = {
  args: {
    widgetHeader: {
      title: "Booking Details",
      description: "Your upcoming test drive",
    },
    data: {
      items: [
        {
          media: {
            type: "icon",
            icon: { name: "calendar-outline", color: "#4031E5" },
          },
          title: { text: "Saturday, 25 Feb 2026" },
          subTitle: { text: "10:00 AM - 11:00 AM" },
        },
        {
          media: {
            type: "icon",
            icon: { name: "location-outline", color: "#4031E5" },
          },
          title: { text: "CARS24 Hub, Bangalore" },
          subTitle: { text: "Whitefield Main Road" },
        },
      ],
      ctas: [{ text: "View Details", variant: "primary" }],
    },
  },
};

export const WithImageMedia: Story = {
  args: {
    data: {
      items: [
        {
          media: {
            type: "image",
            url: "https://picsum.photos/100",
            alt: "Car image",
          },
          title: { text: "Hyundai Creta 2022" },
          subTitle: { text: "SX (O) Diesel AT" },
        },
        {
          media: {
            type: "icon",
            icon: { name: "calendar-outline", color: "#4031E5" },
          },
          title: { text: "Saturday, 25 Feb 2026" },
          subTitle: { text: "10:00 AM - 11:00 AM" },
        },
      ],
      ctas: [{ text: "Confirm Booking", variant: "primary" }],
    },
  },
};

export const SingleItem: Story = {
  args: {
    data: {
      items: [
        {
          media: {
            type: "icon",
            icon: { name: "check-circle-filled", color: "#16A34A" },
          },
          title: { text: "Booking Confirmed", color: "#16A34A" },
          subTitle: { text: "Your test drive is scheduled" },
        },
      ],
      ctas: [{ text: "View Details", variant: "primary" }],
    },
  },
};

export const WithoutCTA: Story = {
  args: {
    data: {
      items: [
        {
          media: {
            type: "icon",
            icon: { name: "calendar-outline", color: "#4031E5" },
          },
          title: { text: "Saturday, 25 Feb 2026" },
          subTitle: { text: "10:00 AM - 11:00 AM" },
        },
        {
          media: {
            type: "icon",
            icon: { name: "location-outline", color: "#4031E5" },
          },
          title: { text: "CARS24 Hub, Bangalore" },
          subTitle: { text: "Whitefield Main Road" },
        },
      ],
      ctas: [],
    },
  },
};

export const WithDisabledCTA: Story = {
  args: {
    data: {
      items: [
        {
          media: {
            type: "icon",
            icon: { name: "calendar-outline", color: "#4031E5" },
          },
          title: { text: "Saturday, 25 Feb 2026" },
          subTitle: { text: "10:00 AM - 11:00 AM" },
        },
      ],
      ctas: [
        { text: "Reschedule", variant: "secondary", disabled: true },
        { text: "Cancel", variant: "tertiary" },
      ],
    },
  },
};

export const WithCustomColors: Story = {
  args: {
    data: {
      items: [
        {
          media: {
            type: "icon",
            icon: { name: "alert-circle-filled", color: "#DC2626" },
          },
          title: { text: "Action Required", color: "#DC2626" },
          subTitle: { text: "Please complete your booking", color: "#71717A" },
        },
        {
          media: {
            type: "icon",
            icon: { name: "clock-outline", color: "#F59E0B" },
          },
          title: { text: "Expires in 2 hours", color: "#F59E0B" },
          subTitle: { text: "Complete before timeout" },
        },
      ],
      ctas: [{ text: "Complete Now", variant: "primary" }],
    },
  },
};

export const WithoutMedia: Story = {
  args: {
    data: {
      items: [
        {
          title: { text: "Booking ID: #12345678" },
          subTitle: { text: "Created on 20 Feb 2026" },
        },
        {
          title: { text: "Payment Status" },
          subTitle: { text: "Pending" },
        },
      ],
      ctas: [{ text: "Pay Now", variant: "primary" }],
    },
  },
};

export const MultipleCTAs: Story = {
  args: {
    data: {
      items: [
        {
          media: {
            type: "icon",
            icon: { name: "car-outline", color: "#4031E5" },
          },
          title: { text: "Hyundai Creta 2022" },
          subTitle: { text: "Test Drive Scheduled" },
        },
      ],
      ctas: [
        { text: "Reschedule", variant: "secondary" },
        { text: "Cancel", variant: "tertiary" },
        { text: "Get Directions", variant: "primary" },
      ],
    },
  },
};

export const WithTitleFallback: Story = {
  args: {
    data: {
      items: [
        {
          media: {
            type: "icon",
            icon: { name: "info-outline", color: "#4031E5" },
          },
          title: { text: "Information" },
        },
      ],
      ctas: [{ title: "Using title prop as fallback" }],
    },
  },
};
