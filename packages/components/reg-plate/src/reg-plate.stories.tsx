import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import RegPlate from "./index";

const meta: Meta<typeof RegPlate> = {
  title: "Components/RegPlate",
  component: RegPlate,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    text: {
      control: "text",
      description: "Registration number text to display",
    },
    theme: {
      control: "select",
      options: ["light", "dark"],
      description: "Theme variant",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size variant",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Light: Story = {
  args: {
    text: "DL 10 CQ7291",
    theme: "light",
  },
};

export const Dark: Story = {
  args: {
    text: "DL 10 CQ7291",
    theme: "dark",
  },
};

export const Medium: Story = {
  args: {
    text: "DL 10 CQ7291",
    size: "md",
  },
};

export const MediumDark: Story = {
  args: {
    text: "DL 10 CQ7291",
    size: "md",
    theme: "dark",
  },
};

export const Large: Story = {
  args: {
    text: "DL 10 CQ7291",
    size: "lg",
  },
};

export const LargeDark: Story = {
  args: {
    text: "DL 10 CQ7291",
    size: "lg",
    theme: "dark",
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-end gap-200">
      <RegPlate text="DL 10 CQ7291" size="sm" />
      <RegPlate text="DL 10 CQ7291" size="md" />
      <RegPlate text="DL 10 CQ7291" size="lg" />
    </div>
  ),
};

export const BothVariants: Story = {
  render: () => (
    <div className="flex items-center gap-200">
      <RegPlate text="DL 10 CQ7291" theme="light" />
      <RegPlate text="DL 10 CQ7291" theme="dark" />
    </div>
  ),
};

export const DifferentNumbers: Story = {
  render: () => (
    <div className="flex flex-col gap-120">
      <RegPlate text="MH 12 AB1234" theme="light" />
      <RegPlate text="KA 01 XY9999" theme="light" />
      <RegPlate text="TN 07 CD5678" theme="dark" />
    </div>
  ),
};
