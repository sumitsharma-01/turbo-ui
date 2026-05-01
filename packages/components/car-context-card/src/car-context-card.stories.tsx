import type { Meta, StoryObj } from "@storybook/react-vite";
import CarContextCard from "./index";

const meta: Meta<typeof CarContextCard> = {
  title: "Components/CarContextCard",
  component: CarContextCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    title: { control: "object" },
    subTitle: { control: "object" },
    background: {
      control: { type: "text" },
      description: "Background color or image url",
    },
    borderColor: { control: { type: "text" } },
    media: {
      control: "object",
      description:
        "Media config: { overlayImage, url, alt, type }. overlayImage is the primary car image. url (optional) renders a top-right tag image.",
    },
    strip: {
      control: "object",
      description: "Strip config: { text, color, background, borderColor }",
    },
    cta: { control: "object", description: "CTA config" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: { text: "2023 Mahindra XUV300", color: "#FFF" },
    subTitle: {
      text: "W4 1.2 Petrol · ₹ 3 lakh",
      color: "rgba(255, 255, 255, 0.80)",
    },
    background: "rgba(0, 0, 0, 0.10)",
    borderColor: "rgba(255, 255, 255, 0.40)",
    media: {
      type: "image",
      // url: 'https://i.postimg.cc/xjZRW4K7/Reserved.png',
      alt: "Car image",
      overlayImage:
        "https://media.cars24.com/hello-ar/dev/uploads/no_bg/d189a41c-5d5d-11f0-bd3e-02ede2007fbe/686f67a06874cbd002a1f1ca/9da5a275-3abb-4e17-9cbf-0e0845d4ba9a/slot/2-Right-Front-Diagonal.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    },
    cta: {
      text: "View this car",
      trailingIcon: "arrow-right-filled",
    },
  },
};

export const WithBackgroundAndBorder: Story = {
  args: {
    title: { text: "2023 Mahindra XUV300" },
    subTitle: { text: "W4 1.2 Petrol · ₹ 3 lakh" },

    media: {
      type: "image",
      url: "https://i.postimg.cc/xjZRW4K7/Reserved.png",
      alt: "Car image",
      overlayImage:
        "https://media.cars24.com/hello-ar/dev/uploads/no_bg/d189a41c-5d5d-11f0-bd3e-02ede2007fbe/686f67a06874cbd002a1f1ca/9da5a275-3abb-4e17-9cbf-0e0845d4ba9a/slot/2-Right-Front-Diagonal.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    },

    background: "#f5f5f5",
    borderColor: "#e5e7eb",
    strip: {},
  },
};

export const WithMedia: Story = {
  args: {
    title: { text: "2023 Mahindra XUV300" },
    subTitle: { text: "W4 1.2 Petrol · ₹ 3 lakh" },
    media: {
      type: "image",
      url: "https://i.postimg.cc/xjZRW4K7/Reserved.png",
      alt: "Car image",
      overlayImage:
        "https://media.cars24.com/hello-ar/dev/uploads/no_bg/d189a41c-5d5d-11f0-bd3e-02ede2007fbe/686f67a06874cbd002a1f1ca/9da5a275-3abb-4e17-9cbf-0e0845d4ba9a/slot/2-Right-Front-Diagonal.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    },
    cta: {
      text: "View this car",
      trailingIcon: "arrow-right-filled",
    },
  },
};

export const WithStrip: Story = {
  args: {
    title: { text: "2023 Mahindra XUV300" },
    subTitle: { text: "W4 1.2 Petrol · ₹ 3 lakh" },
    media: {
      type: "image",
      url: "https://i.postimg.cc/xjZRW4K7/Reserved.png",
      alt: "Car image",
      overlayImage:
        "https://media.cars24.com/hello-ar/dev/uploads/no_bg/d189a41c-5d5d-11f0-bd3e-02ede2007fbe/686f67a06874cbd002a1f1ca/9da5a275-3abb-4e17-9cbf-0e0845d4ba9a/slot/2-Right-Front-Diagonal.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    },
    strip: {
      text: "This car is already reserved!",
      color: "#BB4D00",
      background: "#FFFBEB",
      borderColor: "#E5D9C0",
    },
    background: "rgba(255, 255, 255, 0.70)",
    borderColor: "#E5D9C0",
    cta: {
      text: "View this car",
      trailingIcon: "arrow-right-filled",
    },
  },
};

export const WithStripNoCTA: Story = {
  args: {
    title: { text: "2023 Mahindra XUV300" },
    subTitle: { text: "W4 1.2 Petrol · ₹ 3 lakh" },
    media: {
      type: "image",
      url: "https://i.postimg.cc/xjZRW4K7/Reserved.png",
      alt: "Car image",
      overlayImage:
        "https://media.cars24.com/hello-ar/dev/uploads/no_bg/d189a41c-5d5d-11f0-bd3e-02ede2007fbe/686f67a06874cbd002a1f1ca/9da5a275-3abb-4e17-9cbf-0e0845d4ba9a/slot/2-Right-Front-Diagonal.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    },
    strip: {
      text: "This car is already reserved!",
      color: "#BB4D00",
      background: "#FFFBEB",
      borderColor: "#E5D9C0",
    },
    background: "rgba(255, 255, 255, 0.70)",
    borderColor: "#E5D9C0",
  },
};

export const WithCTA: Story = {
  args: {
    title: { text: "2023 Mahindra XUV300", color: "#62748E" },
    subTitle: { text: "W4 1.2 Petrol · ₹ 3 lakh", color: "#62748E" },
    media: {
      type: "image",
      url: "https://i.postimg.cc/QCBp8cLQ/Sold.png",
      alt: "Car image",
      overlayImage:
        "https://media.cars24.com/hello-ar/dev/uploads/no_bg/d189a41c-5d5d-11f0-bd3e-02ede2007fbe/686f67a06874cbd002a1f1ca/9da5a275-3abb-4e17-9cbf-0e0845d4ba9a/slot/2-Right-Front-Diagonal.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    },
    strip: {
      text: "This car is already reserved!",
      color: "#B51D02",
      background: "#FFE2E2",
      borderColor: "#FFE2E2",
    },
    background: "rgba(255, 255, 255, 0.70)",
    borderColor: "#E5D9C0",
    cta: {
      text: "View this car",
      trailingIcon: "arrow-right-filled",
    },
  },
};
