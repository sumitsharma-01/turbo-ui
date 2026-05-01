import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import InlineInformationBar from "./index";

const meta: Meta<typeof InlineInformationBar> = {
  title: "Components/InlineInformationBar",
  component: InlineInformationBar,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-full">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    text: {
      control: { type: "text" },
      description: "Information text to display in the bar",
    },
    leadingIcon: {
      control: { type: "text" },
      description: "Leading icon name (optional)",
    },
    leadingIconSize: {
      control: { type: "select" },
      options: [
        "xs",
        "sm",
        "base",
        "lg",
        "xl",
        "2xl",
        "3xl",
        "4xl",
        "5xl",
        "6xl",
      ],
      description:
        "Leading icon size (optional, defaults to 'base'). The value is used to construct 'icon-{size}' class.",
    },
    trailingIcon: {
      control: { type: "text" },
      description: "Trailing icon name (optional)",
    },
    trailingIconSize: {
      control: { type: "select" },
      options: [
        "xs",
        "sm",
        "base",
        "lg",
        "xl",
        "2xl",
        "3xl",
        "4xl",
        "5xl",
        "6xl",
      ],
      description:
        "Trailing icon size (optional, defaults to 'base'). The value is used to construct 'icon-{size}' class.",
    },
    backgroundColor: {
      control: { type: "color" },
      description: "Background color (hex, rgb, rgba, or CSS color name)",
    },
    backgroundGradient: {
      control: { type: "text" },
      description:
        "Linear gradient string (e.g., 'linear-gradient(180deg, #ff0000, #0000ff)')",
    },
    backgroundImage: {
      control: { type: "text" },
      description: "Background image URL",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic Examples
export const Default: Story = {
  args: {
    text: "Text information here 11px",
    backgroundColor: "#4736fe",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default inline information bar with solid color background and text.",
      },
    },
  },
};

export const WithLeadingIcon: Story = {
  args: {
    text: "Information with leading icon",
    backgroundColor: "#4736fe",
    leadingIcon: "sparkle-filled",
  },
  parameters: {
    docs: {
      description: {
        story: "Inline information bar with a leading icon.",
      },
    },
  },
};

export const WithTrailingIcon: Story = {
  args: {
    text: "Information with trailing icon",
    backgroundColor: "#4736fe",
    trailingIcon: "sparkle-filled",
  },
  parameters: {
    docs: {
      description: {
        story: "Inline information bar with a trailing icon.",
      },
    },
  },
};

export const WithBothIcons: Story = {
  args: {
    text: "Information with both icons",
    backgroundColor: "#4736fe",
    leadingIcon: "sparkle-filled",
    leadingIconSize: "base",
    trailingIcon: "sparkle-filled",
    trailingIconSize: "base",
  },
  parameters: {
    docs: {
      description: {
        story: "Inline information bar with both leading and trailing icons.",
      },
    },
  },
};

// Background Examples
export const WithColorBackground: Story = {
  args: {
    text: "Information with color background",
    backgroundColor: "#4736fe",
  },
  parameters: {
    docs: {
      description: {
        story: "Inline information bar with a solid color background.",
      },
    },
  },
};

export const WithGradientString: Story = {
  args: {
    text: "Information with gradient string",
    backgroundGradient:
      "linear-gradient(180deg, #4736fe 0%, #8b5cf6 50%, #ec4899 100%)",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Inline information bar with a linear gradient background using gradient string.",
      },
    },
  },
};

export const WithImageBackground: Story = {
  args: {
    text: "Information with image background",
    backgroundImage:
      "https://images.unsplash.com/photo-1557683316-973673baf926?w=360&h=100&fit=crop",
  },
  parameters: {
    docs: {
      description: {
        story: "Inline information bar with an image background.",
      },
    },
  },
};

// Custom Icon Examples
export const WithCustomIcons: Story = {
  args: {
    text: "Custom icon names and sizes",
    backgroundColor: "#4736fe",
    leadingIcon: "sparkle-filled",
    leadingIconSize: "lg",
    trailingIcon: "sparkle-filled",
    trailingIconSize: "lg",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Inline information bar with custom icon names and sizes. Pass icon names as strings (e.g., 'sparkle-filled') and icon sizes (e.g., 'lg').",
      },
    },
  },
};

