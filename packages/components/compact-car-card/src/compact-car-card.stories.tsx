/* istanbul ignore file */
import type { Meta, StoryObj } from "@storybook/react-vite";
import CompactCarCard from "./index";
import type { CompactCarCardProps } from "./types";

const meta: Meta<typeof CompactCarCard> = {
  title: "Components/CompactCarCard",
  component: CompactCarCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof CompactCarCard>;

const defaultProps: CompactCarCardProps = {
  title: "2019 Tata Nexon",
  subtitle: "XMA ZXi Plus",
  listingPrice: {
    display: "₹4.31 lakh",
  },
  listingImage: {
    url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
    alt: "Tata Nexon car image",
  },
  carInfoBadges: [
    { text: "27.10k km", variant: "neutral", stroke: false },
    { text: "Petrol", variant: "neutral", stroke: false },
    { text: "AUTO", variant: "neutral", stroke: false },
    { text: "HR-26", variant: "neutral", stroke: false },
  ],
  platformImage: {
    url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
    alt: "",
  },
  emiDetails: {
    displayText: "EMI ₹8,426/m",
  },
  businessTag: {
    key: "GS",
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
      alt: "",
    },
  },
  carCategory: {
    url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
    alt: "",
  },
  carTag: {
    displayText: "Recommended",
    variant: "primary",
    icon: "sparkle-filled",
  },
  assurance: {
    bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
    image: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
      alt: "",
    },
    separatorIcon: { name: "chevron-right-outline", color: "" },
    items: [
      { color: "#1f2937", text: "ZERO Worry", bold: true },
      { color: "#6b7280", text: "included" },
    ],
    subItems: [
      {
        icon: { name: "circle-check-line", color: "" },
        text: "30 days return",
      },
      {
        icon: { name: "circle-check-line", color: "" },
        text: "300+ Quality checks",
      },
    ],
  },
  discountData: {
    items: [
      {
        color: "#368C61",
        text: "Save 6 lakh",
        strikeThrough: false,
        bold: true,
        underline: false,
      },
      {
        color: "grey",
        text: "vs new car",
        strikeThrough: true,
        underline: false,
      },
    ],
  },
};

export const Default: Story = {
  args: defaultProps,
};

export const WithoutEMI: Story = {
  args: {
    ...defaultProps,
    emiDetails: undefined,
  },
};

export const WithoutDiscount: Story = {
  args: {
    ...defaultProps,
    discountData: undefined,
  },
};

export const Wishlisted: Story = {
  args: {
    ...defaultProps,
    isWishlisted: true,
  },
};

export const DarkTheme: Story = {
  args: {
    ...defaultProps,
    theme: "dark",
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};

export const HighPrice: Story = {
  args: {
    ...defaultProps,
    listingPrice: { display: "₹1.50 Crore" },
  },
};

export const WithoutBadges: Story = {
  args: {
    ...defaultProps,
    businessTag: undefined,
    carCategory: undefined,
    carTag: undefined,
  },
};

export const Interactive: Story = {
  args: {
    ...defaultProps,
    onCardClick: () => console.log("Card clicked"),
    onWishlistClick: () => console.log("Wishlist clicked"),
    onEmiClick: () => console.log("EMI clicked"),
    onAssuranceClick: () => console.log("Assurance clicked"),
    onDiscountDataClick: (e, item) =>
      console.log("Discount data clicked:", item),
  },
};

export const PrimaryBadge: Story = {
  args: {
    ...defaultProps,
    carTag: {
      displayText: "Recommended",
      variant: "primary",
      icon: "sparkle-filled",
    },
  },
};

export const SuccessBadge: Story = {
  args: {
    ...defaultProps,
    carTag: {
      displayText: "GST Sale",
      variant: "success",
      icon: "sparkle-filled",
    },
  },
};

export const WarningBadge: Story = {
  args: {
    ...defaultProps,
    carTag: {
      displayText: "Under Service",
      variant: "warning",
      icon: "sparkle-filled",
    },
  },
};

export const NeutralBadge: Story = {
  args: {
    ...defaultProps,
    carTag: {
      displayText: "Reserved",
      variant: "neutral",
      icon: "sparkle-filled",
    },
  },
};

export const ErrorBadge: Story = {
  args: {
    ...defaultProps,
    carTag: {
      displayText: "Sold",
      variant: "error",
      icon: "sparkle-filled",
    },
  },
};

export const PinkBadge: Story = {
  args: {
    ...defaultProps,
    carTag: {
      displayText: "Premium",
      variant: "pink",
      icon: "sparkle-filled",
    },
  },
};

export const MinimalCard: Story = {
  args: {
    title: "2019 Honda City",
    listingPrice: { display: "₹5.00 lakh" },
    listingImage: {
      url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
      alt: "Honda City",
    },
  },
};

export const WithUnderlinedDiscount: Story = {
  args: {
    ...defaultProps,
    discountData: {
      items: [
        {
          color: "#368C61",
          text: "Save 6 lakh",
          strikeThrough: false,
          bold: true,
          underline: true,
        },
        {
          color: "grey",
          text: "vs new car",
          strikeThrough: true,
          underline: false,
        },
      ],
    },
    onDiscountDataClick: (e, item) =>
      console.log("Discount data clicked:", e, item),
  },
};

export const LoadingState: Story = {
  args: {
    ...defaultProps,
    isLoading: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Loading state displays a skeleton card while data is being fetched.",
      },
    },
  },
};

