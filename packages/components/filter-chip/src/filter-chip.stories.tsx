/* istanbul ignore file */
import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import FilterChip from "./index";

const meta = {
  title: "Atoms/FilterChip",
  component: FilterChip,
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
      description: "Whether the chip is in selected state",
    },
    inverse: {
      control: { type: "boolean" },
      description: "Inverse theme for dark backgrounds",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the chip is disabled",
    },
    onClick: {
      action: "clicked",
      description: "Click handler called when chip is clicked",
    },
  },
} satisfies Meta<typeof FilterChip>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default props for reuse
const defaultProps = {
  label: "T1 H6 med",
  caption: "(Cap)",
  icon: "car-filled",
  showIconBg: true,
  selected: false,
  inverse: false,
} as const;

// Default state
export const Default: Story = {
  args: defaultProps,
};

// Selected state
export const Selected: Story = {
  args: {
    ...defaultProps,
    selected: true,
  },
};

// Without icon background
export const NoIconBackground: Story = {
  args: {
    ...defaultProps,
    showIconBg: false,
  },
};

// Selected without icon background
export const SelectedNoIconBackground: Story = {
  args: {
    ...defaultProps,
    showIconBg: false,
    selected: true,
  },
};

// Inverse theme
export const Inverse: Story = {
  args: {
    ...defaultProps,
    inverse: true,
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};

// Inverse selected
export const InverseSelected: Story = {
  args: {
    ...defaultProps,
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
    ...defaultProps,
    showIconBg: false,
    inverse: true,
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};

// Inverse selected without icon background
export const InverseSelectedNoIconBackground: Story = {
  args: {
    ...defaultProps,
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

    const chips = [
      { id: "option1", label: "Sedan", caption: "(120)", icon: "car-filled" },
      { id: "option2", label: "SUV", caption: "(85)", icon: "car-filled" },
      {
        id: "option3",
        label: "Hatchback",
        caption: "(45)",
        icon: "car-filled",
      },
    ];

    return (
      <div className="flex flex-wrap gap-80">
        {chips.map((chip) => (
          <FilterChip
            key={chip.id}
            label={chip.label}
            caption={chip.caption}
            icon={chip.icon}
            showIconBg={true}
            selected={selected === chip.id}
            onClick={() => setSelected(chip.id === selected ? null : chip.id)}
          />
        ))}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Interactive filter chips that can be selected/deselected.",
      },
    },
  },
};

// Variant showcase component
const VariantSection: React.FC<{
  title: string;
  inverse?: boolean;
  showIconBg: boolean;
}> = ({ title, inverse = false, showIconBg }) => (
  <div className="space-y-3">
    <h3
      className={`text-sm font-semibold ${inverse ? "text-white" : "text-gray-900"}`}
    >
      {title}
    </h3>
    <div className="flex flex-wrap gap-80">
      <FilterChip
        label="Not Selected"
        caption="(Cap)"
        icon="car-filled"
        showIconBg={showIconBg}
        selected={false}
        inverse={inverse}
      />
      <FilterChip
        label="Selected"
        caption="(Cap)"
        icon="car-filled"
        showIconBg={showIconBg}
        selected={true}
        inverse={inverse}
      />
    </div>
  </div>
);

// All variants showcase
export const AllVariants: Story = {
  render: () => (
    <div className="space-y-6 max-w-4xl">
      <VariantSection
        title="Default Theme - With Icon Background"
        showIconBg={true}
      />
      <VariantSection
        title="Default Theme - Without Icon Background"
        showIconBg={false}
      />
      <div className="bg-brand-blue-300 p-4 rounded-lg space-y-6">
        <VariantSection
          title="Inverse Theme - With Icon Background"
          inverse={true}
          showIconBg={true}
        />
        <VariantSection
          title="Inverse Theme - Without Icon Background"
          inverse={true}
          showIconBg={false}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Complete showcase of all filter chip variants with different states and themes.",
      },
    },
  },
};
