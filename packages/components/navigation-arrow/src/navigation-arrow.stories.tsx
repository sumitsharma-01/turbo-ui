import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import NavigationArrow from ".";
import { Modes } from "../../../../utils/mode";

const meta: Meta<typeof NavigationArrow> = {
  title: "Atoms/NavigationArrow",
  component: NavigationArrow,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    direction: {
      control: { type: "select" },
      options: ["left", "right"],
      description: "Direction of the arrow",
    },
    theme: {
      control: { type: "select" },
      options: [Modes.Light, Modes.Dark],
      description: "Theme for the arrow",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the arrow is disabled",
    },
    onClick: {
      action: "clicked",
      description: "Click handler for the arrow",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const LeftArrow: Story = {
  args: {
    direction: "left",
    theme: Modes.Light,
    disabled: false,
  },
  decorators: [
    (Story) => (
      <div className="h-50 flex items-center">
        <Story />
      </div>
    ),
  ],
};

export const RightArrow: Story = {
  args: {
    direction: "right",
    theme: Modes.Light,
    disabled: false,
  },
  decorators: [
    (Story) => (
      <div className="h-50 flex items-center">
        <Story />
      </div>
    ),
  ],
};

export const DarkThemeLeft: Story = {
  args: {
    direction: "left",
    theme: Modes.Dark,
    disabled: false,
  },
  decorators: [
    (Story) => (
      <div className="h-50 flex items-center bg-slate-900 p-5">
        <Story />
      </div>
    ),
  ],
};

export const DarkThemeRight: Story = {
  args: {
    direction: "right",
    theme: Modes.Dark,
    disabled: false,
  },
  decorators: [
    (Story) => (
      <div className="h-50 flex items-center bg-slate-900 p-5">
        <Story />
      </div>
    ),
  ],
};

export const DisabledArrow: Story = {
  args: {
    direction: "right",
    theme: Modes.Light,
    disabled: true,
  },
  decorators: [
    (Story) => (
      <div className="h-50 flex items-center">
        <Story />
      </div>
    ),
  ],
};

export const Interactive: Story = {
  render: () => {
    const [count, setCount] = useState(0);
    return (
      <div className="flex items-center gap-10 h-50">
        <NavigationArrow
          direction="left"
          onClick={() => setCount((c) => c - 1)}
          theme={Modes.Light}
        />
        <span className="text-2xl font-bold min-w-15 text-center">{count}</span>
        <NavigationArrow
          direction="right"
          onClick={() => setCount((c) => c + 1)}
          theme={Modes.Light}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Interactive example showing both arrows controlling a counter.",
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h3 className="mb-4 text-lg font-semibold">Light Theme</h3>
        <div className="flex gap-400 h-50 items-center">
          <NavigationArrow
            direction="left"
            onClick={() => {}}
            theme={Modes.Light}
          />
          <NavigationArrow
            direction="right"
            onClick={() => {}}
            theme={Modes.Light}
          />
        </div>
      </div>
      <div className="bg-slate-900 p-5 80">
        <h3 className="mb-4 text-lg font-semibold text-white">Dark Theme</h3>
        <div className="flex gap-400 h-1000 items-center">
          <NavigationArrow
            direction="left"
            onClick={() => {}}
            theme={Modes.Dark}
          />
          <NavigationArrow
            direction="right"
            onClick={() => {}}
            theme={Modes.Dark}
          />
        </div>
      </div>
      <div>
        <h3 className="mb-4 text-lg font-semibold">Disabled State</h3>
        <div className="flex gap-400 h-1000 items-center">
          <NavigationArrow
            direction="left"
            onClick={() => {}}
            theme={Modes.Light}
            disabled
          />
          <NavigationArrow
            direction="right"
            onClick={() => {}}
            theme={Modes.Light}
            disabled
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Overview of all available variants and states.",
      },
    },
  },
};
