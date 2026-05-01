import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import BreadcrumbList from "./index";
import type { BreadcrumbItem } from "./index";

const meta: Meta<typeof BreadcrumbList> = {
  title: "Components/BreadcrumbList",
  component: BreadcrumbList,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    items: {
      control: { type: "object" },
      description: "Array of breadcrumb items to display",
    },
    selectedItemIndex: {
      control: { type: "number" },
      description:
        "Index of the selected/active item (defaults to 0, negative values select from end)",
    },
    addSchema: {
      control: { type: "boolean" },
      description:
        "Whether to add JSON-LD schema markup for SEO (defaults to true)",
    },
    onItemClick: {
      action: "item clicked",
      description:
        "Callback function when a breadcrumb item with redirection is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultItems: BreadcrumbItem[] = [
  {
    id: "1157ce31-ff12-4fc8-9899-e1127d4a6e5d",
    text: "Home",
    redirection: {
      action: "DEEP_LINK",
      data: {
        url: "https://www.cars24.com/",
        isSeo: false,
      },
      buTag: "bu_home",
    },
  },
  {
    id: "0786a01d-cb1b-4d29-a55d-d3688d5a2779",
    text: "Challan",
  },
];

const threeItems: BreadcrumbItem[] = [
  {
    id: "1",
    text: "Home",
    redirection: {
      action: "DEEP_LINK",
      data: {
        url: "https://www.cars24.com/",
        isSeo: false,
      },
    },
  },
  {
    id: "2",
    text: "Services",
    redirection: {
      action: "DEEP_LINK",
      data: {
        url: "https://www.cars24.com/services/",
        isSeo: false,
      },
    },
  },
  {
    id: "3",
    text: "Traffic Challan",
  },
];

export const Default: Story = {
  args: {
    items: defaultItems,
    selectedItemIndex: 1,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default breadcrumb list with first item selected. By default, selectedItemIndex is 0.",
      },
    },
  },
};

export const LastItemSelected: Story = {
  args: {
    items: threeItems,
    selectedItemIndex: 2,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Breadcrumb list with the last item selected, showing all separators.",
      },
    },
  },
};

export const NegativeIndex: Story = {
  args: {
    items: threeItems,
    selectedItemIndex: -1,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Using negative selectedItemIndex (-1) selects the last item in the list.",
      },
    },
  },
};

export const SingleItem: Story = {
  args: {
    items: [
      {
        id: "1",
        text: "Home",
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story: "Single breadcrumb item with no separators.",
      },
    },
  },
};

export const NoRedirection: Story = {
  args: {
    items: [
      {
        id: "1",
        text: "Home",
      },
      {
        id: "2",
        text: "Challan",
      },
    ],
    selectedItemIndex: 1,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Breadcrumb items without redirection links render as plain text.",
      },
    },
  },
};

export const WithClickHandler: Story = {
  args: {
    items: threeItems,
    selectedItemIndex: 2,
    onItemClick: (e, item, index) => {
      console.log("Clicked item:", item.text, "at index:", index);
      e.preventDefault();
      alert(`Clicked: ${item.text} (index: ${index})`);
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Breadcrumb list with custom click handler that prevents default navigation and shows an alert.",
      },
    },
  },
};

export const WithoutSchema: Story = {
  args: {
    items: threeItems,
    selectedItemIndex: 2,
    addSchema: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Breadcrumb list without JSON-LD schema markup. Set addSchema to false to disable SEO schema.",
      },
    },
  },
};

export const LongText: Story = {
  args: {
    items: [
      {
        id: "1",
        text: "Home",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://www.cars24.com/",
            isSeo: false,
          },
        },
      },
      {
        id: "2",
        text: "Very Long Breadcrumb Item Text That Might Need Special Handling",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://www.cars24.com/long/",
            isSeo: false,
          },
        },
      },
      {
        id: "3",
        text: "Final Item",
      },
    ],
    selectedItemIndex: 2,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Breadcrumb list with long text items to test text overflow handling.",
      },
    },
  },
};

export const TrafficChallanExample: Story = {
  args: {
    items: [
      {
        id: "1157ce31-ff12-4fc8-9899-e1127d4a6e5d",
        text: "Home",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://www.cars24.com/traffic-challan/",
            isSeo: false,
          },
          buTag: "bu_pay_challan",
        },
      },
      {
        id: "0786a01d-cb1b-4d29-a55d-d3688d5a2779",
        text: "Challan",
      },
    ],
    selectedItemIndex: 1,
  },
  parameters: {
    docs: {
      description: {
        story: "Real-world example from the traffic challan feature.",
      },
    },
  },
};

export const DarkMode: Story = {
  args: {
    items: threeItems,
    selectedItemIndex: 2,
    configuration: {
      theme: "dark",
    },
  },
  decorators: [
    (Story) => (
      <div className="bg-black p-8 w-full">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story:
          "Breadcrumb list in dark mode with black background. Text colors are white/white-alpha for better visibility.",
      },
    },
  },
};
