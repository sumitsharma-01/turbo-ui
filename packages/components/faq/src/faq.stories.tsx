import type { Meta, StoryObj } from "@storybook/react-vite";
import FAQ from ".";
import type { Configuration, FAQItem, WidgetHeader } from "./types";

const meta: Meta<typeof FAQ> = {
  title: "Components/FAQ",
  component: FAQ,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    widgetHeader: {
      control: { type: "object" },
    },
    configuration: {
      control: { type: "object" },
    },
    items: {
      control: { type: "object" },
    },
    className: {
      control: { type: "text" },
    },
    onView: {
      action: "viewed",
      description: "Callback function when an FAQ item is viewed",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultWidgetHeader: WidgetHeader = {
  title: "Frequently Asked Questions",
  // subTitle: 'Common questions and answers',
  // description: 'Find answers to the most frequently asked questions below',
  // tag: "Help",
  cta: {
    text: "View all",
    redirection: {
      action: "DEEP_LINK",
      data: {
        url: "https://www.cars24.com/faq/",
      },
      ga: {},
    },
  },
};

const defaultConfiguration: Configuration = {
  gap: 16,
  backgroundColor: "#ffffff",
  theme: "light",
};

const defaultItems: FAQItem[] = [
  {
    id: "1",
    title: "What is your return policy?",
    description:
      "Our return policy allows you to return items within 30 days of purchase for a full refund. Items must be in original condition with tags attached. We also provide free return shipping for defective items.",
  },
  {
    id: "2",
    title: "How long does shipping take?",
    description:
      "Standard shipping takes 3-5 business days within the continental US. Express shipping takes 1-2 business days. International shipping varies by location but typically takes 7-14 business days.",
  },
  {
    id: "3",
    title: "Do you offer international shipping?",
    description:
      "Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times vary by destination. Please note that international orders may be subject to customs duties and taxes.",
  },
  {
    id: "4",
    title: "What payment methods do you accept?",
    description:
      "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, Google Pay, and bank transfers. All payments are processed securely through our encrypted payment gateway.",
  },
];

export const Default: Story = {
  args: {
    widgetHeader: defaultWidgetHeader,
    configuration: defaultConfiguration,
    items: defaultItems,
  },
};

export const FirstOpenByDefault: Story = {
  args: {
    widgetHeader: {
      title: "FAQ with First Item Open",
    },
    configuration: {
      gap: 16,
      backgroundColor: "#ffffff",
      openFirstByDefault: true,
      theme: "light",
    },
    items: [
      {
        id: "1",
        title: "What makes this FAQ special?",
        description:
          "This FAQ demonstrates the openFirstByDefault feature. The first accordion starts in an open state automatically.",
      },
      {
        id: "2",
        title: "How does the default open behavior work?",
        description:
          "When openFirstByDefault is set to true in the configuration, the first FAQ item will be expanded when the component initially renders.",
      },
      {
        id: "3",
        title: "Can I still toggle other items?",
        description:
          "Yes! You can still click on any accordion to open it. Only one accordion can be open at a time, maintaining the standard FAQ behavior.",
      },
    ],
  },
};

export const DarkTheme: Story = {
  args: {
    widgetHeader: {
      title: "Dark Theme FAQ",
      cta: {
        text: "View all",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://www.cars24.com/faq/",
          },
          ga: {},
        },
      },
    },
    configuration: {
      gap: 16,
      backgroundColor: "#1f2937",
      theme: "dark",
    },
    items: [
      {
        id: "1",
        title: "How does dark theme work?",
        description:
          "The dark theme provides a sleek, modern appearance with dark backgrounds and light text. It's perfect for low-light environments and provides better contrast for accessibility.",
      },
      {
        id: "2",
        title: "Is dark theme better for your eyes?",
        description:
          "Dark themes can reduce eye strain in low-light conditions and may help conserve battery life on OLED displays. However, the best choice depends on your personal preference and environment.",
      },
      {
        id: "3",
        title: "Can I switch between themes?",
        description:
          "Yes! The FAQ component supports both light and dark themes. You can easily switch between them by changing the theme configuration property.",
      },
      {
        id: "4",
        title: "What about accessibility?",
        description:
          "Both light and dark themes are designed with accessibility in mind, providing sufficient contrast ratios and clear visual hierarchy for all users.",
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "FAQ component with dark theme styling. Perfect for dark mode interfaces and low-light environments.",
      },
    },
  },
};

