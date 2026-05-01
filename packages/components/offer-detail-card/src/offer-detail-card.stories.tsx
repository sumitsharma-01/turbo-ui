import type { Meta, StoryObj } from "@storybook/react-vite";
import OfferDetailCard from "./index";
import React from "react";

const meta: Meta<typeof OfferDetailCard> = {
  title: "Components/OfferDetailCard",
  component: OfferDetailCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    media: {
      description: "Background media image configuration",
    },
    logo: {
      description: "Optional logo image displayed at the top",
    },
    configuration: {
      description: "Configuration object with theme",
    },
    leftIcon: {
      description: "Optional left icon image displayed before title",
    },
    title: {
      description: "Main title text object",
    },
    subtitle: {
      description: "Subtitle text object",
    },
    bodySubtitle: {
      description: "Body subtitle text object",
    },
    amount: {
      description: "Amount text object",
    },
    cta: {
      description: "Call-to-action button configuration",
    },
    onCtaClick: {
      action: "cta clicked",
      description: "CTA button click handler",
    },
    onCardClick: {
      action: "card clicked",
      description: "Card click handler",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "360px" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    media: {
      url: "https://thumbs.dreamstime.com/b/wildflowers-blooming-sunset-nature-scenery-wildflowers-blooming-sunset-nature-scenery-388164189.jpg",
      type: "image",
      alt: "Car offer image",
      fallbackUrl: "",
      id: "1",
    },
    logo: {
      url: "https://fastly-production.24c.in/cars24/seo/static/logo_white.png",
      type: "image",
      alt: "Brand logo",
      fallbackUrl: "",
      id: "2",
    },
    configuration: {
      theme: "dark",
    },
    leftIcon: "sparkle-filled",
    title: { text: "Best Deal" },
    subtitle: { text: "Get the best price on your dream car" },
    bodySubtitle: { text: "Starting from" },
    amount: { text: "₹5,00,000" },
    cta: {
      text: "View Details",
      rightIcon: "arrow-right-filled",
    },
  },
};

export const WithoutLogo: Story = {
  args: {
    media: {
      url: "https://thumbs.dreamstime.com/b/wildflowers-blooming-sunset-nature-scenery-wildflowers-blooming-sunset-nature-scenery-388164189.jpg",
      type: "image",
      alt: "Car offer image",
      fallbackUrl: "",
      id: "3",
    },
    configuration: {
      theme: "dark",
    },
    leftIcon: "circle-check-filled",
    title: { text: "Special Offer" },
    subtitle: { text: "Limited time discount available" },
    bodySubtitle: { text: "Price" },
    amount: { text: "₹8,50,000" },
    cta: {
      text: "Book Now",
      rightIcon: "arrow-right-filled",
    },
  },
};

export const WithLogo: Story = {
  args: {
    media: {
      url: "https://thumbs.dreamstime.com/b/wildflowers-blooming-sunset-nature-scenery-wildflowers-blooming-sunset-nature-scenery-388164189.jpg",
      type: "image",
      alt: "Car offer image",
      fallbackUrl: "",
      id: "4",
    },
    logo: {
      url: "https://fastly-production.24c.in/cars24/seo/static/logo_white.png",
      type: "image",
      alt: "New arrival logo",
      fallbackUrl: "",
      id: "5",
    },
    configuration: {
      theme: "dark",
    },
    leftIcon: "zap-filled",
    title: { text: "Premium Collection" },
    subtitle: { text: "Explore our latest premium cars" },
    bodySubtitle: { text: "Starting at" },
    amount: { text: "₹12,00,000" },
    cta: {
      text: "Explore",
      rightIcon: "arrow-right-filled",
    },
  },
};
