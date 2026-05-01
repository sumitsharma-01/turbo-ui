import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import DateSlotSlider from "./index";

interface DateSlotItem {
  title: string;
  subTitle: string;
  value: string;
  isDisabled?: boolean;
}

const meta: Meta<typeof DateSlotSlider> = {
  title: "Components/DateSlotSlider",
  component: DateSlotSlider,
  parameters: {
    layout: "fullscreen",
    viewport: {
      defaultViewport: "mobile1",
      viewports: {
        mobile1: {
          name: "Small Mobile",
          styles: {
            width: "360px",
            height: "640px",
          },
        },
      },
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ padding: "16px", maxWidth: "360px", margin: "0 auto" }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    items: {
      control: "object",
      description: "Array of date slot items",
    },
    selectedDate: {
      control: "text",
      description: "Currently selected date",
    },
    onDateSelect: {
      action: "date-selected",
      description: "Callback when a date is selected",
    },
    onView: {
      action: "item-viewed",
      description: "Callback when an item comes into view",
    },
    showViewAll: {
      control: "boolean",
      description: 'Whether to show the "View All" option',
    },
    className: {
      control: "text",
      description: "Additional CSS classes for the slider container",
    },
    widgetHeader: {
      control: "object",
      description: "Widget header with title and optional description",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const generateDateSlots = (startDate: Date = new Date()): DateSlotItem[] => {
  const slots: DateSlotItem[] = [];
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  for (let i = 0; i < 7; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);

    let title = days[date.getDay()];
    if (i === 0) title = "Today";
    else if (i === 1) title = "Tomorrow";

    slots.push({
      title: title,
      subTitle: `${date.getDate()} ${months[date.getMonth()]}`,
      value: date.toISOString().split("T")[0], // YYYY-MM-DD format
      isDisabled: i === 5, // Disable one date for demo
    });
  }

  return slots;
};

export const Default: Story = {
  args: {
    items: generateDateSlots(),
    showViewAll: true,
    widgetHeader: {
      title: "Select date",
    },
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
};

export const Interactive: Story = {
  render: () => {
    const [selectedDate, setSelectedDate] = React.useState<string>("");
    const slots = generateDateSlots();

    // Set initial selected date to today's value
    React.useEffect(() => {
      if (slots.length > 0 && !selectedDate) {
        setSelectedDate(slots[0].value);
      }
    }, [slots, selectedDate]);

    const selectedItem = slots.find((slot) => slot.value === selectedDate);

    return (
      <div className="w-full space-y-4">
        <DateSlotSlider
          items={slots}
          selectedDate={selectedDate}
          onDateSelect={(e, item) => setSelectedDate(item.value)}
          showViewAll={true}
          widgetHeader={{
            title: "Pick a date",
          }}
        />
        <p className="text-sm text-gray-600">
          Selected Date: <strong>{selectedItem?.subTitle || "None"}</strong>{" "}
          (Value: {selectedDate})
        </p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Interactive example showing date selection in action.",
      },
    },
  },
};

export const WithoutViewAll: Story = {
  args: {
    items: generateDateSlots(),
    showViewAll: false,
    widgetHeader: {
      title: "Available dates",
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Date slider without the "View All" option.',
      },
    },
  },
};

export const WithoutWidgetHeader: Story = {
  args: {
    items: generateDateSlots(),
    showViewAll: true,
  },
  parameters: {
    docs: {
      description: {
        story: "Date slider without widget header.",
      },
    },
  },
};

export const WithOnViewInteraction: Story = {
  render: () => {
    const [selectedDate, setSelectedDate] = React.useState<string>("");
    const [viewedItems, setViewedItems] = React.useState<number[]>([]);
    const slots = generateDateSlots();

    // Set initial selected date to today's value
    React.useEffect(() => {
      if (slots.length > 0 && !selectedDate) {
        setSelectedDate(slots[0].value);
      }
    }, [slots, selectedDate]);

    const handleDateSelect = (
      e: React.MouseEvent,
      item: DateSlotItem,
      index: number,
    ) => {
      console.log("📅 Date Selected:", {
        item,
        index,
        event: e.type,
      });
      setSelectedDate(item.value);
    };

    const handleItemView = (item: DateSlotItem, index: number) => {
      console.log("👁️ Item Viewed:", {
        index,
        item,
        timestamp: new Date().toISOString(),
      });
      setViewedItems((prev) => [...new Set([...prev, index])]);
    };

    const selectedItem = slots.find((slot) => slot.value === selectedDate);

    return (
      <div className="w-full space-y-4">
        <DateSlotSlider
          items={slots}
          selectedDate={selectedDate}
          onDateSelect={handleDateSelect}
          onView={handleItemView}
          showViewAll={false}
          widgetHeader={{
            title: "Scroll to see onView logs",
            description: "Check browser console for interaction logs",
          }}
        />
        <div className="text-sm space-y-2">
          <p className="text-gray-600">
            Selected Date: <strong>{selectedItem?.subTitle || "None"}</strong>{" "}
            (Value: {selectedDate})
          </p>
          <p className="text-gray-600">
            Viewed Items: <strong>{viewedItems.length}</strong> of{" "}
            {slots.length}
          </p>
          <p className="text-xs text-gray-500">
            💡 Open browser console and scroll horizontally to see onView logs
          </p>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example demonstrating onView functionality. Open browser console and scroll horizontally to see when items come into view.",
      },
    },
  },
};
