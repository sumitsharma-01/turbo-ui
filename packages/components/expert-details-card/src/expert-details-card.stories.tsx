import type { Meta, StoryObj } from "@storybook/react-vite";
import ExpertDetailsCard from "./index";

const meta: Meta<typeof ExpertDetailsCard> = {
  title: "Components/ExpertDetailsCard",
  component: ExpertDetailsCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const baseContract = {
  widgetHeader: { text: "Inspection expert details" },
  media: {
    url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop",
    alt: "Expert",
  },
  badgeMedia: {
    alt: "Certified expert",
  },
  title: { text: "Title 15px semibold" },
  description: { text: "Description 13px medium" },
  infoStrip: {
    icon: {
      name: "info-filled",
      color: "#62748E",
    },
    stripText: {
      text: "Call will be available 1 hour before slot",
      color: "#62748E",
    },
  },
  cta: { text: "Call expert", disabled: true },
};

export const Default: Story = {
  args: baseContract,
};

export const WithBadgeMedia: Story = {
  args: {
    ...baseContract,
    badgeMedia: {
      url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 14 14'%3E%3Ccircle cx='7' cy='7' r='7' fill='%2316803E'/%3E%3Cpath d='M4 7.1l1.5 1.5L10 4.2' stroke='white' stroke-width='1.6' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E",
      alt: "Badge media",
    },
  },
};

export const DisabledCTA: Story = {
  args: {
    ...baseContract,
    cta: { text: "Disabled", disabled: true },
  },
};

export const NoCTA: Story = {
  args: {
    ...baseContract,
    cta: undefined,
    ctas: [],
  },
};
