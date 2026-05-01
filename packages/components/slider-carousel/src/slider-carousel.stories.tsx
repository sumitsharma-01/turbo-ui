import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import SliderCarousel from "./index";

const meta: Meta<typeof SliderCarousel> = {
  title: "Atoms/SliderCarousel",
  component: SliderCarousel,
  parameters: {
    layout: "padded",
  },
  decorators: [
    (Story) => (
      <div style={{ width: "360px", margin: "0 auto" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const COLORS = [
  "#ef4444",
  "#f97316",
  "#f59e0b",
  "#eab308",
  "#84cc16",
  "#22c55e",
  "#14b8a6",
  "#06b6d4",
  "#3b82f6",
  "#6366f1",
];

const SampleCard = ({ title, color }: { title: string; color: string }) => (
  <div
    style={{
      backgroundColor: color,
      borderRadius: "12px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "white",
      fontSize: "24px",
      fontWeight: "bold",
      width: "100%",
      height: "100%",
      minHeight: "200px",
    }}
  >
    {title}
  </div>
);

export const Default: Story = {
  args: {
    items: Array.from({ length: 4 }, (_, i) => (
      <SampleCard key={i} title={`Card ${i + 1}`} color={COLORS[i]} />
    )),
    showDots: false,
  },
};

export const WithDots: Story = {
  args: {
    items: Array.from({ length: 10 }, (_, i) => (
      <SampleCard key={i} title={`Card ${i + 1}`} color={COLORS[i]} />
    )),
    showDots: true,
  },
};
