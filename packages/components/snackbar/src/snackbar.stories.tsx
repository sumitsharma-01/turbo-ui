import type { Meta, StoryObj } from "@storybook/react-vite";
import Snackbar from "./index";

const meta: Meta<typeof Snackbar> = {
  title: "Components/Snackbar",
  component: Snackbar,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Snackbar with a single CTA action button. Provide title.text, title.color, description, carImage, and themeColor.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    carImage: { control: "text" },
    title: { control: "object" },
    description: { control: "text" },
    themeColor: { control: "color" },
    cta: { control: "object" },
    linearGradient: {
      control: "object",
      description:
        "Tuple [startColor, endColor]. Injected into 90deg linear-gradient at 25.96% and 100% stops.",
    },
    onAction: { action: "action clicked" },
    onClose: { action: "close clicked" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const CTA: Story = {
  args: {
    title: { text: "BUY USED CARS", color: "#A39AFF" },
    description: "Description will come in 2 lines 13px",
    cta: { text: "Button" },
    carImage:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=200&auto=format&fit=crop&q=80",
    themeColor: "#4031E5",
    linearGradient: [
      "var(--lego-color-surface-brand-primary-disabled, #C6C1FF)",
      "#020618",
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "CTA variant with the right-side action button and customizable bottom rail.",
      },
    },
  },
};
