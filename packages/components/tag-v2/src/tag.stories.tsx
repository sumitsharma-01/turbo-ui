import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import Tag from "./index";

const meta: Meta<typeof Tag> = {
  title: "Atoms/Tag V2",
  component: Tag,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    mode: {
      control: { type: "select" },
      options: ["light", "dark"],
      description: "Color mode for the component",
    },
    size: {
      control: { type: "select" },
      options: ["small", "large"],
      description: "Size of the tag",
    },
    type: {
      control: { type: "select" },
      options: ["character", "dot"],
      description: "Display type of the tag",
    },
    children: {
      control: { type: "text" },
      description: "Content to display inside the component",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "34",
    size: "small",
    type: "character",
  },
};

export const ModeVariants: Story = {
  render: (args) => (
    <div className="space-x-2">
      <Tag {...args} mode="light">
        Light
      </Tag>
      <Tag {...args} mode="dark">
        Dark
      </Tag>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Overview of all available color modes.",
      },
    },
  },
};

export const ModeShowcase: Story = {
  render: (args) => (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-medium mb-2">Light Mode</h3>
        <div className="space-x-2 p-4 bg-white rounded-lg">
          <Tag {...args} mode="light">
            Light Mode Tag
          </Tag>
        </div>
      </div>
      <div>
        <h3 className="text-sm font-medium mb-2">Dark Mode</h3>
        <div className="space-x-2 p-4 bg-gray-900 rounded-lg">
          <Tag {...args} mode="dark">
            Dark Mode Tag
          </Tag>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples showing color mode variants. Each mode has its own background and text colors.",
      },
    },
  },
};

export const SizeVariants: Story = {
  render: (args) => (
    <div className="flex gap-12 items-center">
      <Tag {...args} size="small" type="character">
        34
      </Tag>
      <Tag {...args} size="large" type="character">
        34
      </Tag>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Character type in small and large sizes using size tokens.",
      },
    },
  },
};

export const DotType: Story = {
  render: (args) => (
    <div className="flex gap-12 items-center">
      <Tag {...args} size="small" type="dot">
        Small Dot
      </Tag>
      <Tag {...args} size="large" type="dot">
        Large Dot
      </Tag>
    </div>
  ),
  args: {
    children: "Dot",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Dot type with small and large sizes. Uses border token for contrast.",
      },
    },
  },
};
