import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import VideoPlayer from "./index";

const meta: Meta<typeof VideoPlayer> = {
  title: "Atoms/VideoPlayer",
  component: VideoPlayer,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    src: {
      control: { type: "object" },
      description: "Video source URL",
    },
    variant: {
      control: { type: "select" },
      options: ["inline", "fullscreen"],
      description: "Visual style variant of the component",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes",
    },
    onClose: {
      action: "closed",
    },
    onShare: {
      action: "shared",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    variant: "fullscreen",
    title: "Big Buck Bunny",
    description:
      "A bunny rabbit is a cute and fluffy animal that loves to hop around.",
    videoPlayerProps: {
      autoPlay: true,
      muted: true,
    },
  },
};

export const Story: Story = {
  args: {
    title: "Big Buck Bunny",
    description:
      "A bunny rabbit is a cute and fluffy animal that loves to hop around.",
    src: [
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    ],
    type: "story",
  },
};

export const Inline: Story = {
  args: {
    title: "Big Buck Bunny",
    description:
      "A bunny rabbit is a cute and fluffy animal that loves to hop around.",
    src: [
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    ],
    type: "story",
    variant: "inline",
    cta: {
      text: "Play",
      variant: "primary",
      size: "large",
    },
  },
};

export const Fullscreen: Story = {
  args: {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    variant: "fullscreen",
  },
};

export const AllVariants: Story = {
  render: (args) => (
    <div className="space-y-4">
      <div className="space-x-2">
        <VideoPlayer {...args} variant="inline" />
        <VideoPlayer {...args} variant="fullscreen" />
      </div>
    </div>
  ),
  args: {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  },
  parameters: {
    docs: {
      description: {
        story: "Overview of all available variants with top bar controls.",
      },
    },
  },
};

export const CustomStyling: Story = {
  render: (args) => (
    <div className="space-y-4">
      <VideoPlayer
        {...args}
        className="border-2 border-dashed border-purple-500 bg-purple-50"
      />
      <VideoPlayer
        {...args}
        variant="inline"
        className="shadow-lg transform hover:scale-105 transition-transform"
      />
    </div>
  ),
  args: {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Examples showing how to extend the component with custom className styles.",
      },
    },
  },
};

export const WithCustomVideoProps: Story = {
  args: {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    variant: "fullscreen",
    videoPlayerProps: {
      loop: true,
      playing: true,
      controls: false,
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Example showing how to pass custom ReactPlayer props.",
      },
    },
  },
};

export const WithCallbacks: Story = {
  args: {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    variant: "fullscreen",
    onClose: () => console.log("Video closed"),
    onShare: () => console.log("Video shared"),
  },
  parameters: {
    docs: {
      description: {
        story: "Example showing the close and share callback functionality.",
      },
    },
  },
};
