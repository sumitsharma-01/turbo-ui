import type { Meta, StoryObj } from "@storybook/react-vite";
import BillDetails from "./index";

const mockLineItems = [
  {
    label: "FASTag amount",
    value: "₹500",
  },
  {
    label: "Convenience fee",
    value: "₹2",
  },
  {
    label: "Discount",
    value: "-₹50",
    state: "success" as const,
  },
  {
    label: "Total",
    value: "₹452",
    showTopDivider: true,
  },
];

const meta: Meta<typeof BillDetails> = {
  title: "Components/BillDetails",
  component: BillDetails,
  parameters: {
    layout: "centered",
    viewport: {
      defaultViewport: "mobile1",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-344">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "Title of the bill details section",
    },
    lineItems: {
      description: "Array of line items",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Bill details",
    lineItems: mockLineItems,
  },
};

export const WithoutDiscount: Story = {
  args: {
    title: "Bill details",
    lineItems: [
      {
        label: "FASTag amount",
        value: "₹500",
      },
      {
        label: "Convenience fee",
        value: "₹2",
      },
      {
        label: "Total",
        value: "₹502",
        showTopDivider: true,
      },
    ],
  },
};
//with discount
export const WithDiscount: Story = {
  args: {
    title: "Bill details",
    lineItems: [
      {
        label: "FASTag amount",
        value: "₹500",
      },
      {
        label: "Convenience fee",
        value: "₹2",
      },
      {
        label: "Discount",
        value: "-₹50",
        state: "success" as const,
      },
      {
        label: "Total",
        value: "₹452",
        showTopDivider: true,
      },
    ],
  },
};
