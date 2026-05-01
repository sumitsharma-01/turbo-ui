import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import Chip from "./index";

// Simple icons as strings for demonstration
const HEART_ICON = "♥";
const CLOSE_ICON = "×";
const STAR_ICON = "★";
const CHECK_ICON = "✓";

const meta: Meta<typeof Chip> = {
  title: "Atoms/Chip",
  component: Chip,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "The text label to display",
    },
    topIcon: {
      control: { type: "text" },
      description: "Top icon displayed above label (optional)",
    },
    leadingIcon: {
      control: { type: "text" },
      description: "Leading icon as string",
    },
    trailingIcon: {
      control: { type: "text" },
      description: "Trailing icon as string",
    },
    description: {
      control: { type: "text" },
      description: "Description text displayed below label (optional)",
    },
    active: {
      control: { type: "boolean" },
      description: "Whether the chip is in active/selected state",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the chip is disabled",
    },
    size: {
      control: { type: "select" },
      options: ["default", "large"],
      description: "Size variant of the chip",
    },
    variant: {
      control: { type: "select" },
      options: ["default", "inverse", "translucent"],
      description: "Visual variant variant of the chip",
    },
    showBorder: {
      control: { type: "boolean" },
      description: "Whether to show the border around the chip",
    },
    onChipClick: {
      action: "clicked",
      description: "Click handler called when chip is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic chip with default styling
export const Default: Story = {
  args: {
    label: "Default Chip",
  },
};

export const TranslucentTheme: Story = {
  render: (args) => (
    <div className="bg-slate-900 p-8 rounded">
      <Chip {...args} />
    </div>
  ),
  args: {
    label: "Translucent Chip",
    variant: "translucent",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Translucent variant uses a semi-transparent white background (rgba(255, 255, 255, 0.20)). Shown on a dark backdrop for visibility.",
      },
    },
  },
};

// Interactive selection example
export const Interactive: Story = {
  render: () => {
    const [selected, setSelected] = React.useState<string | null>(null);

    const chips = [
      { id: "option1", label: "React", icon: HEART_ICON },
      { id: "option2", label: "TypeScript", icon: STAR_ICON },
      { id: "option3", label: "Tailwind", icon: CHECK_ICON },
    ];

    return (
      <div className="flex flex-wrap gap-2">
        {chips.map((chip) => (
          <Chip
            key={chip.id}
            label={chip.label}
            leadingIcon={chip.icon}
            active={selected === chip.id}
            onChipClick={() =>
              setSelected(chip.id === selected ? null : chip.id)
            }
          />
        ))}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive chips that can be selected/deselected for filtering or categorization.",
      },
    },
  },
};

// Comprehensive showcase of all variants
export const AllVariants: Story = {
  render: () => (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">States</h3>
        <div className="flex flex-wrap gap-2">
          <Chip label="Default" />
          <Chip label="Active" active />
          <Chip label="Disabled" disabled />
          <Chip label="Active + Disabled" active disabled />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">Themes + States</h3>
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-gray-600 w-24">Default</span>
            <Chip label="Default" variant="default" />
            <Chip label="Active" variant="default" active />
            <Chip label="Disabled" variant="default" disabled />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-gray-600 w-24">Inverse</span>
            <Chip label="Default" variant="inverse" />
            <Chip label="Active" variant="inverse" active />
            <Chip label="Disabled" variant="inverse" disabled />
          </div>

          <div className="rounded p-3 bg-slate-900">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-white/80 w-24">Translucent</span>
              <Chip label="Default" variant="translucent" />
              <Chip label="Active" variant="translucent" active />
              <Chip label="Disabled" variant="translucent" disabled />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">Sizes</h3>
        <div className="flex flex-wrap items-center gap-2">
          <Chip label="Default Size" />
          <Chip label="Large Size" size="large" />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">
          Icon Configurations
        </h3>
        <div className="flex flex-wrap gap-2">
          <Chip label="No Icons" />
          <Chip label="Leading Icon" leadingIcon={HEART_ICON} />
          <Chip label="Trailing Icon" trailingIcon={CLOSE_ICON} />
          <Chip
            label="Both Icons"
            leadingIcon={HEART_ICON}
            trailingIcon={CLOSE_ICON}
          />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">
          Interactive vs Static
        </h3>
        <div className="flex flex-wrap gap-2">
          <Chip
            label="Clickable"
            leadingIcon={HEART_ICON}
            onChipClick={() => {}}
          />
          <Chip label="Static" leadingIcon={HEART_ICON} />
        </div>
        <p className="text-xs text-gray-600">
          Clickable chips respond to mouse clicks.
        </p>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">
          Real-world Examples
        </h3>
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <Chip label="Frontend" leadingIcon={STAR_ICON} active />
            <Chip label="Backend" leadingIcon={HEART_ICON} />
            <Chip label="Design" leadingIcon={CHECK_ICON} />
          </div>
          <div className="flex flex-wrap gap-2">
            <Chip label="In Progress" size="large" />
            <Chip label="Review" size="large" />
            <Chip label="Done" size="large" active />
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Complete showcase of all chip variants, states, sizes, and configurations with real-world usage examples.",
      },
    },
  },
};

// 3-Layer Structure Examples
export const WithTopIcon: Story = {
  args: {
    label: "Premium",
    topIcon: STAR_ICON,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Chip with a top icon displayed above the label. The top icon has 8px margin-bottom.",
      },
    },
  },
};

