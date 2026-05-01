import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import LinkButton from "./index";

const meta: Meta<typeof LinkButton> = {
  title: "Atoms/LinkButton V2",
  component: LinkButton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: { type: "select" },
      options: ["xs", "sm", "md", "lg"],
      description: "Size of the component",
    },
    tone: {
      control: { type: "select" },
      options: ["brand", "neutral", "inverse", "error", "grey"],
      description: "Color tone variant",
    },
    type: {
      control: { type: "select" },
      options: ["default", "pill"],
      description: "Visual style of the link button",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the component is disabled",
    },
    widgetHeader: { control: "object" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { widgetHeader: { cta: { text: "Link Button" } } },
};

export const Sizes: Story = {
  render: (args) => (
    <div className="space-x-2">
      <LinkButton {...args} size="xs" widgetHeader={{ cta: { text: "XS" } }} />
      <LinkButton {...args} size="sm" widgetHeader={{ cta: { text: "SM" } }} />
      <LinkButton {...args} size="md" widgetHeader={{ cta: { text: "MD" } }} />
      <LinkButton {...args} size="lg" widgetHeader={{ cta: { text: "LG" } }} />
    </div>
  ),
};

export const Small: Story = {
  args: { size: "sm", widgetHeader: { cta: { text: "Small" } } },
};

export const Large: Story = {
  args: { size: "lg", widgetHeader: { cta: { text: "Large" } } },
};

export const Disabled: Story = {
  args: { disabled: true, widgetHeader: { cta: { text: "Disabled" } } },
};

export const AllVariants: Story = {
  render: (args) => (
    <div className="space-y-4">
      <div className="space-x-2">
        <LinkButton
          {...args}
          tone="brand"
          widgetHeader={{ cta: { text: "Brand" } }}
        />
        <LinkButton
          {...args}
          tone="neutral"
          widgetHeader={{ cta: { text: "Neutral" } }}
        />
        <LinkButton
          {...args}
          tone="error"
          widgetHeader={{ cta: { text: "Error" } }}
        />
        <div className="bg-slate-900 p-12 inline-block rounded-lg">
          <LinkButton
            {...args}
            tone="inverse"
            widgetHeader={{ cta: { text: "Inverse" } }}
          />
        </div>
      </div>
      <div className="space-x-2">
        <LinkButton
          {...args}
          size="xs"
          widgetHeader={{ cta: { text: "XS" } }}
        />
        <LinkButton
          {...args}
          size="sm"
          widgetHeader={{ cta: { text: "SM" } }}
        />
        <LinkButton
          {...args}
          size="md"
          widgetHeader={{ cta: { text: "MD" } }}
        />
        <LinkButton
          {...args}
          size="lg"
          widgetHeader={{ cta: { text: "LG" } }}
        />
      </div>
      <div className="space-x-2">
        <LinkButton disabled widgetHeader={{ cta: { text: "Disabled" } }} />
        <LinkButton {...args} widgetHeader={{ cta: { text: "Enabled" } }} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Overview of all available variants, sizes, and states.",
      },
    },
  },
};

export const WithIcons: Story = {
  args: {
    widgetHeader: {
      cta: { text: "Starred link", leadingIcon: "★", trailingIcon: "→" },
    },
  },
};

export const DeepLink: Story = {
  args: {
    widgetHeader: {
      cta: {
        text: "Open External Link",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://www.google.com",
            target: "_blank",
          },
        },
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example of a link button that opens an external URL in a new tab using DEEP_LINK action with nested data structure.",
      },
    },
  },
};

/** ---------- Theme Showcase ---------- */

const themes = [
  { name: "cars24" as const, label: "Cars24", accent: "#4736fe" },
  { name: "carsinfo" as const, label: "CarsInfo", accent: "#13C2C2" },
  { name: "vehicleinfo" as const, label: "Vehicle Info", accent: "#456DFF" },
];

const sizes = ["xs", "sm", "md", "lg"] as const;

