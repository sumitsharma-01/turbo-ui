import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import PaymentDetailsCard from "./index";

const meta: Meta<typeof PaymentDetailsCard> = {
  title: "Components/PaymentDetailsCard",
  component: PaymentDetailsCard,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div style={{ width: "360px" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    heading: { control: "text", description: "Card heading text" },
    breakupSection: {
      control: "object",
      description:
        "Array of sections: { key, list: [{ label, value, badge }] }",
    },
    breakupTotal: {
      control: "object",
      description: "Total row: { label, value, badge }",
    },
    borderColor: {
      control: "color",
      description: "Custom border color for the card container",
    },
    widgetHeader: {
      control: "object",
      description:
        "Optional widget header prop to render LineTitle: { title, subTitle, description, tag, cta }",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    heading: "Payment Details",
    breakupSection: [
      {
        key: "charges",
        list: [
          { label: "Base price", value: "₹10,000" },
          {
            label: "Convenience fee",
            value: "₹499",
            badge: {
              text: "waived",
              variant: "success",
              appearance: "solid",
              size: "2xs",
              borderRadius: "full",
            },
          },
        ],
      },
      {
        key: "taxes",
        list: [{ label: "GST", value: "₹2,000" }],
      },
    ],
    breakupTotal: {
      label: "Total",
      value: "₹12,499",
      badge: {
        text: "100% refundable",
        variant: "success",
        appearance: "solid",
        size: "2xs",
        borderRadius: "full",
      },
    },
    strip: {
      text: "Refund takes up to 3-5 working days to settle",
      icon: "zap-filled",
    },
  },
};

export const WithoutBreakup: Story = {
  args: {
    heading: "Payment Details",
    breakupSection: [],
    breakupTotal: { label: "Total", value: "₹0" },
  },
};

export const WithWidgetHeader: Story = {
  args: {
    widgetHeader: {
      title: "Payments",
      subTitle: "Overview",
      description: "View your recent transactions and status.",
      tag: "Billing",
      cta: { text: "See all" },
    },
    heading: "Payment Details",
    breakupSection: [
      {
        key: "charges",
        list: [{ label: "Base price", value: "₹10,000" }],
      },
    ],
    breakupTotal: { label: "Total", value: "₹10,000" },
  },
};

export const WithCustomBorderColor: Story = {
  args: {
    heading: "Payment Details",
    breakupSection: [
      {
        key: "charges",
        list: [{ label: "Base price", value: "₹10,000" }],
      },
    ],
    breakupTotal: { label: "Total", value: "₹10,000" },
    borderColor: "#D946EF",
  },
};
