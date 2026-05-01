import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import HomepageTopBanner from "./index";
import type { FullBleedBannerProps } from "./index";

type HomepageTopBannerStoryArgs = FullBleedBannerProps & {
  titleColor?: string;
  descriptionColor?: string;
};

const meta: Meta<HomepageTopBannerStoryArgs> = {
  title: "Components/HomepageTopBanner",
  component: HomepageTopBanner,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A full-bleed banner component that displays images with configurable aspect ratios and themes. Perfect for edge-to-edge promotional content.",
      },
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-full h-full">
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
      description:
        "Configuration including aspect ratio settings, background color, and useBackgroundImage toggle",
    },
    bannerProps: {
      control: { type: "object" },
      description: "Banner copy with title, description, and typography",
    },
    titleColor: {
      control: { type: "color" },
      description: "Title color override for bannerProps.titleColor",
    },
    descriptionColor: {
      control: { type: "color" },
      description:
        "Description color override for bannerProps.descriptionColor",
    },
    widgetHeader: {
      control: { type: "object" },
      description: "Widget header with optional text colors",
    },
    onCtaClick: {
      action: "cta-clicked",
      description: "Callback when CTA button is clicked",
    },
    onItemClick: {
      action: "banner-clicked",
      description: "Callback when the banner is clicked",
    },
  },
  render: ({ titleColor, descriptionColor, bannerProps, ...args }) => (
    <HomepageTopBanner
      {...args}
      bannerProps={{
        ...bannerProps,
        ...(titleColor !== undefined ? { titleColor } : {}),
        ...(descriptionColor !== undefined ? { descriptionColor } : {}),
      }}
    />
  ),
};

export default meta;
type Story = StoryObj<typeof meta>;

const LONG_TITLE =
  "This is a placeholder text section for hero This is a placeholder text section for";
const LONG_DESCRIPTION =
  "This is just a placeholder description in this  hero section banner of cars24 Geography˝";
const STORY_PRIMARY_IMAGE =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=360&h=180&fit=crop";
const STORY_FOREST_IMAGE =
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=360&h=240&fit=crop";
const STORY_CITY_IMAGE =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=360&h=360&fit=crop";
const STORY_ARCHITECTURE_IMAGE =
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=360&h=450&fit=crop";
const STORY_BACKGROUND_IMAGE =
  "https://images.unsplash.com/photo-1517022812141-23620dba5c23?w=1200&h=675&fit=crop";

// Base contract for stories
// const baseContract: BannerContract = {
//   key: "static_banner",
//   type: "STATIC_FULL_BLEED",
//   data: {
//     media: {
//       url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=675&fit=crop",
//       type: "image",
//       alt: "Beautiful landscape with mountains and lake",
//       fallbackUrl: "",
//       id: "landscape-1",
//     },
//     redirection: {
//       action: "DEEP_LINK",
//       data: { url: "/landscape-details" },
//       ga: { event: "banner_click", category: "promotional" },
//     },
//     configuration: {
//       aspectRatio: 0.5625,
//       aspectRatioValue: "16/9",
//     },
//   },
//   viewGa: {
//     eventAction: "banner_view",
//     eventCategory: "super_app_sdk_home_page",
//     eventLabel: "hero_banner",
//   },
// };

// Card: 360x180px, Ratio: 2:1
export const Ratio2_1: Story = {
  args: {
    media: {
      url: STORY_PRIMARY_IMAGE,
      type: "image",
      alt: "Card 360x180px, Ratio 2:1",
      fallbackUrl: "",
      id: "ratio-2-1",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/landscape-details" },
      ga: { event: "banner_click", category: "promotional" },
    },
    configuration: {
      aspectRatio: 0.5,
      aspectRatioValue: "2/1",
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", {
        media: media.id,
      });
    },
  },
};

// Card: 360x240px, Ratio: 3:2
export const Ratio3_2: Story = {
  args: {
    media: {
      url: STORY_FOREST_IMAGE,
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
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", {
        media: media.id,
      });
    },
  },
};

