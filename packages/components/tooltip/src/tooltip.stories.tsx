import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import Tooltip, { TooltipDirection, TooltipAlignment } from "./index";

const meta: Meta<typeof Tooltip> = {
  title: "Components/Tooltip",
  component: Tooltip,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A tooltip component that displays contextual information on hover or focus.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    content: {
      control: "text",
      description: "The content to display in the tooltip",
    },
    direction: {
      control: "select",
      options: ["top", "bottom", "left", "right"],
      description: "Direction of the tooltip relative to trigger",
    },
    alignment: {
      control: "select",
      options: ["left", "center", "right", "top", "bottom"],
      description: "Alignment of the tooltip relative to trigger",
    },
    theme: {
      control: "select",
      options: ["dark", "light"],
      description: "Visual variant of the tooltip",
    },
    disabled: {
      control: "boolean",
      description: "Whether the tooltip is disabled",
    },

    showArrow: {
      control: "boolean",
      description: "Whether to show arrow/pointer",
    },
    offset: {
      control: "number",
      description: "Offset from trigger in pixels",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

// Default tooltip
export const Default: Story = {
  args: {
    content: "This is a tooltip",
    direction: TooltipDirection.Top,
    alignment: TooltipAlignment.Center,
    theme: "dark",
    showArrow: true,

    offset: 8,
  },
  render: (args) => (
    <div style={{ padding: "100px" }}>
      <Tooltip {...args}>
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Hover me
        </button>
      </Tooltip>
    </div>
  ),
};

// All placements - Top variants
export const TopPlacements: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "40px",
        padding: "120px",
        justifyContent: "center",
      }}
    >
      <Tooltip
        content="Top Left"
        direction={TooltipDirection.Top}
        alignment={TooltipAlignment.Left}
      >
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Top Left
        </button>
      </Tooltip>

      <Tooltip
        content="Top Center"
        direction={TooltipDirection.Top}
        alignment={TooltipAlignment.Center}
      >
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Top Center
        </button>
      </Tooltip>

      <Tooltip
        content="Top Right"
        direction={TooltipDirection.Top}
        alignment={TooltipAlignment.Right}
      >
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Top Right
        </button>
      </Tooltip>
    </div>
  ),
};

// Bottom placements
export const BottomPlacements: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "40px",
        padding: "120px",
        justifyContent: "center",
      }}
    >
      <Tooltip
        content="Bottom Left"
        direction={TooltipDirection.Bottom}
        alignment={TooltipAlignment.Left}
      >
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Bottom Left
        </button>
      </Tooltip>

      <Tooltip
        content="Bottom Center"
        direction={TooltipDirection.Bottom}
        alignment={TooltipAlignment.Center}
      >
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Bottom Center
        </button>
      </Tooltip>

      <Tooltip
        content="Bottom Right"
        direction={TooltipDirection.Bottom}
        alignment={TooltipAlignment.Right}
      >
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Bottom Right
        </button>
      </Tooltip>
    </div>
  ),
};

// Left placements
export const LeftPlacements: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "40px",
        padding: "120px",
        alignItems: "flex-start",
      }}
    >
      <Tooltip
        content="Left Top"
        direction={TooltipDirection.Left}
        alignment={TooltipAlignment.Top}
      >
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Left Top
        </button>
      </Tooltip>

      <Tooltip
        content="Left Center"
        direction={TooltipDirection.Left}
        alignment={TooltipAlignment.Center}
      >
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Left Center
        </button>
      </Tooltip>

      <Tooltip
        content="Left Bottom"
        direction={TooltipDirection.Left}
        alignment={TooltipAlignment.Bottom}
      >
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Left Bottom
        </button>
      </Tooltip>
    </div>
  ),
};

// Right placements
export const RightPlacements: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "40px",
        padding: "120px",
        alignItems: "flex-start",
      }}
    >
      <Tooltip
        content="Right Top"
        direction={TooltipDirection.Right}
        alignment={TooltipAlignment.Top}
      >
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Right Top
        </button>
      </Tooltip>

      <Tooltip
        content="Right Center"
        direction={TooltipDirection.Right}
        alignment={TooltipAlignment.Center}
      >
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Right Center
        </button>
      </Tooltip>

      <Tooltip
        content="Right Bottom"
        direction={TooltipDirection.Right}
        alignment={TooltipAlignment.Bottom}
      >
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Right Bottom
        </button>
      </Tooltip>
    </div>
  ),
};

