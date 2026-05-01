/* istanbul ignore file */
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CarCardChipProps } from "./types";
import CarCardChip from "./index";

const defaultArgs: CarCardChipProps = {
  content: { text: "Assured", color: "#111827" },
  size: "large",
  bgColor: ["#FEFDFF", "#F6EFFF", "#F1E7FF"],
  borderColor: ["#D6DBE4", "#DACCF8", "#D2B1FF"],
  icon: "https://static-cdn.cars24.com/prod/cms/2026/01/27/c4dd1b34-34c3-489a-b571-767e34699c25TDR.png",
};

const meta = {
  title: "Atoms/CarCardChip",
  component: CarCardChip,
  parameters: {
    layout: "centered",
  },
  args: defaultArgs,
  tags: ["autodocs"],
  argTypes: {
    content: {
      control: { type: "object" },
      description: "Text content and optional color",
    },
    size: {
      control: { type: "radio" },
      options: ["small", "large"],
      description: "Chip size",
    },
    bgColor: {
      control: { type: "object" },
      description: "Background gradient colors (left → right)",
    },
    borderColor: {
      control: { type: "object" },
      description: "Border gradient colors (left → right)",
    },
    icon: {
      control: { type: "text" },
      description: "Optional icon URL",
    },
    showBorder: {
      control: { type: "boolean" },
      description: "Whether to show the border around the chip",
    },
  },
} satisfies Meta<typeof CarCardChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: defaultArgs,
};

export const Small: Story = {
  args: {
    ...defaultArgs,
    size: "small",
  },
};

export const WithBackgroundGradient: Story = {
  args: {
    ...defaultArgs,
    bgColor: ["#FEFDFF", "#F6EFFF", "#F1E7FF"],
  },
};

export const WithBorderGradient: Story = {
  args: {
    ...defaultArgs,
    borderColor: ["#D6DBE4", "#DACCF8", "#D2B1FF"],
  },
};

export const WithIcon: Story = {
  args: {
    ...defaultArgs,
    icon: "/vite.svg",
  },
};

export const WithoutBorder: Story = {
  args: {
    ...defaultArgs,
    showBorder: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "CarCardChip with showBorder set to false removes the border gradient even when borderColor is provided.",
      },
    },
  },
};
