import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import VideoSlider from "./index";

const meta: Meta<typeof VideoSlider> = {
  title: "Components/VideoSlider",
  component: VideoSlider,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-full">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    widgetHeader: {
      control: { type: "object" },
      description: "Widget header",
    },
    configuration: {
      control: { type: "object" },
      description: "Configuration",
    },
    className: {
      control: { type: "text" },
      description: "Class name",
    },
    thumbnailIcon: {
      control: { type: "object" },
      description: "Optional icon to overlay at the center of each thumbnail",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Action handlers for demonstrating event callbacks
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const onFullScreenViewHandler = (item: any) => {
  console.log("onFullScreenView called with item:", item);
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const onWatchHandler = (item: any, lengthWatched: number) => {
  console.log(`onWatch called: ${lengthWatched}% of video watched`, item);
};

export const Default: Story = {
  args: {
    widgetHeader: {
      title: "Verified Cars Near You",
      description: "Portrait_1+",
      cta: {
        text: "View all",
      },
    },
    items: [
      {
        id: "382f68d3-045d-4ee0-8a88-f37fec328c7a",
        media: {
          id: "653981f4-701c-477c-a586-01d38ad9fdbb",
          alt: "Testing video",
          url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          videoUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          type: "video",
          fallbackUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/63f8a741-a5ba-4573-b254-95e8459efb86Image%20copy.png",
          lazy: true,
        },
        title: {
          text: "2019 Tata Nexon",
          properties: {
            characterLimit: 21,
          },
        },
        description: {
          text: "XMA ZXi Plus",
          properties: {
            characterLimit: 48,
          },
        },
      },
      {
        id: "6497bf09-5d7d-46ed-9a32-9539f20b13bc",
        media: {
          id: "a6e02b25-2366-4eaf-baef-ed94039bd448",
          alt: "Testing video",
          url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          videoUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          type: "video",
          fallbackUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/8a721bd8-37bd-46bb-bfdd-e046d07e7e0720250828_1447_BMW%20M2%20Sport_simple_compose_01k3qzc65yfrv8aaznffhbqepv.png",
          lazy: true,
        },
        title: {
          text: "2023 BMW M2",
          properties: {
            characterLimit: 21,
          },
        },
      },
    ],
    configuration: {
      aspectRatioValue: "3/4",
      aspectRatio: 0.75,
      gap: 12,
      theme: "light",
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      widthRatio: 0.583,
      cardsPerView: 1.3,
    },
    cta: {
      text: "View near by cars",
    },
    // thumbnailIcon now defaults to the custom PlayIcon SVG
  },
};

export const Desktop: Story = {
  args: {
    widgetHeader: {
      title: "Verified Cars Near You",
      description: "Portrait_1+",
      cta: {
        text: "View all",
      },
    },
    items: [
      {
        id: "382f68d3-045d-4ee0-8a88-f37fec328c7a",
        media: {
          id: "653981f4-701c-477c-a586-01d38ad9fdbb",
          alt: "Testing video",
          url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          videoUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          type: "video",
          fallbackUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/63f8a741-a5ba-4573-b254-95e8459efb86Image%20copy.png",
          lazy: true,
        },
        title: {
          text: "2019 Tata Nexon",
          properties: {
            characterLimit: 21,
          },
        },
        description: {
          text: "XMA ZXi Plus",
          properties: {
            characterLimit: 48,
          },
        },
      },
      {
        id: "6497bf09-5d7d-46ed-9a32-9539f20b13bc",
        media: {
          id: "a6e02b25-2366-4eaf-baef-ed94039bd448",
          alt: "Testing video",
          url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          videoUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          type: "video",
          fallbackUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/8a721bd8-37bd-46bb-bfdd-e046d07e7e0720250828_1447_BMW%20M2%20Sport_simple_compose_01k3qzc65yfrv8aaznffhbqepv.png",
          lazy: true,
        },
        title: {
          text: "2023 BMW M2",
          properties: {
            characterLimit: 21,
          },
        },
      },
      {
        id: "video-desktop-3",
        media: {
          id: "video-3",
          alt: "Big Buck Bunny",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
          lazy: true,
        },
        title: {
          text: "Big Buck Bunny",
          properties: {
            characterLimit: 21,
          },
        },
        description: {
          text: "Sample video content",
          properties: {
            characterLimit: 48,
          },
        },
      },
      {
        id: "video-desktop-4",
        media: {
          id: "video-4",
          alt: "For Bigger Blazes",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
          lazy: true,
        },
        title: {
          text: "For Bigger Blazes",
          properties: {
            characterLimit: 21,
          },
        },
        description: {
          text: "Another sample video",
          properties: {
            characterLimit: 48,
          },
        },
      },
    ],
    configuration: {
      aspectRatioValue: "3/4",
      aspectRatio: 0.75,
      gap: 16,
      theme: "light",
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      widthRatio: 0.25,
      cardsPerView: 4.2,
    },
    cta: {
      text: "View near by cars",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story:
          "Desktop view with wider container showing more cards per view. Play icon displays at 48x48 size.",
      },
    },
  },
};

export const WithEventTracking: Story = {
  args: {
    widgetHeader: {
      title: "Video Interaction Tracking Example",
      description: "Click videos to see tracking events",
      cta: {
        text: "View all",
      },
    },
    items: [
      {
        id: "video-track-1",
        media: {
          id: "video-1",
          alt: "Big Buck Bunny",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
          lazy: true,
        },
        title: {
          text: "Big Buck Bunny",
          properties: {
            characterLimit: 21,
          },
        },
        description: {
          text: "Watch progress tracking demo",
          properties: {
            characterLimit: 48,
          },
        },
      },
      {
        id: "video-track-2",
        media: {
          id: "video-2",
          alt: "For Bigger Blazes",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
          lazy: true,
        },
        title: {
          text: "For Bigger Blazes",
          properties: {
            characterLimit: 21,
          },
        },
        description: {
          text: "Event tracking at 0%, 20%, 40%, 60%, 80%, 100%",
          properties: {
            characterLimit: 48,
          },
        },
      },
    ],
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.5625,
      gap: 12,
      theme: "light",
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      widthRatio: 0.6,
      cardsPerView: 1.5,
    },
    onFullScreenView: onFullScreenViewHandler,
    onWatch: onWatchHandler,
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example demonstrates tracking video interactions with onFullScreenView and onWatch callbacks. Check the console for logs when interacting with videos.",
      },
    },
  },
};

