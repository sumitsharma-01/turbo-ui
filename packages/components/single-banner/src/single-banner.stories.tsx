import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import SingleBanner from "./index";

const meta: Meta<typeof SingleBanner> = {
  title: "Components/SingleBanner",
  component: SingleBanner,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    media: {
      control: { type: "object" },
      description:
        "Media object containing URL, type (image/video), alt text, and fallback",
    },
    redirection: {
      control: { type: "object" },
      description: "Redirection configuration for when banner is clicked",
    },
    configuration: {
      control: { type: "object" },
      description: "Configuration including aspect ratio settings",
    },
    widgetHeader: {
      control: { type: "object" },
      description:
        "Header configuration with title, subtitle, description, tag, and CTA",
    },
    onItemClick: {
      action: "clicked",
      description: "Callback when banner is clicked",
    },
  },
  decorators: [
    (Story) => (
      <div>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample widget header for stories
const sampleWidgetHeader = {
  title: "This is a title (H4) - 28px",
  subTitle: "This is a title (H4) - 28px",
  description: "Description of (B1) 16px",
  tag: "New",
  cta: {
    text: "View all",
    redirection: {
      action: "DEEP_LINK" as const,
      data: { url: "/view-all" },
      ga: { eventAction: "header_cta_click", eventCategory: "banner" },
    },
  },
};

// Base contract for all stories
// const baseContract: BannerContract = {
//   key: "single_banner",
//   type: "STATIC_FULL_BLEED",
//   data: {
//     media: {
//       url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
//       type: "image",
//       alt: "Modern office workspace with natural lighting",
//       fallbackUrl:
//         "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80",
//       id: "banner-1",
//     },
//     redirection: {
//       action: "DEEP_LINK",
//       data: { url: "/workspace-solutions" },
//       ga: { event: "banner_click", category: "marketing" },
//     },
//     configuration: {
//       aspectRatio: 0.5625,
//       aspectRatioValue: "16/9",
//     },
//   },
//   viewGa: {
//     eventAction: "banner_view",
//     eventCategory: "marketing_banners",
//     eventLabel: "workspace_banner",
//   },
// };

export const Ratio2_1: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=720&h=360&q=80",
      type: "image",
      alt: "Wide landscape banner - 2:1 aspect ratio",
      fallbackUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=720&h=360&q=80",
      id: "banner-2-1",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/workspace-solutions" },
      ga: { event: "banner_click", category: "marketing" },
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
  parameters: {
    docs: {
      description: {
        story:
          "Single banner with 2:1 aspect ratio, ideal for wide promotional content with px-3 py-4 padding.",
      },
    },
  },
};

export const Ratio3_2: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1497366412874-3415097a27e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=720&h=480&q=80",
      type: "image",
      alt: "Standard photo banner - 3:2 aspect ratio",
      fallbackUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=720&h=480&q=80",
      id: "banner-3-2",
    },
    redirection: {
      action: "BOTTOM_SHEET",
      data: { content: "product-details" },
      ga: { event: "banner_click", category: "marketing" },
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
  parameters: {
    docs: {
      description: {
        story:
          "Single banner with 3:2 aspect ratio, perfect for photo-style content with comfortable padding.",
      },
    },
  },
};

export const Ratio1_1: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=720&h=720&q=80",
      type: "image",
      alt: "Square banner - 1:1 aspect ratio",
      fallbackUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=720&h=720&q=80",
      id: "banner-1-1",
    },
    redirection: {
      action: "FULL_PAGE_MODAL",
      data: { modalType: "image-viewer" },
      ga: { event: "banner_click", category: "marketing" },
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
  parameters: {
    docs: {
      description: {
        story:
          "Single banner with 1:1 square aspect ratio, great for Instagram-style content with padding.",
      },
    },
  },
};

