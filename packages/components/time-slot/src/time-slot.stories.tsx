import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import TimeSlot from "./index";

const meta: Meta<typeof TimeSlot> = {
  title: "Atoms/TimeSlot",
  component: TimeSlot,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "Optional title text (e.g., 'Filling fast')",
    },
    label: {
      control: { type: "object" },
      description: "Label object with text and variant",
    },
    selected: {
      control: { type: "boolean" },
      description: "Whether the time slot is selected",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the time slot is disabled",
    },
    onClick: {
      action: "clicked",
      description: "Click handler function",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "8 AM",
  },
};

export const AllStates: Story = {
  render: () => (
    <div className="flex gap-4 flex-wrap">
      <TimeSlot title="8 AM" />
      <TimeSlot title="9 AM" selected />
      <TimeSlot title="10 AM" disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "All available states of the time slot component.",
      },
    },
  },
};

export const Interactive: Story = {
  render: function Render() {
    const [selectedIndex, setSelectedIndex] = React.useState<number | null>(
      null,
    );
    const timeSlots = [
      { title: "8 AM" },
      {
        title: "9 AM",
        label: { text: "Filling fast", variant: "warning" as const },
      },
      { title: "10 AM" },
      { title: "11 AM", label: { text: "Urgent", variant: "error" as const } },
      { title: "12 PM" },
    ];

    return (
      <div className="flex gap-2">
        {timeSlots.map((slot, index) => (
          <TimeSlot
            key={index}
            title={slot.title}
            label={slot.label}
            selected={selectedIndex === index}
            disabled={index === 2}
            onClick={() => setSelectedIndex(index)}
          />
        ))}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Interactive example with selection state management.",
      },
    },
  },
};
