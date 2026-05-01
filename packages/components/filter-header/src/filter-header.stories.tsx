import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import FilterHeader from "./index";

const meta: Meta<typeof FilterHeader> = {
  title: "Components/FilterHeader",
  component: FilterHeader,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "object",
      description: "Title configuration with text",
    },
    subTitle: {
      control: "object",
      description: "Optional subtitle configuration with text",
    },
    cta: {
      control: "object",
      description: "Optional CTA link button configuration",
    },
    className: {
      control: "text",
      description: "Additional CSS classes",
    },
  },
};

export default meta;
type Story = StoryObj<typeof FilterHeader>;

/**
 * Default playground with all controls available.
 * Use the Controls panel to experiment with different configurations.
 */
export const Playground: Story = {
  args: {
    title: { text: "Budget" },
    subTitle: { text: "Set your price range" },
    cta: {
      text: "Clear All",
      onClick: () => alert("Clear All clicked"),
    },
  },
};

/**
 * Interactive example with state management.
 * Demonstrates dynamic subtitle and conditional cta button.
 */
export const Interactive: Story = {
  render: function InteractiveComponent() {
    const [filterCount, setFilterCount] = React.useState(3);
    const [showSubTitle, setShowSubTitle] = React.useState(true);

    return (
      <div className="flex flex-col gap-240">
        <FilterHeader
          title={{ text: "Active Filters" }}
          subTitle={
            showSubTitle
              ? {
                  text: `You have ${filterCount} filter${filterCount !== 1 ? "s" : ""} applied`,
                }
              : undefined
          }
          cta={
            filterCount > 0
              ? {
                  text: "Clear All",
                  onClick: () => setFilterCount(0),
                }
              : undefined
          }
        />

        <div className="flex gap-120 mt-160">
          <button
            className="px-120 py-80 bg-brand-blue-300 text-white-500 rounded-80 font-medium text-fs-130"
            onClick={() => setFilterCount((prev) => prev + 1)}
          >
            Add Filter
          </button>
          <button
            className="px-120 py-80 bg-slate-200 text-slate-950 rounded-80 font-medium text-fs-130"
            onClick={() => setShowSubTitle((prev) => !prev)}
          >
            Toggle Subtitle
          </button>
        </div>
      </div>
    );
  },
};

/**
 * Multiple headers layout example.
 * Shows different configurations side by side.
 */
export const MultipleHeaders: Story = {
  render: () => (
    <div className="flex flex-col gap-240">
      <FilterHeader
        title={{ text: "Budget" }}
        subTitle={{ text: "Set your price range" }}
        cta={{ text: "Clear" }}
      />
      <FilterHeader
        title={{ text: "Make & Model" }}
        subTitle={{ text: "Choose your preferred brand" }}
      />
      <FilterHeader title={{ text: "Fuel Type" }} cta={{ text: "Reset" }} />
      <FilterHeader title={{ text: "Transmission" }} />
    </div>
  ),
};
