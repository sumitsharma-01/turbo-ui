import type { Meta, StoryObj } from "@storybook/react-vite";
import AddressCard from "./index";

const meta: Meta<typeof AddressCard> = {
  title: "Components/AddressCard",
  component: AddressCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "The title/name of the address location",
    },
    subTitle: {
      control: { type: "text" },
      description: "The detailed address text",
    },
    leftIcon: {
      control: { type: "text" },
      description: "Left icon - icon name string",
    },
    rightIcon: {
      control: { type: "text" },
      description: "Right icon - icon name string",
    },
    onClick: {
      action: "clicked",
      description: "Click handler for the card",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Sushant lok phase-1",
    subTitle:
      "House No. 2058, Radhe Vihar Colony, Railway road 123 Sector 17, Gurgaon - 122011",
  },
};

export const WithCustomIcons: Story = {
  args: {
    title: "Home Address",
    subTitle: "House No. 456, Green Valley, Phase 2, Sector 21, Delhi - 110021",
    leftIcon: "home-outline",
    rightIcon: "arrow-right-outline",
  },
};

export const ClickableCard: Story = {
  args: {
    title: "Work Address",
    subTitle: "Floor 12, Building A, Tech Park, Sector 15, Gurgaon - 122001",
    onClick: (event, item) => {
      console.log("Address card clicked!", { event, item });
    },
  },
};

export const ShortAddress: Story = {
  args: {
    title: "Local Store",
    subTitle: "Main Street, Downtown",
  },
};

export const LongAddress: Story = {
  args: {
    title: "Corporate Headquarters",
    subTitle:
      "Building No. 123, Technology Hub, Software City Complex, Phase IV, Industrial Area, Near Metro Station, Sector 45, Gurgaon, Haryana - 122003, India",
  },
};

export const NoRightIcon: Story = {
  args: {
    title: "No Right Icon",
    subTitle: "654 No Arrow Street, Simple City",
    rightIcon: "",
  },
};
