import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import ChallanCartCard from ".";
import type { ChallanCartCardItem } from "./types";

const meta: Meta<typeof ChallanCartCard> = {
  title: "Components/ChallanCartCard",
  component: ChallanCartCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultItem: ChallanCartCardItem = {
  id: "1",
  header: {
    label: { text: "Challan #" },
    value: { text: "UP4109752230801104312" },
    subTitle: { text: "Issued on 15 May, 2025" },
    icon: { name: "copy", action: "COPY" },
    cta: { text: "+ Add", action: "ADD_CHALLAN" },
  },
  title: { text: "Wrong side driving" },
  subTitle: { text: "₹9,999" },
};

export const Default: Story = {
  args: {
    item: defaultItem,
    onAdd: (item) => console.log("onAdd", item),
    onCopyId: (item) => console.log("onCopyId", item),
  },
  decorators: [
    (Story) => (
      <div className="w-[375px] p-160">
        <Story />
      </div>
    ),
  ],
};

export const LongTitle: Story = {
  args: {
    item: {
      id: "4",
      header: {
        label: { text: "Challan #" },
        value: { text: "MH12AB1234567890" },
        subTitle: { text: "Issued on 01 Jan, 2025" },
        icon: { name: "copy", action: "COPY" },
        cta: { text: "+ Add", action: "ADD_CHALLAN" },
      },
      title: {
        text: "Using mobile phone while driving on the national highway",
      },
      subTitle: { text: "₹1,000" },
    },
    onAdd: (item) => console.log("onAdd", item),
    onCopyId: (item) => console.log("onCopyId", item),
  },
  decorators: [
    (Story) => (
      <div className="w-[375px] p-160">
        <Story />
      </div>
    ),
  ],
};

export const WithoutCta: Story = {
  args: {
    item: {
      id: "1",
      header: {
        label: { text: "Challan #" },
        value: { text: "DL01CA0000001" },
        subTitle: { text: "Issued on 10 Mar, 2025" },
        icon: { name: "copy", action: "COPY" },
      },
      title: { text: "Not wearing seat belt" },
      subTitle: { text: "₹1,000" },
    },
    onCopyId: (item) => console.log("onCopyId", item),
  },
  decorators: [
    (Story) => (
      <div className="w-[375px] p-160">
        <Story />
      </div>
    ),
  ],
};

export const MultipleCards: Story = {
  render: () => (
    <div className="w-[375px] flex flex-col gap-120 p-160">
      <ChallanCartCard
        item={{
          id: "2",
          header: {
            label: { text: "Challan #" },
            value: { text: "UP4109752230801104312" },
            subTitle: { text: "Issued on 15 May, 2025" },
            icon: { name: "copy", action: "COPY" },
            cta: { text: "+ Add", action: "ADD_CHALLAN" },
          },
          title: { text: "Wrong side driving" },
          subTitle: { text: "₹9,999" },
        }}
        onAdd={(item) => console.log("onAdd", item)}
        onCopyId={(item) => console.log("onCopyId", item)}
      />
      <ChallanCartCard
        item={{
          id: "3",
          header: {
            label: { text: "Challan #" },
            value: { text: "MH12AB1234567890" },
            subTitle: { text: "Issued on 01 Jan, 2025" },
            icon: { name: "copy", action: "COPY" },
            cta: { text: "+ Add", action: "ADD_CHALLAN" },
          },
          title: { text: "Overspeeding" },
          subTitle: { text: "₹2,000" },
        }}
        onAdd={(item) => console.log("onAdd", item)}
        onCopyId={(item) => console.log("onCopyId", item)}
      />
    </div>
  ),
};
