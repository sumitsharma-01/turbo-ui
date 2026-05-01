import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import VideoBanner from "./index";

const meta: Meta<typeof VideoBanner> = {
  title: "Components/VideoBanner",
  component: VideoBanner,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    autoPlay: {
      control: "boolean",
      description: "Whether to autoplay the video",
    },
    muted: {
      control: "boolean",
      description: "Whether the video is muted",
    },
    loop: {
      control: "boolean",
      description: "Whether the video should loop",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[360px]">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof VideoBanner>;

export const Default: Story = {
  args: {
    media: {
      id: "video-1",
      alt: "Big Buck Bunny Video",
      url: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
      type: "video",
      fallbackUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
      lazy: false,
      videoUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    configuration: {
      aspectRatioValue: "1/1",
    },
    autoPlay: false,
    muted: true,
    loop: false,
  },
};

export const AutoPlayWithLoop: Story = {
  args: {
    media: {
      id: "video-2",
      alt: "For Bigger Blazes",
      url: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
      type: "video",
      fallbackUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
      lazy: false,
      videoUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    },
    configuration: {
      aspectRatioValue: "1/1",
    },
    autoPlay: true,
    muted: true,
    loop: true,
  },
};

export const WideAspectRatio: Story = {
  args: {
    media: {
      id: "video-3",
      alt: "Elephant's Dream",
      url: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg",
      type: "video",
      fallbackUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg",
      lazy: false,
      videoUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    },
    configuration: {
      aspectRatioValue: "16/9",
    },
    autoPlay: false,
    muted: true,
    loop: false,
  },
};

export const PortraitAspectRatio: Story = {
  args: {
    media: {
      id: "video-4",
      alt: "Big Buck Bunny",
      url: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
      type: "video",
      fallbackUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
      lazy: false,
      videoUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    configuration: {
      aspectRatioValue: "3/4",
    },
    autoPlay: false,
    muted: true,
    loop: false,
  },
};

export const ImageOnly: Story = {
  args: {
    media: {
      id: "image-1",
      alt: "Beautiful Landscape",
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=800&fit=crop",
      type: "image",
      fallbackUrl:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
      lazy: false,
    },
    configuration: {
      aspectRatioValue: "1/1",
    },
  },
};