// Card: 360x360px, Ratio: 1:1
export const Ratio1_1: Story = {
  args: {
    media: {
      url: STORY_CITY_IMAGE,
      type: "image",
      alt: "Card 360x360px, Ratio 1:1",
      fallbackUrl: "",
      id: "ratio-1-1",
    },
    redirection: {
      action: "FULL_PAGE_MODAL",
      data: { url: "/city-details" },
      ga: { event: "banner_click", category: "urban" },
    },
    configuration: {
      aspectRatio: 1.0,
      aspectRatioValue: "1/1",
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", {
        media: media.id,
      });
    },
  },
};

// Card: 360x450px, Ratio: 4:5
export const Ratio4_5: Story = {
  args: {
    media: {
      url: STORY_ARCHITECTURE_IMAGE,
      type: "image",
      alt: "Card 360x450px, Ratio 4:5",
      fallbackUrl: "",
      id: "ratio-4-5",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/architecture-details" },
      ga: { event: "banner_click", category: "architecture" },
    },
    configuration: {
      aspectRatio: 1.25,
      aspectRatioValue: "4/5",
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", {
        media: media.id,
      });
    },
  },
};

export const SeoCompatibleBanner: Story = {
  args: {
    titleColor: "#0f172a",
    descriptionColor: "#334155",
    media: {
      url: STORY_PRIMARY_IMAGE,
      type: "image",
      alt: "Featured offers with instant benefits",
      fallbackUrl: "",
      id: "seo-banner-1",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/offers" },
      ga: { event: "banner_click", category: "seo-banner" },
    },
    configuration: {
      aspectRatio: 0.5,
      aspectRatioValue: "2/1",
      backgroundColor: "#f3f4f6",
      useBackgroundImage: false,
      theme: "light",
    },
    bannerProps: {
      title: "Best offers for your next car",
      description: "Compare options, unlock value, and book in minutes.",
      typography: "h2",
      descriptionTypography: "p",
      titleColor: "#0f172a",
      descriptionColor: "#334155",
      cta: {
        label: "Explore now",
        leftIcon: "celebrate-party-confetti-filled",
        rightIcon: "arrow-right-filled",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/offers" },
          ga: { event: "cta_click", category: "seo-banner" },
        },
      },
    },
  },
};

export const SplitImageWithBackgroundColor: Story = {
  args: {
    titleColor: "#1e1b4b",
    descriptionColor: "#312e81",
    media: {
      url: STORY_PRIMARY_IMAGE,
      type: "image",
      alt: "Split image banner with background color",
      fallbackUrl: "",
      id: "split-banner-1",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/split-image-offers" },
      ga: { event: "banner_click", category: "split-banner" },
    },
    configuration: {
      aspectRatio: 0.5,
      aspectRatioValue: "2/1",
      backgroundColor: "#eef2ff",
      useBackgroundImage: false,
      theme: "light",
    },
    bannerProps: {
      title: "Split image layout",
      description: "Text in 60% area and image in 40% side panel.",
      typography: "h3",
      descriptionTypography: "h6",
      titleColor: "#1e1b4b",
      descriptionColor: "#312e81",
      cta: {
        label: "View offers",
        leftIcon: "celebrate-party-confetti-filled",
        rightIcon: "arrow-right-filled",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/split-image-offers" },
          ga: {},
        },
      },
    },
  },
};

