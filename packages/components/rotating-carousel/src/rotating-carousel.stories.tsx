import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import RotatingCarousel from "./index";
import { Modes } from "../../../../utils/mode";

const meta: Meta<typeof RotatingCarousel> = {
  title: "Components/RotatingCarousel",
  component: RotatingCarousel,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A rotating carousel component with flexible aspect ratios, dark/light theme support, media redirection handling, and customizable CTA buttons with icon support.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    mediaList: {
      control: { type: "object" },
      description:
        "Array of media items with URLs, types, alt text, and redirection data",
    },
    configuration: {
      control: { type: "object" },
      description:
        "Configuration object for aspect ratio, autoplay, theme, and styling",
    },
    cta: {
      control: { type: "object" },
      description:
        "Call-to-action button configuration with text, icons, and redirection",
    },
    widgetHeader: {
      control: { type: "object" },
      description:
        "Header configuration with title, subtitle, description, tag, and CTA",
    },

    slideWidth: {
      control: { type: "text" },
      description: "Width of the carousel (percentage or pixels)",
    },
    onItemClick: {
      action: "itemClicked",
      description: "Callback when a media item is clicked",
    },
    onPrimaryCTAClick: {
      action: "ctaClicked",
      description: "Callback when the CTA button is clicked",
    },
    onView: {
      action: "viewed",
      description: "Callback when a slide is viewed",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

import type { MediaItem, Redirection } from "./index";

// Sample media list for stories
const sampleMediaList: MediaItem[] = [
  {
    id: "13493566-1b6c-4ff3-85d5-f3a26897a19f",
    media: {
      id: "b3ac45e6-0024-4024-9b86-04ec4f0d2a60",
      alt: "Property 1=VHR (1).png",
      url: "https://cdn.cars24.com/qa/vehicles/2025/08/24/Property%201%3DVHR%20%281%29-8b1d30de-1e36-436a-91dc-a4d37b776a6f.png",
      type: "image" as const,
      fallbackUrl:
        "https://cdn.cars24.com/qa/vehicles/2025/08/24/Property%201%3DVHR%20%281%29-8b1d30de-1e36-436a-91dc-a4d37b776a6f.png",
    },
    redirection: {
      data: {
        url: "https://www.cars24.com/car-service-history/",
        appRedirection: "cars24://car-service-history?enc_vrn=ZGwyY2JhMjg4OA==",
      },
      action: "DEEP_LINK" as const,
      ga: {},
    },
  },
  {
    id: "b268a2d5-0c98-47b3-a680-f4556e1c5ad1",
    media: {
      id: "9bf34549-427d-4b39-b790-6f6c72ffc3ec",
      alt: "Property 1=PDI.png",
      url: "https://cdn.cars24.com/qa/vehicles/2025/08/24/Property%201%3DPDI-856c0ec3-27f2-4350-87f6-c6397b315f6c.png",
      type: "image" as const,
      fallbackUrl:
        "https://cdn.cars24.com/qa/vehicles/2025/08/24/Property%201%3DPDI-856c0ec3-27f2-4350-87f6-c6397b315f6c.png",
    },
    redirection: {
      data: {
        url: "https://www.cars24.com/pre-delivery-inspection/",
        appRedirection:
          "cars24://direct-nav?data=eyJzY3JlZW5OYW1lIjoiUGRpTmV3Q2FySG9tZSIsInNjcmVlblByb3BzIjp7fX0=",
      },
      action: "DEEP_LINK" as const,
      ga: {},
    },
  },
  {
    id: "2987ab15-aa5e-46ac-afb9-9f6e01d9e642",
    media: {
      id: "85aec76e-a970-4079-80e4-5737a85e531a",
      alt: "Property 1=Used PDI.png",
      url: "https://cdn.cars24.com/qa/vehicles/2025/08/24/Property%201%3DUsed%20PDI-fdc622bb-1409-40f5-b5e7-de7b36e2471f.png",
      type: "image" as const,
      fallbackUrl:
        "https://cdn.cars24.com/qa/vehicles/2025/08/24/Property%201%3DUsed%20PDI-fdc622bb-1409-40f5-b5e7-de7b36e2471f.png",
    },
    redirection: {
      data: {
        url: "https://www.cars24.com/pre-delivery-inspection/",
        appRedirection:
          "cars24://direct-nav?data=eyJzY3JlZW5OYW1lIjoiUGRpVXNlZENhckhvbWUiLCJzY3JlZW5Qcm9wcyI6e319",
      },
      action: "DEEP_LINK" as const,
      ga: {},
    },
  },
  {
    id: "1f438b1a-34a2-48b5-924e-64e6ff77a2ac",
    media: {
      id: "441116e8-c24f-49a5-aa5b-f898d180dd54",
      alt: "Property 1=Odo.png",
      url: "https://cdn.cars24.com/qa/vehicles/2025/08/24/Property%201%3DOdo-84a8df28-fee7-4702-9c3a-1b71cfa43b1f.png",
      type: "image" as const,
      fallbackUrl:
        "https://cdn.cars24.com/qa/vehicles/2025/08/24/Property%201%3DOdo-84a8df28-fee7-4702-9c3a-1b71cfa43b1f.png",
    },
    redirection: {
      data: {
        url: "https://www.cars24.com/odometer-tampering/",
        appRedirection:
          "http://cars24.com/odometer-tampering/?enableSafeArea=true&customHeader=true&~%7Btoken%7D",
      },
      action: "DEEP_LINK" as const,
      ga: {},
    },
  },
  {
    id: "14fb1046-9d4d-42dd-be58-25c4ecd0526f",
    media: {
      id: "a4d1d979-8eb1-4cd1-a8c2-59fc4b36c508",
      alt: "Property 1=RTO.png",
      url: "https://cdn.cars24.com/qa/vehicles/2025/08/24/Property%201%3DRTO-33316b40-a6c9-4a6c-9f86-56a395c10e09.png",
      type: "image" as const,
      fallbackUrl:
        "https://cdn.cars24.com/qa/vehicles/2025/08/24/Property%201%3DRTO-33316b40-a6c9-4a6c-9f86-56a395c10e09.png",
    },
    redirection: {
      data: {
        url: "https://www.cars24.com/rto-vehicle-registration-details/",
        appRedirection:
          "https://www.cars24.com/rto-vehicle-registration-details/",
      },
      action: "DEEP_LINK" as const,
      ga: {},
    },
  },
];

const sampleRedirection: Redirection = {
  action: "DEEP_LINK" as const,
  data: { url: "/view-all" },
  ga: { eventAction: "cta_click", eventCategory: "carousel" },
};

const sampleCTA = {
  text: "View all",
  size: "medium" as const,
  variant: "primary" as const,
  redirection: sampleRedirection,
};

const sampleWidgetHeader = {
  title: "This is title T1",
  subTitle: "This is title T2",
  description: "This is a description 14px",
  tag: "New",
  cta: {
    text: "View all",
    redirection: {
      action: "DEEP_LINK" as const,
      data: { url: "/header-view-all" },
      ga: { eventAction: "header_cta_click", eventCategory: "carousel" },
    },
  },
};

// Mobile wrapper decorator
const mobileDecorator = (Story: React.ComponentType) => (
  <div className="w-full flex justify-center py-200">
    <div className="w-97.5 overflow-hidden">
      <Story />
    </div>
  </div>
);

export const Default: Story = {
  args: {
    mediaList: sampleMediaList,
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.6341,
      autoPlay: false,
      autoPlayInterval: 3000,
      theme: Modes.Light,
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      disableScaling: false,
    },
    cta: sampleCTA,
    widgetHeader: sampleWidgetHeader,
  },
  decorators: [mobileDecorator],
};

export const Square: Story = {
  args: {
    mediaList: sampleMediaList,
    configuration: {
      aspectRatioValue: "1/1",
      aspectRatio: 1.0,
      autoPlay: false,
      autoPlayInterval: 3000,
      theme: Modes.Light,
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      disableScaling: false,
    },
    cta: { ...sampleCTA, text: "Square View" },
    widgetHeader: {
      ...sampleWidgetHeader,
      title: "Square Carousel",
      subTitle: "Perfect 1:1 Ratio",
    },
  },
  decorators: [mobileDecorator],
};

export const Widescreen: Story = {
  args: {
    mediaList: sampleMediaList,
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.6341,
      autoPlay: false,
      autoPlayInterval: 3000,
      theme: Modes.Light,
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      disableScaling: false,
    },
    cta: { ...sampleCTA, text: "Widescreen View" },
    widgetHeader: {
      ...sampleWidgetHeader,
      title: "Widescreen Gallery",
      subTitle: "Cinema Format",
    },
  },
  decorators: [mobileDecorator],
};