// All placements grid
export const AllPlacements: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "80px",
        padding: "150px",
        alignItems: "center",
      }}
    >
      {/* Top row */}
      <div style={{ display: "flex", gap: "40px", justifyContent: "center" }}>
        <Tooltip
          content="Top Left"
          direction={TooltipDirection.Top}
          alignment={TooltipAlignment.Left}
        >
          <button
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            Top L
          </button>
        </Tooltip>
        <Tooltip
          content="Top Center"
          direction={TooltipDirection.Top}
          alignment={TooltipAlignment.Center}
        >
          <button
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            Top C
          </button>
        </Tooltip>
        <Tooltip
          content="Top Right"
          direction={TooltipDirection.Top}
          alignment={TooltipAlignment.Right}
        >
          <button
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            Top R
          </button>
        </Tooltip>
      </div>

      {/* Middle row */}
      <div
        style={{
          display: "flex",
          gap: "200px",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
          <Tooltip
            content="Left Top"
            direction={TooltipDirection.Left}
            alignment={TooltipAlignment.Top}
          >
            <button
              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                background: "#fff",
                cursor: "pointer",
              }}
            >
              Left T
            </button>
          </Tooltip>
          <Tooltip
            content="Left Center"
            direction={TooltipDirection.Left}
            alignment={TooltipAlignment.Center}
          >
            <button
              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                background: "#fff",
                cursor: "pointer",
              }}
            >
              Left C
            </button>
          </Tooltip>
          <Tooltip
            content="Left Bottom"
            direction={TooltipDirection.Left}
            alignment={TooltipAlignment.Bottom}
          >
            <button
              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                background: "#fff",
                cursor: "pointer",
              }}
            >
              Left B
            </button>
          </Tooltip>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
          <Tooltip
            content="Right Top"
            direction={TooltipDirection.Right}
            alignment={TooltipAlignment.Top}
          >
            <button
              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                background: "#fff",
                cursor: "pointer",
              }}
            >
              Right T
            </button>
          </Tooltip>
          <Tooltip
            content="Right Center"
            direction={TooltipDirection.Right}
            alignment={TooltipAlignment.Center}
          >
            <button
              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                background: "#fff",
                cursor: "pointer",
              }}
            >
              Right C
            </button>
          </Tooltip>
          <Tooltip
            content="Right Bottom"
            direction={TooltipDirection.Right}
            alignment={TooltipAlignment.Bottom}
          >
            <button
              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                background: "#fff",
                cursor: "pointer",
              }}
            >
              Right B
            </button>
          </Tooltip>
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ display: "flex", gap: "40px", justifyContent: "center" }}>
        <Tooltip
          content="Bottom Left"
          direction={TooltipDirection.Bottom}
          alignment={TooltipAlignment.Left}
        >
          <button
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            Bottom L
          </button>
        </Tooltip>
        <Tooltip
          content="Bottom Center"
          direction={TooltipDirection.Bottom}
          alignment={TooltipAlignment.Center}
        >
          <button
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            Bottom C
          </button>
        </Tooltip>
        <Tooltip
          content="Bottom Right"
          direction={TooltipDirection.Bottom}
          alignment={TooltipAlignment.Right}
        >
          <button
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            Bottom R
          </button>
        </Tooltip>
      </div>
    </div>
  ),
};

// Dark variant
export const DarkVariant: Story = {
  args: {
    content: "Dark tooltip with longer text content",
    theme: "dark",
    direction: TooltipDirection.Top,
    alignment: TooltipAlignment.Center,
    showArrow: true,
  },
  render: (args) => (
    <div style={{ padding: "100px" }}>
      <Tooltip {...args}>
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Dark Tooltip
        </button>
      </Tooltip>
    </div>
  ),
};

// Light variant
export const LightVariant: Story = {
  args: {
    content: "Light tooltip with longer text content",
    theme: "light",
    direction: TooltipDirection.Top,
    alignment: TooltipAlignment.Center,
    showArrow: true,
  },
  render: (args) => (
    <div style={{ padding: "100px" }}>
      <Tooltip {...args}>
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Light Tooltip
        </button>
      </Tooltip>
    </div>
  ),
};

// Without arrow
export const WithoutArrow: Story = {
  args: {
    content: "Tooltip without arrow",
    showArrow: false,
    direction: TooltipDirection.Top,
    alignment: TooltipAlignment.Center,
  },
  render: (args) => (
    <div style={{ padding: "100px" }}>
      <Tooltip {...args}>
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          No Arrow
        </button>
      </Tooltip>
    </div>
  ),
};

// Disabled tooltip
export const Disabled: Story = {
  args: {
    content: "This tooltip is disabled",
    disabled: true,
    direction: TooltipDirection.Top,
    alignment: TooltipAlignment.Center,
  },
  render: (args) => (
    <div style={{ padding: "100px" }}>
      <Tooltip {...args}>
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
          }}
        >
          Disabled (Won't show)
        </button>
      </Tooltip>
    </div>
  ),
};

// On icon button
export const OnIconButton: Story = {
  render: () => (
    <div style={{ padding: "100px", display: "flex", gap: "20px" }}>
      <Tooltip
        content="Edit"
        direction={TooltipDirection.Top}
        alignment={TooltipAlignment.Center}
      >
        <button
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "18px",
          }}
        >
          ✏️
        </button>
      </Tooltip>

      <Tooltip
        content="Delete"
        direction={TooltipDirection.Top}
        alignment={TooltipAlignment.Center}
        theme="light"
      >
        <button
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "18px",
          }}
        >
          🗑️
        </button>
      </Tooltip>

      <Tooltip
        content="Save"
        direction={TooltipDirection.Top}
        alignment={TooltipAlignment.Center}
      >
        <button
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "18px",
          }}
        >
          💾
        </button>
      </Tooltip>
    </div>
  ),
};

// Interactive example
export const InteractiveExample: Story = {
  render: () => (
    <div style={{ padding: "100px" }}>
      <div style={{ maxWidth: "600px", lineHeight: "1.8" }}>
        <p>
          This is a paragraph with some text that contains a{" "}
          <Tooltip
            content="This word has a tooltip"
            direction={TooltipDirection.Top}
            alignment={TooltipAlignment.Center}
          >
            <span
              style={{
                textDecoration: "underline",
                textDecorationStyle: "dotted",
                cursor: "help",
              }}
            >
              tooltip
            </span>
          </Tooltip>{" "}
          on hover. You can also add tooltips to{" "}
          <Tooltip
            content="Click to learn more"
            direction={TooltipDirection.Bottom}
            alignment={TooltipAlignment.Center}
            theme="light"
          >
            <a
              href="#"
              style={{
                color: "#0066cc",
                textDecoration: "underline",
              }}
              onClick={(e) => e.preventDefault()}
            >
              links
            </a>
          </Tooltip>{" "}
          or other inline elements.
        </p>
      </div>
    </div>
  ),
};
