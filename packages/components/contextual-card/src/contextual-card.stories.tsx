import type { Meta, StoryObj } from "@storybook/react-vite";
import ContextualCard from "./index";

const meta: Meta<typeof ContextualCard> = {
  title: "Components/ContextualCard",
  component: ContextualCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    // New contract-based props
    id: {
      control: { type: "text" },
      description: "Unique identifier for the card",
    },
    media: {
      control: { type: "object" },
      description: "Media object with url and optional alt text",
    },
    leftBadge: {
      control: { type: "object" },
      description: "Left badge with icon, background color and text",
    },
    buName: {
      control: { type: "text" },
      description: "Business unit name",
    },
    buColor: {
      control: { type: "color" },
      description: "Business unit color",
    },
    title: {
      control: { type: "text" },
      description: "Card title",
    },
    subTitle: {
      control: { type: "text" },
      description: "Card subtitle",
    },
    badges: {
      control: { type: "object" },
      description: "Array of badge objects",
    },
    cta: {
      control: { type: "object" },
      description: "Call to action object with text and redirection",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes",
    },
    onCardClick: {
      action: "card clicked",
      description: "Callback when card is clicked",
    },
    onCtaClick: {
      action: "cta clicked",
      description: "Callback when CTA is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Mock data for contract-based props
const mockContractData = {
  id: "1",
  media: {
    url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
    alt: "2022 Skoda Kodiak",
  },
  leftBadge: {
    iconBackgroundColor: "rgba(42, 107, 74, 1)",
    icon: "currency-rupee",
    text: "5.5 Lakh",
  },
  buName: "BUY USED CAR",
  buColor: "rgba(78, 24, 141, 1)",
  title: "Test drive is scheduled: 15 Aug at 6PM",
  subTitle: "2022 Skoda Kodiak",
  badges: [
    {
      id: "1",
      title: "Verified",
    },
    {
      id: "2",
      title: "Best Deal",
    },
  ],
  cta: {
    text: "Test drive details",
    redirection: {},
  },
};

export const Default: Story = {
  args: {
    ...mockContractData,
    onCardClick: () => console.log("Card clicked!"),
    onCtaClick: () => console.log("CTA clicked!"),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default contextual card using the contract-based props structure with media, leftBadge, business unit info, and CTA.",
      },
    },
  },
};

export const SellCarVariant: Story = {
  args: {
    id: "2",
    media: {
      url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
      alt: "Honda City",
    },
    leftBadge: {
      iconBackgroundColor: "rgba(220, 38, 127, 1)",
      icon: "currency-rupee",
      text: "12.5 Lakh",
    },
    buName: "SELL YOUR CAR",
    buColor: "rgba(220, 38, 127, 1)",
    title: "Car inspection completed successfully",
    subTitle: "2021 Honda City",
    badges: [
      {
        id: "1",
        title: "Premium Condition",
      },
    ],
    cta: {
      text: "Get Best Price",
      redirection: {},
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Contextual card variation for SELL business unit with different styling and colors.",
      },
    },
  },
};

export const FinanceVariant: Story = {
  args: {
    id: "3",
    media: {
      url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
    },
    leftBadge: {
      iconBackgroundColor: "rgba(25, 118, 210, 1)",
      icon: "currency-rupee",
      text: "8.2 Lakh",
    },
    buName: "FINANCE",
    buColor: "rgba(25, 118, 210, 1)",
    title: "Loan approved at competitive rates",
    subTitle: "Quick loan process",
    badges: [],
    cta: {
      text: "Apply Now",
      redirection: {},
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Contextual card for FINANCE business unit with minimal badges.",
      },
    },
  },
};

export const WithMultipleBadges: Story = {
  args: {
    ...mockContractData,
    badges: [
      { id: "1", title: "Verified" },
      { id: "2", title: "Best Deal" },
      { id: "3", title: "Top Rated" },
      { id: "4", title: "Premium" },
    ],
  },
  parameters: {
    docs: {
      description: {
        story: "Contextual card showcasing multiple badges in the layout.",
      },
    },
  },
};

export const WithWarningBadge: Story = {
  args: {
    ...mockContractData,
    leftBadge: {
      iconBackgroundColor: "rgba(42, 107, 74, 1)",
      // icon is intentionally omitted to trigger warning badge
      text: "5.5 Lakh",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Contextual card showcasing the warning badge when leftBadge.icon is not provided. The component automatically falls back to a warning badge with the same text.",
      },
    },
  },
};

export const WithoutIcon: Story = {
  args: {
    ...mockContractData,
    leftBadge: {
      iconBackgroundColor: "rgba(220, 38, 127, 1)",
      icon: "", // Empty string to trigger warning badge
      text: "No Icon",
    },
    title: "Fallback scenario demonstration",
    subTitle: "When icon data is missing or empty",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Contextual card demonstrating the fallback behavior when icon is an empty string. Shows how the component gracefully handles missing icon data.",
      },
    },
  },
};

export const Interactive: Story = {
  args: {
    ...mockContractData,
    onCardClick: () => {
      console.log("Card was clicked!");
      alert("Card clicked! Check the console.");
    },
    onCtaClick: () => {
      console.log("CTA was clicked!");
      alert("CTA clicked! Check the console.");
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive contextual card demonstrating click handlers for both card and CTA.",
      },
    },
  },
};
