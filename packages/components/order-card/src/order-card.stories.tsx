import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import OrderCard from "./index";
import type { OrderCardProps } from "./types";

const meta: Meta<typeof OrderCard> = {
  title: "Components/OrderCard",
  component: OrderCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultArgs: OrderCardProps = {
  orderId: "Order #24324122",
  category: { text: "Challan", leadingIcon: "" },
  carDetails: {
    name: "Skoda Slavia Ambition 1.0 TSI",
    registrationNumber: "DL2CBF2212",
    image: { url: "https://placehold.co/64x48?text=Car", alt: "Skoda Slavia" },
  },
  itemText: "1x Item",
  status: { text: "In progress" },
  amountLabel: "Total Amount paid",
  amount: "₹4,300",
  cta: { text: "View order details" },
};

export const Default: Story = {
  args: defaultArgs,
};

export const WithoutCarDetails: Story = {
  args: {
    ...defaultArgs,
    carDetails: undefined,
  },
};

export const WithCarDetails: Story = {
  args: {
    ...defaultArgs,
    carDetails: {
      name: "Hyundai Creta SX 1.5 CRDi",
      registrationNumber: "MH02AB1234",
      image: {
        url: "https://d2qgtf3plb6zbp.cloudfront.net/qa/super-app/superapp-orbit/car-color-images/2024/07/15/8c9e8796-b99c-4fa8-9536-75c4689f6fb5-20~454.png",
        alt: "Hyundai Creta",
      },
    },
  },
};

export const CustomStatus: Story = {
  args: {
    ...defaultArgs,
    status: { text: "Completed", variant: "success", appearance: "subtle" },
    amount: "₹12,500",
    itemText: "3x Items",
  },
};

export const InteractiveExample: Story = {
  render: () => (
    <div className="flex flex-col gap-160" style={{ maxWidth: "400px" }}>
      <OrderCard
        {...defaultArgs}
        onClick={() => console.log("Card clicked")}
        onCtaClick={(e) => {
          e.stopPropagation();
          console.log("CTA clicked");
        }}
      />
      <OrderCard
        orderId="Order #99887766"
        itemText="2x Items"
        status={{ text: "Delivered", variant: "success" }}
        amountLabel="Total Amount paid"
        amount="₹8,200"
        cta={{ text: "View order details" }}
      />
    </div>
  ),
};