export const DarkMode: Story = {
  args: {
    widgetHeader: {
      title: "This is title T1",
      subTitle: "This is title T2",
      description: "This is a description 14px",
      tag: "New",
      cta: {
        text: "View all",
        redirection: {
          action: "DEEP_LINK/BOTTOM_SHEET/FULL_PAGE_MODAL",
          data: {},
          ga: {},
        },
      },
    },
    items: [
      {
        id: "1",
        media: {
          url: "https://devstreaming-cdn.apple.com/videos/streaming/examples/adv_dv_atmos/main.png",
          videoUrl:
            "https://devstreaming-cdn.apple.com/videos/streaming/examples/adv_dv_atmos/main.png",
          type: "video",
          alt: "This is a description 14px",
          fallbackUrl: "",
          id: "1",
        },
        redirection: {
          action: "DEEP_LINK",
          data: {},
          ga: {},
        },
        title: {
          text: "This is title T1",
          properties: {
            characterLimit: 10,
            lineLimit: 1,
          },
        },
        subTitle: {
          text: "This is title T1",
          properties: {
            characterLimit: 10,
            lineLimit: 1,
          },
        },
        description: {
          text: "This is title T1",
          properties: {
            characterLimit: 10,
            lineLimit: 1,
          },
        },
        tag: {
          text: "This is title T1",
          properties: {
            characterLimit: 10,
            lineLimit: 1,
          },
        },
      },
      {
        id: "1",
        media: {
          url: "https://devstreaming-cdn.apple.com/videos/streaming/examples/adv_dv_atmos/main.png",
          videoUrl:
            "https://devstreaming-cdn.apple.com/videos/streaming/examples/adv_dv_atmos/main.png",
          type: "video",
          alt: "This is a description 14px",
          fallbackUrl: "",
          id: "1",
        },
        redirection: {
          action: "DEEP_LINK",
          data: {},
          ga: {},
        },
        title: {
          text: "This is title T1",
          properties: {
            characterLimit: 10,
            lineLimit: 1,
          },
        },
        subTitle: {
          text: "This is title T1",
          properties: {
            characterLimit: 10,
            lineLimit: 1,
          },
        },
        description: {
          text: "This is title T1",
          properties: {
            characterLimit: 10,
            lineLimit: 1,
          },
        },
        tag: {
          text: "This is title T1",
          properties: {
            characterLimit: 10,
            lineLimit: 1,
          },
        },
      },
      {
        id: "1",
        media: {
          url: "https://devstreaming-cdn.apple.com/videos/streaming/examples/adv_dv_atmos/main.png",
          videoUrl:
            "https://devstreaming-cdn.apple.com/videos/streaming/examples/adv_dv_atmos/main.png",
          type: "video",
          alt: "This is a description 14px",
          fallbackUrl: "",
          id: "1",
        },
        redirection: {
          action: "DEEP_LINK",
          data: {},
          ga: {},
        },
        title: {
          text: "This is title T1",
          properties: {
            characterLimit: 10,
            lineLimit: 1,
          },
        },
        subTitle: {
          text: "This is title T1",
          properties: {
            characterLimit: 10,
            lineLimit: 1,
          },
        },
        description: {
          text: "This is title T1",
          properties: {
            characterLimit: 10,
            lineLimit: 1,
          },
        },
        tag: {
          text: "This is title T1",
          properties: {
            characterLimit: 10,
            lineLimit: 1,
          },
        },
      },
      {
        id: "1",
        media: {
          url: "https://devstreaming-cdn.apple.com/videos/streaming/examples/adv_dv_atmos/main.png",
          videoUrl:
            "https://devstreaming-cdn.apple.com/videos/streaming/examples/adv_dv_atmos/main.png",
          type: "video",
          alt: "This is a description 14px",
          fallbackUrl: "",
          id: "1",
        },
        redirection: {
          action: "DEEP_LINK",
          data: {},
          ga: {},
        },
        title: {
          text: "This is title T1",
          properties: {
            characterLimit: 10,
            lineLimit: 1,
          },
        },
        subTitle: {
          text: "This is title T1",
          properties: {
            characterLimit: 10,
            lineLimit: 1,
          },
        },
        description: {
          text: "This is title T1",
          properties: {
            characterLimit: 10,
            lineLimit: 1,
          },
        },
        tag: {
          text: "This is title T1",
          properties: {
            characterLimit: 10,
            lineLimit: 1,
          },
        },
      },
    ],
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.6341,
      gap: 12,
      theme: "dark",
      backgroundColor: "#000000",
      addExtraPadding: false,
      widthRatio: 0.555,
    },
    cta: {
      text: "View all",
      leadingIcon: "Appstore-filled",
      trailingIcon: "Appstore-filled",
    },
  },
};

