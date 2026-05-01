import type { Meta, StoryObj } from "@storybook/react-vite";
import TabbedFAQ from ".";
import type { Configuration, TabbedFAQTab, WidgetHeader } from "./types";

const meta: Meta<typeof TabbedFAQ> = {
  title: "Components/TabbedFAQ",
  component: TabbedFAQ,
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
    tabs: {
      control: { type: "object" },
    },
    className: {
      control: { type: "text" },
    },
    onView: {
      action: "viewed",
      description: "Callback function when a FAQ item is viewed",
    },
    onTabChange: {
      action: "tab-changed",
      description: "Callback function when a tab is changed",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultWidgetHeader: WidgetHeader = {
  title: "Frequently Asked Questions",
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

const defaultTabs: TabbedFAQTab[] = [
  {
    iid: "general-iid",
    text: "General",
    key: "general",
    icon: "help-circle-outline",
    id: "general",
    items: [
      {
        id: "1",
        title: "What is your return policy?",
        description:
          "<p>Our return policy allows you to return items within <strong>30 days</strong> of purchase for a full refund.</p><ul><li>Items must be in original condition</li><li>Free return shipping for defective items</li></ul>",
      },
      {
        id: "2",
        title: "How long does shipping take?",
        description:
          "<p><strong>Standard shipping:</strong> 3-5 business days within the continental US.</p><p><strong>Express shipping:</strong> 1-2 business days.</p>",
      },
    ],
  },
  {
    iid: "payment-iid",
    text: "Payment",
    key: "payment",
    icon: "card-outline",
    id: "payment",
    items: [
      {
        id: "3",
        title: "What payment methods do you accept?",
        description:
          "<p>We accept all major payment methods:</p><ul><li>Credit cards (Visa, MasterCard, American Express)</li><li>PayPal</li><li>Apple Pay & Google Pay</li><li>Bank transfers</li></ul>",
      },
      {
        id: "4",
        title: "Is my payment information secure?",
        description:
          "<p>Yes! All payments are processed securely through our <strong>encrypted payment gateway</strong>.</p><p>We use industry-standard <em>SSL encryption</em> to protect your data.</p>",
      },
    ],
  },
  {
    iid: "shipping-iid",
    text: "Shipping",
    key: "shipping",
    icon: "location-outline",
    id: "shipping",
    items: [
      {
        id: "5",
        title: "Do you offer international shipping?",
        description:
          "<p>Yes, we ship to over <strong>50 countries</strong> worldwide.</p><p>Shipping costs and delivery times vary by destination.</p>",
      },
      {
        id: "6",
        title: "How can I track my order?",
        description:
          "<p>Once your order ships, you'll receive a <strong>tracking number</strong> via email.</p><p>You can also track your order in the <a href='#'>My Orders</a> section of your account.</p>",
      },
    ],
  },
];

export const Default: Story = {
  args: {
    widgetHeader: defaultWidgetHeader,
    configuration: defaultConfiguration,
    tabs: defaultTabs,
  },
};

export const FirstOpenByDefault: Story = {
  args: {
    widgetHeader: {
      title: "Tabbed FAQ with First Item Open",
    },
    configuration: {
      gap: 16,
      backgroundColor: "#ffffff",
      openFirstByDefault: true,
      theme: "light",
    },
    tabs: defaultTabs,
  },
};

export const DarkTheme: Story = {
  args: {
    widgetHeader: {
      title: "Dark Theme Tabbed FAQ",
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
    tabs: [
      {
        iid: "account-iid",
        text: "Account",
        key: "account",
        icon: "person-circle-outline",
        id: "account",
        items: [
          {
            id: "1",
            title: "How do I create an account?",
            description:
              "<p>Creating an account is <strong>easy and free</strong>:</p><ol><li>Click the 'Sign Up' button</li><li>Enter your email and password</li><li>Verify your email address</li></ol>",
          },
          {
            id: "2",
            title: "Can I change my email address?",
            description:
              "<p>Yes! You can update your email in <a href='#'>Account Settings</a>.</p><p>You'll need to verify the new email address.</p>",
          },
        ],
      },
      {
        iid: "security-iid",
        text: "Security",
        key: "security",
        icon: "shield-checkmark-outline",
        id: "security",
        items: [
          {
            id: "3",
            title: "How is my data protected?",
            description:
              "<p>We use <strong>industry-standard security measures</strong>:</p><ul><li>256-bit SSL encryption</li><li>Regular security audits</li><li>Secure data centers</li></ul>",
          },
        ],
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Tabbed FAQ component with dark theme styling. Perfect for dark mode interfaces.",
      },
    },
  },
};

export const WithLeadingIcons: Story = {
  args: {
    widgetHeader: {
      title: "FAQ with Leading Icons",
    },
    configuration: {
      gap: 16,
      backgroundColor: "#ffffff",
      theme: "light",
    },
    tabs: [
      {
        iid: "vehicles-iid",
        text: "Vehicles",
        key: "vehicles",
        icon: "car-filled",
        id: "vehicles",
        items: [
          {
            id: "1",
            title: "Vehicle Information & Specifications",
            description:
              "<p>Get <strong>detailed information</strong> about vehicle specifications:</p><ul><li>Complete vehicle history</li><li>Technical specifications</li><li>Condition reports</li></ul>",
            leadingIcon: "car-filled",
            leadingIconColor: "#3C8BFB",
          },
          {
            id: "2",
            title: "Warranty Coverage",
            description:
              "<p>Learn about our <strong>comprehensive warranty</strong>:</p><ul><li>Standard 6-month warranty</li><li>Extended options available</li><li>24/7 roadside assistance</li></ul>",
            leadingIcon: "shield-checkmark-outline",
            leadingIconColor: "#4CAF50",
          },
        ],
      },
      {
        iid: "finance-iid",
        text: "Finance",
        key: "finance",
        icon: "wallet-outline",
        id: "finance",
        items: [
          {
            id: "3",
            title: "Flexible Financing Options",
            description:
              "<p>Explore <strong>flexible financing</strong> with competitive rates:</p><ul><li>Low interest rates from 6.9%</li><li>Terms up to 7 years</li><li>Quick approval process</li></ul>",
            leadingIcon: "wallet-outline",
            leadingIconColor: "#FF9800",
          },
          {
            id: "4",
            title: "Payment Calculator",
            description:
              "<p>Use our <a href='#'>payment calculator</a> to estimate your monthly payments.</p><p>Get instant quotes with <strong>no impact</strong> on your credit score.</p>",
            leadingIcon: "calculator-outline",
            leadingIconColor: "#9C27B0",
          },
        ],
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Tabbed FAQ with leading icons for visual categorization of FAQ items.",
      },
    },
  },
};

export const ManyTabs: Story = {
  args: {
    widgetHeader: {
      title: "Comprehensive FAQ",
    },
    configuration: {
      gap: 16,
      backgroundColor: "#ffffff",
      theme: "light",
    },
    tabs: [
      {
        iid: "general-iid",
        text: "General",
        key: "general",
        icon: "help-circle-outline",
        id: "general",
        items: [
          {
            id: "1",
            title: "What is this service?",
            description:
              "<p>This is a <strong>comprehensive platform</strong> for all your needs.</p>",
          },
        ],
      },
      {
        iid: "account-iid",
        text: "Account",
        key: "account",
        icon: "person-circle-outline",
        id: "account",
        items: [
          {
            id: "2",
            title: "How do I create an account?",
            description:
              "<p>Click the <strong>Sign Up</strong> button to get started.</p>",
          },
        ],
      },
      {
        iid: "payment-iid",
        text: "Payment",
        key: "payment",
        icon: "card-outline",
        id: "payment",
        items: [
          {
            id: "3",
            title: "What payment methods are accepted?",
            description:
              "<p>We accept <strong>all major credit cards</strong> and digital wallets.</p>",
          },
        ],
      },
      {
        iid: "shipping-iid",
        text: "Shipping",
        key: "shipping",
        icon: "location-outline",
        id: "shipping",
        items: [
          {
            id: "4",
            title: "Do you ship internationally?",
            description:
              "<p>Yes, we ship to <strong>over 50 countries</strong> worldwide.</p>",
          },
        ],
      },
      {
        iid: "returns-iid",
        text: "Returns",
        key: "returns",
        icon: "return-up-back-outline",
        id: "returns",
        items: [
          {
            id: "5",
            title: "What is your return policy?",
            description:
              "<p>We offer <strong>30-day returns</strong> on all items.</p>",
          },
        ],
      },
      {
        iid: "support-iid",
        text: "Support",
        key: "support",
        icon: "chatbubble-ellipses-outline",
        id: "support",
        items: [
          {
            id: "6",
            title: "How can I contact support?",
            description:
              "<p>Our support team is available <strong>24/7</strong> via chat, email, or phone.</p>",
          },
        ],
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Tabbed FAQ with many tabs, demonstrating the horizontal scrolling slider functionality.",
      },
    },
  },
};

export const WithoutHeader: Story = {
  args: {
    configuration: defaultConfiguration,
    tabs: defaultTabs,
  },
  parameters: {
    docs: {
      description: {
        story: "Tabbed FAQ without a widget header.",
      },
    },
  },
};

export const CustomGap: Story = {
  args: {
    widgetHeader: {
      title: "FAQ with Custom Gap",
    },
    configuration: {
      gap: 32,
      backgroundColor: "#ffffff",
      theme: "light",
    },
    tabs: defaultTabs,
  },
  parameters: {
    docs: {
      description: {
        story: "Tabbed FAQ with custom gap spacing between accordion items.",
      },
    },
  },
};
