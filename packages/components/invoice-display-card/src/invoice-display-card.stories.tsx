import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import InvoiceDisplayCard from "./index";

const meta: Meta<typeof InvoiceDisplayCard> = {
  title: "Components/InvoiceDisplayCard",
  component: InvoiceDisplayCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    items: {
      control: "object",
    },
    total: {
      control: "object",
    },
    className: {
      control: "text",
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          width: "328px",
          padding: "20px",
          backgroundColor: "#1a1a1a",
          borderRadius: "12px",
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof InvoiceDisplayCard>;

export const SingleItem: Story = {
  args: {
    items: [
      {
        title: "Item Title",
        description: "Item description",
        value: "₹9999",
        showInfoIcon: true,
      },
    ],
    total: {
      label: "Title final 13px",
      value: "₹4,11,202",
    },
  },
};

export const TwoItems: Story = {
  args: {
    items: [
      {
        title: "Item Title",
        description: "Item description",
        value: "₹9999",
        showInfoIcon: true,
      },
      {
        title: "Item Title",
        description: "Item description",
        value: "₹9999",
        showInfoIcon: true,
      },
    ],
    total: {
      label: "Title final 13px",
      value: "₹4,11,202",
    },
  },
};

export const ThreeItems: Story = {
  args: {
    items: [
      {
        title: "Item Title",
        description: "Item description",
        value: "₹9999",
        showInfoIcon: true,
      },
      {
        title: "Item Title",
        description: "Item description",
        value: "₹9999",
        showInfoIcon: true,
      },
      {
        title: "Item Title",
        description: "Item description",
        value: "₹9999",
        showInfoIcon: true,
      },
    ],
    total: {
      label: "Title final 13px",
      value: "₹4,11,202",
    },
  },
};

export const FourItems: Story = {
  args: {
    items: [
      {
        title: "Item Title",
        description: "Item description",
        value: "₹9999",
        showInfoIcon: true,
      },
      {
        title: "Item Title",
        description: "Item description",
        value: "₹9999",
        showInfoIcon: true,
      },
      {
        title: "Item Title",
        description: "Item description",
        value: "₹9999",
        showInfoIcon: true,
      },
      {
        title: "Item Title",
        description: "Item description",
        value: "₹9999",
        showInfoIcon: true,
      },
    ],
    total: {
      label: "Title final 13px",
      value: "₹4,11,202",
    },
  },
};

export const FiveItems: Story = {
  args: {
    items: [
      {
        title: "Item Title",
        description: "Item description",
        value: "₹9999",
        showInfoIcon: true,
      },
      {
        title: "Item Title",
        description: "Item description",
        value: "₹9999",
        showInfoIcon: true,
      },
      {
        title: "Item Title",
        description: "Item description",
        value: "₹9999",
        showInfoIcon: true,
      },
      {
        title: "Item Title",
        description: "Item description",
        value: "₹9999",
        showInfoIcon: true,
      },
      {
        title: "Item Title",
        description: "Item description",
        value: "₹9999",
        showInfoIcon: true,
      },
    ],
    total: {
      label: "Title final 13px",
      value: "₹4,11,202",
    },
  },
};

export const WithoutInfoIcons: Story = {
  args: {
    items: [
      {
        title: "Base Price",
        description: "Ex-showroom price",
        value: "₹8,50,000",
        showInfoIcon: false,
      },
      {
        title: "Road Tax",
        description: "State registration charges",
        value: "₹45,000",
        showInfoIcon: false,
      },
      {
        title: "Insurance",
        description: "1 year comprehensive",
        value: "₹35,000",
        showInfoIcon: false,
      },
    ],
    total: {
      label: "On-Road Price",
      value: "₹9,30,000",
    },
  },
};

export const WithoutDescriptions: Story = {
  args: {
    items: [
      {
        title: "Base Price",
        value: "₹8,50,000",
        showInfoIcon: true,
      },
      {
        title: "Road Tax",
        value: "₹45,000",
        showInfoIcon: true,
      },
      {
        title: "Insurance",
        value: "₹35,000",
        showInfoIcon: true,
      },
    ],
    total: {
      label: "Total Amount",
      value: "₹9,30,000",
    },
  },
};

export const WithoutTotal: Story = {
  args: {
    items: [
      {
        title: "Item 1",
        description: "Description for item 1",
        value: "₹1,000",
        showInfoIcon: true,
      },
      {
        title: "Item 2",
        description: "Description for item 2",
        value: "₹2,000",
        showInfoIcon: true,
      },
    ],
  },
};

export const CarPricingExample: Story = {
  args: {
    items: [
      {
        title: "Ex-Showroom Price",
        description: "Base vehicle price",
        value: "₹12,50,000",
        showInfoIcon: true,
      },
      {
        title: "Registration & RTO",
        description: "Road tax and registration",
        value: "₹1,25,000",
        showInfoIcon: true,
      },
      {
        title: "Insurance",
        description: "3 years comprehensive cover",
        value: "₹85,000",
        showInfoIcon: true,
      },
      {
        title: "Accessories",
        description: "Floor mats, seat covers",
        value: "₹25,000",
        showInfoIcon: false,
      },
    ],
    total: {
      label: "On-Road Price",
      value: "₹14,85,000",
    },
  },
};