export const WithSingleCTA: Story = {
  args: {
    ...defaultProps,
    showCta: true,
    cta: [
      {
        text: "Free Test Drive",
        size: "medium",
        variant: "primary",
        icon: { name: "plus-large-outline", color: "#1e40af" },

        redirection: {
          action: "DEEP_LINK",

          data: {
            url: "/test-drive",
          },

          ga: {
            eventAction: "cta_click",
            eventCategory: "compact_car_card",
          },
        },
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Card with a single CTA button that takes up the full width of the card.",
      },
    },
  },
};

export const WithDualCTA: Story = {
  args: {
    ...defaultProps,
    showCta: true,
    cta: [
      {
        text: "Free Test Drive",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "compact_car_card" },
        },
      },
      {
        text: "View Details",
        size: "medium",
        variant: "secondary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/details" },
          ga: { eventAction: "cta_click", eventCategory: "compact_car_card" },
        },
      },
    ],
    onCtaClick: (cta, index) =>
      console.log("CTA clicked:", cta.text, "at index:", index),
  },
  parameters: {
    docs: {
      description: {
        story: "Card with two CTA buttons split evenly across the card width.",
      },
    },
  },
};

export const WithDisabledCTA: Story = {
  args: {
    ...defaultProps,
    showCta: true,
    cta: [
      {
        text: "Free Test Drive",
        size: "medium",
        variant: "primary",
        disabled: true,
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "compact_car_card" },
        },
      },
      {
        text: "View Details",
        size: "medium",
        variant: "secondary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/details" },
          ga: { eventAction: "cta_click", eventCategory: "compact_car_card" },
        },
      },
    ],
    onCtaClick: (cta, index) =>
      console.log("CTA clicked:", cta.text, "at index:", index),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Card with one disabled CTA button. Disabled buttons do not trigger click events.",
      },
    },
  },
};

export const WithTripleCTA: Story = {
  args: {
    ...defaultProps,
    showCta: true,
    cta: [
      {
        text: "Test Drive",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "compact_car_card" },
        },
      },
      {
        text: "Compare",
        size: "medium",
        variant: "secondary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/compare" },
          ga: { eventAction: "cta_click", eventCategory: "compact_car_card" },
        },
      },
      {
        text: "Details",
        size: "medium",
        variant: "secondary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/details" },
          ga: { eventAction: "cta_click", eventCategory: "compact_car_card" },
        },
      },
    ],
    onCtaClick: (cta, index) =>
      console.log("CTA clicked:", cta.text, "at index:", index),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Card with three CTA buttons. Each button takes equal width of the card.",
      },
    },
  },
};
