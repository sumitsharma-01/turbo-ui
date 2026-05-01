import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import RangeInput from "./RangeInput";

const meta: Meta<typeof RangeInput> = {
  title: "Atoms/RangeInput",
  component: RangeInput,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "RangeInput is a slider component with an optional input field, used for selecting numeric values within a range.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description: "Label text for the input",
    },
    value: {
      control: "number",
      description: "Current value",
    },
    min: {
      control: "number",
      description: "Minimum value",
    },
    max: {
      control: "number",
      description: "Maximum value",
    },
    step: {
      control: "number",
      description: "Step increment",
    },
    prefix: {
      control: "text",
      description: "Prefix for displayed value (e.g., $, ₹)",
    },
    suffix: {
      control: "text",
      description: "Suffix for displayed value (e.g., %, years)",
    },
    icon: {
      control: "text",
      description: "Icon class name to show in input field",
    },
    showTooltip: {
      control: "boolean",
      description: "Show tooltip icon next to label",
    },
    tooltipText: {
      control: "text",
      description: "Tooltip text content",
    },
    hideInput: {
      control: "boolean",
      description: "Hide the input field, show only slider",
    },
  },
};

export default meta;
type Story = StoryObj<typeof RangeInput>;

// Wrapper component to handle state
const RangeInputWrapper = (props: React.ComponentProps<typeof RangeInput>) => {
  const [value, setValue] = useState(props.value);
  return (
    <div className="w-[320px]">
      <RangeInput {...props} value={value} onChange={setValue} />
    </div>
  );
};

export const Default: Story = {
  args: {
    label: "Loan amount",
    value: 50000,
    min: 10000,
    max: 200000,
    step: 1000,
    prefix: "₹ ",
    icon: "currency-rupees-filled",
    showTooltip: true,
    tooltipText: "Enter the loan amount",
  },
  render: (args) => <RangeInputWrapper {...args} />,
};

export const WithDollarIcon: Story = {
  args: {
    label: "Car's drive-away Price",
    value: 3600,
    min: 2000,
    max: 200000,
    step: 100,
    prefix: "$ ",
    icon: "currency-dollar-money-filled",
    showTooltip: true,
    tooltipText: "Enter the car's price",
  },
  render: (args) => <RangeInputWrapper {...args} />,
};

export const WithDirhamIcon: Story = {
  args: {
    label: "Monthly Salary",
    value: 37900,
    min: 3000,
    max: 200000,
    step: 1000,
    prefix: "AED ",
    icon: "currency-dirham-money-filled",
    showTooltip: true,
    tooltipText: "Enter your monthly salary",
  },
  render: (args) => <RangeInputWrapper {...args} />,
};

export const Tenure: Story = {
  args: {
    label: "Term of loan (years)",
    value: 5,
    min: 1,
    max: 10,
    step: 1,
    suffix: " years",
    icon: "clock-timer-outline",
    showTooltip: true,
    tooltipText: "Select loan tenure",
  },
  render: (args) => <RangeInputWrapper {...args} />,
};

export const InterestRate: Story = {
  args: {
    label: "Interest rate",
    value: 7.5,
    min: 3,
    max: 20,
    step: 0.5,
    suffix: "%",
    icon: "percent-sales-outline",
    showTooltip: true,
    tooltipText: "Current interest rate",
  },
  render: (args) => <RangeInputWrapper {...args} />,
};

export const WithoutIcon: Story = {
  args: {
    label: "Amount",
    value: 5000,
    min: 1000,
    max: 50000,
    step: 500,
    prefix: "₹ ",
    showTooltip: false,
  },
  render: (args) => <RangeInputWrapper {...args} />,
};

export const WithoutTooltip: Story = {
  args: {
    label: "Deposit amount",
    value: 10000,
    min: 0,
    max: 100000,
    step: 1000,
    prefix: "$ ",
    icon: "currency-dollar-money-filled",
    showTooltip: false,
  },
  render: (args) => <RangeInputWrapper {...args} />,
};

export const SliderOnly: Story = {
  args: {
    label: "Deposit amount",
    value: 10000,
    min: 2000,
    max: 200000,
    step: 100,
    prefix: "$ ",
    showTooltip: true,
    tooltipText: "Enter your deposit",
    hideInput: true,
  },
  render: (args) => <RangeInputWrapper {...args} />,
};
