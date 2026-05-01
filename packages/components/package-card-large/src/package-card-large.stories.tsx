import type { Meta, StoryObj } from "@storybook/react-vite";
import PackageCardLarge from "./index";

const meta: Meta<typeof PackageCardLarge> = {
  title: "Components/PackageCardLarge",
  component: PackageCardLarge,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    selectionType: {
      control: "select",
      options: ["radio", "checkbox"],
    },
    selected: {
      control: "boolean",
    },
    showSelection: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    header: {
      title: "Buy new FASTag",
      subtitle: "Activated instantly | Avoid toll delays",
      imageUrl:
        "https://www.figma.com/api/mcp/asset/300b42d6-99c9-49d0-a64e-5fed27f262c0",
    },
    offerings: [
      { text: "Instant activation" },
      { text: "Delivered in 3–5 days" },
      { text: "Works at all toll plazas" },
    ],
    price: {
      currentPrice: 299,
      slashedPrice: 599,
      discountTag: "50% off",
    },
    cta: {
      text: "Buy now",
      variant: "primary",
    },
  },
};

export const WithRadioSelection: Story = {
  args: {
    header: {
      title: "Buy new FASTag",
      subtitle: "Activated instantly | Avoid toll delays",
      imageUrl:
        "https://www.figma.com/api/mcp/asset/300b42d6-99c9-49d0-a64e-5fed27f262c0",
    },
    offerings: [
      { text: "Instant activation" },
      { text: "Delivered in 3–5 days" },
      { text: "Works at all toll plazas" },
    ],
    price: {
      currentPrice: 299,
      slashedPrice: 599,
      discountTag: "50% off",
    },
    cta: {
      text: "Buy now",
      variant: "secondary",
    },
    selectionType: "radio",
    selected: false,
    showSelection: true,
  },
};

export const WithCheckboxSelection: Story = {
  args: {
    header: {
      title: "Buy new FASTag",
      subtitle: "Activated instantly | Avoid toll delays",
      imageUrl:
        "https://www.figma.com/api/mcp/asset/300b42d6-99c9-49d0-a64e-5fed27f262c0",
    },
    offerings: [
      { text: "Instant activation" },
      { text: "Delivered in 3–5 days" },
      { text: "Works at all toll plazas" },
    ],
    price: {
      currentPrice: 299,
      slashedPrice: 599,
      discountTag: "50% off",
    },
    cta: {
      text: "Buy now",
      variant: "primary",
    },
    selectionType: "checkbox",
    selected: false,
    showSelection: true,
  },
};

export const ButtonVariants: Story = {
  args: {
    header: {
      title: "Buy new FASTag",
      subtitle: "Activated instantly | Avoid toll delays",
      imageUrl:
        "https://www.figma.com/api/mcp/asset/300b42d6-99c9-49d0-a64e-5fed27f262c0",
    },
    offerings: [
      { text: "Instant activation" },
      { text: "Delivered in 3–5 days" },
      { text: "Works at all toll plazas" },
    ],
    price: {
      currentPrice: 299,
      slashedPrice: 599,
      discountTag: "50% off",
    },
    cta: {
      text: "Buy now",
      variant: "primary",
    },
  },
};

export const WithLinkButton: Story = {
  args: {
    header: {
      title: "Buy new FASTag",
      subtitle: "Activated instantly | Avoid toll delays",
      imageUrl:
        "https://www.figma.com/api/mcp/asset/300b42d6-99c9-49d0-a64e-5fed27f262c0",
    },
    offerings: [
      { text: "Description 13px, Max 2 lines" },
      { text: "Description 13px, Max 2 lines" },
      { text: "Description 13px, Max 2 lines" },
    ],
    linkButton: {
      text: "+3 more benefits",
      leadingIcon: "sparkle-filled",
      trailingIcon: "arrow-right-outline",
    },
    price: {
      currentPrice: 4999,
      slashedPrice: 6999,
      discountTag: "28% off",
    },
    cta: {
      text: "Label",
      variant: "tertiary",
      leadingIcon: "sparkle-filled",
      trailingIcon: "arrow-right-outline",
    },
    selectionType: "radio",
    selected: false,
    showSelection: true,
  },
};
