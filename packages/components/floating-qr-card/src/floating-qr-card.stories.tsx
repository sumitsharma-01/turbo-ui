import type { Meta, StoryObj } from "@storybook/react-vite";
import FloatingQrCard from "./index";
import { Modes } from "../../../../utils/mode";

const meta: Meta<typeof FloatingQrCard> = {
  title: "Components/FloatingQrCard",
  component: FloatingQrCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    media: {
      control: { type: "object" },
      description:
        "Media configuration containing URL, type, alt text, and fallback",
    },
    configuration: {
      control: { type: "object" },
      description: "Component configuration including theme",
    },
    onClose: {
      action: "closed",
      description: "Callback function called when the close button is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Placeholder image URL - replace with actual QR banner image
const defaultQrBannerImage =
  "https://media.cars24.com.au/cms/b2c/cms/2025/12/10/120e1733-64b7-42e8-a4dc-357b367cbdb1qr.png";

export const Default: Story = {
  args: {
    media: {
      url: defaultQrBannerImage,
      type: "image",
      alt: "QR code banner",
      id: "1",
    },
    configuration: {
      theme: Modes.Light,
    },
    onClose: () => {
      console.log("Floating QR card closed");
    },
  },
};

export const DarkTheme: Story = {
  args: {
    media: {
      url: defaultQrBannerImage,
      type: "image",
      alt: "QR code banner",
      id: "2",
    },
    configuration: {
      theme: Modes.Dark,
    },
    onClose: () => {
      console.log("Floating QR card closed");
    },
  },
};

export const WithFallbackUrl: Story = {
  args: {
    media: {
      url: "https://invalid-url.com/image.png",
      type: "image",
      alt: "QR code with fallback",
      fallbackUrl: defaultQrBannerImage,
      id: "3",
    },
    configuration: {
      theme: Modes.Light,
    },
    onClose: () => {
      console.log("Floating QR card closed");
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Component with a fallback URL that loads when the primary image fails.",
      },
    },
  },
};
