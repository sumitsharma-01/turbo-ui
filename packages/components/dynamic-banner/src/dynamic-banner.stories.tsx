import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import DynamicBanner from ".";

const meta: Meta<typeof DynamicBanner> = {
  title: "Components/DynamicBanner",
  component: DynamicBanner,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    media: {
      control: "object",
      description: "Media object with url, type, alt, fallbackUrl, and id",
    },
    title: {
      control: "object",
      description: "Title object with text, subTitle, and description",
    },
    pointers: {
      control: "object",
      description: "Array of pointers with id, text, icon, and properties",
    },
    cta: {
      control: "object",
      description: "Call-to-action button with text, icons, and redirection",
    },
    widgetSlot: {
      control: false,
      description: "React node for the widget slot on the right side",
    },
    widgetUrl: {
      control: "text",
      description: "URL for widget iframe (takes priority over widgetSlot)",
    },
    configuration: {
      control: "object",
      description: "Configuration for theme (light/dark)",
    },
    onBannerClick: {
      action: "banner-clicked",
      description: "Callback when banner is clicked",
    },
    onCtaClick: {
      action: "cta-clicked",
      description: "Callback when CTA button is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultMedia = {
  url: "https://media.cars24.com/india/cms/prod/banners/root/2025/07/03/47a35bf4-18e7-49e4-9bea-b2dfc57c64e1-hero-image-desktop.webp",
  type: "image" as const,
  alt: "Banner background",
  fallbackUrl: "",
  id: "banner-1",
};

export const Default: Story = {
  args: {
    media: defaultMedia,
    title: {
      text: "E-Challan Uttar Pradesh: Check & pay traffic challan",
      description: "",
    },
    configuration: {
      theme: "light",
    },
  },
};

export const WithSubTitle: Story = {
  args: {
    media: defaultMedia,
    title: {
      text: "E-Challan Uttar Pradesh",
      subTitle: "Check & pay traffic challan online",
      description: "Quick and secure payment gateway",
    },
    configuration: {
      theme: "light",
    },
  },
};

export const DarkTheme: Story = {
  args: {
    media: defaultMedia,
    title: {
      text: "Dark Theme Banner",
      description: "Experience the elegance of dark mode",
    },
    configuration: {
      theme: "dark",
    },
  },
};

export const WithPointers: Story = {
  args: {
    media: defaultMedia,
    title: {
      text: "Complete Solution for Your Business",
      description: "Everything you need in one place",
    },
    pointers: [
      {
        id: "pointer-1",
        text: "Fast Performance",
        icon: "checkmark-circle-outline",
        description: "Lightning quick",
      },
      {
        id: "pointer-2",
        text: "Secure & Safe",
        icon: "shield-checkmark-outline",
        description: "Enterprise-grade security",
      },
      {
        id: "pointer-3",
        text: "Easy to Use",
        icon: "rocket-outline",
        description: "Intuitive interface",
      },
    ],
    configuration: {
      theme: "light",
    },
  },
};

export const WithCTA: Story = {
  args: {
    media: defaultMedia,
    title: {
      text: "E-Challan Uttar Pradesh",
      subTitle: "Check & pay traffic challan online",
      description: "Quick and secure payment gateway",
    },
    cta: {
      text: "Check Now",
      rightIcon: "arrow-forward-outline",
      redirection: {
        action: "DEEP_LINK",
        data: { url: "/check-challan" },
        ga: { event: "cta_click", category: "banner" },
      },
    },
    configuration: {
      theme: "light",
    },
  },
};

export const WithCTAAndPointers: Story = {
  args: {
    media: defaultMedia,
    title: {
      text: "Complete Solution for Your Business",
      description: "Everything you need in one place",
    },
    pointers: [
      {
        id: "pointer-1",
        text: "Fast Performance",
        icon: "checkmark-circle-outline",
        description: "Lightning quick",
      },
      {
        id: "pointer-2",
        text: "Secure & Safe",
        icon: "shield-checkmark-outline",
        description: "Enterprise-grade",
      },
    ],
    cta: {
      text: "Get Started",
      rightIcon: "chevron-forward-outline",
      redirection: {
        action: "DEEP_LINK",
        data: { url: "/get-started" },
        ga: {},
      },
    },
    configuration: {
      theme: "light",
    },
  },
};

export const WithCTALeadingIcon: Story = {
  args: {
    media: defaultMedia,
    title: {
      text: "Download Our App",
      description: "Get started in minutes",
    },
    cta: {
      text: "Download Now",
      leftIcon: "download-outline",
      redirection: {
        action: "DEEP_LINK",
        data: { url: "/download" },
        ga: {},
      },
    },
    configuration: {
      theme: "light",
    },
  },
};

export const WithCTABothIcons: Story = {
  args: {
    media: defaultMedia,
    title: {
      text: "Premium Features Available",
      description: "Upgrade to unlock all features",
    },
    cta: {
      text: "Upgrade Now",
      leftIcon: "star-outline",
      rightIcon: "arrow-forward-outline",
      redirection: {
        action: "DEEP_LINK",
        data: { url: "/upgrade" },
        ga: {},
      },
    },
    configuration: {
      theme: "light",
    },
  },
};

export const WithCTADarkTheme: Story = {
  args: {
    media: defaultMedia,
    title: {
      text: "Dark Theme with CTA",
      description: "Experience the elegance of dark mode",
    },
    cta: {
      text: "Learn More",
      rightIcon: "arrow-forward-outline",
      redirection: {
        action: "DEEP_LINK",
        data: { url: "/learn-more" },
        ga: {},
      },
    },
    configuration: {
      theme: "dark",
    },
  },
};

export const WithWidgetSlot: Story = {
  args: {
    media: defaultMedia,
    title: {
      text: "Boost Your Productivity",
      description: "Get more done with our powerful tools and integrations",
    },
    widgetSlot: (
      <div className="text-center text-slate-900 p-4 h-full flex flex-col justify-center">
        <div className="text-6xl mb-4">📊</div>
        <h3 className="text-xl font-semibold mb-2">Widget Slot</h3>
        <p className="text-sm opacity-80">Replace with your content</p>
      </div>
    ),
    configuration: {
      theme: "light",
    },
  },
};

export const CompleteExample: Story = {
  args: {
    media: defaultMedia,
    title: {
      text: "Transform Your Business with Our Platform",
      description:
        "Comprehensive solutions designed to help you grow faster and smarter",
    },
    pointers: [
      {
        id: "pointer-1",
        text: "Lightning Fast",
        icon: "people-outline",
        description: "Optimized for speed",
      },
      {
        id: "pointer-2",
        text: "Secure & Safe",
        icon: "people-outline",
        description: "Enterprise-grade security",
      },
      {
        id: "pointer-3",
        text: "Team Collaboration",
        icon: "people-outline",
        description: "Work together seamlessly",
      },
    ],
    widgetSlot: (
      <div className="text-center text-slate-900 p-4 h-full flex flex-col justify-center">
        <div className="text-6xl mb-4">🚀</div>
        <h3 className="text-2xl font-bold mb-2">50K+</h3>
        <p className="text-sm opacity-90">Active Users</p>
      </div>
    ),
    configuration: {
      theme: "light",
    },
  },
};

export const DarkThemeComplete: Story = {
  args: {
    media: defaultMedia,
    title: {
      text: "Experience Premium Features in Dark Mode",
      description:
        "Discover our complete solution with elegant dark theme styling",
    },
    pointers: [
      {
        id: "pointer-1",
        text: "Lightning Fast",
        icon: "people-outline",
        description: "Optimized for speed",
      },
      {
        id: "pointer-2",
        text: "Secure & Safe",
        icon: "people-outline",
        description: "Enterprise-grade security",
      },
      {
        id: "pointer-3",
        text: "Team Collaboration",
        icon: "people-outline",
        description: "Work together seamlessly",
      },
    ],
    widgetSlot: (
      <div className="text-center text-slate-900 p-4 h-full flex flex-col justify-center">
        <div className="text-6xl mb-4">🌙</div>
        <h3 className="text-2xl font-bold mb-2">Dark Mode</h3>
        <p className="text-sm opacity-90">Premium Experience</p>
      </div>
    ),
    configuration: {
      theme: "dark",
    },
  },
};

export const LongTitle: Story = {
  args: {
    media: defaultMedia,
    title: {
      text: "This is a very long title that demonstrates the line limit functionality and how text overflow is handled gracefully with ellipsis",
      description:
        "Even with a long title, the component maintains its structure and readability",
    },
    configuration: {
      theme: "light",
    },
  },
};

export const WithFallbackUrl: Story = {
  args: {
    media: {
      url: "",
      type: "image" as const,
      alt: "Banner with fallback",
      fallbackUrl:
        "https://media.cars24.com/india/cms/prod/banners/root/2025/07/03/47a35bf4-18e7-49e4-9bea-b2dfc57c64e1-hero-image-desktop.webp",
      id: "fallback-banner",
    },
    title: {
      text: "Banner with Fallback Image",
      description: "Uses fallbackUrl when url is empty",
    },
    configuration: {
      theme: "light",
    },
  },
};

export const PointersWithoutIcons: Story = {
  args: {
    media: defaultMedia,
    title: {
      text: "Simple Pointers",
      description: "Pointers without icons",
    },
    pointers: [
      {
        id: "pointer-1",
        text: "Pointer 1",
        description: "Description 1",
      },
      {
        id: "pointer-2",
        text: "Pointer 2",
        description: "Description 2",
      },
    ],
    configuration: {
      theme: "light",
    },
  },
};

// Example ImageLoader component for better image quality
const CustomImageLoader: React.FC<
  React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
> = ({ src, alt, className, ...props }) => {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      {...props}
      // Add any image optimization props here
      // e.g., srcSet, sizes for responsive images
    />
  );
};

