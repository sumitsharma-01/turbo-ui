import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./index";
import type { ButtonProps } from "./index";

const meta: Meta<typeof Button> = {
  title: "Atoms/Button V2",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    cta: {
      control: { type: "object" },
    },
    isLoading: {
      control: { type: "boolean" },
    },
    disabled: {
      control: { type: "boolean" },
    },
    loadingText: {
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    cta: {
      variant: "primary",
      text: "Primary Button",
    },
  },
};

export const Secondary: Story = {
  args: {
    cta: {
      variant: "secondary",
      text: "Secondary Button",
    },
  },
};

export const Tertiary: Story = {
  args: {
    cta: {
      variant: "tertiary",
      text: "Tertiary Button",
    },
  },
};

export const Descriptive: Story = {
  args: {
    cta: {
      variant: "descriptive",
      text: "Descriptive Button",
    },
  },
};

export const Black: Story = {
  args: {
    cta: {
      variant: "black",
      text: "Black Button",
    },
  },
};

export const Translucent: Story = {
  args: {
    cta: {
      variant: "translucent",
      text: "Translucent Button",
    },
  },
  render: (args) => (
    <div
      style={{
        backgroundColor: "#1f2937",
        padding: "20px",
        borderRadius: "12px",
        textAlign: "center",
      }}
    >
      <Button {...args} />
      <div style={{ marginTop: "8px", fontSize: "11px", color: "#9ca3af" }}>
        Best viewed on dark backgrounds
      </div>
    </div>
  ),
};

export const White: Story = {
  args: {
    cta: {
      variant: "white",
      text: "White Button",
    },
  },
  render: (args) => (
    <div
      style={{
        backgroundColor: "#1f2937",
        padding: "20px",
        borderRadius: "12px",
        textAlign: "center",
      }}
    >
      <Button {...args} />
      <div style={{ marginTop: "8px", fontSize: "11px", color: "#9ca3af" }}>
        Best viewed on dark backgrounds
      </div>
    </div>
  ),
};

