import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import InlineStory from "./index";
import { Modes } from "../../../../utils/mode";

const meta: Meta<typeof InlineStory> = {
  title: "Components/InlineStory",
  component: InlineStory,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: 360 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample video URLs
const sampleVideos = {
  video1: "https://cdn.pixabay.com/video/2024/01/20/197485-905015019_tiny.mp4",
  video2: "https://cdn.pixabay.com/video/2022/09/03/130108-746386354_tiny.mp4",
  video3: "https://cdn.pixabay.com/video/2020/05/01/37774-414754794_tiny.mp4",
  video4: "https://cdn.pixabay.com/video/2022/07/05/123239-727221568_tiny.mp4",
  video5: "https://cdn.pixabay.com/video/2024/01/20/197484-905015017_tiny.mp4",
};

// Sample items with videos for 3-view desktop layout
const sampleItems = [
  {
    id: "story-1",
    media: {
      id: "media-1",
      alt: "Story 1",
      videoUrl: sampleVideos.video1,
      fallbackUrl:
        "https://static-cdn.cars24.com/qa/cms/2025/08/28/a6ae9672-39d8-4d92-9591-db04445d84c2396x528%20copy.png",
      lazy: true,
      type: "video" as const,
    },
    title: {
      text: "Customer Story",
      properties: { characterLimit: 14, lineLimit: 1 },
    },
    description: {
      text: "Real experiences from real customers",
    },
  },
  {
    id: "story-2",
    media: {
      id: "media-2",
      alt: "Story 2",
      videoUrl: sampleVideos.video2,
      fallbackUrl:
        "https://static-cdn.cars24.com/qa/cms/2025/08/28/9f0c8004-f8da-4af6-a8bd-70211c77c3a6396x528.png",
      lazy: true,
      type: "video" as const,
    },
    title: {
      text: "Success Story",
      properties: { characterLimit: 14, lineLimit: 1 },
    },
    description: {
      text: "Trusted by millions",
    },
  },
  {
    id: "story-3",
    media: {
      id: "media-3",
      alt: "Story 3",
      videoUrl: sampleVideos.video3,
      fallbackUrl:
        "https://static-cdn.cars24.com/qa/cms/2025/08/29/434b9778-a512-4d2c-88b1-1265cf397164Property%201%3D1%20%281%29.png",
      lazy: true,
      type: "video" as const,
    },
    title: {
      text: "Happy Customer",
      properties: { characterLimit: 14, lineLimit: 1 },
    },
    description: {
      text: "Premium service guaranteed",
    },
  },
];

export const Default: Story = {
  args: {
    widgetHeader: {
      title: "Stories",
      description: "Inline Instagram-like stories",
    },
    items: sampleItems,
    configuration: {
      aspectRatioValue: "1/1",
      aspectRatio: 1,
      gap: 16,
      addExtraPadding: true,
      widthRatio: 1,
      cardsPerView: 1,
      theme: Modes.Light,
    },
    playing: true,
    actions: {
      onPrev: (e, data) => console.log("=>onPrev", data),
      onNext: (e, data) => console.log("=>onNext", data),
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full flex justify-center py-400">
        <div className="w-[75rem] overflow-visible">
          <Story />
        </div>
      </div>
    ),
  ],
};

export const Images: Story = {
  args: {
    widgetHeader: {
      title: "Stories (Images)",
      description: "Inline stories with images",
    },
    items: [
      {
        id: "img-1",
        media: {
          id: "img-1",
          alt: "Showroom Banner 1",
          url: "https://static-cdn.cars24.com/qa/cms/2025/08/29/434b9778-a512-4d2c-88b1-1265cf397164Property%201%3D1%20%281%29.png",
          fallbackUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/29/434b9778-a512-4d2c-88b1-1265cf397164Property%201%3D1%20%281%29.png",
          lazy: true,
          type: "image",
        },
        title: { text: "Surjan | Delhi" },
        subTitle: { text: "Got an unbeatable deal at CARS24" },
        description: { text: "Got an unbeatable deal at CARS24" },
      },
      {
        id: "img-2",
        media: {
          id: "img-2",
          alt: "Showroom Banner 2",
          url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/9f0c8004-f8da-4af6-a8bd-70211c77c3a6396x528.png",
          fallbackUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/9f0c8004-f8da-4af6-a8bd-70211c77c3a6396x528.png",
          lazy: true,
          type: "image",
        },
        title: { text: "Amit | Pune" },
        subTitle: { text: "Loved the experience" },
      },
      {
        id: "img-3",
        media: {
          id: "img-3",
          alt: "Showroom Banner 3",
          url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/a6ae9672-39d8-4d92-9591-db04445d84c2396x528%20copy.png",
          fallbackUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/a6ae9672-39d8-4d92-9591-db04445d84c2396x528%20copy.png",
          lazy: true,
          type: "image",
        },
        title: { text: "Priya | Mumbai" },
        subTitle: { text: "Seamless buying experience" },
        description: { text: "Quick and hassle-free process" },
      },
    ],
    configuration: {
      aspectRatioValue: "1/1",
      aspectRatio: 1,
      gap: 16,
      addExtraPadding: true,
      widthRatio: 1,
      cardsPerView: 1,
      theme: Modes.Light,
    },
    playing: true,
  },
  decorators: [
    (Story) => (
      <div className="w-full flex justify-center py-400">
        <div className="w-[75rem] overflow-visible">
          <Story />
        </div>
      </div>
    ),
  ],
};

// Desktop-specific stories decorator
const desktopDecorator = (Story: React.ComponentType) => (
  <div className="w-full flex justify-center py-400">
    <div className="w-[75rem] overflow-visible">
      <Story />
    </div>
  </div>
);

// ============================================
// DESKTOP: 3-VIEW LAYOUT (≤4 items)
// ============================================

// 3 items - uses 3-view layout
const threeItemsData = [
  {
    id: "desktop-story-1",
    media: {
      id: "media-1",
      alt: "Story 1",
      videoUrl: sampleVideos.video1,
      fallbackUrl:
        "https://static-cdn.cars24.com/qa/cms/2025/08/28/a6ae9672-39d8-4d92-9591-db04445d84c2396x528%20copy.png",
      lazy: true,
      type: "video" as const,
    },
    title: { text: "Customer Story 1" },
    description: { text: "Amazing experience with our service" },
  },
  {
    id: "desktop-story-2",
    media: {
      id: "media-2",
      alt: "Story 2",
      videoUrl: sampleVideos.video2,
      fallbackUrl:
        "https://static-cdn.cars24.com/qa/cms/2025/08/28/9f0c8004-f8da-4af6-a8bd-70211c77c3a6396x528.png",
      lazy: true,
      type: "video" as const,
    },
    title: { text: "Customer Story 2" },
    description: { text: "Trusted by millions" },
  },
  {
    id: "desktop-story-3",
    media: {
      id: "media-3",
      alt: "Story 3",
      videoUrl: sampleVideos.video3,
      fallbackUrl:
        "https://static-cdn.cars24.com/qa/cms/2025/08/29/434b9778-a512-4d2c-88b1-1265cf397164Property%201%3D1%20%281%29.png",
      lazy: true,
      type: "video" as const,
    },
    title: { text: "Customer Story 3" },
    description: { text: "Premium quality guaranteed" },
  },
];

export const Desktop3ViewLayout: Story = {
  name: "Desktop - 3 View Layout (3 items)",
  args: {
    widgetHeader: {
      title: "Customer Stories",
      description: "3-view layout with 3 items",
    },
    items: threeItemsData,
    configuration: {
      aspectRatioValue: "1/1",
      aspectRatio: 1,
      gap: 16,
      addExtraPadding: true,
      widthRatio: 1,
      cardsPerView: 1,
      theme: Modes.Light,
    },
    playing: true,
    actions: {
      onItemClick: (item, index) =>
        console.log("=>itemClicked", { item, index }),
      onIndexChange: (index) => console.log("=>indexChanged", index),
    },
  },
  decorators: [desktopDecorator],
};

// 4 items - still uses 3-view layout
const fourItemsData = [
  ...threeItemsData,
  {
    id: "desktop-story-4",
    media: {
      id: "media-4",
      alt: "Story 4",
      videoUrl: sampleVideos.video4,
      fallbackUrl:
        "https://static-cdn.cars24.com/qa/cms/2025/08/28/9f0c8004-f8da-4af6-a8bd-70211c77c3a6396x528.png",
      lazy: true,
      type: "video" as const,
    },
    title: { text: "Customer Story 4" },
    description: { text: "Excellence in every detail" },
  },
];

export const Desktop3ViewLayout4Items: Story = {
  name: "Desktop - 3 View Layout (4 items)",
  args: {
    widgetHeader: {
      title: "Customer Stories",
      description: "3-view layout with 4 items (max for 3-view)",
    },
    items: fourItemsData,
    configuration: {
      aspectRatioValue: "1/1",
      aspectRatio: 1,
      gap: 16,
      addExtraPadding: true,
      widthRatio: 1,
      cardsPerView: 1,
      theme: Modes.Light,
    },
    playing: true,
  },
  decorators: [desktopDecorator],
};

// ============================================
// DESKTOP: 5-VIEW LAYOUT (>4 items)
// ============================================

// 5 items - uses 5-view layout
const fiveItemsData = [
  ...fourItemsData,
  {
    id: "desktop-story-5",
    media: {
      id: "media-5",
      alt: "Story 5",
      videoUrl: sampleVideos.video5,
      fallbackUrl:
        "https://static-cdn.cars24.com/qa/cms/2025/08/29/434b9778-a512-4d2c-88b1-1265cf397164Property%201%3D1%20%281%29.png",
      lazy: true,
      type: "video" as const,
    },
    title: { text: "Customer Story 5" },
    description: { text: "Your satisfaction is our priority" },
  },
];

export const Desktop5ViewLayout: Story = {
  name: "Desktop - 5 View Layout (5 items)",
  args: {
    widgetHeader: {
      title: "Customer Stories",
      description: "5-view layout with 5 items",
    },
    items: fiveItemsData,
    configuration: {
      aspectRatioValue: "1/1",
      aspectRatio: 1,
      gap: 16,
      addExtraPadding: true,
      widthRatio: 1,
      cardsPerView: 1,
      theme: Modes.Light,
    },
    playing: true,
  },
  decorators: [desktopDecorator],
};

// 6 items - uses 5-view layout
const sixItemsData = [
  ...fiveItemsData,
  {
    id: "desktop-story-6",
    media: {
      id: "media-6",
      alt: "Story 6",
      videoUrl: sampleVideos.video1, // reusing video
      fallbackUrl:
        "https://static-cdn.cars24.com/qa/cms/2025/08/28/9f0c8004-f8da-4af6-a8bd-70211c77c3a6396x528.png",
      lazy: true,
      type: "video" as const,
    },
    title: { text: "Customer Story 6" },
    description: { text: "Join our happy customers" },
  },
];

export const Desktop5ViewLayout6Items: Story = {
  name: "Desktop - 5 View Layout (6 items)",
  args: {
    widgetHeader: {
      title: "Customer Stories",
      description: "5-view layout with 6 items",
    },
    items: sixItemsData,
    configuration: {
      aspectRatioValue: "1/1",
      aspectRatio: 1,
      gap: 16,
      addExtraPadding: true,
      widthRatio: 1,
      cardsPerView: 1,
      theme: Modes.Light,
    },
    playing: true,
  },
  decorators: [desktopDecorator],
};

// ============================================
// DARK THEME VARIANTS
// ============================================

export const Desktop3ViewDarkTheme: Story = {
  name: "Desktop - 3 View Dark Theme",
  args: {
    widgetHeader: {
      title: "Customer Stories",
      description: "Dark theme with 3-view layout",
    },
    items: fourItemsData,
    configuration: {
      aspectRatioValue: "1/1",
      aspectRatio: 1,
      gap: 16,
      addExtraPadding: true,
      widthRatio: 1,
      cardsPerView: 1,
      theme: Modes.Dark,
    },
    playing: true,
    cta: {
      text: "View Details",
      variant: "white",
      size: "small",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full flex justify-center py-400">
        <div className="w-[75rem] overflow-visible">
          <Story />
        </div>
      </div>
    ),
  ],
};

export const Desktop5ViewDarkTheme: Story = {
  name: "Desktop - 5 View Dark Theme",
  args: {
    widgetHeader: {
      title: "Customer Stories",
      description: "Dark theme with 5-view layout",
    },
    items: fiveItemsData,
    configuration: {
      aspectRatioValue: "1/1",
      aspectRatio: 1,
      gap: 16,
      addExtraPadding: true,
      widthRatio: 1,
      cardsPerView: 1,
      theme: Modes.Dark,
    },
    playing: true,
    cta: {
      text: "Learn More",
      variant: "white",
      size: "small",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full flex justify-center py-400">
        <div className="w-[75rem] overflow-visible">
          <Story />
        </div>
      </div>
    ),
  ],
};

// ============================================
// WITH CTA BUTTON
// ============================================

export const DesktopWithCTA: Story = {
  name: "Desktop - With CTA Button",
  args: {
    widgetHeader: {
      title: "Customer Stories",
      description: "Stories with call-to-action button",
    },
    items: fiveItemsData,
    configuration: {
      aspectRatioValue: "1/1",
      aspectRatio: 1,
      gap: 16,
      addExtraPadding: true,
      widthRatio: 1,
      cardsPerView: 1,
      theme: Modes.Light,
    },
    playing: true,
    cta: {
      text: "Watch Full Story",
      variant: "primary",
      size: "small",
    },
  },
  decorators: [desktopDecorator],
};
