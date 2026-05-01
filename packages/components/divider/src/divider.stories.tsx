import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import Divider from "./index";

const meta: Meta<typeof Divider> = {
  title: "Components/Divider",
  component: Divider,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const DividerDefault: Story = {
  render: () => {
    return (
      <div className="w-[400px]">
        <Divider />
      </div>
    );
  },
};

export const DividerWithText: Story = {
  render: () => {
    return (
      <div className="w-[400px]">
        <Divider text="OR" />
      </div>
    );
  },
};

export const DividerWithLongText: Story = {
  render: () => {
    return (
      <div className="w-[400px]">
        <Divider text="Or continue with your email address" />
      </div>
    );
  },
};
