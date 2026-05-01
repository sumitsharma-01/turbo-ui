import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import BannerWidget from ".";

const BannerPlaceholder: React.FC<{ height?: string }> = ({
  height = "h-[120px]",
}) => (
  <div
    className={`w-full ${height} bg-slate-100 rounded-120 flex items-center justify-center`}
  >
    <span className="text-slate-400 text-sm">Banner Content</span>
  </div>
);

const meta: Meta<typeof BannerWidget> = {
  title: "Components/BannerWidget",
  component: BannerWidget,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    theme: {
      control: { type: "select" },
      options: ["light", "dark"],
      description: "Light or dark theme",
    },
    showHeader: {
      control: { type: "boolean" },
      description: "Whether to show the header section",
    },
    showCta: {
      control: { type: "boolean" },
      description: "Whether to show the CTA button",
    },
  },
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

export const LightTheme: Story = {
  args: {
    theme: "light",
    showHeader: true,
    showCta: true,
    widgetHeader: {
      title: "Section title",
      subTitle: "Section title line 2",
      description: "Description of (Body1) 15px",
      tag: "New",
      cta: { text: "View all" },
    },
    cta: { text: "Primary Button", variant: "primary", size: "medium" },
    children: <BannerPlaceholder />,
  },
};

export const DarkTheme: Story = {
  args: {
    theme: "dark",
    showHeader: true,
    showCta: true,
    widgetHeader: {
      title: "Section title",
      subTitle: "Section title line 2",
      description: "Description of (Body1) 15px",
      tag: "New",
      cta: { text: "View all" },
    },
    cta: { text: "Primary Button", variant: "white", size: "medium" },
    children: <BannerPlaceholder />,
  },
};

export const WithoutHeader: Story = {
  args: {
    theme: "light",
    showHeader: false,
    showCta: true,
    cta: { text: "Primary Button", variant: "primary", size: "medium" },
    children: <BannerPlaceholder />,
  },
};

export const WithoutCta: Story = {
  args: {
    theme: "light",
    showHeader: true,
    showCta: false,
    widgetHeader: {
      title: "Section title",
      description: "Description of (Body1) 15px",
      tag: "New",
      cta: { text: "View all" },
    },
    children: <BannerPlaceholder />,
  },
};

export const ChildrenOnly: Story = {
  args: {
    theme: "light",
    showHeader: false,
    showCta: false,
    children: <BannerPlaceholder height="h-[200px]" />,
  },
};