export const Portrait: Story = {
  args: {
    mediaList: sampleMediaList,
    configuration: {
      aspectRatioValue: "3/4",
      aspectRatio: 0.75,
      autoPlay: false,
      autoPlayInterval: 3000,
      theme: Modes.Light,
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      disableScaling: false,
    },
    cta: { ...sampleCTA, text: "Portrait Mode" },
    widgetHeader: {
      ...sampleWidgetHeader,
      title: "Portrait Gallery",
      subTitle: "Vertical Format",
    },
  },
  decorators: [mobileDecorator],
};

export const DarkTheme: Story = {
  args: {
    mediaList: sampleMediaList,
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.6341,
      autoPlay: false,
      autoPlayInterval: 3000,
      theme: Modes.Dark,
      backgroundColor: "#000000",
      addExtraPadding: true,
      disableScaling: false,
    },
    cta: { ...sampleCTA, text: "View all" },
    widgetHeader: {
      ...sampleWidgetHeader,
      title: "Dark Mode Gallery",
      subTitle: "Night Theme",
    },
  },
  decorators: [mobileDecorator],
};

export const AutoPlay: Story = {
  args: {
    mediaList: sampleMediaList,
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.6341,
      autoPlay: true,
      autoPlayInterval: 4000,
      theme: Modes.Light,
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      disableScaling: false,
    },
    cta: { ...sampleCTA, text: "Explore More" },
    widgetHeader: {
      ...sampleWidgetHeader,
      title: "Auto-Playing Gallery",
      subTitle: "Dynamic Slideshow",
    },
  },
  decorators: [mobileDecorator],
};