export const Ratio4_5: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=720&h=900&q=80",
      type: "image",
      alt: "Portrait banner - 4:5 aspect ratio",
      fallbackUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=720&h=900&q=80",
      id: "banner-4-5",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/mobile-content" },
      ga: { event: "banner_click", category: "marketing" },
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
  parameters: {
    docs: {
      description: {
        story:
          "Single banner with 4:5 portrait aspect ratio, suitable for mobile-first vertical content with padding.",
      },
    },
  },
};

// Desktop aspect ratio stories (assuming 1260px desktop width)
// Height 180: 7:1 aspect ratio
export const Ratio7_1Desktop: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1260&h=180&q=80",
      type: "image",
      alt: "Banner with height 180px - 7:1 aspect ratio",
      fallbackUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1260&h=180&q=80",
      id: "banner-ratio-7-1",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/banner-7-1" },
      ga: { event: "banner_click", category: "marketing" },
    },
    configuration: {
      aspectRatio: 180 / 1260, // 0.1429
      aspectRatioValue: "7/1",
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", {
        media: media.id,
      });
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Single banner with 7:1 aspect ratio (height 180px at 1260px width). Ultra-wide banner format ideal for hero sections.",
      },
    },
  },
};

// Height 360: 7:2 aspect ratio (Note: Similar to 2:1 but not identical - 2:1 would be 0.5, this is 0.2857)
export const Ratio7_2Desktop: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1260&h=360&q=80",
      type: "image",
      alt: "Banner with height 360px - 7:2 aspect ratio",
      fallbackUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1260&h=360&q=80",
      id: "banner-ratio-7-2",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/banner-7-2" },
      ga: { event: "banner_click", category: "marketing" },
    },
    configuration: {
      aspectRatio: 360 / 1260, // 0.2857
      aspectRatioValue: "7/2",
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", {
        media: media.id,
      });
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Single banner with 7:2 aspect ratio (height 360px at 1260px width). Note: Similar aspect ratio to 2:1 exists (Ratio2_1), but this uses a different height.",
      },
    },
  },
};

// Height 480: 21:8 aspect ratio (Note: Different from 3:2 ratio which exists as Ratio3_2)
export const Ratio21_8Desktop: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1260&h=480&q=80",
      type: "image",
      alt: "Banner with height 480px - 21:8 aspect ratio",
      fallbackUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1260&h=480&q=80",
      id: "banner-ratio-21-8",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/banner-21-8" },
      ga: { event: "banner_click", category: "marketing" },
    },
    configuration: {
      aspectRatio: 480 / 1260, // 0.3810
      aspectRatioValue: "21/8",
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", {
        media: media.id,
      });
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Single banner with 21:8 aspect ratio (height 480px at 1260px width). Note: A 3:2 aspect ratio exists (Ratio3_2), but this uses a different height.",
      },
    },
  },
};

// Height 540: 7:3 aspect ratio
export const Ratio7_3Desktop: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1260&h=540&q=80",
      type: "image",
      alt: "Banner with height 540px - 7:3 aspect ratio",
      fallbackUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1260&h=540&q=80",
      id: "banner-ratio-7-3",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/banner-7-3" },
      ga: { event: "banner_click", category: "marketing" },
    },
    configuration: {
      aspectRatio: 540 / 1260, // 0.4286
      aspectRatioValue: "7/3",
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", {
        media: media.id,
      });
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Single banner with 7:3 aspect ratio (height 540px at 1260px width). Common desktop banner height format.",
      },
    },
  },
};

export const WithClickHandler: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      type: "image",
      alt: "Modern office workspace with natural lighting",
      fallbackUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80",
      id: "banner-1",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/workspace-solutions" },
      ga: { event: "banner_click", category: "marketing" },
    },
    configuration: {
      aspectRatio: 0.5625,
      aspectRatioValue: "16/9",
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", { media });
      alert(`Banner clicked: ${media.alt}`);
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Single banner with click handler demonstration. Click the banner to see the interaction.",
      },
    },
  },
};