export const WithImageLoader: Story = {
  args: {
    media: defaultMedia,
    title: {
      text: "Banner with Image Loader",
      description:
        "Using ImageLoader for better image quality and optimization",
    },
    ImageLoader: CustomImageLoader,
    configuration: {
      theme: "light",
    },
  },
};

export const WithWidgetUrl: Story = {
  args: {
    media: defaultMedia,
    title: {
      text: "Sell Used Cars at Best Price",
      description: "Free car inspection and instant payment for your vehicle",
    },
    pointers: [
      {
        id: "pointer-1",
        text: "Free Inspection",
        icon: "checkmark-circle-outline",
        description: "At your doorstep",
      },
      {
        id: "pointer-2",
        text: "Best Price",
        icon: "cash-outline",
        description: "Get top value",
      },
      {
        id: "pointer-3",
        text: "Instant Payment",
        icon: "time-outline",
        description: "Quick transfer",
      },
    ],
    cta: {
      text: "Sell Your Car",
      rightIcon: "arrow-forward-outline",
    },
    widgetUrl:
      "https://stage-consumer-web-ae.qac24svc.dev/sell-used-car-desktop/?device=mobile",
    configuration: {
      theme: "light",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Banner with widgetUrl prop displaying an iframe. The widget shows a sell car form loaded from the staging environment.",
      },
    },
  },
};
