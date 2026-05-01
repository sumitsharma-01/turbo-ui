import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import SnackbarSlider from "./index";

const meta: Meta<typeof SnackbarSlider> = {
  title: "Components/SnackbarSlider",
  component: SnackbarSlider,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Horizontally scrollable slider of Snackbar items. Each item maps to Snackbar props (title.text, title.color, description, carImage, themeColor, cta).",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    items: { control: "object" },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

const sampleItems = [
  {
    id: "1",
    title: { text: "Orbit", color: "rgba(163, 154, 255, 1)" },
    description: "1 challans are pending! on 2021 AURA",
    carImage:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=200&auto=format&fit=crop&q=80",
    themeColor: "rgba(64, 49, 229, 1)",
    cta: { text: "View" },
  },
  {
    id: "2",
    title: { text: "Deals", color: "#FFD700" },
    description: "Big savings on your shortlisted cars",
    carImage:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=200&auto=format&fit=crop&q=80",
    themeColor: "rgba(0, 122, 255, 1)",
    cta: { text: "Explore" },
  },
  {
    id: "3",
    title: { text: "Alert", color: "#FF7F7F" },
    description: "Service due for your vehicle",
    carImage:
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=200&auto=format&fit=crop&q=80",
    themeColor: "rgba(255, 59, 48, 1)",
    cta: { text: "Book" },
  },
];

export const Default: Story = {
  args: {
    items: sampleItems,
  },
  render: (args) => (
    <div style={{ width: 400 }}>
      <SnackbarSlider {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Default Snackbar slider with sample items.",
      },
    },
  },
};

export const CustomItems: Story = {
  args: {
    items: sampleItems.map((it, idx) => ({
      ...it,
      id: `${it.id}-custom`,
      title: { ...it.title, text: `${it.title.text} ${idx + 1}` },
    })),
  },
  render: (args) => (
    <div style={{ width: 400 }}>
      <SnackbarSlider {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Demonstrates customizing items passed to the slider.",
      },
    },
  },
};

export const CenterModeWithPeek: Story = {
  args: {
    items: sampleItems,
  },
  render: (args) => (
    <div style={{ width: 360 }}>
      <SnackbarSlider {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Center mode is hardcoded in the component: one card centered with side peeks showing adjacent cards.",
      },
    },
  },
};