export const DeepLinkAction: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      type: "image",
      alt: "Modern office workspace with natural lighting",
      fallbackUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80",
      id: "banner-deeplink",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/products", section: "featured" },
      ga: { event: "deep_link_click", category: "navigation" },
    },
    configuration: {
      aspectRatio: 0.5625,
      aspectRatioValue: "16/9",
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", {
        media: media.id,
      });
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Single banner configured for deep link navigation with custom data and analytics.",
      },
    },
  },
};

export const BottomSheetAction: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      type: "image",
      alt: "Modern office workspace with natural lighting",
      fallbackUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80",
      id: "banner-bottomsheet",
    },
    redirection: {
      action: "BOTTOM_SHEET",
      data: { content: "product-details", productId: "12345" },
      ga: { event: "bottom_sheet_open", category: "ui_interaction" },
    },
    configuration: {
      aspectRatio: 0.5625,
      aspectRatioValue: "16/9",
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", {
        media: media.id,
      });
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Single banner configured to open a bottom sheet with product details.",
      },
    },
  },
};

export const ModalAction: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      type: "image",
      alt: "Modern office workspace with natural lighting",
      fallbackUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80",
      id: "banner-modal",
    },
    redirection: {
      action: "FULL_PAGE_MODAL",
      data: { modalType: "image-viewer", imageSet: "gallery-1" },
      ga: { event: "modal_open", category: "media_interaction" },
    },
    configuration: {
      aspectRatio: 0.5625,
      aspectRatioValue: "16/9",
    },
    onItemClick: (event, media) => {
      console.log("Banner clicked:", {
        media: media.id,
      });
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Single banner configured to open a full-page modal for image viewing.",
      },
    },
  },
};

export const AllAspectRatios: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold mb-4 px-12">2:1 Landscape</h3>
        <SingleBanner
          media={{
            url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=720&h=360&q=80",
            type: "image",
            alt: "Landscape banner",
            fallbackUrl: "",
            id: "landscape",
          }}
          redirection={{
            action: "DEEP_LINK",
            data: { url: "/landscape" },
            ga: {},
          }}
          configuration={{ aspectRatio: 0.5, aspectRatioValue: "2/1" }}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4 px-12">3:2 Standard</h3>
        <SingleBanner
          media={{
            url: "https://images.unsplash.com/photo-1497366412874-3415097a27e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=720&h=480&q=80",
            type: "image",
            alt: "Standard banner",
            fallbackUrl: "",
            id: "standard",
          }}
          redirection={{
            action: "DEEP_LINK",
            data: { url: "/standard" },
            ga: {},
          }}
          configuration={{ aspectRatio: 0.6667, aspectRatioValue: "3/2" }}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4 px-12">1:1 Square</h3>
        <SingleBanner
          media={{
            url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=720&h=720&q=80",
            type: "image",
            alt: "Square banner",
            fallbackUrl: "",
            id: "square",
          }}
          redirection={{
            action: "DEEP_LINK",
            data: { url: "/square" },
            ga: {},
          }}
          configuration={{ aspectRatio: 1.0, aspectRatioValue: "1/1" }}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4 px-12">4:5 Portrait</h3>
        <SingleBanner
          media={{
            url: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=720&h=900&q=80",
            type: "image",
            alt: "Portrait banner",
            fallbackUrl: "",
            id: "portrait",
          }}
          redirection={{
            action: "DEEP_LINK",
            data: { url: "/portrait" },
            ga: {},
          }}
          configuration={{ aspectRatio: 1.25, aspectRatioValue: "4/5" }}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Overview of all available aspect ratios for the single banner component with consistent padding.",
      },
    },
  },
};

export const WithHeader: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      type: "image",
      alt: "Modern office workspace with natural lighting",
      fallbackUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80",
      id: "banner-with-header",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/workspace-solutions" },
      ga: { event: "banner_click", category: "marketing" },
    },
    configuration: {
      aspectRatio: 0.5625,
      aspectRatioValue: "16/9",
    },
    widgetHeader: {
      title: "This is a title (H4) - 28px",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Single banner with header title. The header appears above the banner with consistent spacing.",
      },
    },
  },
};