export const WithSubtitle: Story = {
  args: {
    widgetHeader: {
      title: "Verified Cars Near You",
      subTitle: "Explore top picks",
      description: "Portrait_1+",
      cta: {
        text: "View all",
      },
    },
    items: [
      {
        id: "subtitle-1",
        media: {
          id: "sub-video-1",
          alt: "2019 Tata Nexon",
          url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          videoUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          type: "video",
          fallbackUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/63f8a741-a5ba-4573-b254-95e8459efb86Image%20copy.png",
          lazy: true,
        },
        title: {
          text: "2019 Tata Nexon",
          properties: {
            characterLimit: 21,
          },
        },
        subTitle: {
          text: "45,000 km | Petrol | Manual",
          properties: {
            characterLimit: 48,
          },
        },
        description: {
          text: "XMA ZXi Plus",
          properties: {
            characterLimit: 48,
          },
        },
      },
      {
        id: "subtitle-2",
        media: {
          id: "sub-video-2",
          alt: "2023 BMW M2",
          url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          videoUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          type: "video",
          fallbackUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/8a721bd8-37bd-46bb-bfdd-e046d07e7e0720250828_1447_BMW%20M2%20Sport_simple_compose_01k3qzc65yfrv8aaznffhbqepv.png",
          lazy: true,
        },
        title: {
          text: "2023 BMW M2",
          properties: {
            characterLimit: 21,
          },
        },
        subTitle: {
          text: "12,500 km | Petrol | Automatic",
          properties: {
            characterLimit: 48,
          },
        },
        description: {
          text: "M Sport Edition",
          properties: {
            characterLimit: 48,
          },
        },
      },
    ],
    configuration: {
      aspectRatioValue: "3/4",
      aspectRatio: 0.75,
      gap: 12,
      theme: "light",
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      widthRatio: 0.583,
      cardsPerView: 1.3,
    },
    cta: {
      text: "View near by cars",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the subtitle feature on video cards. Each item displays a subtitle below the title with car specifications like mileage, fuel type, and transmission.",
      },
    },
  },
};

