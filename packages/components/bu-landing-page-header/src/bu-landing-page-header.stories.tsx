// Dark theme example
const Modes = {
  Light: "light",
  Dark: "dark",
};
export const DarkTheme: Story = {
  args: {
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/10/15/260d7e1b-3b42-455a-9f99-b7e857597b50Msite%20Background.png",
      type: "image",
      alt: "Dark Theme Example",
      fallbackUrl: "",
      id: "dark-theme",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/dark-example" },
      ga: { event: "banner_click", category: "theming" },
    },
    configuration: {
      aspectRatio: 0.6667,
      aspectRatioValue: "3/2",
      theme: Modes.Dark,
    },
    title: {
      text: "Dark theme banner overlay title preview",
    },
    trustMarker: {
      properties: {
        leftIcon: "people-filled",
      },
      text: "Trusted by millions",
    },
    cta: {
      text: "Shop now",
      variant: "translucent",
      size: "xsmall",
    },
  },
};
import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import BuLandingPageHeader from "./index";

const meta: Meta<typeof BuLandingPageHeader> = {
  title: "Components/BuLandingPageHeader",
  component: BuLandingPageHeader,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A full-bleed header banner that mirrors FullBleedBanner's props for media, redirection and aspect ratio.",
      },
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: 360 }} className="h-full mx-auto">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    media: {
      control: { type: "object" },
      description: "Media object containing URL, type, alt text, and fallback",
    },
    redirection: {
      control: { type: "object" },
      description: "Redirection configuration for when banner is clicked",
    },
    configuration: {
      control: { type: "object" },
      description: "Configuration including aspect ratio settings",
    },
    title: {
      control: { type: "object" },
      description: "Overlay title text content",
    },
    pointers: {
      control: { type: "object" },
      description:
        "Array of pointers (text, optional properties: leftIcon, color) displayed between title and trust marker",
    },
    trustMarker: {
      control: { type: "object" },
      description: "Overlay trust maker text and optional left icon class",
    },
    cta: {
      control: { type: "object" },
      description: "CTA configuration (text, variant, size)",
    },
    onClick: {
      action: "clicked",
      description: "Callback when the banner is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Card: 360x240px, Ratio: 3:2
export const Ratio3_2: Story = {
  args: {
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/10/15/260d7e1b-3b42-455a-9f99-b7e857597b50Msite%20Background.png",
      type: "image",
      alt: "Card 360x240px, Ratio 3:2",
      fallbackUrl: "",
      id: "ratio-3-2",
    },
    redirection: {
      action: "BOTTOM_SHEET",
      data: { url: "/forest-details" },
      ga: { event: "banner_click", category: "nature" },
    },
    configuration: {
      aspectRatio: 0.6667,
      aspectRatioValue: "3/2",
      theme: Modes.Light,
    },
    title: {
      text: "Experience a seamless journey to your dream car. Quality assured, affordable and hassle-free.",
    },
    trustMarker: {
      properties: {
        leftIcon: "people-filled",
      },
      text: "200+ branches nationwide",
    },
    onClick: (event, media) => {
      console.log("Header clicked:", {
        media: media.id,
        eventType: event.type,
      });
    },
  },
};

// NEW: Title + Subheading Points + Trust Marker
export const WithSubheadingAndTrustMarker: Story = {
  args: {
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/10/15/260d7e1b-3b42-455a-9f99-b7e857597b50Msite%20Background.png",
      type: "image",
      alt: "With Subheading and Trust Marker",
      fallbackUrl: "",
      id: "subheading-trust",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/trust" },
      ga: { event: "banner_click", category: "trust" },
    },
    configuration: {
      aspectRatio: 0.6667,
      aspectRatioValue: "3/2",
      theme: Modes.Light,
    },
    title: {
      text: "Sell your car at the BEST PRICE!",
    },
    pointers: [
      {
        text: "Same day pick-up and sale",
        properties: {
          leftIcon: "circle-check-filled",
          color: "#FFFFFF",
        },
      },
      {
        text: "Free RC transfer",
        properties: {
          leftIcon: "circle-check-filled",
          color: "#FFFFFF",
        },
      },
    ],
    trustMarker: {
      properties: {
        leftIcon: "shield-check-line",
        color: "#FFFFFF",
      },
      text: "India's no.1 selling platform",
    },
    onClick: (event, media) => {
      console.log("Header clicked:", {
        media: media.id,
        eventType: event.type,
      });
    },
  },
};

// Center-aligned with image, title, and two pointers (no CTA)
export const CenterAlignedWithPointers: Story = {
  args: {
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2026/03/19/f78dd8f8-0354-40af-bf01-da156c29da14challan_page_banner.png",
      type: "image",
      alt: "Challan Page Banner",
      fallbackUrl: "",
      id: "challan-page-banner",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/challan" },
      ga: { event: "banner_click", category: "challan" },
    },
    configuration: {
      aspectRatio: 0.6667,
      aspectRatioValue: "3/2",
      theme: Modes.Dark,
      textAlignment: "center",
    },
    title: {
      text: "Check & Pay Traffic Challans Instantly",
    },
    pointers: [
      {
        text: "Real-time challan status updates",
        properties: { leftIcon: "circle-check-filled", color: "#FFFFFF" },
      },
      {
        text: "Pay securely in just a few clicks",
        properties: { leftIcon: "circle-check-filled", color: "#FFFFFF" },
      },
    ],
  },
};

// Center-aligned variant (textAlignment: "center")
export const CenterAligned: Story = {
  args: {
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/10/15/260d7e1b-3b42-455a-9f99-b7e857597b50Msite%20Background.png",
      type: "image",
      alt: "Center Aligned Banner",
      fallbackUrl: "",
      id: "center-aligned",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/center" },
      ga: { event: "banner_click", category: "center" },
    },
    configuration: {
      aspectRatio: 0.6667,
      aspectRatioValue: "3/2",
      theme: Modes.Dark,
      textAlignment: "center",
    },
    title: {
      text: "Title T1 21px semibold could be 3 lines long",
    },
    pointers: [
      {
        text: "Same day pick-up and sale",
        properties: { leftIcon: "circle-check-filled", color: "#FFFFFF" },
      },
      {
        text: "Free RC transfer",
        properties: { leftIcon: "circle-check-filled", color: "#FFFFFF" },
      },
    ],
    cta: {
      text: "View sample report",
      variant: "translucent",
      size: "xsmall",
    },
  },
};

// NEW: Title + Subheading Points + CTA
export const WithSubheadingAndCTA: Story = {
  args: {
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/10/15/260d7e1b-3b42-455a-9f99-b7e857597b50Msite%20Background.png",
      type: "image",
      alt: "With Subheading and CTA",
      fallbackUrl: "",
      id: "subheading-cta",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/shop" },
      ga: { event: "banner_click", category: "cta" },
    },
    configuration: {
      aspectRatio: 0.6667,
      aspectRatioValue: "3/2",
      theme: Modes.Light,
    },
    title: {
      text: "India's #1 vehicle history report",
    },
    pointers: [
      {
        text: "Accidental history",
        properties: {
          leftIcon: "circle-check-filled",
          color: "#FFFFFF",
        },
      },
      {
        text: "Loan, legal, and theft check",
        properties: {
          leftIcon: "circle-check-filled",
          color: "#FFFFFF",
        },
      },
    ],
    cta: {
      text: "View sample report",
      variant: "translucent",
      size: "xsmall",
    },
    onClick: (event, media) => {
      console.log("Header clicked:", {
        media: media.id,
        eventType: event.type,
      });
    },
  },
};