export const WithHeaderAndViewAll: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      type: "image",
      alt: "Modern office workspace with natural lighting",
      fallbackUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80",
      id: "banner-header-viewall",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/workspace-solutions" },
      ga: { event: "banner_click", category: "marketing" },
    },
    configuration: {
      aspectRatio: 0.5625,
      aspectRatioValue: "16/9",
    },
    widgetHeader: {
      title: "This is a title (H4) - 28px",
      cta: {
        text: "View all",
        redirection: {
          action: "DEEP_LINK" as const,
          data: { url: "/view-all" },
          ga: { eventAction: "header_cta_click", eventCategory: "banner" },
        },
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Single banner with header title and 'View all' button. The CTA appears on the right side of the header.",
      },
    },
  },
};

export const WithFullHeader: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      type: "image",
      alt: "Modern office workspace with natural lighting",
      fallbackUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80",
      id: "banner-full-header",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/workspace-solutions" },
      ga: { event: "banner_click", category: "marketing" },
    },
    configuration: {
      aspectRatio: 0.5625,
      aspectRatioValue: "16/9",
    },
    widgetHeader: sampleWidgetHeader,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Single banner with complete header including title, subtitle, description, tag, and 'View all' CTA button.",
      },
    },
  },
};

export const WithHeaderSmallVariant: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      type: "image",
      alt: "Modern office workspace with natural lighting",
      fallbackUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80",
      id: "banner-header-small",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/workspace-solutions" },
      ga: { event: "banner_click", category: "marketing" },
    },
    configuration: {
      aspectRatio: 0.5625,
      aspectRatioValue: "16/9",
    },
    widgetHeader: {
      ...sampleWidgetHeader,
      variant: "small",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Single banner with header using small variant. The header text and CTA button use smaller sizing.",
      },
    },
  },
};

export const WithHeaderNoCTA: Story = {
  args: {
    media: {
      url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      type: "image",
      alt: "Modern office workspace with natural lighting",
      fallbackUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80",
      id: "banner-header-no-cta",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/workspace-solutions" },
      ga: { event: "banner_click", category: "marketing" },
    },
    configuration: {
      aspectRatio: 0.5625,
      aspectRatioValue: "16/9",
    },
    widgetHeader: {
      title: "This is a title (H4) - 28px",
      subTitle: "This is a title (H4) - 28px",
      description: "Description of (B1) 16px",
      tag: "New",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Single banner with header including title, subtitle, description, and tag, but without the 'View all' CTA button.",
      },
    },
  },
};

// Video Banner Stories
export const VideoBasic: Story = {
  args: {
    media: {
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      type: "video",
      alt: "Sample video banner",
      fallbackUrl: "",
      id: "video-banner-basic",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/video-content" },
      ga: { event: "video_banner_click", category: "video" },
    },
    configuration: {
      aspectRatio: 0.5625,
      aspectRatioValue: "16/9",
    },
    onItemClick: (event, media) => {
      console.log("=>media", media);
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Single banner with video support. Shows the first frame of the video as preview (no thumbnail required). Uses Big Buck Bunny sample video.",
      },
    },
  },
};

export const VideoWithThumbnail: Story = {
  args: {
    media: {
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      type: "video",
      alt: "Video with custom thumbnail",
      fallbackUrl:
        "https://images.unsplash.com/photo-1536240478700-b869070f9279?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80",
      id: "video-banner-thumbnail",
      thumbnailUrl:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Big_Buck_Bunny_thumbnail_vlc.png/1200px-Big_Buck_Bunny_thumbnail_vlc.png",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/video-content" },
      ga: { event: "video_banner_click", category: "video" },
    },
    configuration: {
      aspectRatio: 0.5625,
      aspectRatioValue: "16/9",
    },
    onItemClick: (event, media) => {
      console.log("=>media", media);
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Video banner with a custom thumbnail image. The thumbnailUrl is used as the video poster instead of the default url.",
      },
    },
  },
};

