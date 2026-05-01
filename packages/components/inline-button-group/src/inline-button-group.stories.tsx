import type { Meta, StoryObj } from "@storybook/react-vite";
import InlineButtonGroup from "./index";
import React from "react";

const meta: Meta<typeof InlineButtonGroup> = {
  title: "Components/InlineButtonGroup",
  component: InlineButtonGroup,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div
        style={{
          width: "360px",
          backgroundColor: "var(--color-gray-500)",
          padding: "12px",
        }}
      >
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: { type: "select" },
      options: ["xs", "sm", "base", "lg", "xl", "2xl", "3xl"],
      description: "Icon size for all buttons",
    },
    buttons: {
      control: "object",
      description:
        "Array of items: { text, icon, theme? } compatible with @cspl/icon-button",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: "sm",
    buttons: [
      { text: "Cancel", icon: "cross-large-filled", theme: "gray-secondary" },
      { text: "Schedule", icon: "calendar-line", theme: "gray-secondary" },
      { text: "Call", icon: "call-outline", theme: "gray-secondary" },
    ],
  },
};

export const LargeIcons: Story = {
  args: {
    size: "xl",
    buttons: [
      { text: "Call", icon: "cross-large-filled", theme: "gray-secondary" },
      { text: "Schedule", icon: "calendar-line", theme: "gray-secondary" },
    ],
  },
};

export const MixedThemes: Story = {
  args: {
    size: "sm",
    buttons: [
      { text: "Cancel", icon: "cross-large-filled", theme: "brand" },
      { text: "Schedule", icon: "calendar-line", theme: "gray-secondary" },
      { text: "Call", icon: "call-outline", theme: "dark" },
    ],
  },
};
