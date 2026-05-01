import type { Meta, StoryObj } from "@storybook/react-vite";
import { FixedActionBar } from "./index";

const meta: Meta<typeof FixedActionBar> = {
  title: "Components/FixedActionBar",
  component: FixedActionBar,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    primaryCta: {
      control: { type: "object" },
      description: "Primary call-to-action configuration",
    },
    secondaryCta: {
      control: { type: "object" },
      description: "Secondary call-to-action configuration",
    },
    primaryCtaClick: {
      action: "primaryCtaClick",
      description: "Primary button click handler",
    },
    secondaryCtaClick: {
      action: "secondaryCtaClick",
      description: "Secondary button click handler",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const PrimaryOnly: Story = {
  args: {
    primaryCta: {
      text: "Continue",
      variant: "primary",
      size: "large",
    },
    secondaryCta: {
      text: "",
      variant: "secondary",
      size: "large",
    },
  },
};

export const BothButtons: Story = {
  args: {
    primaryCta: {
      text: "Continue",
      variant: "primary",
      size: "large",
    },
    secondaryCta: {
      text: "Cancel",
      variant: "secondary",
      size: "large",
    },
  },
};

export const LongText: Story = {
  args: {
    primaryCta: {
      text: "Complete Purchase and Proceed to Checkout",
      variant: "primary",
      size: "large",
    },
    secondaryCta: {
      text: "Continue Shopping and Save for Later",
      variant: "secondary",
      size: "large",
    },
  },
};
