import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import CarPreview from "./index";

const carImageUrl =
  "https://static-cdn.cars24.com/qa/cms/2026/03/16/c298156f-b9bd-4bba-9fce-0949ce0724a1car_placeholder1.svg";
const backgroundUrl =
  "https://static-cdn.cars24.com/qa/cms/2026/03/16/f6a07baa-1805-4d4c-a567-3bc8e174e9ffCar%20context.svg";

const meta: Meta<typeof CarPreview> = {
  title: "Components/CarPreview",
  component: CarPreview,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="p-200 w-336 overflow-hidden">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    url: carImageUrl,
    alt: "2021 Maruti Suzuki Swift",
    title: "2021 Maruti Suzuki Swift",
    regNumber: "DL10CQ7291",
    backgroundImage: backgroundUrl,
  },
};

export const WithoutRegPlate: Story = {
  args: {
    url: carImageUrl,
    alt: "2021 Maruti Suzuki Swift",
    title: "2021 Maruti Suzuki Swift",
    backgroundImage: backgroundUrl,
  },
};

export const WithoutTitle: Story = {
  args: {
    url: carImageUrl,
    alt: "Car",
    regNumber: "DL10CQ7291",
    backgroundImage: backgroundUrl,
  },
};

export const ImageOnly: Story = {
  args: {
    url: carImageUrl,
    alt: "Car",
  },
};