export const WithSubtitleDesktop: Story = {
  args: {
    widgetHeader: {
      title: "Verified Cars Near You",
      subTitle: "Explore top picks",
      description: "Portrait_1+",
      cta: {
        text: "View all",
      },
    },
    items: [
      // 1. Normal — all fields present
      {
        id: "sub-desktop-1",
        media: {
          id: "sub-desk-video-1",
          alt: "2019 Tata Nexon",
          url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          videoUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          type: "video",
          fallbackUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/63f8a741-a5ba-4573-b254-95e8459efb86Image%20copy.png",
          lazy: true,
        },
        title: {
          text: "2019 Tata Nexon",
          properties: { characterLimit: 21 },
        },
        subTitle: {
          text: "45,000 km | Petrol | Manual",
          properties: { characterLimit: 48 },
        },
        description: {
          text: "XMA ZXi Plus",
          properties: { characterLimit: 48 },
        },
      },
      // 2. Long title — should truncate / overflow gracefully
      {
        id: "sub-desktop-2",
        media: {
          id: "sub-desk-video-2",
          alt: "Long title car",
          url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          videoUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          type: "video",
          fallbackUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/8a721bd8-37bd-46bb-bfdd-e046d07e7e0720250828_1447_BMW%20M2%20Sport_simple_compose_01k3qzc65yfrv8aaznffhbqepv.png",
          lazy: true,
        },
        title: {
          text: "2023 Mercedes-Benz GLA 220d 4MATIC Activity Edition",
          properties: { characterLimit: 60 },
        },
        subTitle: {
          text: "12,500 km | Petrol | Automatic",
          properties: { characterLimit: 48 },
        },
        description: {
          text: "M Sport Edition",
          properties: { characterLimit: 48 },
        },
      },
      // 3. Long subtitle — should truncate / overflow gracefully
      {
        id: "sub-desktop-3",
        media: {
          id: "sub-desk-video-3",
          alt: "Long subtitle car",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
          lazy: true,
        },
        title: {
          text: "2021 Hyundai Creta",
          properties: { characterLimit: 21 },
        },
        subTitle: {
          text: "1,30,000 km | Diesel | Automatic | 2nd Owner | Karnataka Registration | Insurance Valid",
          properties: { characterLimit: 100 },
        },
        description: {
          text: "SX(O) Top Model",
          properties: { characterLimit: 48 },
        },
      },
      // 4. Long description — should truncate / overflow gracefully
      {
        id: "sub-desktop-4",
        media: {
          id: "sub-desk-video-4",
          alt: "Long description car",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
          lazy: true,
        },
        title: {
          text: "2020 Maruti Swift",
          properties: { characterLimit: 21 },
        },
        subTitle: {
          text: "55,200 km | Petrol | Manual",
          properties: { characterLimit: 48 },
        },
        description: {
          text: "ZXi Plus AMT Dual Tone with Safety Pack and Premium Interior Upgrade Package",
          properties: { characterLimit: 100 },
        },
      },
      // 5. No description — only title + subtitle
      {
        id: "sub-desktop-5",
        media: {
          id: "sub-desk-video-5",
          alt: "No description car",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerEscapes.jpg",
          lazy: true,
        },
        title: {
          text: "2022 Kia Seltos",
          properties: { characterLimit: 21 },
        },
        subTitle: {
          text: "18,300 km | Petrol | Automatic",
          properties: { characterLimit: 48 },
        },
      },
      // 6. No subtitle — only title + description
      {
        id: "sub-desktop-6",
        media: {
          id: "sub-desk-video-6",
          alt: "No subtitle car",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerFun.jpg",
          lazy: true,
        },
        title: {
          text: "2018 Honda City",
          properties: { characterLimit: 21 },
        },
        description: {
          text: "V CVT Petrol",
          properties: { characterLimit: 48 },
        },
      },
      // 7. Title only — no subtitle, no description
      {
        id: "sub-desktop-7",
        media: {
          id: "sub-desk-video-7",
          alt: "Title only car",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerJoyrides.jpg",
          lazy: true,
        },
        title: {
          text: "2023 MG Hector",
          properties: { characterLimit: 21 },
        },
      },
      // 8. All fields long — title, subtitle, and description all overflow
      {
        id: "sub-desktop-8",
        media: {
          id: "sub-desk-video-8",
          alt: "All fields long car",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerMeltdowns.jpg",
          lazy: true,
        },
        title: {
          text: "2020 Toyota Fortuner Legender 4x4 Diesel Automatic Facelift",
          properties: { characterLimit: 70 },
        },
        subTitle: {
          text: "1,45,000 km | Diesel | Automatic | 3rd Owner | Tamil Nadu Registration | Insurance Expired",
          properties: { characterLimit: 100 },
        },
        description: {
          text: "Legender 4x4 AT with Premium Interior Leather Seats and JBL Sound System with Panoramic Sunroof",
          properties: { characterLimit: 100 },
        },
      },
      // 9. No title, no subtitle, no description — bare minimum (media only)
      {
        id: "sub-desktop-9",
        media: {
          id: "sub-desk-video-9",
          alt: "Bare minimum card",
          url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          videoUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          type: "video",
          fallbackUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/63f8a741-a5ba-4573-b254-95e8459efb86Image%20copy.png",
          lazy: true,
        },
      },
      // 10. Short single-word fields
      {
        id: "sub-desktop-10",
        media: {
          id: "sub-desk-video-10",
          alt: "Short fields car",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
          lazy: true,
        },
        title: {
          text: "Alto",
          properties: { characterLimit: 21 },
        },
        subTitle: {
          text: "New",
          properties: { characterLimit: 48 },
        },
        description: {
          text: "LXi",
          properties: { characterLimit: 48 },
        },
      },
    ],
    configuration: {
      aspectRatioValue: "3/4",
      aspectRatio: 0.75,
      gap: 16,
      theme: "light",
      backgroundColor: "#ffffff",
      addExtraPadding: false,
      widthRatio: 0.25,
      cardsPerView: 4.2,
    },
    cta: {
      text: "View near by cars",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story:
          "Desktop view showing subtitles on video cards with wider container and more cards per view.",
      },
    },
  },
};