export const WithTopIconImage: Story = {
  args: {
    label: "Renault",
    topIcon:
      "https://media.cars24.com/cars24/brand/10bca004-b88b-465f-9f77-0eb7da2d7baaRENAULTnew.png",
    description: "French brand",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Chip with a top icon as an image URL. Supports both HTTP/HTTPS URLs and relative paths.",
      },
    },
  },
};

export const WithDescription: Story = {
  args: {
    label: "Premium Plan",
    description: "Best value",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Chip with description text below the label. Description uses 11px font size in slate-700 color with 2px margin-top.",
      },
    },
  },
};

export const FullThreeLayer: Story = {
  args: {
    label: "Premium",
    topIcon: STAR_ICON,
    leadingIcon: HEART_ICON,
    trailingIcon: CHECK_ICON,
    description: "Best choice",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Complete 3-layer chip structure: top icon, middle layer (leading icon + label + trailing icon), and description.",
      },
    },
  },
};

// Chip without border
export const WithoutBorder: Story = {
  args: {
    label: "No Border Chip",
    showBorder: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Chip with showBorder set to false removes all borders. Borders are shown by default.",
      },
    },
  },
};

// Border comparison showcase
export const BorderComparison: Story = {
  render: () => (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">
          With Border (default)
        </h3>
        <div className="flex flex-wrap gap-2">
          <Chip label="Default" />
          <Chip label="Active" active />
          <Chip label="Disabled" disabled />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">Without Border</h3>
        <div className="flex flex-wrap gap-2">
          <Chip label="Default" showBorder={false} />
          <Chip label="Active" active showBorder={false} />
          <Chip label="Disabled" disabled showBorder={false} />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Side-by-side comparison of chips with and without borders across different states.",
      },
    },
  },
};

export const ThreeLayerVariants: Story = {
  render: () => (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">
          3-Layer Structure Examples
        </h3>
        <div className="flex flex-wrap gap-3">
          <Chip label="Basic" topIcon={STAR_ICON} description="Simple chip" />
          <Chip
            label="Active"
            topIcon={STAR_ICON}
            description="Selected option"
            active
          />
          <Chip
            label="Disabled"
            topIcon={STAR_ICON}
            description="Not available"
            disabled
          />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">With All Icons</h3>
        <div className="flex flex-wrap gap-3">
          <Chip
            label="Complete"
            topIcon={STAR_ICON}
            leadingIcon={HEART_ICON}
            trailingIcon={CLOSE_ICON}
            description="All features"
          />
          <Chip
            label="Premium"
            topIcon={STAR_ICON}
            leadingIcon={CHECK_ICON}
            trailingIcon={CLOSE_ICON}
            description="Best value"
            active
          />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">Large Size</h3>
        <div className="flex flex-wrap gap-3">
          <Chip
            label="Large Chip"
            topIcon={STAR_ICON}
            description="Bigger size"
            size="large"
          />
          <Chip
            label="Large Active"
            topIcon={STAR_ICON}
            leadingIcon={HEART_ICON}
            description="Selected"
            size="large"
            active
          />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">
          Real-world Use Cases
        </h3>
        <div className="flex flex-wrap gap-3">
          <Chip label="Pro Plan" topIcon="👑" description="$29/month" active />
          <Chip
            label="Enterprise"
            topIcon="🏢"
            leadingIcon={CHECK_ICON}
            description="Custom pricing"
          />
          <Chip label="Free Trial" topIcon="🎁" description="14 days" />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">With Image URLs</h3>
        <div className="flex flex-wrap gap-3">
          <Chip
            label="Renault"
            topIcon="https://media.cars24.com/cars24/brand/10bca004-b88b-465f-9f77-0eb7da2d7baaRENAULTnew.png"
            description="French brand"
          />
          <Chip
            label="Renault Active"
            topIcon="https://media.cars24.com/cars24/brand/10bca004-b88b-465f-9f77-0eb7da2d7baaRENAULTnew.png"
            description="Selected"
            active
          />
          <Chip
            label="Renault Large"
            topIcon="https://media.cars24.com/cars24/brand/10bca004-b88b-465f-9f77-0eb7da2d7baaRENAULTnew.png"
            description="Popular choice"
            size="large"
          />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">
          Leading & Trailing Icons as Images
        </h3>
        <div className="flex flex-wrap gap-3">
          <Chip
            label="Honda"
            leadingIcon="https://media.cars24.com/cars24/brand/b391b164-ebad-421a-9c8d-164c2adfb58dHONDAnew.png"
            description="Japanese brand"
          />
          <Chip
            label="Verified"
            leadingIcon="https://media.cars24.com/cars24/brand/10bca004-b88b-465f-9f77-0eb7da2d7baaRENAULTnew.png"
            trailingIcon={CHECK_ICON}
            description="Authenticated"
            active
          />
          <Chip
            label="Complete"
            topIcon="https://media.cars24.com/cars24/brand/b391b164-ebad-421a-9c8d-164c2adfb58dHONDAnew.png"
            leadingIcon={HEART_ICON}
            trailingIcon="https://media.cars24.com/cars24/brand/10bca004-b88b-465f-9f77-0eb7da2d7baaRENAULTnew.png"
            description="All features"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Comprehensive showcase of the 3-layer chip structure with various combinations of topIcon, label, and description.",
      },
    },
  },
};