export const AllVariants: Story = {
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
      {/* Variants Showcase */}
      <div>
        <h3
          style={{
            marginBottom: "8px",
            fontSize: "18px",
            fontWeight: 700,
            color: "#1f2937",
          }}
        >
          🎨 Button Variants
        </h3>
        <p
          style={{
            marginBottom: "20px",
            fontSize: "14px",
            color: "#6b7280",
            lineHeight: "1.5",
          }}
        >
          All variants with nested structure: base styles, hover effects, and
          focus states cleanly separated.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "16px",
            marginBottom: "20px",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                marginBottom: "8px",
                fontSize: "12px",
                fontWeight: 600,
                color: "#374151",
              }}
            >
              Primary
            </div>
            <Button
              cta={{ variant: "primary", text: "Primary", size: "medium" }}
            />
          </div>
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                marginBottom: "8px",
                fontSize: "12px",
                fontWeight: 600,
                color: "#374151",
              }}
            >
              Secondary
            </div>
            <Button
              cta={{ variant: "secondary", text: "Secondary", size: "medium" }}
            />
          </div>
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                marginBottom: "8px",
                fontSize: "12px",
                fontWeight: 600,
                color: "#374151",
              }}
            >
              Tertiary
            </div>
            <Button
              cta={{ variant: "tertiary", text: "Tertiary", size: "medium" }}
            />
          </div>
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                marginBottom: "8px",
                fontSize: "12px",
                fontWeight: 600,
                color: "#374151",
              }}
            >
              Descriptive
            </div>
            <Button
              cta={{
                variant: "descriptive",
                text: "Descriptive",
                size: "medium",
              }}
            />
          </div>
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                marginBottom: "8px",
                fontSize: "12px",
                fontWeight: 600,
                color: "#374151",
              }}
            >
              Black
            </div>
            <Button cta={{ variant: "black", text: "Black", size: "medium" }} />
          </div>
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                marginBottom: "8px",
                fontSize: "12px",
                fontWeight: 600,
                color: "#374151",
              }}
            >
              White
            </div>
            <Button cta={{ variant: "white", text: "White", size: "medium" }} />
          </div>
        </div>

        {/* Translucent variant with dark background */}
        <div
          style={{
            backgroundColor: "#1f2937",
            padding: "20px",
            borderRadius: "12px",
            textAlign: "center",
            marginTop: "16px",
          }}
        >
          <div
            style={{
              marginBottom: "8px",
              fontSize: "12px",
              fontWeight: 600,
              color: "#d1d5db",
            }}
          >
            Translucent
          </div>
          <Button
            cta={{
              variant: "translucent",
              text: "Translucent",
              size: "medium",
            }}
          />
          <div style={{ marginTop: "8px", fontSize: "11px", color: "#9ca3af" }}>
            Best viewed on dark backgrounds
          </div>
        </div>
      </div>

      {/* Interactive Hover Demo */}
      <div>
        <h3
          style={{
            marginBottom: "8px",
            fontSize: "18px",
            fontWeight: 700,
            color: "#1f2937",
          }}
        >
          ✨ Interactive States Demo
        </h3>
        <p
          style={{
            marginBottom: "20px",
            fontSize: "14px",
            color: "#6b7280",
            lineHeight: "1.5",
          }}
        >
          Hover and focus these buttons to see the nested styling in action.
          Each variant has distinct hover and focus effects.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "16px",
          }}
        >
          <div
            style={{
              padding: "16px",
              backgroundColor: "#f9fafb",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            <Button
              cta={{ variant: "primary", text: "Hover Me!", size: "medium" }}
            />
            <div
              style={{ marginTop: "8px", fontSize: "11px", color: "#6b7280" }}
            >
              Hover: brand primary hover
            </div>
          </div>
          <div
            style={{
              padding: "16px",
              backgroundColor: "#f9fafb",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            <Button
              cta={{ variant: "secondary", text: "Try Focus!", size: "medium" }}
            />
            <div
              style={{ marginTop: "8px", fontSize: "11px", color: "#6b7280" }}
            >
              Hover: border + text change
            </div>
          </div>
          <div
            style={{
              padding: "16px",
              backgroundColor: "#f9fafb",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            <Button
              cta={{
                variant: "tertiary",
                text: "Outline Style",
                size: "medium",
              }}
            />
            <div
              style={{ marginTop: "8px", fontSize: "11px", color: "#6b7280" }}
            >
              Hover: border-slate-500
            </div>
          </div>
          <div
            style={{
              padding: "16px",
              backgroundColor: "#f9fafb",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            <Button
              cta={{ variant: "black", text: "Dark Button", size: "medium" }}
            />
            <div
              style={{ marginTop: "8px", fontSize: "11px", color: "#6b7280" }}
            >
              Hover: bg-slate-800
            </div>
          </div>
        </div>
      </div>

      {/* Size Variations */}
      <div>
        <h3
          style={{
            marginBottom: "8px",
            fontSize: "18px",
            fontWeight: 700,
            color: "#1f2937",
          }}
        >
          📏 Size Variations
        </h3>
        <p style={{ marginBottom: "20px", fontSize: "14px", color: "#6b7280" }}>
          All sizes maintain consistent styling with the nested variant
          structure.
        </p>
        <div
          style={{
            display: "flex",
            gap: "16px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <Button
            cta={{ variant: "primary", size: "xsmall", text: "XSmall" }}
          />
          <Button cta={{ variant: "primary", size: "small", text: "Small" }} />
          <Button
            cta={{ variant: "primary", size: "medium", text: "Medium" }}
          />
          <Button cta={{ variant: "primary", size: "large", text: "Large" }} />
        </div>
      </div>

      {/* States Demo */}
      <div>
        <h3
          style={{
            marginBottom: "8px",
            fontSize: "18px",
            fontWeight: 700,
            color: "#1f2937",
          }}
        >
          🔄 Button States
        </h3>
        <p style={{ marginBottom: "20px", fontSize: "14px", color: "#6b7280" }}>
          Loading and disabled states work consistently across all variants.
        </p>
        <div
          style={{
            display: "flex",
            gap: "16px",
            alignItems: "center",
            flexWrap: "wrap",
            marginBottom: "16px",
          }}
        >
          <Button
            cta={{ variant: "primary", text: "Normal", size: "medium" }}
          />
          <Button
            cta={{ variant: "primary", text: "Disabled", size: "medium" }}
            disabled
          />
          <Button
            cta={{
              variant: "primary",
              text: "Loading",
              size: "medium",
            }}
            isLoading
            loadingText="Processing..."
          />
          <Button
            cta={{
              variant: "secondary",
              text: "Loading Secondary",
              size: "medium",
            }}
            isLoading
          />
        </div>
        <div style={{ maxWidth: "400px" }}>
          <Button
            cta={{
              variant: "primary",
              text: "Full Width Loading",
              size: "medium",
            }}
            isLoading
            loadingText="Please wait..."
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Comprehensive showcase of all button variants using the new nested structure. Each variant cleanly separates base styles from hover and focus effects, making the styling more maintainable and organized.",
      },
    },
  },
};

export const NestedStructureDemo: Story = {
  render: () => (
    <div
      style={{
        padding: "24px",
        maxWidth: "1000px",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div style={{ marginBottom: "32px" }}>
        <h2
          style={{
            fontSize: "24px",
            fontWeight: 700,
            marginBottom: "16px",
            color: "#111827",
          }}
        >
          🏗️ Nested Variant Structure
        </h2>
        <p
          style={{
            fontSize: "16px",
            lineHeight: "1.6",
            color: "#4b5563",
            marginBottom: "24px",
          }}
        >
          The button component now uses a clean nested structure that separates
          base styles from interactive states. This makes the code more
          maintainable and allows for better organization of styling logic.
        </p>
      </div>

      {/* Code Structure Demo */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
          marginBottom: "32px",
        }}
      >
        <div>
          <h3
            style={{
              fontSize: "18px",
              fontWeight: 600,
              marginBottom: "12px",
              color: "#374151",
            }}
          >
            ❌ Before: Flat Structure
          </h3>
          <pre
            style={{
              backgroundColor: "#f9fafb",
              padding: "16px",
              borderRadius: "8px",
              fontSize: "12px",
              overflow: "auto",
              border: "1px solid #e5e7eb",
              lineHeight: "1.4",
            }}
          >
            {`primary: "bg-brand-blue-300 text-white
  hover:bg-brand-blue-400
  focus:ring-brand-blue-300"`}
          </pre>
          <div style={{ marginTop: "8px", fontSize: "14px", color: "#6b7280" }}>
            All styles mixed together, harder to maintain
          </div>
        </div>

        <div>
          <h3
            style={{
              fontSize: "18px",
              fontWeight: 600,
              marginBottom: "12px",
              color: "#374151",
            }}
          >
            ✅ After: Nested Structure
          </h3>
          <pre
            style={{
              backgroundColor: "#f0f9ff",
              padding: "16px",
              borderRadius: "8px",
              fontSize: "12px",
              overflow: "auto",
              border: "1px solid #0ea5e9",
              lineHeight: "1.4",
            }}
          >
            {`primary: {
  base: "bg-lego-color-surface-brand-primary-rest text-white",
  hover: "bg-lego-color-surface-brand-primary-hover",
  focus: "ring-lego-color-surface-brand-primary-rest"
}`}
          </pre>
          <div style={{ marginTop: "8px", fontSize: "14px", color: "#0369a1" }}>
            Clean separation, easy to understand and modify
          </div>
        </div>
      </div>

      {/* Interactive Examples */}
      <div style={{ marginBottom: "32px" }}>
        <h3
          style={{
            fontSize: "20px",
            fontWeight: 600,
            marginBottom: "16px",
            color: "#374151",
          }}
        >
          🎯 See the Structure in Action
        </h3>
        <p style={{ fontSize: "14px", color: "#6b7280", marginBottom: "20px" }}>
          Each button below demonstrates how base, hover, and focus styles work
          together seamlessly:
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {/* Primary Example */}
          <div
            style={{
              padding: "20px",
              backgroundColor: "#f8fafc",
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
            }}
          >
            <div style={{ marginBottom: "12px" }}>
              <Button
                cta={{
                  variant: "primary",
                  text: "Primary Button",
                  size: "medium",
                }}
              />
            </div>
            <div style={{ fontSize: "12px", color: "#475569" }}>
              <div>
                <strong>Base:</strong> bg-lego-...-brand-primary-rest
              </div>
              <div>
                <strong>Hover:</strong> bg-lego-...-brand-primary-hover
              </div>
              <div>
                <strong>Focus:</strong> ring-lego-...-brand-primary-rest
              </div>
            </div>
          </div>

          {/* Secondary Example */}
          <div
            style={{
              padding: "20px",
              backgroundColor: "#f8fafc",
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
            }}
          >
            <div style={{ marginBottom: "12px" }}>
              <Button
                cta={{
                  variant: "secondary",
                  text: "Secondary Button",
                  size: "medium",
                }}
              />
            </div>
            <div style={{ fontSize: "12px", color: "#475569" }}>
              <div>
                <strong>Base:</strong> text-lego-...-brand-primary-rest
              </div>
              <div>
                <strong>Hover:</strong> border + text change (themed)
              </div>
              <div>
                <strong>Focus:</strong> ring-lego-...-brand-primary-rest
              </div>
            </div>
          </div>

          {/* Tertiary Example */}
          <div
            style={{
              padding: "20px",
              backgroundColor: "#f8fafc",
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
            }}
          >
            <div style={{ marginBottom: "12px" }}>
              <Button
                cta={{
                  variant: "tertiary",
                  text: "Tertiary Button",
                  size: "medium",
                }}
              />
            </div>
            <div style={{ fontSize: "12px", color: "#475569" }}>
              <div>
                <strong>Base:</strong> border border-neutral-900
              </div>
              <div>
                <strong>Hover:</strong> border-slate-500
              </div>
              <div>
                <strong>Focus:</strong> ring-slate-200
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div
        style={{
          backgroundColor: "#f0fdf4",
          padding: "20px",
          borderRadius: "12px",
          border: "1px solid #bbf7d0",
        }}
      >
        <h3
          style={{
            fontSize: "18px",
            fontWeight: 600,
            marginBottom: "12px",
            color: "#166534",
          }}
        >
          ✨ Benefits of Nested Structure
        </h3>
        <ul
          style={{
            margin: 0,
            paddingLeft: "20px",
            fontSize: "14px",
            lineHeight: "1.6",
            color: "#166534",
          }}
        >
          <li>
            <strong>Better Organization:</strong> Base, hover, and focus styles
            are clearly separated
          </li>
          <li>
            <strong>Easier Maintenance:</strong> Modify specific states without
            affecting others
          </li>
          <li>
            <strong>Pure CSS:</strong> No JavaScript state required, uses native
            CSS pseudo-classes
          </li>
          <li>
            <strong>Type Safety:</strong> TypeScript interfaces ensure correct
            structure
          </li>
          <li>
            <strong>CVA Compatible:</strong> Automatically flattened for
            class-variance-authority
          </li>
        </ul>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the new nested variant structure that cleanly separates base styles from interactive states. This approach makes the component more maintainable while keeping all the CSS-only hover and focus effects.",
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

const brandVariants = ["primary", "secondary"] as const;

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
          Multi-Theme Button Showcase
        </h3>
        <p
          style={{
            marginBottom: "24px",
            fontSize: "14px",
            color: "#6b7280",
            lineHeight: "1.5",
          }}
        >
          The primary and secondary variants now use semantic{" "}
          <code>lego-color-*</code> tokens backed by CSS custom properties.
          Wrapping any subtree with <code>data-theme</code> switches the brand
          palette — no prop drilling, no context providers.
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
              {brandVariants.map((v) => (
                <div key={v}>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#6b7280",
                      marginBottom: "4px",
                      textTransform: "capitalize",
                    }}
                  >
                    {v}
                  </div>
                  <Button
                    cta={{ variant: v, text: `${v} Button`, size: "medium" }}
                  />
                </div>
              ))}
              {/* Non-brand variant for comparison */}
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#6b7280",
                    marginBottom: "4px",
                  }}
                >
                  tertiary (not themed)
                </div>
                <Button
                  cta={{
                    variant: "tertiary",
                    text: "Tertiary Button",
                    size: "medium",
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* All sizes across themes */}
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
              {(["xsmall", "small", "medium", "large"] as const).map((s) => (
                <Button
                  key={s}
                  cta={{ variant: "primary", text: s, size: s }}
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
              <Button
                cta={{ variant: "primary", text: "Normal", size: "medium" }}
              />
              <Button
                cta={{ variant: "primary", text: "Disabled", size: "medium" }}
                disabled
              />
              <Button
                cta={{ variant: "primary", text: "Loading", size: "medium" }}
                isLoading
                loadingText="Loading..."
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
          'Demonstrates how the primary and secondary button variants respond to `data-theme`. Each column wraps its buttons in a `<div data-theme="...">` — the CSS custom properties automatically switch the brand palette with zero JavaScript.',
      },
    },
  },
};

export const Loading: Story = {
  args: {
    cta: {
      variant: "primary",
      text: "Click to Process",
    },
    isLoading: true,
    loadingText: "Processing...",
  },
  render: (args) => (
    <div className="p-4 rounded-lg">
      <div style={{ marginBottom: "8px", fontSize: "12px", color: "#666" }}>
        🔄 Loading buttons show a spinner and maintain their original styling
        (no disabled appearance)
      </div>
      <Button {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Loading buttons display a spinner and custom loading text while maintaining their original appearance. Unlike disabled buttons, they don't get faded out but show a cursor-wait state.",
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    cta: {
      variant: "primary",
      text: "Disabled Button",
    },
    disabled: true,
  },
  render: (args) => (
    <div className="p-4 rounded-lg">
      <div style={{ marginBottom: "8px", fontSize: "12px", color: "#666" }}>
        👆 Click this button - notice no visual feedback (no transitions, hover,
        or active states)
      </div>
      <Button {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Disabled buttons prevent all visual interactions. They use `pointer-events: none` to block mouse events and remove all transitions, hover effects, and active states.",
      },
    },
  },
};

/** ---------- Panel component for JSON playground ---------- */
const Panel: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <div
    style={{
      padding: "12px",
      border: "1px solid #e5e7eb",
      borderRadius: 8,
      background: "var(--sb-panel-bg, #fff)",
    }}
  >
    <div
      style={{ fontWeight: 600, fontSize: 12, marginBottom: 8, opacity: 0.9 }}
    >
      {title}
    </div>
    {children}
  </div>
);

/** ---------- Live JSON Playground ---------- */
export const LiveJSONPlayground: Story = {
  render: () => {
    const [buttonPropsText, setButtonPropsText] = useState<string>(
      JSON.stringify(
        {
          cta: {
            text: "Try the new Tertiary variant!",
            variant: "tertiary",
            size: "large",
            type: "button",
          },
          disabled: false,
          isLoading: false,
          loadingText: "Loading...",
        },
        null,
        2,
      ),
    );

    const safeParse = <T,>(text: string): { value?: T; error?: string } => {
      try {
        return { value: JSON.parse(text) as T };
      } catch (e) {
        return { error: e?.message ?? "Invalid JSON" };
      }
    };

    const parsedProps = safeParse<ButtonProps>(buttonPropsText);
    const hasError = !!parsedProps.error;

    return (
      <div style={{ display: "grid", gap: 16, gridTemplateColumns: "1fr 1fr" }}>
        {/* Left: JSON Editor */}
        <div style={{ display: "grid", gap: 12 }}>
          <Panel title="Button Props (JSON)">
            <textarea
              value={buttonPropsText}
              onChange={(e) => setButtonPropsText(e.target.value)}
              spellCheck={false}
              style={{
                width: "100%",
                height: 300,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: "12px",
                lineHeight: "1.4",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
                padding: "8px",
                resize: "vertical",
              }}
            />
            {parsedProps.error && (
              <div style={{ color: "#b91c1c", marginTop: 6, fontSize: "12px" }}>
                ⚠ {parsedProps.error}
              </div>
            )}
          </Panel>

          <div style={{ fontSize: "12px", opacity: 0.7, lineHeight: "1.4" }}>
            <strong>Try changing:</strong>
            <ul style={{ margin: "4px 0", paddingLeft: "16px" }}>
              <li>
                <strong>variant:</strong> "primary", "secondary", "tertiary",
                "descriptive", "black", "translucent", "white"
              </li>
              <li>
                <strong>size:</strong> "large", "medium", "small", "xsmall"
              </li>
              <li>
                <strong>isLoading:</strong> true/false
              </li>
              <li>
                <strong>disabled:</strong> true/false
              </li>
              <li>
                <strong>text:</strong> any string (button text and aria-label)
              </li>
            </ul>
            <div style={{ marginTop: "8px", fontSize: "11px", opacity: 0.6 }}>
              💡 <strong>Nested Structure:</strong> Each variant has cleanly
              separated base, hover, and focus styles!
            </div>
          </div>
        </div>

        {/* Right: Live Preview */}
        <div>
          <div
            style={{
              marginBottom: 12,
              display: "flex",
              gap: 8,
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 12, opacity: 0.8 }}>
              Live Preview - Edit JSON on the left to see changes
            </span>
          </div>

          <div
            style={{
              padding: "20px",
              border: "1px dashed #ccc",
              borderRadius: "8px",
              background: "#f9f9f9",
            }}
          >
            {hasError ? (
              <div
                style={{
                  padding: 12,
                  background: "#fef2f2",
                  color: "#991b1b",
                  border: "1px solid #fecaca",
                  borderRadius: 6,
                  fontSize: 14,
                }}
              >
                Fix JSON errors on the left to render the preview.
              </div>
            ) : parsedProps.value ? (
              <Button
                {...parsedProps.value}
                onClick={() =>
                  console.log("Button clicked with props:", parsedProps.value)
                }
              />
            ) : null}
          </div>

          {!hasError && parsedProps.value && (
            <div style={{ marginTop: "12px", fontSize: "11px", opacity: 0.6 }}>
              <strong>Current props:</strong>
              <pre
                style={{
                  margin: "4px 0",
                  background: "#f5f5f5",
                  padding: "8px",
                  borderRadius: "4px",
                  overflow: "auto",
                }}
              >
                {JSON.stringify(parsedProps.value, null, 1)}
              </pre>
            </div>
          )}
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Edit raw JSON in the canvas and see the Button update live. Each variant uses the new nested structure with separated base, hover, and focus styles. Great for testing different prop combinations and copy-pasting configurations.",
      },
    },
  },
};
