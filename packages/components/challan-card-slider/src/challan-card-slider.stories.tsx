import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import ChallanCardSlider from ".";
import type { ChallanCardSliderItem } from "./types";

const meta: Meta<typeof ChallanCardSlider> = {
  title: "Components/ChallanCardSlider",
  component: ChallanCardSlider,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const makeItem = (
  challanId: string,
  issuedDate: string,
  title: string,
  amount: string,
): ChallanCardSliderItem => ({
  id: challanId,
  header: {
    label: { text: "Challan #" },
    value: { text: challanId },
    subTitle: { text: issuedDate },
    icon: { name: "copy", action: "COPY" },
    cta: { text: "+ Add", action: "ADD_CHALLAN" },
  },
  title: { text: title },
  subTitle: { text: amount },
});

const manyItems: ChallanCardSliderItem[] = [
  makeItem(
    "UP4109752230801104312",
    "Issued on 15 May, 2025",
    "Wrong side driving",
    "₹9,999",
  ),
  makeItem(
    "MH12AB1234567890",
    "Issued on 01 Jan, 2025",
    "Overspeeding",
    "₹2,000",
  ),
  makeItem(
    "DL01CA0000001",
    "Issued on 10 Mar, 2025",
    "Not wearing seat belt",
    "₹1,000",
  ),
  makeItem(
    "KA03MN9876543210",
    "Issued on 22 Feb, 2025",
    "Using mobile phone while driving on the while using phone",
    "₹5,000",
  ),
  makeItem(
    "TN07CD1122334455",
    "Issued on 05 Apr, 2025",
    "Signal jumping",
    "₹500",
  ),
  makeItem(
    "GJ05EF9988776655",
    "Issued on 18 Mar, 2025",
    "Triple riding on two-wheeler",
    "₹1,500",
  ),
];

export const Default: Story = {
  args: { items: manyItems },
  decorators: [
    (Story) => (
      <div className="w-[375px]">
        <Story />
      </div>
    ),
  ],
};

export const TwoCards: Story = {
  args: { items: manyItems.slice(0, 2) },
  decorators: [
    (Story) => (
      <div className="w-[375px]">
        <Story />
      </div>
    ),
  ],
};

export const ManyCards: Story = {
  args: { items: manyItems },
  decorators: [
    (Story) => (
      <div className="w-[375px]">
        <Story />
      </div>
    ),
  ],
};

export const SingleCard: Story = {
  args: { items: [manyItems[0]] },
  decorators: [
    (Story) => (
      <div className="w-[375px]">
        <Story />
      </div>
    ),
  ],
};

export const LongTitle: Story = {
  args: {
    items: [
      makeItem(
        "UP4109752230801104312",
        "Issued on 15 May, 2025",
        "Using mobile phone while driving on the national highway",
        "₹5,000",
      ),
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-[375px]">
        <Story />
      </div>
    ),
  ],
};
