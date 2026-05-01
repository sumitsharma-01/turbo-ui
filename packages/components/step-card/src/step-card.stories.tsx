import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import StepCard from "./index";

const meta: Meta<typeof StepCard> = {
  title: "Components/StepCard",
  component: StepCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Title text (mandatory, max 20 characters, 1 line)",
    },
    description: {
      control: "text",
      description: "Description text (optional, max 90 characters, 2 lines)",
    },
    preTitle: {
      control: "object",
      description: "Pre-title bar configuration",
    },
    badge: {
      control: "object",
      description: "Badge displayed next to title",
    },
    media: {
      control: "object",
      description: "Media configuration with url, alt, fallbackUrl, type",
    },
    showChevron: {
      control: "boolean",
      description: "Show right chevron for navigation",
    },
    showShadow: {
      control: "boolean",
      description: "Show box shadow on the card",
    },
    cta: {
      control: "object",
      description: "Primary CTA button with click handler",
    },
  },
  decorators: [
    (Story) => (
      <div className="p-200">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample car image URL (publicly accessible)
const sampleCarImageUrl =
  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=200&h=120&fit=crop";

// Sample document icon URL (publicly accessible)
const sampleDocImageUrl =
  "https://cdn-icons-png.flaticon.com/512/2991/2991112.png";

export const Default: Story = {
  args: {
    title: "Generate Loan foreclosure letter",
    description:
      "Pay ₹590 to generate your LFC. This is mandatory if you wish to foreclose your loan.",
    media: {
      url: sampleDocImageUrl,
      alt: "Document icon",
      fallbackUrl: sampleDocImageUrl,
    },
    showChevron: false,
    showShadow: true,
    cta: {
      text: "Proceed to Pay ₹590",
      variant: "primary",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default step card based on Figma design (Post-disbursal - Loan Management).",
      },
    },
  },
};

export const WithMedia: Story = {
  args: {
    title: "Upload Documents",
    description: "Please upload your vehicle documents to proceed",
    media: {
      url: sampleCarImageUrl,
      alt: "Car image",
      fallbackUrl: sampleCarImageUrl,
    },
    cta: {
      text: "Upload Now",
      variant: "primary",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Step card with media (image) from URL.",
      },
    },
  },
};

export const MinimalCard: Story = {
  args: {
    title: "Upload Documents",
    description: "Please upload your vehicle documents to proceed",
    cta: {
      text: "Upload Now",
      variant: "primary",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Minimal step card with placeholder image.",
      },
    },
  },
};

export const WithPreTitleBar: Story = {
  args: {
    title: "Complete Verification",
    description: "Verify your identity to unlock all features",
    preTitle: {
      icon: "shield-check-outline",
      text: "Step 2 of 4",
      linkButton: {
        cta: { text: "Skip" },
      },
    },
    cta: {
      text: "Verify Now",
      variant: "primary",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Step card with pre-title bar showing progress.",
      },
    },
  },
};

export const WithBadge: Story = {
  args: {
    title: "Schedule Inspection",
    description: "Book a convenient time slot for car inspection",
    badge: {
      text: "Required",
      variant: "warning",
      appearance: "subtle",
    },
    media: {
      url: sampleCarImageUrl,
      alt: "Car for inspection",
      fallbackUrl: sampleCarImageUrl,
    },
    cta: {
      text: "Schedule",
      variant: "primary",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Step card with a warning badge next to the title.",
      },
    },
  },
};

export const WithBadgeLeadingIcon: Story = {
  args: {
    title: "Quick Action",
    description: "Complete this step to unlock instant processing",
    badge: {
      text: "Express",
      variant: "feature",
      appearance: "subtle",
      // leadingIcon: (
      //   <i className={getIconClass("thunder-zap-flash-filled", "xs")} />
      // ),
      leadingIcon: "thunder-zap-flash-filled",
    },
    media: {
      url: sampleCarImageUrl,
      alt: "Quick action",
      fallbackUrl: sampleCarImageUrl,
    },
    cta: {
      text: "Get Started",
      variant: "primary",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Step card with a badge that has a leading icon (thunder-zap-flash-filled).",
      },
    },
  },
};

export const WithChevron: Story = {
  args: {
    title: "Premium Service",
    description: "Get priority support and faster processing",
    showChevron: true,
    media: {
      url: sampleCarImageUrl,
      alt: "Premium car service",
      fallbackUrl: sampleCarImageUrl,
    },
    cta: {
      text: "Choose Premium",
      variant: "primary",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Step card with right chevron for navigation.",
      },
    },
  },
};

export const WithBanner: Story = {
  args: {
    title: "Add Insurance",
    description: "Protect your vehicle with comprehensive coverage",
    media: {
      url: sampleCarImageUrl,
      alt: "Insurance coverage",
      fallbackUrl: sampleCarImageUrl,
    },
    banner: {
      size: "medium",
      content: (
        <div className="w-full h-full flex items-center justify-center bg-green-50 border border-green-300 border-dashed rounded-80 px-80">
          <span className="text-green-700 text-3xs">Custom banner content</span>
        </div>
      ),
    },
    cta: {
      text: "Add Coverage",
      variant: "primary",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Step card with a custom banner slot.",
      },
    },
  },
};

export const NoShadow: Story = {
  args: {
    title: "Flat Card Style",
    description: "Card without box shadow for flat design layouts",
    showShadow: false,
    cta: {
      text: "Continue",
      variant: "primary",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Step card without box shadow for flat design layouts.",
      },
    },
  },
};

export const DisabledCta: Story = {
  args: {
    title: "Generate Loan Letter",
    description: "Complete previous steps before proceeding",
    media: {
      url: sampleDocImageUrl,
      alt: "Document icon",
      fallbackUrl: sampleDocImageUrl,
    },
    cta: {
      text: "Proceed to Pay ₹590",
      variant: "primary",
      disabled: true,
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Step card with disabled CTA button.",
      },
    },
  },
};

export const LoadingCta: Story = {
  args: {
    title: "Generate Loan Letter",
    description: "Payment is being processed",
    media: {
      url: sampleDocImageUrl,
      alt: "Document icon",
      fallbackUrl: sampleDocImageUrl,
    },
    cta: {
      text: "Proceed to Pay ₹590",
      variant: "primary",
      isLoading: true,
      loadingText: "Processing...",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Step card with CTA in loading state.",
      },
    },
  },
};

export const FullFeaturedCard: Story = {
  args: {
    title: "Sell Your Car",
    description:
      "Get the best price for your vehicle with our instant valuation",
    preTitle: {
      icon: "car-outline",
      text: "Step 1 of 5",
      linkButton: {
        cta: {
          text: "Learn More",
          trailingIcon: "arrow-right-outline",
        },
      },
    },
    badge: {
      text: "New",
      variant: "success",
      appearance: "subtle",
    },
    media: {
      url: sampleCarImageUrl,
      alt: "Car for sale",
      fallbackUrl: sampleCarImageUrl,
    },
    showChevron: true,
    showShadow: true,
    cta: {
      text: "Get Valuation",
      variant: "primary",
      leadingIcon: "tag-outline",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Full featured step card with all available options enabled.",
      },
    },
  },
};
