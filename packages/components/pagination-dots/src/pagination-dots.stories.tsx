import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import PaginationDots from ".";
import { Modes } from "../../../../utils/mode";

const meta: Meta<typeof PaginationDots> = {
  title: "Atoms/PaginationDots",
  component: PaginationDots,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    total: {
      control: { type: "number", min: 1, max: 20 },
      description: "Total number of slides/items",
    },
    current: {
      control: { type: "number", min: 0, max: 19 },
      description: "Current active slide index (0-based)",
    },
    theme: {
      control: { type: "select" },
      options: [Modes.Light, Modes.Dark],
      description: "Theme for the dots",
    },
    maxVisibleDots: {
      control: { type: "number", min: 3, max: 15 },
      description: "Maximum number of visible dots before truncation",
    },
    onDotClick: {
      action: "clicked",
      description: "Callback when a dot is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    total: 5,
    current: 0,
    theme: Modes.Light,
    maxVisibleDots: 7,
  },
};

export const MiddleSlide: Story = {
  args: {
    total: 5,
    current: 2,
    theme: Modes.Light,
    maxVisibleDots: 7,
  },
};

export const LastSlide: Story = {
  args: {
    total: 5,
    current: 4,
    theme: Modes.Light,
    maxVisibleDots: 7,
  },
};

export const DarkTheme: Story = {
  args: {
    total: 5,
    current: 2,
    theme: Modes.Dark,
    maxVisibleDots: 7,
  },
  decorators: [
    (Story) => (
      <div className="bg-slate-900 p-400 rounded-80">
        <Story />
      </div>
    ),
  ],
};

export const ManyDots: Story = {
  args: {
    total: 15,
    current: 7,
    theme: Modes.Light,
    maxVisibleDots: 7,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Shows truncation behavior when there are more slides than maxVisibleDots.",
      },
    },
  },
};

export const TruncationAtStart: Story = {
  args: {
    total: 15,
    current: 12,
    theme: Modes.Light,
    maxVisibleDots: 7,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Shows truncation indicator at the start when viewing later slides.",
      },
    },
  },
};

export const TruncationAtEnd: Story = {
  args: {
    total: 15,
    current: 2,
    theme: Modes.Light,
    maxVisibleDots: 7,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Shows truncation indicator at the end when viewing earlier slides.",
      },
    },
  },
};

export const Interactive: Story = {
  render: () => {
    const [current, setCurrent] = useState(0);
    const total = 8;

    return (
      <div className="flex flex-col items-center gap-4">
        <div className="text-lg font-semibold">
          Slide {current + 1} of {total}
        </div>
        <PaginationDots
          total={total}
          current={current}
          onDotClick={setCurrent}
          theme={Modes.Light}
        />
        <div className="flex gap-2 mt-4">
          <button
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
            onClick={() => setCurrent((c) => Math.max(0, c - 1))}
            disabled={current === 0}
          >
            Previous
          </button>
          <button
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
            onClick={() => setCurrent((c) => Math.min(total - 1, c + 1))}
            disabled={current === total - 1}
          >
            Next
          </button>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example with clickable dots and navigation buttons.",
      },
    },
  },
};

export const SingleDot: Story = {
  args: {
    total: 1,
    current: 0,
    theme: Modes.Light,
  },
  parameters: {
    docs: {
      description: {
        story: "When there's only one slide, no dots are shown.",
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h3 className="mb-4 text-lg font-semibold">Light Theme - Few Dots</h3>
        <PaginationDots
          total={5}
          current={2}
          onDotClick={() => {}}
          theme={Modes.Light}
        />
      </div>
      <div>
        <h3 className="mb-4 text-lg font-semibold">
          Light Theme - Many Dots (with truncation)
        </h3>
        <PaginationDots
          total={15}
          current={7}
          onDotClick={() => {}}
          theme={Modes.Light}
          maxVisibleDots={7}
        />
      </div>
      <div className="bg-slate-900 p-400 rounded-80">
        <h3 className="mb-4 text-lg font-semibold text-white">
          Dark Theme - Few Dots
        </h3>
        <PaginationDots
          total={5}
          current={2}
          onDotClick={() => {}}
          theme={Modes.Dark}
        />
      </div>
      <div className="bg-slate-900 p-400 rounded-80">
        <h3 className="mb-4 text-lg font-semibold text-white">
          Dark Theme - Many Dots
        </h3>
        <PaginationDots
          total={15}
          current={7}
          onDotClick={() => {}}
          theme={Modes.Dark}
          maxVisibleDots={7}
        />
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