export const DarkThemeWithFirstOpen: Story = {
  args: {
    widgetHeader: {
      title: "Dark Theme FAQ - First Open",
    },
    configuration: {
      gap: 20,
      backgroundColor: "#111827",
      openFirstByDefault: true,
      theme: "dark",
    },
    items: [
      {
        id: "1",
        title: "Dark theme with first item open",
        description:
          "This demonstrates the dark theme combined with the openFirstByDefault feature. The first accordion starts expanded automatically.",
      },
      {
        id: "2",
        title: "Custom gap spacing",
        description:
          "Notice the increased gap spacing (20px) between accordion items, providing better visual separation in dark mode.",
      },
      {
        id: "3",
        title: "Consistent dark styling",
        description:
          "All accordion elements maintain consistent dark theme styling including borders, backgrounds, and text colors.",
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Dark theme FAQ with the first item open by default, demonstrating both dark theme and openFirstByDefault features together.",
      },
    },
  },
};

export const WithLeadingIcons: Story = {
  args: {
    widgetHeader: {
      title: "FAQ with Leading Icons",
      cta: {
        text: "View all",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://www.cars24.com/faq/",
          },
          ga: {},
        },
      },
    },
    configuration: {
      gap: 16,
      backgroundColor: "#ffffff",
      theme: "light",
    },
    items: [
      {
        id: "1",
        title: "Vehicle Information",
        description:
          "Get detailed information about vehicle specifications, history, and condition reports. Our comprehensive reports include everything you need to know.",
        leadingIcon: "car-filled",
        leadingIconColor: "#3C8BFB",
      },
      {
        id: "2",
        title: "Financing Options",
        description:
          "Explore flexible financing options with competitive rates. We offer various payment plans to suit your budget and needs.",
        leadingIcon: "wallet-outline",
        leadingIconColor: "#4CAF50",
      },
      {
        id: "3",
        title: "Warranty Coverage",
        description:
          "Learn about our comprehensive warranty coverage and protection plans. We provide extended warranty options for peace of mind.",
        leadingIcon: "shield-checkmark-outline",
        leadingIconColor: "#FF9800",
      },
      {
        id: "4",
        title: "Delivery & Pickup",
        description:
          "We offer convenient home delivery and pickup services. Schedule a time that works best for you, and we'll handle the rest.",
        leadingIcon: "location-outline",
        leadingIconColor: "#F44336",
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "FAQ component with leading icons and custom colors for each item, providing visual categorization.",
      },
    },
  },
};

export const WithLeadingIconsDarkTheme: Story = {
  args: {
    widgetHeader: {
      title: "FAQ with Icons - Dark Theme",
    },
    configuration: {
      gap: 16,
      backgroundColor: "#1f2937",
      theme: "dark",
      openFirstByDefault: true,
    },
    items: [
      {
        id: "1",
        title: "Account Management",
        description:
          "Manage your account settings, preferences, and personal information. Update your profile and security settings anytime.",
        leadingIcon: "person-circle-outline",
        leadingIconColor: "#60A5FA",
      },
      {
        id: "2",
        title: "Payment Methods",
        description:
          "Add, remove, or update your payment methods. We support credit cards, debit cards, and digital wallets for your convenience.",
        leadingIcon: "card-outline",
        leadingIconColor: "#34D399",
      },
      {
        id: "3",
        title: "Customer Support",
        description:
          "Our support team is available 24/7 to assist you. Contact us via phone, email, or live chat for immediate help.",
        leadingIcon: "chatbubble-ellipses-outline",
        leadingIconColor: "#FBBF24",
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "FAQ component with leading icons in dark theme, demonstrating how icons enhance visual hierarchy in dark mode.",
      },
    },
  },
};

export const MixedWithAndWithoutIcons: Story = {
  args: {
    widgetHeader: {
      title: "Mixed FAQ Items",
    },
    configuration: {
      gap: 16,
      backgroundColor: "#ffffff",
      theme: "light",
    },
    items: [
      {
        id: "1",
        title: "Featured: Premium Services",
        description:
          "Explore our premium services with exclusive benefits and priority support. Upgrade your experience today.",
        leadingIcon: "star-outline",
        leadingIconColor: "#FFD700",
      },
      {
        id: "2",
        title: "How does the basic plan work?",
        description:
          "The basic plan includes all essential features at no cost. Perfect for getting started with our platform.",
      },
      {
        id: "3",
        title: "Special: Limited Time Offer",
        description:
          "Take advantage of our limited time promotional offers. Save up to 30% on select services this month.",
        leadingIcon: "pricetag-outline",
        leadingIconColor: "#E91E63",
      },
      {
        id: "4",
        title: "What are the system requirements?",
        description:
          "Our platform works on all modern browsers and devices. No special software or hardware required.",
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "FAQ component demonstrating mixed items - some with leading icons for emphasis and others without, showing flexibility in content presentation.",
      },
    },
  },
};
