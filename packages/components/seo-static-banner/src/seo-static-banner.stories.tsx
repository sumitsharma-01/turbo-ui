import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import SeoStaticBanner from "./index";

const meta: Meta<typeof SeoStaticBanner> = {
  title: "Components/SeoStaticBanner",
  component: SeoStaticBanner,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    images: {
      control: "object",
      description: "Array of images for carousel mode",
    },
    heading: {
      control: { type: "text" },
      description: "Heading text overlaid on the banner",
    },
    subtitle: {
      control: { type: "text" },
      description: "Subtitle text shown below the heading",
    },
    textAlignment: {
      control: { type: "radio" },
      options: ["left", "center", "right"],
      description: "Overlay text alignment",
    },
    backgroundColor: {
      control: { type: "color" },
      description: "Background color for the banner container",
    },
    aspectRatioValue: {
      control: { type: "text" },
      description: "Aspect ratio for carousel mode (e.g. '60/37', '16/9')",
    },
    onView: {
      action: "onView",
      description: "Fires once per unique slide viewed (carousel mode)",
    },
    onItemClick: {
      action: "onItemClick",
      description: "Fires on tap/click of a carousel slide",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const DEFAULT_LOGO_LINK =
  "https://static-cdn.cars24.com/qa/cms/2026/02/24/92588658-272a-4052-afed-85b766fe765dVI%20TOP%20BANNER.png";

export const Default: Story = {
  args: {
    images: [
      {
        id: "default-slide",
        url: DEFAULT_LOGO_LINK,
        alt: "Default banner",
      },
    ],
    heading: "View Challan Details",
    subtitle: "Enter your Vehicle Number",
    textAlignment: "center",
  },
  render: (args) => (
    <div className="w-[360px]">
      <SeoStaticBanner {...args} />
    </div>
  ),
};

export const CustomText: Story = {
  args: {
    images: [
      {
        id: "custom-slide",
        url: DEFAULT_LOGO_LINK,
        alt: "Custom banner",
      },
    ],
    heading: "Check Service History",
    subtitle: "Enter your Vehicle Number",
    textAlignment: "left",
  },
  render: (args) => (
    <div className="w-[360px]">
      <SeoStaticBanner {...args} />
    </div>
  ),
};

export const FullWidth: Story = {
  args: {
    images: [
      {
        id: "full-width-slide",
        url: DEFAULT_LOGO_LINK,
        alt: "Full width banner",
      },
    ],
    heading: "View Challan Details",
    subtitle: "Enter your Vehicle Number",
    textAlignment: "center",
  },
  render: (args) => (
    <div className="w-full max-w-[600px]">
      <SeoStaticBanner {...args} />
    </div>
  ),
};

export const WithCarousel: Story = {
  args: {
    // Per-slide title/subtitle/text (mirrors CMS mediaItems format).
    // When a slide's title/subtitle is set, it overrides the component-level heading/subtitle.
    // `text` maps from mediaItem.text → renders as a translucent CTA button on that slide.
    // Empty string or undefined falls back to the heading/subtitle props below.
    images: [
      {
        id: "slide-1",
        url: "https://static-cdn.cars24.com/qa/cms/2026/03/02/4bd7951e-3ecc-4725-8a67-ed3f946d89a6Header%20banner%20VI%205%20msite.png",
        alt: "Banner Slide 1",
        title: "Check complete service history report",
        subtitle: "Get verified service history",
        text: "Buy now", // → renders translucent CTA button
        textAlignment: "left",
      },
      {
        id: "slide-2",
        url: "https://static-cdn.cars24.com/qa/cms/2026/03/02/4bd7951e-3ecc-4725-8a67-ed3f946d89a6Header%20banner%20VI%205%20msite.png",
        alt: "Banner Slide 2",
        lazy: true,
        title: "Verify PUC status",
        subtitle: "Ensure certificate validity",
        text: "Verify now", // → renders translucent CTA button
        textAlignment: "left",
      },
      {
        id: "slide-3",
        url: "https://static-cdn.cars24.com/qa/cms/2026/03/02/4bd7951e-3ecc-4725-8a67-ed3f946d89a6Header%20banner%20VI%205%20msite.png",
        alt: "Banner Slide 3",
        lazy: true,
        title: "", // empty → falls back to heading prop
        subtitle: "Enter your Vehicle Number",
        textAlignment: "center",
        // no text → no CTA button on this slide
      },
    ],
    // Top-level fallbacks (used when per-slide title/subtitle is empty)
    heading: "View Challan Details",
    subtitle: "Enter your Vehicle Number",
    textAlignment: "center",
    aspectRatioValue: "15/8",
  },
  render: (args) => (
    <div className="w-[360px]">
      <SeoStaticBanner {...args} />
    </div>
  ),
};

/**
 * Story driven by the real CMS API response (vi_static_banner / SEO_STATIC_FULL_BLEED_BANNER).
 * Images and text are mapped exactly the same way the india-website wrapper does it:
 *   mediaItems[i].id            → images[i].id
 *   mediaItems[i].media.url/alt → images[i].url / alt
 *   mediaItems[i].media.lazy    → images[i].lazy
 *   mediaItems[i].title.text    → images[i].title  (overrides heading when non-empty)
 *   mediaItems[i].subtitle      → images[i].subtitle (overrides subtitle when non-empty)
 *   mediaItems[i].text          → images[i].text   (CTA button label)
 *   title.text                  → heading (top-level fallback)
 *   subtitle                    → subtitle (top-level fallback)
 *   configuration.aspectRatioValue → aspectRatioValue
 */
export const WithCMSPayload: Story = {
  args: {
    images: [
      {
        id: "361fbfd4-d149-43eb-92ba-0623a746e546",
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/26/47f2f1a0-bb9e-404b-ae5f-9c659523e5d5VI%20TOP%20BANNER.png",
        alt: "vi top banner",
        lazy: true,
        title: "Check complete service history report", // mediaItems[0].title.text
        subtitle: "Get verified service history", // mediaItems[0].subtitle
        text: "Buy now", // mediaItems[0].text → CTA button
        textAlignment: "left", // mediaItems[0].textAlignment
      },
      {
        id: "3b829b47-5999-4521-a9fa-14f65da76e20",
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/26/47f2f1a0-bb9e-404b-ae5f-9c659523e5d5VI%20TOP%20BANNER.png",
        alt: "vi top banner",
        lazy: true,
        title: "Verify PUC status", // mediaItems[1].title.text
        subtitle: "Ensure certificate validity", // mediaItems[1].subtitle
        text: "Verify now", // mediaItems[1].text → CTA button
        textAlignment: "left", // mediaItems[1].textAlignment
      },
    ],
    heading: "VIEW CHALLAN DETAILS", // title.text (top-level fallback)
    subtitle: "Enter your Vehicle number", // subtitle (top-level fallback)
    textAlignment: "center", // textAlignment (top-level fallback)
    aspectRatioValue: "15/8", // style override to match new Figma header treatment
  },
  render: (args) => (
    <div className="w-[360px]">
      <SeoStaticBanner {...args} />
    </div>
  ),
};

export const WithCarouselSingleImage: Story = {
  args: {
    images: [
      {
        id: "slide-1",
        url: DEFAULT_LOGO_LINK,
        alt: "Banner Slide",
      },
    ],
    heading: "Single Image — No Dots",
    subtitle: "Enter your Vehicle Number",
  },
  render: (args) => (
    <div className="w-[360px]">
      <SeoStaticBanner {...args} />
    </div>
  ),
};
