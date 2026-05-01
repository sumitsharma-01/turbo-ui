import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import StepperBar from "./index";

const meta: Meta<typeof StepperBar> = {
  title: "Components/StepperBar",
  component: StepperBar,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    totalSteps: {
      control: { type: "number", min: 1, max: 10 },
      description: "Total number of steps",
    },
    completedSteps: {
      control: { type: "number", min: 0, max: 10 },
      description: "Number of completed steps",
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

export const Default: Story = {
  args: { totalSteps: 6, completedSteps: 0 },
};

export const PartialProgress: Story = {
  args: { totalSteps: 6, completedSteps: 3 },
};

export const NearlyComplete: Story = {
  args: { totalSteps: 6, completedSteps: 5 },
};

export const AllComplete: Story = {
  args: { totalSteps: 6, completedSteps: 6 },
};

export const ThreeSteps: Story = {
  args: { totalSteps: 3, completedSteps: 1 },
};
