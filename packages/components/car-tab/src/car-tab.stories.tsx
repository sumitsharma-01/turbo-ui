import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import CarTab from "./index";

const meta: Meta<typeof CarTab> = {
  title: "Components/CarTab",
  component: CarTab,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    selected: { control: "boolean" },
    badgeCount: { control: "number" },
    regNumber: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof CarTab>;

const SAMPLE_CAR_IMAGE =
  "https://static-cdn.cars24.com/qa/cms/2026/03/26/f3409116-c5cd-44f1-9d05-1694a7179b81Transparent%201.png";

const SampleCarImage = () => (
  <img
    src={SAMPLE_CAR_IMAGE}
    alt="Kia Sonet"
    className="w-full h-full object-contain"
  />
);

export const Selected: Story = {
  args: {
    regNumber: "DL 5C A 3214",
    selected: true,
    carImage: <SampleCarImage />,
  },
  decorators: [
    (Story) => (
      <div className="p-6 bg-[#4736fe]">
        <Story />
      </div>
    ),
  ],
};

export const Unselected: Story = {
  args: {
    regNumber: "MH 6A H 7615",
    selected: false,
    carImage: <SampleCarImage />,
  },
  decorators: [
    (Story) => (
      <div className="p-6 bg-[#4736fe]">
        <Story />
      </div>
    ),
  ],
};

export const UnselectedWithBadge: Story = {
  args: {
    regNumber: "MH 6A H 7615",
    selected: false,
    badgeCount: 2,
    carImage: <SampleCarImage />,
  },
  decorators: [
    (Story) => (
      <div className="p-6 bg-[#4736fe]">
        <Story />
      </div>
    ),
  ],
};

export const WithoutImage: Story = {
  args: {
    regNumber: "DL 5C A 3214",
    selected: true,
  },
  decorators: [
    (Story) => (
      <div className="p-6 bg-[#4736fe]">
        <Story />
      </div>
    ),
  ],
};

export const AllVariants: Story = {
  render: () => (
    <div className="p-6 bg-[#4736fe] flex gap-3 items-center">
      <CarTab regNumber="DL 5C A 3214" selected carImage={<SampleCarImage />} />
      <CarTab
        regNumber="MH 6A H 7615"
        selected={false}
        carImage={<SampleCarImage />}
      />
      <CarTab
        regNumber="KA 01 AB 1234"
        selected={false}
        badgeCount={2}
        carImage={<SampleCarImage />}
      />
    </div>
  ),
};
