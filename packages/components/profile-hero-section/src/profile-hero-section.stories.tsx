import type { Meta, StoryObj } from "@storybook/react-vite";
import ProfileHeroSection from "./index";

const meta: Meta<typeof ProfileHeroSection> = {
  title: "Components/ProfileHeroSection",
  component: ProfileHeroSection,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: "Anshu Saini",
    subtitle: "Rated 4.7 out of 5 by 900 people",
    imageUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
  },
};

export const WithoutImage: Story = {
  args: {
    name: "Anshu Saini",
    subtitle: "Rated 4.7 out of 5 by 900 people",
  },
};

export const WithDecorativeImage: Story = {
  args: {
    name: "Anshu Saini",
    subtitle: "Rated 4.7 out of 5 by 900 people",
    imageUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    decorativeImageUrl:
      "https://images.unsplash.com/photo-1557683316-973673baf926?w=200&h=112&fit=crop",
  },
};

export const NameOnly: Story = {
  args: {
    name: "Anshu Saini",
  },
};