export const BackgroundImageWithBackgroundColor: Story = {
  args: {
    titleColor: "#111827",
    descriptionColor: "#1f2937",
    media: {
      url: STORY_PRIMARY_IMAGE,
      type: "image",
      alt: "Background image banner",
      fallbackUrl: "",
      id: "background-banner-1",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/background-image-offers" },
      ga: { event: "banner_click", category: "background-banner" },
    },
    configuration: {
      aspectRatio: 0.5,
      aspectRatioValue: "2/1",
      backgroundColor: "#e2e8f0",
      useBackgroundImage: true,
      theme: "dark",
    },
    bannerProps: {
      title: "Background image layout",
      description: "Image becomes the full background with text overlay.",
      typography: "h1",
      descriptionTypography: "p",
      titleColor: "#111827",
      descriptionColor: "#1f2937",
      cta: {
        label: "Shop now",
        leftIcon: "celebrate-party-confetti-filled",
        rightIcon: "arrow-right-filled",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/background-image-offers" },
          ga: {},
        },
      },
    },
  },
};

export const NoSeoBackgroundFallback: Story = {
  args: {
    media: {
      url: STORY_BACKGROUND_IMAGE,
      type: "image",
      alt: "Background image banner",
      fallbackUrl: "",
      id: "background-fallback-1",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/background-fallback" },
      ga: { event: "banner_click", category: "background-banner" },
    },
    configuration: {
      aspectRatio: 0.5,
      aspectRatioValue: "2/1",
      backgroundColor: "#e2e8f0",
      useBackgroundImage: true,
      theme: "dark",
    },
  },
};

export const LongCopySplitLight2_1: Story = {
  args: {
    media: {
      url: STORY_PRIMARY_IMAGE,
      type: "image",
      alt: "Long copy split banner",
      fallbackUrl: "",
      id: "long-copy-split-1",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/long-copy-split" },
      ga: { event: "banner_click", category: "seo-banner" },
    },
    configuration: {
      aspectRatio: 0.5,
      aspectRatioValue: "2/1",
      backgroundColor: "#f8fafc",
      useBackgroundImage: false,
      theme: "light",
    },
    bannerProps: {
      title: LONG_TITLE,
      description: LONG_DESCRIPTION,
      typography: "h2",
      descriptionTypography: "p",
      cta: {
        label: "Explore now",
        leftIcon: "celebrate-party-confetti-filled",
        rightIcon: "arrow-right-filled",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/long-copy-split" },
          ga: {},
        },
      },
    },
  },
};

export const LongCopyBackgroundDark2_1: Story = {
  args: {
    media: {
      url: STORY_PRIMARY_IMAGE,
      type: "image",
      alt: "Long copy background banner",
      fallbackUrl: "",
      id: "long-copy-background-1",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/long-copy-background" },
      ga: { event: "banner_click", category: "seo-banner" },
    },
    configuration: {
      aspectRatio: 0.5,
      aspectRatioValue: "2/1",
      backgroundColor: "#0f172a",
      useBackgroundImage: true,
      theme: "dark",
    },
    bannerProps: {
      title: LONG_TITLE,
      description: LONG_DESCRIPTION,
      typography: "h1",
      descriptionTypography: "h5",
      cta: {
        label: "Shop now",
        leftIcon: "celebrate-party-confetti-filled",
        rightIcon: "arrow-right-filled",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/long-copy-background" },
          ga: {},
        },
      },
    },
  },
};

export const TypographyTagsShowcase2_1: Story = {
  args: {
    media: {
      url: STORY_PRIMARY_IMAGE,
      type: "image",
      alt: "Typography tags showcase banner",
      fallbackUrl: "",
      id: "typography-showcase-1",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/typography-showcase" },
      ga: { event: "banner_click", category: "seo-banner" },
    },
    configuration: {
      aspectRatio: 0.5,
      aspectRatioValue: "2/1",
      backgroundColor: "#f8fafc",
      useBackgroundImage: false,
      theme: "light",
    },
    bannerProps: {
      title: LONG_TITLE,
      description: LONG_DESCRIPTION,
      typography: "h4",
      descriptionTypography: "h6",
      cta: {
        label: "Explore now",
        leftIcon: "celebrate-party-confetti-filled",
        rightIcon: "arrow-right-filled",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/typography-showcase" },
          ga: {},
        },
      },
    },
  },
};
