import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import SocialButton from "./index";

const meta: Meta<typeof SocialButton> = {
  title: "Components/SocialButton",
  component: SocialButton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    cta: {
      control: "object",
      description: "Call-to-action configuration object",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the component is disabled",
    },
    isLoading: {
      control: { type: "boolean" },
      description: "Whether the component is in loading state",
    },
    loadingText: {
      control: { type: "text" },
      description: "Text to show when loading",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    cta: {
      text: "Default SocialButton",
      variant: "default",
      size: "large",
    },
  },
};

export const Simple: Story = {
  render: () => (
    <div>
      <SocialButton
        cta={{
          text: "Login with Gooooooogle",
          leadingIcon:
            "https://developers.google.com/identity/images/g-logo.png",
        }}
      />
    </div>
  ),
};

export const Primary: Story = {
  args: {
    cta: {
      text: "Primary SocialButton",
      variant: "primary",
      size: "large",
    },
  },
};

export const Secondary: Story = {
  args: {
    cta: {
      text: "Secondary SocialButton",
      variant: "secondary",
      size: "large",
    },
  },
};

export const Small: Story = {
  args: {
    cta: {
      text: "Small SocialButton",
      size: "small",
    },
  },
};

export const Medium: Story = {
  args: {
    cta: {
      text: "Medium SocialButton",
      size: "medium",
    },
  },
};

export const Large: Story = {
  args: {
    cta: {
      text: "Large SocialButton",
      size: "large",
    },
  },
};

export const XSmall: Story = {
  args: {
    cta: {
      text: "XSmall SocialButton",
      size: "xsmall",
    },
  },
};

export const Disabled: Story = {
  args: {
    cta: {
      text: "Disabled SocialButton",
    },
    disabled: true,
  },
};

export const Loading: Story = {
  args: {
    cta: {
      text: "Loading SocialButton",
    },
    isLoading: true,
    loadingText: "Loading...",
  },
};

export const WithLeadingIcon: Story = {
  args: {
    cta: {
      text: "Continue with Google",
      leadingIcon: "https://developers.google.com/identity/images/g-logo.png",
    },
  },
};

export const WithTrailingIcon: Story = {
  args: {
    cta: {
      text: "Sign in with Facebook",
      trailingIcon:
        "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg",
    },
  },
};

export const WithBothIcons: Story = {
  args: {
    cta: {
      text: "Connect Account",
      leadingIcon: "https://developers.google.com/identity/images/g-logo.png",
      trailingIcon:
        "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg",
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-4 w-96">
      <div className="space-y-2">
        <h3 className="text-sm font-medium">Variants</h3>
        <SocialButton cta={{ text: "Default", variant: "default" }} />
        <SocialButton cta={{ text: "Primary", variant: "primary" }} />
        <SocialButton cta={{ text: "Secondary", variant: "secondary" }} />
      </div>
      <div className="space-y-2">
        <h3 className="text-sm font-medium">Sizes</h3>
        <SocialButton cta={{ text: "XSmall", size: "xsmall" }} />
        <SocialButton cta={{ text: "Small", size: "small" }} />
        <SocialButton cta={{ text: "Medium", size: "medium" }} />
        <SocialButton cta={{ text: "Large", size: "large" }} />
      </div>
      <div className="space-y-2">
        <h3 className="text-sm font-medium">States</h3>
        <SocialButton cta={{ text: "Enabled" }} />
        <SocialButton cta={{ text: "Disabled" }} disabled />
        <SocialButton
          cta={{ text: "Loading" }}
          isLoading
          loadingText="Please wait..."
        />
      </div>
      <div className="space-y-2">
        <h3 className="text-sm font-medium">With Icons</h3>
        <SocialButton
          cta={{
            text: "Continue with Google",
            leadingIcon:
              "https://developers.google.com/identity/images/g-logo.png",
          }}
        />
        <SocialButton
          cta={{
            text: "Sign in with Facebook",
            trailingIcon:
              "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg",
          }}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Overview of all available variants, sizes, states, and icon configurations.",
      },
    },
  },
};

export const CustomStyling: Story = {
  render: () => (
    <div className="space-y-4 w-96">
      <SocialButton
        cta={{ text: "Custom Styled" }}
        className="border-2 border-dashed border-purple-500 bg-purple-50"
      />
      <SocialButton
        cta={{ text: "Enhanced Primary", variant: "primary" }}
        className="shadow-lg transform hover:scale-105 transition-transform"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples showing how to extend the component with custom className styles.",
      },
    },
  },
};
