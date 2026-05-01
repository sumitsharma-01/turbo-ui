import type { Meta, StoryObj } from "@storybook/react-vite";
import BrandCard from "./index";

const meta: Meta<typeof BrandCard> = {
  title: "Atoms/BrandCard",
  component: BrandCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const demoMedia = {
  url: "https://picsum.photos/24?brand",
  fallbackUrl: "https://picsum.photos/24?fallback",
  alt: "Brand",
  type: "image",
};

export const ImageWithText: Story = {
  args: {
    name: "Maruti Suzuki",
    media: demoMedia,
  },
};

export const ImageWithoutText: Story = {
  args: {
    media: demoMedia,
  },
};

export const OnlyImage: Story = {
  args: {
    media: demoMedia,
  },
};
