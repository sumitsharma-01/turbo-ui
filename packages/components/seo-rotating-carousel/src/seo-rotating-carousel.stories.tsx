import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import SeoRotatingCarousel from "./index";
import { Modes } from "../../../../utils/mode";

const meta: Meta<typeof SeoRotatingCarousel> = {
  title: "Components/SeoRotatingCarousel",
  component: SeoRotatingCarousel,
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <div className="w-full flex justify-center py-200">
        <div className="w-97.5 overflow-hidden">
          <Story />
        </div>
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    mediaList: {
      control: { type: "object" },
      description: "Array of media items with URLs, headings, and subtitles",
    },
    configuration: {
      control: { type: "object" },
      description: "Configuration object for autoplay, theme, and sizing",
    },
    cta: {
      control: { type: "object" },
      description: "Call-to-action button configuration",
    },
    widgetHeader: {
      control: { type: "object" },
      description: "Header configuration with title, subtitle, and CTA",
    },
    slideWidth: {
      control: { type: "text" },
      description: "Width of the carousel (percentage or pixels)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleCarouselItems = [
  {
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2026/01/15/fba27ecc-2c2f-491c-b783-6344f51786eaProperty%201%3D1.png",
      alt: "Manufacturing Defects",
      type: "image",
      lazy: true,
    },
    heading: "Manufacturing Defects",
    subHeading: "33% new cars have quality issues",
    contentPosition: "top" as const,
  },
  {
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2026/01/15/fba27ecc-2c2f-491c-b783-6344f51786eaProperty%201%3D1.png",
      alt: "Transit Damage",
      type: "image",
      lazy: true,
    },
    heading: "Transit Damage",
    subHeading: "15% new cars undergo transit damage",
    contentPosition: "top" as const,
  },
  {
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2026/01/15/fba27ecc-2c2f-491c-b783-6344f51786eaProperty%201%3D1.png",
      alt: "Fraudulent Dealers",
      type: "image",
      lazy: true,
    },
    heading: "Fraudulent Dealers",
    subHeading: "25% dealers make false claims",
    contentPosition: "top" as const,
  },
];

const sampleCarouselItemsBottom = [
  {
    media: {
      url: "https://picsum.photos/400/300?4",
      alt: "Summer Collection",
      type: "image",
      lazy: true,
    },
    heading: "Summer Collection",
    subHeading: "Fresh styles for the season",
    contentPosition: "bottom" as const,
  },
  {
    media: {
      url: "https://picsum.photos/400/300?5",
      alt: "Winter Essentials",
      type: "image",
      lazy: true,
    },
    heading: "Winter Essentials",
    subHeading: "Stay warm and stylish",
    contentPosition: "bottom" as const,
  },
  {
    media: {
      url: "https://picsum.photos/400/300?6",
      alt: "Spring Arrivals",
      type: "image",
      lazy: true,
    },
    heading: "Spring Arrivals",
    subHeading: "Bloom into the new season",
    contentPosition: "bottom" as const,
  },
];

export const Default: Story = {
  args: {
    widgetHeader: {
      title: "A new car can still have serious issues",
      subTitle: "Discover Our Best Sellers",
      description: "Browse through our top-rated items",
      tag: "New",
      cta: {
        text: "View All",
        trailingIcon: "chevron-right-outline",
      },
    },
    mediaList: sampleCarouselItems,
    cta: {
      text: "Shop Now",
      variant: "primary",
      redirection: { action: "DEEP_LINK", data: {}, ga: {} },
    },
    configuration: {
      aspectRatioValue: "1/1",
      aspectRatio: "1/1",
      autoPlay: false,
      autoPlayInterval: 3000,
      theme: Modes.Light,
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      disableScaling: false,
      showDots: false,
      showArrows: false,
    },
    slideWidth: "85%",
  },
};

export const ContentOnBottom: Story = {
  args: {
    widgetHeader: {
      title: "Seasonal Collections",
      subTitle: "Trending This Month",
      description: "Check out what's new this season",
      tag: "Trending",
      cta: {
        text: "See More",
        trailingIcon: "chevron-right-outline",
      },
    },
    mediaList: sampleCarouselItemsBottom,
    cta: {
      text: "View All",
      variant: "primary",
      redirection: { action: "DEEP_LINK", data: {}, ga: {} },
    },
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: "16/9",
      autoPlay: false,
      autoPlayInterval: 3000,
      theme: Modes.Light,
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      disableScaling: false,
      showDots: false,
      showArrows: false,
    },
  },
};

export const SquareRatio: Story = {
  args: {
    widgetHeader: {
      title: "Square Layout",
      subTitle: "Perfect 1:1 Ratio",
      description: "Ideal for social media content",
      tag: "Popular",
      cta: {
        text: "View All",
        trailingIcon: "chevron-right-outline",
      },
    },
    mediaList: sampleCarouselItems,
    cta: {
      text: "Explore More",
      variant: "primary",
      redirection: { action: "DEEP_LINK", data: {}, ga: {} },
    },
    configuration: {
      aspectRatioValue: "1/1",
      aspectRatio: "1/1",
      autoPlay: false,
      autoPlayInterval: 3000,
      theme: Modes.Light,
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      disableScaling: false,
      showDots: false,
      showArrows: false,
    },
  },
};

export const DarkMode: Story = {
  args: {
    widgetHeader: {
      title: "Dark Mode Carousel",
      subTitle: "Sleek and Modern Design",
      description: "Enhanced viewing experience",
      tag: "Featured",
      cta: {
        text: "View All",
        trailingIcon: "chevron-right-outline",
      },
    },
    mediaList: sampleCarouselItems,
    cta: {
      text: "Learn More",
      variant: "primary",
      redirection: { action: "DEEP_LINK", data: {}, ga: {} },
    },
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: "16/9",
      autoPlay: false,
      autoPlayInterval: 3000,
      theme: Modes.Dark,
      backgroundColor: "#000000",
      addExtraPadding: false,
      disableScaling: false,
      showDots: false,
      showArrows: false,
    },
  },
};
