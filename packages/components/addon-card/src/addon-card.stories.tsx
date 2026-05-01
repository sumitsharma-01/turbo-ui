import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import AddonCard from ".";
import type { AddonLineItem } from "./types";

const meta: Meta<typeof AddonCard> = {
  title: "Components/AddonCard",
  component: AddonCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const items: AddonLineItem[] = [
  {
    settlementType: "STANDARD",
    isSelected: true,
    label: { text: "Standard" },
    amount: { text: "₹0" },
    badge: { text: "Settled in 30 days", icon: "", variant: "NEUTRAL" },
    action: "TOGGLE_SETTLEMENT_TYPE",
  },
  {
    settlementType: "EXPRESS",
    isSelected: false,
    label: { text: "Express" },
    amount: { text: "₹1,500" },
    badge: {
      text: "Settled in 24 hrs",
      icon: "zap-filled",
      variant: "FEATURE",
    },
    action: "TOGGLE_SETTLEMENT_TYPE",
  },
];

const StoryContainer = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="w-[375px] flex flex-col gap-160 bg-brand-blue-50 px-120 py-120">
    <p className="text-fs-170 font-semibold leading-[20px]! text-slate-950">
      {title}
    </p>
    {children}
  </div>
);

export const Default: Story = {
  args: { items },
  decorators: [
    (Story) => (
      <StoryContainer title="Choose court challan settlement type">
        <Story />
      </StoryContainer>
    ),
  ],
};

export const ExpressSelected: Story = {
  args: {
    items: items.map((item) => ({
      ...item,
      isSelected: item.settlementType === "EXPRESS",
    })),
  },
  decorators: [
    (Story) => (
      <StoryContainer title="Choose court challan settlement type">
        <Story />
      </StoryContainer>
    ),
  ],
};

export const ThreeOptions: Story = {
  args: {
    items: [
      ...items.map((item) => ({ ...item, isSelected: false })),
      {
        settlementType: "PREMIUM",
        isSelected: true,
        label: { text: "Premium" },
        amount: { text: "₹3,000" },
        badge: {
          text: "Settled in 6 hrs",
          icon: "star-filled",
          variant: "SUCCESS",
        },
        action: "TOGGLE_SETTLEMENT_TYPE",
      },
    ],
  },
  decorators: [
    (Story) => (
      <StoryContainer title="Choose court challan settlement type">
        <Story />
      </StoryContainer>
    ),
  ],
};

export const NoBadge: Story = {
  args: {
    items: [
      {
        settlementType: "A",
        isSelected: true,
        label: { text: "Option A" },
        amount: { text: "₹0" },
        action: "TOGGLE_SETTLEMENT_TYPE",
      },
      {
        settlementType: "B",
        isSelected: false,
        label: { text: "Option B" },
        amount: { text: "₹500" },
        action: "TOGGLE_SETTLEMENT_TYPE",
      },
    ],
  },
  decorators: [
    (Story) => (
      <StoryContainer title="Choose settlement type">
        <Story />
      </StoryContainer>
    ),
  ],
};

export const Interactive: Story = {
  render: () => {
    const [localItems, setLocalItems] = useState(items);
    return (
      <StoryContainer title="Choose court challan settlement type">
        <AddonCard
          items={localItems}
          type="COURT_CHALLAN"
          onSelect={(selected, type) => {
            console.log("onSelect", { item: selected, type });
            setLocalItems((prev) =>
              prev.map((item) => ({
                ...item,
                isSelected: item.settlementType === selected.settlementType,
              })),
            );
          }}
        />
      </StoryContainer>
    );
  },
};
