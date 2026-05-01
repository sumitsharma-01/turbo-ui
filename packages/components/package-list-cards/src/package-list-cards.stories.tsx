import type { Meta, StoryObj } from "@storybook/react-vite";
import PackageListCards from "./index";

const meta: Meta<typeof PackageListCards> = {
  title: "Components/PackageListCards",
  component: PackageListCards,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleCards = [
  {
    id: "1",
    badge: "Badge",
    title: "Title T1 15px 1 line only",
    description:
      "Description line 11px will truncate after 3 lines - Description line 11px.",
    linkText: "View details",
  },
  {
    id: "2",
    badge: "Badge",
    title: "Title T1 15px 1 line only",
    description:
      "Description line 11px will truncate after 3 lines - Description line 11px.",
    linkText: "View details",
  },
  {
    id: "3",
    badge: "Badge",
    title: "Title T1 15px 1 line only",
    description:
      "Description line 11px will truncate after 3 lines - Description line 11px.",
    linkText: "View details",
  },
  {
    id: "4",
    badge: "Badge",
    title: "Title T1 15px 1 line only",
    description:
      "Description line 11px will truncate after 3 lines - Description line 11px.",
    linkText: "View details",
  },
];

export const Default: Story = {
  args: {
    header: {
      title1: "Section title",
      title2: "Section title line 2",
      tag: "New",
      description: "Description goes here upto 2 lines",
      showViewAll: true,
    },
    cards: sampleCards,
    cta: {
      text: "Label",
      leadingIcon: "sparkle-filled",
      trailingIcon: "arrow-right-outline",
    },
  },
};

export const WithoutViewAll: Story = {
  args: {
    header: {
      title1: "Section title",
      title2: "Section title line 2",
      description: "Description goes here upto 2 lines",
      showViewAll: false,
    },
    cards: sampleCards.slice(0, 2),
    cta: {
      text: "Label",
      leadingIcon: "sparkle-filled",
      trailingIcon: "arrow-right-outline",
    },
  },
};

export const WithoutCta: Story = {
  args: {
    header: {
      title1: "Section title",
      tag: "New",
      showViewAll: true,
    },
    cards: sampleCards.slice(0, 3),
  },
};

export const SingleTitle: Story = {
  args: {
    header: {
      title1: "Section title only",
      showViewAll: true,
    },
    cards: sampleCards.slice(0, 2),
    cta: {
      text: "View all packages",
    },
  },
};
