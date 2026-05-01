import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import FilterDropdown from "./index";

const meta: Meta<typeof FilterDropdown> = {
  title: "Atoms/FilterDropdown",
  component: FilterDropdown,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "The main text label to display",
    },
    caption: {
      control: { type: "text" },
      description: "Optional caption text (shown in smaller font)",
    },
    icon: {
      control: { type: "text" },
      description: "Icon name from IcoMoon font",
    },
    showIconBg: {
      control: { type: "boolean" },
      description: "Whether to show background for the icon",
    },
    selected: {
      control: { type: "boolean" },
      description: "Whether the dropdown is in selected state",
    },
    inverse: {
      control: { type: "boolean" },
      description: "Inverse theme for dark backgrounds",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the dropdown is disabled",
    },
    onClick: {
      action: "clicked",
      description: "Click handler called when dropdown is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default state
export const Default: Story = {
  args: {
    label: "T1 H6 med",
    caption: "(Cap)",
    icon: "car-filled",
    showIconBg: true,
    selected: false,
    inverse: false,
  },
};

// Selected state
export const Selected: Story = {
  args: {
    label: "T1 H6 med",
    caption: "(Cap)",
    icon: "car-filled",
    showIconBg: true,
    selected: true,
    inverse: false,
  },
};

// Without icon background
export const NoIconBackground: Story = {
  args: {
    label: "T1 H6 med",
    caption: "(Cap)",
    icon: "car-filled",
    showIconBg: false,
    selected: false,
    inverse: false,
  },
};

// Selected without icon background
export const SelectedNoIconBackground: Story = {
  args: {
    label: "T1 H6 med",
    caption: "(Cap)",
    icon: "car-filled",
    showIconBg: false,
    selected: true,
    inverse: false,
  },
};

// Inverse theme
export const Inverse: Story = {
  args: {
    label: "T1 H6 med",
    caption: "(Cap)",
    icon: "car-filled",
    showIconBg: true,
    selected: false,
    inverse: true,
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};

// Inverse selected
export const InverseSelected: Story = {
  args: {
    label: "T1 H6 med",
    caption: "(Cap)",
    icon: "car-filled",
    showIconBg: true,
    selected: true,
    inverse: true,
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};

// Inverse without icon background
export const InverseNoIconBackground: Story = {
  args: {
    label: "T1 H6 med",
    caption: "(Cap)",
    icon: "car-filled",
    showIconBg: false,
    selected: false,
    inverse: true,
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};

// Inverse selected without icon background
export const InverseSelectedNoIconBackground: Story = {
  args: {
    label: "T1 H6 med",
    caption: "(Cap)",
    icon: "car-filled",
    showIconBg: false,
    selected: true,
    inverse: true,
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};

// Interactive example
export const Interactive: Story = {
  render: () => {
    const [selected, setSelected] = React.useState<string | null>(null);

    const dropdowns = [
      { id: "option1", label: "Brand", caption: "(All)", icon: "car-filled" },
      { id: "option2", label: "Model", caption: "(Any)", icon: "car-filled" },
      { id: "option3", label: "Year", caption: "(2020+)", icon: "car-filled" },
    ];

    return (
      <div className="flex flex-wrap gap-80">
        {dropdowns.map((dropdown) => (
          <FilterDropdown
            key={dropdown.id}
            label={dropdown.label}
            caption={dropdown.caption}
            icon={dropdown.icon}
            showIconBg={true}
            selected={selected === dropdown.id}
            onClick={() =>
              setSelected(dropdown.id === selected ? null : dropdown.id)
            }
          />
        ))}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Interactive filter dropdowns that can be selected/deselected.",
      },
    },
  },
};

// All variants showcase
export const AllVariants: Story = {
  render: () => (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">
          Default Theme - With Icon Background
        </h3>
        <div className="flex flex-wrap gap-80">
          <FilterDropdown
            label="Not Selected"
            caption="(Cap)"
            icon="car-filled"
            showIconBg={true}
            selected={false}
          />
          <FilterDropdown
            label="Selected"
            caption="(Cap)"
            icon="car-filled"
            showIconBg={true}
            selected={true}
          />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">
          Default Theme - Without Icon Background
        </h3>
        <div className="flex flex-wrap gap-80">
          <FilterDropdown
            label="Not Selected"
            caption="(Cap)"
            icon="car-filled"
            showIconBg={false}
            selected={false}
          />
          <FilterDropdown
            label="Selected"
            caption="(Cap)"
            icon="car-filled"
            showIconBg={false}
            selected={true}
          />
        </div>
      </div>

      <div className="space-y-3 bg-slate-900 p-4 rounded-lg">
        <h3 className="text-sm font-semibold text-white">
          Inverse Theme - With Icon Background
        </h3>
        <div className="flex flex-wrap gap-80">
          <FilterDropdown
            label="Not Selected"
            caption="(Cap)"
            icon="car-filled"
            showIconBg={true}
            selected={false}
            inverse={true}
          />
          <FilterDropdown
            label="Selected"
            caption="(Cap)"
            icon="car-filled"
            showIconBg={true}
            selected={true}
            inverse={true}
          />
        </div>
      </div>

      <div className="space-y-3 bg-slate-900 p-4 rounded-lg">
        <h3 className="text-sm font-semibold text-white">
          Inverse Theme - Without Icon Background
        </h3>
        <div className="flex flex-wrap gap-80">
          <FilterDropdown
            label="Not Selected"
            caption="(Cap)"
            icon="car-filled"
            showIconBg={false}
            selected={false}
            inverse={true}
          />
          <FilterDropdown
            label="Selected"
            caption="(Cap)"
            icon="car-filled"
            showIconBg={false}
            selected={true}
            inverse={true}
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Complete showcase of all filter dropdown variants with different states and themes.",
      },
    },
  },
};