// Icon Size Examples
export const WithDifferentIconSizes: Story = {
  render: () => (
    <div className="space-y-4">
      <InlineInformationBar
        text="Small icons (xs)"
        backgroundColor="#4736fe"
        leadingIcon="sparkle-filled"
        leadingIconSize="xs"
        trailingIcon="sparkle-filled"
        trailingIconSize="xs"
      />
      <InlineInformationBar
        text="Base icons (base - default)"
        backgroundColor="#4736fe"
        leadingIcon="sparkle-filled"
        leadingIconSize="base"
        trailingIcon="sparkle-filled"
        trailingIconSize="base"
      />
      <InlineInformationBar
        text="Large icons (lg)"
        backgroundColor="#4736fe"
        leadingIcon="sparkle-filled"
        leadingIconSize="lg"
        trailingIcon="sparkle-filled"
        trailingIconSize="lg"
      />
      <InlineInformationBar
        text="Extra large icons (2xl)"
        backgroundColor="#4736fe"
        leadingIcon="sparkle-filled"
        leadingIconSize="2xl"
        trailingIcon="sparkle-filled"
        trailingIconSize="2xl"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples showing different icon sizes. Default size is 'base' (16px).",
      },
    },
  },
};

// Different Colors
export const DifferentColors: Story = {
  render: () => (
    <div className="space-y-4">
      <InlineInformationBar text="Blue background" backgroundColor="#4736fe" />
      <InlineInformationBar text="Red background" backgroundColor="#ef4444" />
      <InlineInformationBar text="Green background" backgroundColor="#10b981" />
      <InlineInformationBar
        text="Purple background"
        backgroundColor="#8b5cf6"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples of inline information bar with different background colors.",
      },
    },
  },
};

// Different Gradients
export const DifferentGradients: Story = {
  render: () => (
    <div className="space-y-4">
      <InlineInformationBar
        text="Blue to Purple gradient"
        backgroundGradient="linear-gradient(180deg, #4736fe, #8b5cf6)"
      />
      <InlineInformationBar
        text="Red to Orange gradient"
        backgroundGradient="linear-gradient(180deg, #ef4444, #f97316)"
      />
      <InlineInformationBar
        text="Green to Teal gradient"
        backgroundGradient="linear-gradient(180deg, #10b981, #14b8a6)"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples of inline information bar with different gradient backgrounds.",
      },
    },
  },
};

// Without Icons
export const WithoutIcons: Story = {
  args: {
    text: "Information without any icons",
    backgroundColor: "#4736fe",
  },
  parameters: {
    docs: {
      description: {
        story: "Inline information bar without leading or trailing icons.",
      },
    },
  },
};

// Long Text
export const LongText: Story = {
  args: {
    text: "This is a longer information text that might wrap or truncate",
    backgroundColor: "#4736fe",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Inline information bar with longer text. Note: text has whitespace-nowrap by default.",
      },
    },
  },
};

// All Combinations
export const AllCombinations: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold mb-2">Color Backgrounds</h3>
        <div className="space-y-2">
          <InlineInformationBar
            text="With both icons"
            backgroundColor="#4736fe"
            leadingIcon="sparkle-filled"
            trailingIcon="sparkle-filled"
          />
          <InlineInformationBar
            text="With leading icon only"
            backgroundColor="#ef4444"
            leadingIcon="sparkle-filled"
          />
          <InlineInformationBar
            text="With trailing icon only"
            backgroundColor="#10b981"
            trailingIcon="sparkle-filled"
          />
          <InlineInformationBar text="No icons" backgroundColor="#8b5cf6" />
        </div>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Gradient Backgrounds</h3>
        <div className="space-y-2">
          <InlineInformationBar
            text="Gradient with icons"
            backgroundGradient="linear-gradient(180deg, #4736fe, #8b5cf6)"
            leadingIcon="sparkle-filled"
            trailingIcon="sparkle-filled"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Overview of all available combinations of backgrounds, icons, and text.",
      },
    },
  },
};
