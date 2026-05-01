import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import TransparentHeader from "./index";

const meta: Meta<typeof TransparentHeader> = {
  title: "Components/TransparentHeader",
  component: TransparentHeader,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    leftIcon: {
      control: { type: "select" },
      options: [
        "chevron-left-outline",
        "arrow-left-outline",
        "home-round-door-outline",
        "car-outline",
        "call-outline",
        "location-outline",
        "magnifying-glass-outline",
      ],
      description:
        'IcoMoon icon token for left icon (e.g., "chevron-left-outline")',
    },
    rightIcon: {
      control: { type: "select" },
      options: [
        "bars-three-outline",
        "bell-outline",
        "plus-large-outline",
        "chevron-right-outline",
        "magnifying-glass-outline",
        "call-outline",
      ],
      description:
        'IcoMoon icon token for right icon (e.g., "bars-three-outline")',
    },
    background: {
      control: { type: "text" },
      description: "CSS background value (e.g., gradient, color, etc.)",
    },
    onLeftIconClick: {
      action: "leftIconClicked",
      description: "Callback when left icon is clicked",
    },
    onRightIconClick: {
      action: "rightIconClicked",
      description: "Callback when right icon is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Background content component for demo
const BackgroundContent = () => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
    <div className="pt-540 px-4 space-y-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Transparent Header Demo
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          This demonstrates how the transparent header overlays content while
          remaining interactive. Scroll down to see more content behind the
          header.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-md p-6">
              <div className="w-full h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-md mb-4"></div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Card {i + 1}
              </h3>
              <p className="text-gray-600">
                This is sample content that appears behind the transparent
                header. The header should overlay this content seamlessly.
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-500">Keep scrolling to see more content...</p>
        </div>

        <div className="mt-16 space-y-4">
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-sm p-4">
              <p className="text-gray-700">
                Additional content item {i + 1}. This content demonstrates how
                the transparent header remains fixed while content scrolls
                underneath.
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export const Default: Story = {
  render: (args) => {
    const [leftClicks, setLeftClicks] = useState(0);
    const [rightClicks, setRightClicks] = useState(0);

    return (
      <div className="relative">
        <BackgroundContent />

        {/* Fixed positioned transparent header */}
        <div className="fixed top-0 left-0 right-0 z-50">
          <TransparentHeader
            {...args}
            leftIcon="arrow-left-outline"
            rightIcon="bars-three-outline"
            background="linear-gradient(180deg, rgba(0, 0, 0, 0.61) 0%, rgba(255, 255, 255, 0) 100%)"
            onLeftIconClick={() => {
              setLeftClicks((prev) => prev + 1);
              args.onLeftIconClick?.();
            }}
            onRightIconClick={() => {
              setRightClicks((prev) => prev + 1);
              args.onRightIconClick?.();
            }}
          />
        </div>

        {/* Click counter overlay */}
        <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 border">
          <div className="text-sm font-medium text-gray-700">
            <div>Left clicks: {leftClicks}</div>
            <div>Right clicks: {rightClicks}</div>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive transparent header with fixed positioning over scrollable content. Use the controls to change icons and click them to see interaction feedback.",
      },
    },
  },
};
