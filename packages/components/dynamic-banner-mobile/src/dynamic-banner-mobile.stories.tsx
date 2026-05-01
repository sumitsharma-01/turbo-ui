import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import DynamicBannerMobile from "./index";

const meta: Meta<typeof DynamicBannerMobile> = {
  title: "Components/DynamicBannerMobile",
  component: DynamicBannerMobile,
  parameters: {
    layout: "centered",
    viewport: {
      defaultViewport: "mobile1",
    },
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "object" },
      description: "Title configuration with text, subtitle, and description",
    },
    configuration: {
      control: { type: "object" },
      description:
        "Configuration for theme (light/dark) and backgroundColor (CSS class)",
    },
    widgetUrl: {
      control: { type: "text" },
      description: "URL for iframe widget",
    },
    widgetSlot: {
      control: false,
      description: "React node for custom widget content",
    },
    onWidgetClick: {
      action: "widget clicked",
      description: "Callback when widget is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: {
      text: "Special Offer Available",
    },
    widgetSlot: (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 text-white">
        <p className="text-center font-bold">Widget</p>
      </div>
    ),
  },
};

export const WithSubtitle: Story = {
  args: {
    title: {
      text: "Limited Time Deal",
      subTitle: "Save up to 50%",
    },
    widgetSlot: (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
        <p className="text-center font-bold">50% OFF</p>
      </div>
    ),
  },
};

export const WithFullTitle: Story = {
  args: {
    title: {
      text: "Premium Membership",
      subTitle: "Join today and save",
      description: "Limited slots available",
    },
    widgetSlot: (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-green-500 to-emerald-500 text-white">
        <p className="text-center font-bold">Join Now</p>
      </div>
    ),
  },
};

export const WithIframe: Story = {
  args: {
    title: {
      text: "Interactive Widget",
      subTitle: "Powered by iframe",
    },
    widgetUrl: "https://example.com/widget",
  },
};

export const DarkTheme: Story = {
  args: {
    title: {
      text: "Dark Mode Widget",
      subTitle: "Elegant dark theme",
    },
    configuration: {
      theme: "dark",
    },
    widgetSlot: (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
        <p className="text-center font-bold">Dark</p>
      </div>
    ),
  },
};

export const LightTheme: Story = {
  args: {
    title: {
      text: "Light Mode Widget",
      subTitle: "Clean light theme",
    },
    configuration: {
      theme: "light",
    },
    widgetSlot: (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-400 to-red-400 text-white">
        <p className="text-center font-bold">Light</p>
      </div>
    ),
  },
};

export const WithBackgroundColor: Story = {
  args: {
    title: {
      text: "Custom Background",
      subTitle: "Using backgroundColor prop",
    },
    configuration: {
      backgroundColor: "#eff6ff",
    },
    widgetSlot: (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
        <p className="text-center font-bold">Widget</p>
      </div>
    ),
  },
};

export const WithPurpleBackground: Story = {
  args: {
    title: {
      text: "Purple Theme",
      subTitle: "Beautiful purple background",
    },
    configuration: {
      backgroundColor: "#f3e8ff",
    },
    widgetSlot: (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 text-white">
        <p className="text-center font-bold">Widget</p>
      </div>
    ),
  },
};

export const WithOrangeBackground: Story = {
  args: {
    title: {
      text: "Orange Background",
      subTitle: "Using hex color value",
    },
    configuration: {
      backgroundColor: "#ffedd5",
    },
    widgetSlot: (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-500 to-red-500 text-white">
        <p className="text-center font-bold">Orange</p>
      </div>
    ),
  },
};

export const WithWidgetHeader: Story = {
  args: {
    widgetHeader: {
      title: "Using WidgetHeader",
      subTitle: "LineTitle component",
      description: "More flexible header options",
    },
    widgetSlot: (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 text-white">
        <p className="text-center font-bold">Widget</p>
      </div>
    ),
  },
};

export const WithWidgetHeaderAndTag: Story = {
  args: {
    widgetHeader: {
      title: "Premium Feature",
      subTitle: "Exclusive offer",
      tag: "New",
    },
    widgetSlot: (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-500 to-orange-500 text-white">
        <p className="text-center font-bold">PRO</p>
      </div>
    ),
  },
};

export const WithWidgetHeaderAndIcon: Story = {
  args: {
    widgetHeader: {
      titleIcon: "icon-star",
      title: "Featured Content",
      subTitleIcon: "icon-info",
      subTitle: "With custom icons",
    },
    widgetSlot: (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-500 text-white">
        <p className="text-center font-bold">⭐</p>
      </div>
    ),
  },
};

export const LongTitle: Story = {
  args: {
    title: {
      text: "This is a very long title that should be clamped to two lines and display ellipsis",
      subTitle: "This is a subtitle",
    },
    widgetSlot: (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-yellow-500 to-orange-500 text-white">
        <p className="text-center font-bold">Widget</p>
      </div>
    ),
  },
};

export const CustomWidget: Story = {
  args: {
    title: {
      text: "Custom React Widget",
      subTitle: "Using widgetSlot",
    },
    widgetSlot: (
      <div className="w-full h-full p-4 bg-white flex flex-col items-center justify-center gap-2">
        <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
          99
        </div>
        <p className="text-xs text-center font-semibold text-gray-700">
          Points
        </p>
      </div>
    ),
  },
};

export const Interactive: Story = {
  args: {
    title: {
      text: "Click Me!",
      subTitle: "Interactive widget",
    },
    widgetSlot: (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-pink-500 to-rose-500 text-white cursor-pointer hover:scale-105 transition-transform">
        <p className="text-center font-bold">Tap</p>
      </div>
    ),
    onWidgetClick: () => {
      console.log("=>widget clicked", "clicked");
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-4 max-w-md">
      <DynamicBannerMobile
        title={{ text: "Simple Widget" }}
        widgetSlot={
          <div className="w-full h-full flex items-center justify-center bg-blue-500 text-white">
            Widget 1
          </div>
        }
      />
      <DynamicBannerMobile
        title={{ text: "With Subtitle", subTitle: "Additional info" }}
        widgetSlot={
          <div className="w-full h-full flex items-center justify-center bg-green-500 text-white">
            Widget 2
          </div>
        }
      />
      <DynamicBannerMobile
        title={{
          text: "Full Title",
          subTitle: "With subtitle",
          description: "And description",
        }}
        widgetSlot={
          <div className="w-full h-full flex items-center justify-center bg-purple-500 text-white">
            Widget 3
          </div>
        }
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Overview of different title configurations.",
      },
    },
  },
};
