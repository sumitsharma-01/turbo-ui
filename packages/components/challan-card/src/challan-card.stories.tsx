import type { Meta, StoryObj } from "@storybook/react-vite";
import ChallanCard from "./index";

const meta: Meta<typeof ChallanCard> = {
  title: "Components/ChallanCard",
  component: ChallanCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    isSelected: {
      control: "boolean",
      description:
        "Whether the card is in selected state (changes border color)",
    },
    showCheckbox: {
      control: "boolean",
      description: "Show selection checkbox in top bar",
    },
    header: {
      control: "object",
      description: "Top bar header with label, value, and optional icon",
    },
    title: {
      control: "text",
      description: "Card title (max 2 lines, truncated)",
    },
    subTitle: {
      control: "text",
      description: "Secondary text below title (max 2 lines, truncated)",
    },
    mediaItems: {
      control: "object",
      description: "Array of media items for the image carousel",
    },
    description: {
      control: "text",
      description: "Description text (max 2 lines, truncated)",
    },
    priceSection: {
      control: "object",
      description: "Price with displayAmount and optional helperText",
    },
    secondaryCta: {
      control: "object",
      description: "Secondary CTA rendered as a neutral underlined link button",
    },
    primaryCta: {
      control: "object",
      description: "Primary CTA rendered as a button with configurable variant",
    },
    paidViaSection: {
      control: "object",
      description:
        "Shown in place of primary CTA when primaryCta is absent — label + image inline",
    },
    infoStrip: {
      control: "object",
      description: "Info strip with icon, background color, and content",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleImages = [
  {
    url: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=120&h=120&fit=crop",
    alt: "Traffic violation image 1",
  },
  {
    url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=120&h=120&fit=crop",
    alt: "Traffic violation image 2",
  },
  {
    url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=120&h=120&fit=crop",
    alt: "Traffic violation image 3",
  },
];

export const Default: Story = {
  args: {
    header: {
      label: "Challan #",
      value: "UP41097522308011043I2",
      icon: "apple",
    },
    title: "Over speeding & rash driving (Light Motor Vehicle)",
    subTitle: "Issued on 15 May, 2025",
    mediaItems: sampleImages,
    description: "NH-24 Akshardham → sarai kale khan, New Delhi, 122003",
    priceSection: {
      displayAmount: "₹3,200",
      helperText: {
        label: "+ legal fees extra",
        underline: true,
      },
    },
    secondaryCta: {
      text: "Court Reciept",
    },
    primaryCta: {
      text: "Pay Now",
      variant: "secondary",
    },
    infoStrip: {
      icon: "apple",
      backgroundColor: "#FEF3C7",
      content: {
        text: "Challan will be settled by 16 Jan 2026",
        color: "#92400E",
      },
    },
    showCheckbox: true,
    isSelected: true,
    onCardClick: (e) => {
      console.log("Card clicked!", e.target, e.currentTarget);
      alert("Card clicked!");
    },
    onIconClick: () => {
      console.log("Icon clicked!");
      navigator.clipboard.writeText("UP41097522308011043I2");
      alert("Icon clicked - Challan number copied!");
    },
  },
};

export const SingleImage: Story = {
  args: {
    ...Default.args,
    mediaItems: [sampleImages[0]],
  },
};

export const WithoutMedia: Story = {
  args: {
    ...Default.args,
    mediaItems: undefined,
  },
};

export const WithoutSubTitle: Story = {
  args: {
    ...Default.args,
    subTitle: undefined,
  },
};

export const WithoutInfoStrip: Story = {
  args: {
    ...Default.args,
    infoStrip: undefined,
  },
};

export const WithoutCheckbox: Story = {
  args: {
    ...Default.args,
    showCheckbox: false,
  },
};

export const LongDescription: Story = {
  args: {
    ...Default.args,
    description:
      "NH-24 Akshardham → sarai kale khan, near flyover junction, New Delhi, 122003, Uttar Pradesh, India",
  },
};

export const WithoutHelperText: Story = {
  args: {
    ...Default.args,
    priceSection: {
      displayAmount: "₹3,200",
    },
  },
};

export const HelperTextNoUnderline: Story = {
  args: {
    ...Default.args,
    priceSection: {
      displayAmount: "₹3,200",
      helperText: {
        label: "+ legal fees extra",
        underline: false,
      },
    },
  },
};

export const Unselected: Story = {
  args: {
    ...Default.args,
    isSelected: false,
  },
};

export const WithoutIcon: Story = {
  args: {
    ...Default.args,
    header: {
      label: "Challan #",
      value: "UP41097522308011043I2",
    },
  },
};

export const OnlySecondaryCta: Story = {
  args: {
    ...Default.args,
    primaryCta: undefined,
  },
};

export const OnlyPrimaryCta: Story = {
  args: {
    ...Default.args,
    secondaryCta: undefined,
  },
};

export const WithoutCtas: Story = {
  args: {
    ...Default.args,
    secondaryCta: undefined,
    primaryCta: undefined,
  },
};

export const InfoStripNoIcon: Story = {
  args: {
    ...Default.args,
    infoStrip: {
      backgroundColor: "#FEF2F2",
      content: {
        text: "Challan may go to court in 5 days",
        color: "#B91C1C",
      },
    },
  },
};

export const DangerInfoStrip: Story = {
  args: {
    ...Default.args,
    infoStrip: {
      icon: "alert-circle-outline",
      backgroundColor: "#FEF2F2",
      content: {
        text: "Challan may go to court in 5 days",
        color: "#B91C1C",
      },
    },
  },
};

export const Selected: Story = {
  args: {
    ...Default.args,
    isSelected: true,
  },
};

export const SelectedWithoutInfoStrip: Story = {
  args: {
    ...Default.args,
    isSelected: true,
    infoStrip: undefined,
  },
};

export const UnselectedWithoutInfoStrip: Story = {
  args: {
    ...Default.args,
    isSelected: false,
    infoStrip: undefined,
  },
};

const samplePaidViaSection = {
  label: "Paid via",
  media: {
    url: "https://media.cars24.com/india/homepage/cars24.webp",
    alt: "Paytm",
  },
};

export const WithPaidViaSection: Story = {
  args: {
    ...Default.args,
    primaryCta: undefined,
    paidViaSection: samplePaidViaSection,
  },
};

export const PaidViaSectionWithSecondaryCta: Story = {
  args: {
    ...Default.args,
    primaryCta: undefined,
    paidViaSection: samplePaidViaSection,
    secondaryCta: {
      text: "Court Reciept",
    },
  },
};

export const PaidViaSectionWithoutInfoStrip: Story = {
  args: {
    ...Default.args,
    primaryCta: undefined,
    paidViaSection: samplePaidViaSection,
    infoStrip: undefined,
  },
};

export const PaidViaSectionIgnoredWhenPrimaryCtaPresent: Story = {
  args: {
    ...Default.args,
    paidViaSection: samplePaidViaSection,
  },
};
