import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import CardPill from "./index";

const meta: Meta<typeof CardPill> = {
  title: "Atoms/CardPill",
  component: CardPill,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    tone: {
      control: { type: "select" },
      options: ["purple", "yellow", "red", "gray", "black", "green"],
      description: "Color tone of the pill",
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
    children: "Default CardPill",
  },
};

export const AllTones: Story = {
  render: (args) => (
    <div className="space-y-4">
      <div className="space-x-2">
        <CardPill {...args} tone="purple">
          Purple
        </CardPill>
        <CardPill {...args} tone="yellow">
          Yellow
        </CardPill>
        <CardPill {...args} tone="red">
          Red
        </CardPill>
        <CardPill {...args} tone="gray">
          Gray
        </CardPill>
        <CardPill {...args} tone="black">
          Black
        </CardPill>
        <CardPill {...args} tone="green">
          Green
        </CardPill>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Overview of all available color tones.",
      },
    },
  },
};
