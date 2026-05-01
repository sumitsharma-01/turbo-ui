import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import DateSlot from "./index";

const meta: Meta<typeof DateSlot> = {
  title: "Atoms/DateSlot",
  component: DateSlot,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["default", "view-all"],
      description: "Visual style variant of the date slot",
    },
    title: {
      control: { type: "text" },
      description: 'The label text (e.g., "Tomorrow", "Today")',
    },
    subTitle: {
      control: { type: "text" },
      description: 'The date text (e.g., "20 Aug")',
    },
    selected: {
      control: { type: "boolean" },
      description: "Whether the date slot is selected",
    },
    isDisabled: {
      control: { type: "boolean" },
      description: "Whether the date slot is disabled",
    },
    onClick: {
      action: "clicked",
      description: "Click handler for the date slot",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Tomorrow",
    subTitle: "20 Aug",
    variant: "default",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-5 p-5 bg-white rounded-lg">
      <div className="flex gap-3">
        <DateSlot title="Tomorrow" subTitle="20 Aug" />
        <DateSlot title="Today" subTitle="19 Aug" />
        <DateSlot title="Monday" subTitle="21 Aug" />
      </div>
      <div className="flex gap-3">
        <DateSlot title="Tomorrow" subTitle="20 Aug" selected />
        <DateSlot title="Today" subTitle="19 Aug" selected />
        <DateSlot title="Monday" subTitle="21 Aug" selected />
      </div>
      <div className="flex gap-3">
        <DateSlot title="Tomorrow" subTitle="20 Aug" isDisabled />
        <DateSlot title="Today" subTitle="19 Aug" isDisabled />
        <DateSlot title="Monday" subTitle="21 Aug" isDisabled />
      </div>
      <div className="flex gap-3">
        <DateSlot variant="view-all" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Overview of all available variants showing different states.",
      },
    },
  },
};

export const InteractiveExample: Story = {
  render: () => {
    const [selectedDate, setSelectedDate] = React.useState<string>("20 Aug");

    return (
      <div className="flex gap-3">
        <DateSlot
          title="Today"
          subTitle="19 Aug"
          selected={selectedDate === "19 Aug"}
          onClick={() => setSelectedDate("19 Aug")}
        />
        <DateSlot
          title="Tomorrow"
          subTitle="20 Aug"
          selected={selectedDate === "20 Aug"}
          onClick={() => setSelectedDate("20 Aug")}
        />
        <DateSlot
          title="Monday"
          subTitle="21 Aug"
          selected={selectedDate === "21 Aug"}
          onClick={() => setSelectedDate("21 Aug")}
        />
        <DateSlot variant="view-all" onClick={() => setSelectedDate("all")} />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Interactive example showing how date selection works.",
      },
    },
  },
};
