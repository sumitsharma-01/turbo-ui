import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import TimeSlotLayout from "./index";

const meta: Meta<typeof TimeSlotLayout> = {
  title: "Components/TimeSlotLayout",
  component: TimeSlotLayout,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["single", "range"],
      description:
        "Layout variant - single for flex wrap, range for 2-column grid",
    },
    sections: {
      control: { type: "object" },
      description: "2D array of time slot sections with optional titles",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample data for stories
const morningSlots = [
  {
    title: "8 AM",
    value: "08:00",
    label: { text: "Filling fast", variant: "warning" as const },
  },
  { title: "9 AM", value: "09:00" },
  { title: "10 AM", value: "10:00" },
  { title: "11 AM", value: "11:00" },
  {
    title: "12 PM",
    value: "12:00",
    label: { text: "Filling fast", variant: "warning" as const },
  },
  { title: "1 PM", value: "13:00" },
];

const afternoonSlots = [
  { title: "2 PM", value: "14:00" },
  { title: "3 PM", value: "15:00" },
  { title: "4 PM", value: "16:00" },
  { title: "5 PM", value: "17:00" },
  { title: "6 PM", value: "18:00" },
  { title: "7 PM", value: "19:00" },
];

const rangeSlots = [
  { title: "8 AM - 10 AM", value: "08:00-10:00" },
  { title: "10 AM - 12 PM", value: "10:00-12:00" },
  { title: "2 PM - 4 PM", value: "14:00-16:00" },
  { title: "12 AM - 2 PM", value: "12:00-14:00" },
  { title: "4 PM - 6 PM", value: "16:00-18:00" },
  { title: "6 PM - 8 PM", value: "18:00-20:00" },
  { title: "8 PM - 10 PM", value: "20:00-22:00" },
  { title: "10 PM - 12 AM", value: "22:00-24:00" },
];

export const Interactive: Story = {
  render: function Render() {
    const [selectedTime, setSelectedTime] = React.useState<string | undefined>(
      undefined,
    );

    const handleSlotClick = (
      e: React.MouseEvent,
      slot: { title: string; disabled?: boolean; label?: { text: string } },
      sectionIndex: number,
    ) => {
      console.log("🕐 TimeSlot clicked:", {
        slot: slot.title,
        sectionIndex,
        currentlySelected: selectedTime,
        disabled: slot.disabled,
        label: slot.label?.text || "No label",
      });

      if (slot.disabled) {
        console.log("❌ Slot is disabled, click ignored");
        return;
      }

      // Toggle selection - if already selected, deselect; otherwise select
      const newSelectedTime =
        selectedTime === slot.title ? undefined : slot.title;

      setSelectedTime(newSelectedTime);

      console.log("📊 Updated selection state:", {
        previousSelection: selectedTime,
        newSelection: newSelectedTime,
        action: newSelectedTime ? "selected" : "deselected",
      });

      // Also log the complete selected time for easy inspection
      console.log("🔍 Complete selectedTime:", newSelectedTime);
    };

    const interactiveSlots = [
      {
        title: "8 AM",
        value: "08:00",
        label: { text: "Filling fast", variant: "warning" as const },
      },
      { title: "9 AM", value: "09:00" },
      { title: "10 AM", value: "10:00" },
      {
        title: "11 AM",
        value: "11:00",
        label: { text: "Urgent", variant: "error" as const },
      },
      { title: "12 PM", value: "12:00" },
      { title: "1 PM", value: "13:00" },
    ].map((slot, index) => ({
      ...slot,
      disabled: index === 2, // 10 AM is disabled
    }));

    const afternoonInteractiveSlots = [
      { title: "2 PM", value: "14:00" },
      { title: "3 PM", value: "15:00" },
      { title: "4 PM", value: "16:00" },
      { title: "5 PM", value: "17:00" },
      { title: "6 PM", value: "18:00" },
      { title: "7 PM", value: "19:00" },
    ].map((slot, index) => ({
      ...slot,
      disabled: index === 2, // 4 PM is disabled
    }));

    // Log initial render and current state
    console.log("🎨 Interactive TimeSlotLayout rendered with sections:", {
      morningSlots: interactiveSlots.length,
      afternoonSlots: afternoonInteractiveSlots.length,
      currentlySelected: selectedTime || "None",
    });

    // Log the current selected time for inspection
    console.log("📋 Current selectedTime:", selectedTime);

    return (
      <div style={{ width: "360px" }}>
        <TimeSlotLayout
          variant="single"
          selectedTime={selectedTime}
          sections={[
            {
              title: "Morning ☀️",
              subSections: interactiveSlots,
            },
            {
              title: "Afternoon 🌤️",
              subSections: afternoonInteractiveSlots,
            },
          ]}
          onClick={handleSlotClick}
          widgetHeader={{
            title: "Select Your Preferred Time",
            subTitle: "Click on available slots to select them",
            description:
              "You can select multiple time slots. Disabled slots cannot be selected.",
          }}
        />
        <div
          style={{
            marginTop: "16px",
            padding: "12px",
            backgroundColor: "#f8f9fa",
            borderRadius: "8px",
          }}
        >
          <h4
            style={{ margin: "0 0 8px 0", fontSize: "14px", fontWeight: "600" }}
          >
            Selected Slots:
          </h4>
          <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
            {selectedTime || "None selected"}
          </p>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example showing onClick functionality. Click on time slots to select/deselect them. Some slots are disabled and cannot be clicked.",
      },
    },
  },
};