export const WithSubtitleDarkMode: Story = {
  args: {
    widgetHeader: {
      title: "Trending Cars",
      subTitle: "Most viewed this week",
      cta: {
        text: "View all",
      },
    },
    items: [
      {
        id: "sub-dark-1",
        media: {
          id: "sub-dark-video-1",
          alt: "2019 Tata Nexon",
          url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          videoUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          type: "video",
          fallbackUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/63f8a741-a5ba-4573-b254-95e8459efb86Image%20copy.png",
          lazy: true,
        },
        title: {
          text: "2019 Tata Nexon",
          properties: {
            characterLimit: 21,
            lineLimit: 1,
          },
        },
        subTitle: {
          text: "45,000 km | Petrol | Manual",
          properties: {
            characterLimit: 48,
            lineLimit: 1,
          },
        },
        description: {
          text: "XMA ZXi Plus",
          properties: {
            characterLimit: 48,
            lineLimit: 1,
          },
        },
      },
      {
        id: "sub-dark-2",
        media: {
          id: "sub-dark-video-2",
          alt: "2023 BMW M2",
          url: "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          videoUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/13e2c7fb-c88a-47a0-bd56-0c4bd143c08dMiConv.com__20250828_1419_BMW%20M2%20Icy%20Reveal_storyboard_01k3qxwyh9efjv7t9phhk8yt16.m3u8",
          type: "video",
          fallbackUrl:
            "https://static-cdn.cars24.com/qa/cms/2025/08/28/8a721bd8-37bd-46bb-bfdd-e046d07e7e0720250828_1447_BMW%20M2%20Sport_simple_compose_01k3qzc65yfrv8aaznffhbqepv.png",
          lazy: true,
        },
        title: {
          text: "2023 BMW M2",
          properties: {
            characterLimit: 21,
            lineLimit: 1,
          },
        },
        subTitle: {
          text: "12,500 km | Petrol | Automatic",
          properties: {
            characterLimit: 48,
            lineLimit: 1,
          },
        },
        description: {
          text: "M Sport Edition",
          properties: {
            characterLimit: 48,
            lineLimit: 1,
          },
        },
      },
      {
        id: "sub-dark-3",
        media: {
          id: "sub-dark-video-3",
          alt: "2021 Hyundai Creta",
          url: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          videoUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          type: "video",
          fallbackUrl:
            "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
          lazy: true,
        },
        title: {
          text: "2021 Hyundai Creta",
          properties: {
            characterLimit: 21,
            lineLimit: 1,
          },
        },
        subTitle: {
          text: "30,000 km | Diesel | Automatic",
          properties: {
            characterLimit: 48,
            lineLimit: 1,
          },
        },
        description: {
          text: "SX(O) Top Model",
          properties: {
            characterLimit: 48,
            lineLimit: 1,
          },
        },
      },
    ],
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.6341,
      gap: 12,
      theme: "dark",
      backgroundColor: "#000000",
      addExtraPadding: false,
      widthRatio: 0.555,
      cardsPerView: 1.3,
    },
    cta: {
      text: "View all",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Dark mode variant showing subtitles on video cards against a dark background.",
      },
    },
  },
};
