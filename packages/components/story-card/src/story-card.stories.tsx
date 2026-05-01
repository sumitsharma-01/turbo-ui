import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import StoryCard from "./index";

const meta: Meta<typeof StoryCard> = {
  title: "Atoms/StoryCard",
  component: StoryCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    imageUrl: {
      control: { type: "text" },
      description: "URL of the story image",
    },
    title: {
      control: { type: "text" },
      description: "Title/alt text for the story image",
    },
    isViewed: {
      control: { type: "boolean" },
      description: "Whether the story has been viewed",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultImageUrl =
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face";

export const Default: Story = {
  args: {
    imageUrl: defaultImageUrl,
    title: "Sample Story",
  },
};

export const Small: Story = {
  args: {
    imageUrl: defaultImageUrl,
    title: "Small Story Card",
  },
};

export const Medium: Story = {
  args: {
    imageUrl: defaultImageUrl,
    title: "Medium Story Card",
  },
};

export const Viewed: Story = {
  args: {
    imageUrl: defaultImageUrl,
    title: "Viewed Story",
    isViewed: true,
  },
};

export const Unviewed: Story = {
  args: {
    imageUrl: defaultImageUrl,
    title: "Unviewed Story",
    isViewed: false,
  },
};

export const LongTitle: Story = {
  args: {
    imageUrl: defaultImageUrl,
    title:
      "This is a very long story title that demonstrates how the component handles longer text",
  },
};

export const CustomStyling: Story = {
  args: {
    imageUrl: defaultImageUrl,
    title: "Custom Styled Story",
    className: "shadow-lg ring-4 ring-purple-300",
  },
};

export const AllVariants: Story = {
  render: (args) => (
    <div className="space-y-4">
      <div className="space-x-2">
        <StoryCard {...args} />
        <StoryCard {...args} />
      </div>
      <div className="space-x-2">
        <StoryCard {...args} isViewed={false} />
        <StoryCard {...args} isViewed={true} />
      </div>
      <div className="space-x-2">
        <StoryCard {...args} title="Short Title" />
        <StoryCard
          {...args}
          title="This is a much longer title that will be displayed"
        />
      </div>
    </div>
  ),
  args: {
    imageUrl: defaultImageUrl,
    title: "Sample Story",
  },
};

export const DifferentImages: Story = {
  render: (args) => (
    <div className="space-x-2">
      <StoryCard
        {...args}
        imageUrl="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
        title="Person 1"
      />
      <StoryCard
        {...args}
        imageUrl="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
        title="Person 2"
      />
      <StoryCard
        {...args}
        imageUrl="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
        title="Person 3"
      />
      <StoryCard
        {...args}
        imageUrl="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
        title="Person 4"
      />
    </div>
  ),
  args: {
    isViewed: false,
  },
};
