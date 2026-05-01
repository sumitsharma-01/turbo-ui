import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import Loader from "./index";

const meta: Meta<typeof Loader> = {
  title: "Components/Loader",
  component: Loader,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A customizable loader/spinner component that can be used standalone or as an overlay. Perfect for indicating loading states in your application.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg", "xl"],
      description: "Size of the loader",
    },
    color: {
      control: { type: "select" },
      options: ["primary", "white", "dark"],
      description: "Color of the loader",
    },
    overlay: {
      control: { type: "boolean" },
      description: "Whether to show loader in overlay mode",
    },
    overlayBg: {
      control: { type: "text" },
      description: "Overlay background color (only when overlay is true)",
    },
    className: {
      control: { type: "text" },
      description: "Custom className for additional styling",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default loader
export const Default: Story = {
  args: {
    size: "md",
    color: "primary",
  },
};

// Small size
export const Small: Story = {
  args: {
    size: "sm",
    color: "primary",
  },
};

// Medium size (default)
export const Medium: Story = {
  args: {
    size: "md",
    color: "primary",
  },
};

// Large size
export const Large: Story = {
  args: {
    size: "lg",
    color: "primary",
  },
};

// Extra Large size
export const ExtraLarge: Story = {
  args: {
    size: "xl",
    color: "primary",
  },
};

// Primary color (default)
export const PrimaryColor: Story = {
  args: {
    size: "md",
    color: "primary",
  },
};

// White color (for dark backgrounds)
export const WhiteColor: Story = {
  args: {
    size: "md",
    color: "white",
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};

// Dark color (for light backgrounds)
export const DarkColor: Story = {
  args: {
    size: "md",
    color: "dark",
  },
};

// All sizes comparison
export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-320">
      <div className="flex flex-col items-center gap-80">
        <Loader size="sm" />
        <p className="text-xs">Small</p>
      </div>
      <div className="flex flex-col items-center gap-80">
        <Loader size="md" />
        <p className="text-xs">Medium</p>
      </div>
      <div className="flex flex-col items-center gap-80">
        <Loader size="lg" />
        <p className="text-xs">Large</p>
      </div>
      <div className="flex flex-col items-center gap-80">
        <Loader size="xl" />
        <p className="text-xs">XL</p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Comparison of all available loader sizes",
      },
    },
  },
};

// All colors comparison
export const AllColors: Story = {
  render: () => (
    <div className="flex items-center gap-320">
      <div className="flex flex-col items-center gap-80">
        <Loader color="primary" />
        <p className="text-xs">Primary</p>
      </div>
      <div className="flex flex-col items-center gap-80 p-160 bg-slate-900 rounded">
        <Loader color="white" />
        <p className="text-xs text-white-500">White</p>
      </div>
      <div className="flex flex-col items-center gap-80">
        <Loader color="dark" />
        <p className="text-xs">Dark</p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Comparison of all available loader colors",
      },
    },
  },
};

// Overlay mode
export const WithOverlay: Story = {
  args: {
    size: "lg",
    color: "white",
    overlay: true,
    overlayBg: "rgba(0, 0, 0, 0.5)",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Loader with overlay mode - useful for blocking interactions while loading. Note: In Storybook, the overlay is contained within the story canvas.",
      },
    },
  },
};

// Custom overlay background
export const CustomOverlayBackground: Story = {
  args: {
    size: "lg",
    color: "primary",
    overlay: true,
    overlayBg: "rgba(255, 255, 255, 0.9)",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Loader with custom light overlay background - demonstrates flexibility of overlay styling.",
      },
    },
  },
};

// In-content loading (typical use case)
export const InContentLoading: Story = {
  render: () => (
    <div className="w-[400px] h-[300px] border border-slate-200 rounded-lg flex items-center justify-center bg-white-500">
      <Loader size="md" color="primary" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Typical use case: Loader centered within a content area while data is being fetched.",
      },
    },
  },
};

// Filter overlay example (like the image)
export const FilterOverlay: Story = {
  render: () => (
    <div className="relative w-full h-[400px]">
      {/* Mock filter content */}
      <div className="p-240 bg-[#3730a3] text-white-500 h-full">
        <div className="flex items-center justify-between mb-240">
          <h2 className="text-fs-190 font-semibold">Filter</h2>
          <span className="text-fs-150">All filters &gt;</span>
        </div>

        <div className="space-y-160">
          <div>
            <h3 className="text-fs-130 mb-80">Model</h3>
            <div className="flex gap-80">
              <div className="px-120 py-60 bg-white-500 rounded-full text-slate-900 text-fs-110">
                Baleno (100)
              </div>
              <div className="px-120 py-60 bg-white-500 rounded-full text-slate-900 text-fs-110">
                Honda City (100)
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-fs-130 mb-80">Budget</h3>
            <div className="px-120 py-60 bg-gray-400 rounded-full text-slate-900 text-fs-110 inline-block">
              Under 3 Lakhs (100)
            </div>
          </div>

          <div>
            <h3 className="text-fs-130 mb-80">Fuel type</h3>
            <div className="flex gap-80">
              <div className="px-120 py-60 bg-gray-400 rounded-full text-slate-900 text-fs-110">
                Petrol (100)
              </div>
              <div className="px-120 py-60 bg-gray-400 rounded-full text-slate-900 text-fs-110">
                Diesel (100)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Loader overlay */}
      <div className="absolute inset-0 bg-[rgba(0,0,0,0.3)] flex items-center justify-center">
        <Loader size="lg" color="white" />
      </div>
    </div>
  ),
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          "Example matching the provided design: Filter UI with loader overlay during data loading.",
      },
    },
  },
};
