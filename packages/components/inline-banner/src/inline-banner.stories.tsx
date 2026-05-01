import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import InlineBanner from "./index";

const meta: Meta<typeof InlineBanner> = {
  title: "Components/InlineBanner",
  component: InlineBanner,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "InlineBanner is an inline alert component for displaying feedback messages with various states (warning, success, error, info) and themes (light, dark).",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Title text displayed prominently",
    },
    description: {
      control: "text",
      description: "Description text displayed below the title",
    },
    state: {
      control: "select",
      options: ["warning", "success", "error", "info", "brand"],
      description: "Banner state/variant - determines color scheme and icon",
    },
    theme: {
      control: "select",
      options: ["light", "dark"],
      description: "Banner theme - light (subtle) or dark (solid/inverse)",
    },
    layout: {
      control: "select",
      options: ["text-button", "icon-button"],
      description: "Layout type - text-button shows pill, icon-button shows X",
    },
    showIcon: {
      control: "boolean",
      description: "Whether to show the leading icon",
    },
    showAction: {
      control: "boolean",
      description: "Whether to show the action button",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "342px" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof InlineBanner>;

// Default story
export const Default: Story = {
  args: {
    title: "New Message Alert",
    description: "New message received!",
    state: "warning",
    theme: "light",
    layout: "text-button",
    showIcon: true,
    showAction: true,
    action: {
      text: "Undo",
      onClick: () => console.log("Action clicked"),
    },
  },
};

// ============================================
// Light Theme Variants
// ============================================

export const WarningLight: Story = {
  args: {
    ...Default.args,
    state: "warning",
    theme: "light",
  },
};

export const SuccessLight: Story = {
  args: {
    ...Default.args,
    state: "success",
    theme: "light",
  },
};

export const ErrorLight: Story = {
  args: {
    ...Default.args,
    state: "error",
    theme: "light",
  },
};

export const InfoLight: Story = {
  args: {
    ...Default.args,
    state: "info",
    theme: "light",
  },
};

export const BrandLight: Story = {
  args: {
    ...Default.args,
    state: "brand",
    theme: "light",
  },
};

// ============================================
// Dark Theme Variants
// ============================================

export const WarningDark: Story = {
  args: {
    ...Default.args,
    state: "warning",
    theme: "dark",
  },
};

export const SuccessDark: Story = {
  args: {
    ...Default.args,
    state: "success",
    theme: "dark",
  },
};

export const ErrorDark: Story = {
  args: {
    ...Default.args,
    state: "error",
    theme: "dark",
  },
};

export const InfoDark: Story = {
  args: {
    ...Default.args,
    state: "info",
    theme: "dark",
  },
};

export const BrandDark: Story = {
  args: {
    ...Default.args,
    state: "brand",
    theme: "dark",
  },
};

// ============================================
// Layout Variants - Icon Button (Close X)
// ============================================

export const WarningLightIconButton: Story = {
  args: {
    ...Default.args,
    state: "warning",
    theme: "light",
    layout: "icon-button",
  },
};

export const SuccessLightIconButton: Story = {
  args: {
    ...Default.args,
    state: "success",
    theme: "light",
    layout: "icon-button",
  },
};

export const ErrorLightIconButton: Story = {
  args: {
    ...Default.args,
    state: "error",
    theme: "light",
    layout: "icon-button",
  },
};

export const InfoLightIconButton: Story = {
  args: {
    ...Default.args,
    state: "info",
    theme: "light",
    layout: "icon-button",
  },
};

export const BrandLightIconButton: Story = {
  args: {
    ...Default.args,
    state: "brand",
    theme: "light",
    layout: "icon-button",
  },
};

export const WarningDarkIconButton: Story = {
  args: {
    ...Default.args,
    state: "warning",
    theme: "dark",
    layout: "icon-button",
  },
};

export const SuccessDarkIconButton: Story = {
  args: {
    ...Default.args,
    state: "success",
    theme: "dark",
    layout: "icon-button",
  },
};

export const ErrorDarkIconButton: Story = {
  args: {
    ...Default.args,
    state: "error",
    theme: "dark",
    layout: "icon-button",
  },
};

export const InfoDarkIconButton: Story = {
  args: {
    ...Default.args,
    state: "info",
    theme: "dark",
    layout: "icon-button",
  },
};

export const BrandDarkIconButton: Story = {
  args: {
    ...Default.args,
    state: "brand",
    theme: "dark",
    layout: "icon-button",
  },
};

// ============================================
// No Icon Variants
// ============================================

export const WithoutIcon: Story = {
  args: {
    ...Default.args,
    showIcon: false,
  },
};

// ============================================
// No Action Variants
// ============================================

export const WithoutAction: Story = {
  args: {
    ...Default.args,
    showAction: false,
  },
};

// ============================================
// Title Only (No Description)
// ============================================

export const TitleOnly: Story = {
  args: {
    title: "New Message Alert",
    description: undefined,
    state: "success",
    theme: "dark",
    action: {
      text: "Undo",
      onClick: () => console.log("Action clicked"),
    },
  },
};

// ============================================
// All Variants Grid
// ============================================

export const AllVariantsGrid: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        width: "342px",
      }}
    >
      {/* Light Theme - Text Button */}
      <h3 style={{ margin: 0, fontWeight: "bold" }}>
        Light Theme - Text Button
      </h3>
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="warning"
        theme="light"
        layout="text-button"
        action={{ text: "Undo", onClick: () => {} }}
      />
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="success"
        theme="light"
        layout="text-button"
        action={{ text: "Undo", onClick: () => {} }}
      />
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="error"
        theme="light"
        layout="text-button"
        action={{ text: "Undo", onClick: () => {} }}
      />
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="info"
        theme="light"
        layout="text-button"
        action={{ text: "Undo", onClick: () => {} }}
      />
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="brand"
        theme="light"
        layout="text-button"
        action={{ text: "Undo", onClick: () => {} }}
      />

      {/* Dark Theme - Text Button */}
      <h3 style={{ margin: "16px 0 0 0", fontWeight: "bold" }}>
        Dark Theme - Text Button
      </h3>
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="warning"
        theme="dark"
        layout="text-button"
        action={{ text: "Undo", onClick: () => {} }}
      />
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="success"
        theme="dark"
        layout="text-button"
        action={{ text: "Undo", onClick: () => {} }}
      />
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="error"
        theme="dark"
        layout="text-button"
        action={{ text: "Undo", onClick: () => {} }}
      />
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="info"
        theme="dark"
        layout="text-button"
        action={{ text: "Undo", onClick: () => {} }}
      />
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="brand"
        theme="dark"
        layout="text-button"
        action={{ text: "Undo", onClick: () => {} }}
      />

      {/* Light Theme - Icon Button */}
      <h3 style={{ margin: "16px 0 0 0", fontWeight: "bold" }}>
        Light Theme - Icon Button
      </h3>
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="warning"
        theme="light"
        layout="icon-button"
        action={{ onClick: () => {} }}
      />
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="success"
        theme="light"
        layout="icon-button"
        action={{ onClick: () => {} }}
      />
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="error"
        theme="light"
        layout="icon-button"
        action={{ onClick: () => {} }}
      />
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="info"
        theme="light"
        layout="icon-button"
        action={{ onClick: () => {} }}
      />
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="brand"
        theme="light"
        layout="icon-button"
        action={{ onClick: () => {} }}
      />

      {/* Dark Theme - Icon Button */}
      <h3 style={{ margin: "16px 0 0 0", fontWeight: "bold" }}>
        Dark Theme - Icon Button
      </h3>
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="warning"
        theme="dark"
        layout="icon-button"
        action={{ onClick: () => {} }}
      />
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="success"
        theme="dark"
        layout="icon-button"
        action={{ onClick: () => {} }}
      />
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="error"
        theme="dark"
        layout="icon-button"
        action={{ onClick: () => {} }}
      />
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="info"
        theme="dark"
        layout="icon-button"
        action={{ onClick: () => {} }}
      />
      <InlineBanner
        title="New Message Alert"
        description="New message received!"
        state="brand"
        theme="dark"
        layout="icon-button"
        action={{ onClick: () => {} }}
      />
    </div>
  ),
};