export const VideoWithHeader: Story = {
  args: {
    media: {
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      type: "video",
      alt: "Video banner with header",
      fallbackUrl:
        "https://images.unsplash.com/photo-1536240478700-b869070f9279?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80",
      id: "video-banner-header",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/video-content" },
      ga: { event: "video_banner_click", category: "video" },
    },
    configuration: {
      aspectRatio: 0.5625,
      aspectRatioValue: "16/9",
    },
    widgetHeader: {
      title: "Featured Video",
      description: "Watch our latest video content",
      cta: {
        text: "View all videos",
        redirection: {
          action: "DEEP_LINK" as const,
          data: { url: "/videos" },
          ga: { eventAction: "header_cta_click", eventCategory: "video" },
        },
      },
    },
    onItemClick: (event, media) => {
      console.log("=>media", media);
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Video banner with a header section including title, description, and CTA. Uses Elephants Dream sample video.",
      },
    },
  },
};

export const VideoRatio2_1: Story = {
  args: {
    media: {
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      type: "video",
      alt: "Wide landscape video - 2:1 aspect ratio",
      fallbackUrl:
        "https://images.unsplash.com/photo-1536240478700-b869070f9279?ixlib=rb-4.0.3&auto=format&fit=crop&w=720&h=360&q=80",
      id: "video-banner-2-1",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/video-content" },
      ga: { event: "video_banner_click", category: "video" },
    },
    configuration: {
      aspectRatio: 0.5,
      aspectRatioValue: "2/1",
    },
    onItemClick: (event, media) => {
      console.log("=>media", media);
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Video banner with 2:1 wide aspect ratio. Ideal for cinematic video content.",
      },
    },
  },
};

export const VideoRatio1_1: Story = {
  args: {
    media: {
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      type: "video",
      alt: "Square video - 1:1 aspect ratio",
      fallbackUrl:
        "https://images.unsplash.com/photo-1536240478700-b869070f9279?ixlib=rb-4.0.3&auto=format&fit=crop&w=720&h=720&q=80",
      id: "video-banner-1-1",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/video-content" },
      ga: { event: "video_banner_click", category: "video" },
    },
    configuration: {
      aspectRatio: 1.0,
      aspectRatioValue: "1/1",
    },
    onItemClick: (event, media) => {
      console.log("=>media", media);
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Video banner with 1:1 square aspect ratio. Perfect for social media style video content.",
      },
    },
  },
};

export const VideoAllAspectRatios: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold mb-4 px-12">
          16:9 Video (Standard)
        </h3>
        <SingleBanner
          media={{
            url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
            type: "video",
            alt: "16:9 Video",
            fallbackUrl: "",
            id: "video-16-9",
          }}
          redirection={{
            action: "DEEP_LINK",
            data: { url: "/video" },
            ga: {},
          }}
          configuration={{ aspectRatio: 0.5625, aspectRatioValue: "16/9" }}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4 px-12">2:1 Video (Wide)</h3>
        <SingleBanner
          media={{
            url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
            type: "video",
            alt: "2:1 Video",
            fallbackUrl: "",
            id: "video-2-1",
          }}
          redirection={{
            action: "DEEP_LINK",
            data: { url: "/video" },
            ga: {},
          }}
          configuration={{ aspectRatio: 0.5, aspectRatioValue: "2/1" }}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4 px-12">1:1 Video (Square)</h3>
        <SingleBanner
          media={{
            url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
            type: "video",
            alt: "1:1 Video",
            fallbackUrl: "",
            id: "video-1-1",
          }}
          redirection={{
            action: "DEEP_LINK",
            data: { url: "/video" },
            ga: {},
          }}
          configuration={{ aspectRatio: 1.0, aspectRatioValue: "1/1" }}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Overview of video banners with different aspect ratios. Videos use poster images and have full playback controls.",
      },
    },
  },
};
