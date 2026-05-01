import type { Meta, StoryObj } from "@storybook/react-vite";
import ButtonGroup from ".";

const meta: Meta<typeof ButtonGroup> = {
  title: "Components/ButtonGroup",
  component: ButtonGroup,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    direction: {
      control: { type: "select" },
      options: ["vertical", "horizontal"],
    },
    size: {
      control: { type: "select" },
      options: ["small", "medium", "large"],
    },
    combination: {
      control: { type: "select" },
      options: ["primary-secondary", "primary-link"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const PrimarySecondaryVertical: Story = {
  args: {
    direction: "vertical",
    size: "large",
    combination: "primary-secondary",
    primaryCta: { text: "Continue" },
    secondaryCta: { text: "Cancel" },
  },
};

export const PrimarySecondaryHorizontal: Story = {
  args: {
    direction: "horizontal",
    size: "medium",
    combination: "primary-secondary",
    primaryCta: { text: "Continue" },
    secondaryCta: { text: "Cancel" },
  },
};

export const PrimaryLink: Story = {
  args: {
    direction: "vertical",
    size: "small",
    combination: "primary-link",
    primaryCta: { text: "Continue" },
    contextualLabel: "or",
    linkCta: { text: "View details" },
  },
};