export const SingleVariant: Story = {
  args: {
    variant: "single",
    sections: [
      {
        title: "Morning ☀️",
        subTitle: "Select your preferred time for the morning",
        subSections: morningSlots,
      },
      {
        title: "Afternoon 🌤️",
        // subTitle: "Select your preferred time for the afternoon",
        subSections: afternoonSlots,
      },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ width: "360px" }}>
        <Story />
      </div>
    ),
  ],
};

export const RangeVariant: Story = {
  args: {
    variant: "range",
    sections: [
      {
        title: "Morning ☀️",
        subSections: rangeSlots.slice(0, 4),
      },
      {
        title: "Afternoon 🌤️",
        subSections: rangeSlots.slice(4),
      },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ width: "360px" }}>
        <Story />
      </div>
    ),
  ],
};

export const SingleWithoutCategories: Story = {
  args: {
    variant: "single",
    selectedTime: "10:00",
    sections: [
      {
        subSections: [
          { title: "8 AM", value: "08:00" },
          { title: "9 AM", value: "09:00" },
          { title: "10 AM", value: "10:00" },
          { title: "11 AM", value: "11:00" },
          { title: "12 PM", value: "12:00" },
          { title: "1 PM", value: "13:00" },
          { title: "2 PM", value: "14:00" },
          { title: "3 PM", value: "15:00" },
          { title: "4 PM", value: "16:00" },
          { title: "5 PM", value: "17:00" },
          { title: "6 PM", value: "18:00" },
          { title: "7 PM", value: "19:00" },
          { title: "8 PM", value: "20:00" },
          { title: "9 PM", value: "21:00" },
          { title: "10 PM", value: "22:00" },
          { title: "11 PM", value: "23:00" },
        ],
      },
    ],
    widgetHeader: {
      title: "Select time",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "360px" }}>
        <Story />
      </div>
    ),
  ],
};

export const RangeWithoutCategories: Story = {
  args: {
    variant: "range",
    sections: [
      {
        subSections: rangeSlots,
      },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ width: "360px" }}>
        <Story />
      </div>
    ),
  ],
};

export const WithDisabledSlots: Story = {
  args: {
    variant: "single",
    selectedTime: "09:00",
    sections: [
      {
        subSections: [
          {
            title: "8 AM",
            value: "08:00",
            label: { text: "Filling fast", variant: "warning" as const },
          },
          { title: "9 AM", value: "09:00" },
          { title: "10 AM", value: "10:00", isDisabled: true },
          { title: "11 AM", value: "11:00" },
          { title: "12 PM", value: "12:00", isDisabled: true },
          { title: "1 PM", value: "13:00" },
          { title: "2 PM", value: "14:00" },
          {
            title: "3 PM",
            value: "15:00",
            label: { text: "Urgent", variant: "error" as const },
            isDisabled: true,
          },
        ],
      },
    ],
    widgetHeader: {
      title: "Available Times",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "360px" }}>
        <Story />
      </div>
    ),
  ],
};