export const HeaderOnly: Story = {
  args: {
    mediaList: sampleMediaList,
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.6341,
      autoPlay: false,
      autoPlayInterval: 3000,
      theme: Modes.Light,
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      disableScaling: false,
    },
    cta: sampleCTA,
    widgetHeader: {
      ...sampleWidgetHeader,
      title: "Header Only Example",
      subTitle: "No Button Below",
    },
  },
  decorators: [mobileDecorator],
};

export const ButtonOnly: Story = {
  args: {
    mediaList: sampleMediaList,
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.6341,
      autoPlay: false,
      autoPlayInterval: 3000,
      theme: Modes.Light,
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      disableScaling: false,
    },
    cta: { ...sampleCTA, text: "Action Button Only" },
    widgetHeader: sampleWidgetHeader,
  },
  decorators: [mobileDecorator],
};

export const CarouselOnly: Story = {
  args: {
    mediaList: sampleMediaList,
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.6341,
      autoPlay: false,
      autoPlayInterval: 3000,
      theme: Modes.Light,
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      disableScaling: false,
    },
    cta: sampleCTA,
    widgetHeader: sampleWidgetHeader,
  },
  decorators: [mobileDecorator],
};

// New stories showcasing desktop features

export const DesktopView: Story = {
  args: {
    mediaList: sampleMediaList,
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.6341,
      autoPlay: false,
      autoPlayInterval: 3000,
      theme: Modes.Light,
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      showDots: true,
      showArrows: true,
      showEdgeGradients: true,
      disableScaling: true,
    },
    cta: sampleCTA,
    widgetHeader: {
      ...sampleWidgetHeader,
      title: "Desktop View",
      subTitle: "With navigation arrows and dots",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full flex justify-center py-200">
        <div className="w-5xl overflow-hidden">
          <Story />
        </div>
      </div>
    ),
  ],
};

export const DesktopDarkTheme: Story = {
  args: {
    mediaList: sampleMediaList,
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.6341,
      autoPlay: false,
      autoPlayInterval: 3000,
      theme: Modes.Dark,
      backgroundColor: "#1a1a1a",
      addExtraPadding: true,
      showDots: true,
      showArrows: true,
      showEdgeGradients: true,
      disableScaling: true,
    },
    cta: { ...sampleCTA, text: "Explore Gallery" },
    widgetHeader: {
      ...sampleWidgetHeader,
      title: "Dark Desktop View",
      subTitle: "Premium night theme with navigation",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full flex justify-center py-200">
        <div className="w-7xl overflow-hidden">
          <Story />
        </div>
      </div>
    ),
  ],
};

export const WithoutArrows: Story = {
  args: {
    mediaList: sampleMediaList,
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.6341,
      autoPlay: false,
      autoPlayInterval: 3000,
      theme: Modes.Light,
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      showDots: true,
      showArrows: false,
      showEdgeGradients: true,
      disableScaling: false,
    },
    widgetHeader: {
      ...sampleWidgetHeader,
      title: "Dots Only Navigation",
      subTitle: "No arrow buttons",
    },
  },
  decorators: [mobileDecorator],
};

export const WithoutDots: Story = {
  args: {
    mediaList: sampleMediaList,
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.6341,
      autoPlay: false,
      autoPlayInterval: 3000,
      theme: Modes.Light,
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      showDots: false,
      showArrows: true,
      showEdgeGradients: true,
      disableScaling: true,
    },
    widgetHeader: {
      ...sampleWidgetHeader,
      title: "Arrows Only Navigation",
      subTitle: "No pagination dots",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full flex justify-center py-200">
        <div className="w-[50rem] overflow-hidden">
          <Story />
        </div>
      </div>
    ),
  ],
};

export const MinimalUI: Story = {
  args: {
    mediaList: sampleMediaList,
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.6341,
      autoPlay: false,
      autoPlayInterval: 3000,
      theme: Modes.Light,
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      showDots: false,
      showArrows: false,
      showEdgeGradients: false,
      disableScaling: false,
    },
    widgetHeader: {
      ...sampleWidgetHeader,
      title: "Minimal UI",
      subTitle: "Swipe-only navigation",
    },
  },
  decorators: [mobileDecorator],
};
