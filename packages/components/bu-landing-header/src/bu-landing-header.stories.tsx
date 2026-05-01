import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import BuLandingHeader from "./index";

const meta: Meta<typeof BuLandingHeader> = {
  title: "Components/BuLandingHeader",
  component: BuLandingHeader,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "Main title text to display in the header",
    },
    leftIcon: {
      control: { type: "select" },
      options: [
        "chevron-left-outline",
        "arrow-left-outline",
        "home-round-door-outline",
        "car-outline",
        "call-outline",
        "location-outline",
        "magnifying-glass-outline",
      ],
      description: "IcoMoon icon token for left icon button",
    },
    rightIcon: {
      control: { type: "select" },
      options: [
        "bars-three-outline",
        "bell-outline",
        "plus-large-outline",
        "chevron-right-outline",
        "magnifying-glass-outline",
        "call-outline",
      ],
      description: "IcoMoon icon token for right icon button",
    },
    titleAlignment: {
      control: { type: "select" },
      options: ["left", "center"],
      description: "Alignment of the title text",
    },
    backgroundColor: {
      control: { type: "color" },
      description: "Background color for the header",
    },
    theme: {
      control: { type: "select" },
      options: ["light", "dark"],
      description: "Theme variant for the header",
    },
    onLeftIconClick: {
      action: "leftIconClicked",
      description: "Callback when left icon is clicked",
    },
    onRightIconClick: {
      action: "rightIconClicked",
      description: "Callback when right icon is clicked",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes",
    },
    showBorder: {
      control: { type: "boolean" },
      description:
        "Toggle border/background styling for icon button(s). Applies to both left and right icons. Default: true",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Page Title",
    leftIcon: "chevron-left-outline",
    rightIcon: "bars-three-outline",
  },
};

export const CenteredTitle: Story = {
  args: {
    title: "Centered Title",
    titleAlignment: "center",
    leftIcon: "arrow-left-outline",
    rightIcon: "bell-outline",
  },
};

export const LeftAlignedTitle: Story = {
  args: {
    title: "Left Aligned Title",
    titleAlignment: "left",
    leftIcon: "home-round-door-outline",
    rightIcon: "magnifying-glass-outline",
  },
};

export const WithTitleOnly: Story = {
  args: {
    title: "Title Only",
    titleAlignment: "center",
  },
};

export const WithIconsOnly: Story = {
  args: {
    leftIcon: "chevron-left-outline",
    rightIcon: "bars-three-outline",
  },
};

export const WithLeftIconOnly: Story = {
  args: {
    title: "Back Header",
    leftIcon: "arrow-left-outline",
    titleAlignment: "left",
  },
};

export const WithLeftIconOnlyCentered: Story = {
  args: {
    title: "Centered Title",
    leftIcon: "arrow-left-outline",
    titleAlignment: "center",
  },
};

export const WithRightIconOnly: Story = {
  args: {
    title: "Header with Menu",
    rightIcon: "bars-three-outline",
    titleAlignment: "left",
  },
};

export const WithBackgroundColor: Story = {
  args: {
    title: "Colored Header",
    titleAlignment: "center",
    leftIcon: "chevron-left-outline",
    rightIcon: "bell-outline",
    backgroundColor: "#6366f1",
  },
};

export const WithGradientBackground: Story = {
  args: {
    title: "Gradient Header",
    titleAlignment: "center",
    leftIcon: "chevron-left-outline",
    rightIcon: "bars-three-outline",
    backgroundColor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
};

export const LongTitle: Story = {
  args: {
    title: "This is a Very Long Title That Will Be Truncated",
    titleAlignment: "center",
    leftIcon: "arrow-left-outline",
    rightIcon: "call-outline",
  },
};

export const LightTheme: Story = {
  args: {
    title: "Light Header",
    titleAlignment: "center",
    leftIcon: "chevron-left-outline",
    rightIcon: "bars-three-outline",
    theme: "light",
  },
};

export const DarkTheme: Story = {
  args: {
    title: "Dark Header",
    titleAlignment: "center",
    leftIcon: "chevron-left-outline",
    rightIcon: "bars-three-outline",
    theme: "dark",
    backgroundColor: "#1e293b",
  },
};

export const DarkThemeWithGradient: Story = {
  args: {
    title: "Dark Gradient Header",
    titleAlignment: "center",
    leftIcon: "arrow-left-outline",
    rightIcon: "bell-outline",
    theme: "dark",
    backgroundColor: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
  },
};

export const LeftIconNoBorder: Story = {
  args: {
    title: "Back",
    titleAlignment: "left",
    leftIcon: "arrow-left-outline",
    showBorder: false,
  },
};

export const ThemeComparison: Story = {
  render: () => (
    <div className="space-y-8 p-4">
      {/* Light Theme */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-2">
          Light Theme
        </h3>
        <BuLandingHeader
          title="Light Header"
          leftIcon="chevron-left-outline"
          rightIcon="bell-outline"
          theme="light"
        />
      </div>

      {/* Dark Theme */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-2">Dark Theme</h3>
        <BuLandingHeader
          title="Dark Header"
          leftIcon="chevron-left-outline"
          rightIcon="bell-outline"
          theme="dark"
          backgroundColor="#1e293b"
        />
      </div>

      {/* Dark Theme with Gradient */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-2">
          Dark Theme with Gradient
        </h3>
        <BuLandingHeader
          title="Gradient Dark Header"
          leftIcon="arrow-left-outline"
          rightIcon="call-outline"
          theme="dark"
          backgroundColor="red"
        />
      </div>

      {/* Light Theme Left Aligned */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-2">
          Light Theme - Left Aligned
        </h3>
        <BuLandingHeader
          title="Left Aligned"
          leftIcon="home-round-door-outline"
          rightIcon="magnifying-glass-outline"
          theme="light"
          titleAlignment="left"
        />
      </div>

      {/* Dark Theme Left Aligned */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-2">
          Dark Theme - Left Aligned
        </h3>
        <BuLandingHeader
          title="Left Aligned Dark"
          leftIcon="home-round-door-outline"
          rightIcon="magnifying-glass-outline"
          theme="dark"
          titleAlignment="left"
          backgroundColor="#1e293b"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Compare light and dark theme variations of the header component.",
      },
    },
  },
};