export const ThemeShowcase: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "32px",
        padding: "20px",
        maxWidth: "1200px",
      }}
    >
      <div>
        <h3
          style={{
            marginBottom: "4px",
            fontSize: "20px",
            fontWeight: 700,
            color: "#1f2937",
          }}
        >
          Multi-Theme LinkButton Showcase
        </h3>
        <p
          style={{
            marginBottom: "24px",
            fontSize: "14px",
            color: "#6b7280",
            lineHeight: "1.5",
          }}
        >
          The brand tone now uses semantic <code>lego-color-*</code> tokens
          backed by CSS custom properties. Wrapping any subtree with{" "}
          <code>data-theme</code> switches the brand palette — no prop drilling,
          no context providers.
        </p>
      </div>

      {/* Side-by-side themes */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}
      >
        {themes.map((t) => (
          <div
            key={t.name}
            data-theme={t.name}
            style={{
              padding: "20px",
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
              backgroundColor: "#fff",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "16px",
              }}
            >
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: t.accent,
                  display: "inline-block",
                }}
              />
              <span
                style={{ fontWeight: 600, fontSize: "14px", color: "#374151" }}
              >
                {t.label}
              </span>
              <code
                style={{
                  fontSize: "11px",
                  color: "#6b7280",
                  marginLeft: "auto",
                }}
              >
                data-theme=&quot;{t.name}&quot;
              </code>
            </div>

            <div
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              {/* Brand tone */}
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#6b7280",
                    marginBottom: "4px",
                  }}
                >
                  brand
                </div>
                <LinkButton
                  tone="brand"
                  size="md"
                  widgetHeader={{ cta: { text: "Brand Link" } }}
                />
              </div>
              {/* Neutral tone for comparison */}
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#6b7280",
                    marginBottom: "4px",
                  }}
                >
                  neutral (not themed)
                </div>
                <LinkButton
                  tone="neutral"
                  size="md"
                  widgetHeader={{ cta: { text: "Neutral Link" } }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Sizes across themes */}
      <div>
        <h4
          style={{
            marginBottom: "16px",
            fontSize: "16px",
            fontWeight: 600,
            color: "#374151",
          }}
        >
          Sizes across themes
        </h4>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
        >
          {themes.map((t) => (
            <div
              key={t.name}
              data-theme={t.name}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                padding: "16px",
                borderRadius: "8px",
                backgroundColor: "#f8fafc",
              }}
            >
              <div
                style={{ fontSize: "12px", fontWeight: 600, color: "#374151" }}
              >
                {t.label}
              </div>
              {sizes.map((s) => (
                <LinkButton
                  key={s}
                  tone="brand"
                  size={s}
                  widgetHeader={{ cta: { text: `${s} link` } }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* States across themes */}
      <div>
        <h4
          style={{
            marginBottom: "16px",
            fontSize: "16px",
            fontWeight: 600,
            color: "#374151",
          }}
        >
          States across themes
        </h4>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
        >
          {themes.map((t) => (
            <div
              key={t.name}
              data-theme={t.name}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                padding: "16px",
                borderRadius: "8px",
                backgroundColor: "#f8fafc",
              }}
            >
              <div
                style={{ fontSize: "12px", fontWeight: 600, color: "#374151" }}
              >
                {t.label}
              </div>
              <LinkButton
                tone="brand"
                size="md"
                widgetHeader={{ cta: { text: "Normal" } }}
              />
              <LinkButton
                tone="brand"
                size="md"
                disabled
                widgetHeader={{ cta: { text: "Disabled" } }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Demonstrates how the brand LinkButton tone responds to `data-theme`. Each column wraps its links in a `<div data-theme="...">` — the CSS custom properties automatically switch the brand palette with zero JavaScript.',
      },
    },
  },
};

export const ErrorTone: Story = {
  args: {
    tone: "error",
    widgetHeader: { cta: { text: "Error Link" } },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Link button with error tone (red-700 with red-600 active state).",
      },
    },
  },
};
