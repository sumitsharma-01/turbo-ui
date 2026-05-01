import React, { useState, useMemo } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  ICON_NAMES,
  getIconClass,
  type IconName,
  type IconSize,
} from "./icons";
import "./index.css";

interface IconArgs {
  icon: IconName;
  size: IconSize;
  color: string;
}

const meta: Meta<IconArgs> = {
  title: "Atoms/Icons",
  parameters: {
    docs: {
      description: {
        component: `
# IcoMoon Icon System

This is our complete icon library generated from IcoMoon. All icons are available as CSS classes and can be used with different sizes and colors.

## Usage

\`\`\`html
<i className="car-outline icon-lg"></i>
\`\`\`

## Available Sizes
- \`icon-xs\` (12px)
- \`icon-sm\` (14px) 
- \`icon-base\` (16px) - default
- \`icon-lg\` (18px)
- \`icon-xl\` (20px)
- \`icon-2xl\` (24px)
- \`icon-3xl\` (30px)
- \`icon-4xl\` (36px)
- \`icon-5xl\` (48px)
- \`icon-6xl\` (60px)

## Total Icons
We have ${ICON_NAMES.length} total icons available.
        `,
      },
    },
  },
  argTypes: {
    icon: {
      control: { type: "select" },
      options: ICON_NAMES,
      description: "Select an icon to preview",
    },
    size: {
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
      description: "Icon size",
    },
    color: {
      control: { type: "color" },
      description: "Icon color",
    },
  },
};

export default meta;
type Story = StoryObj<IconArgs>;

// All Icons Grid Story with Search
export const AllIcons: Story = {
  render: () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [copiedIcon, setCopiedIcon] = useState<string | null>(null);
    const [iconSize, setIconSize] = useState<IconSize>("2xl");

    // Filter icons based on search
    const filteredIcons = useMemo(() => {
      if (!searchQuery) {
        return ICON_NAMES;
      }

      const query = searchQuery.toLowerCase();
      return ICON_NAMES.filter((icon) => icon.toLowerCase().includes(query));
    }, [searchQuery]);

    const handleCopyIcon = (icon: string) => {
      navigator.clipboard.writeText(icon);
      setCopiedIcon(icon);
      setTimeout(() => setCopiedIcon(null), 2000);
    };

    return (
      <div
        style={{ padding: "20px", background: "#f9fafb", minHeight: "100vh" }}
      >
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          {/* Header */}
          <div style={{ marginBottom: "32px", textAlign: "center" }}>
            <h1
              style={{
                fontSize: "32px",
                fontWeight: "700",
                marginBottom: "8px",
                color: "#111827",
              }}
            >
              Icon Library
            </h1>
            <p style={{ fontSize: "16px", color: "#6b7280" }}>
              {ICON_NAMES.length} icons • Click any icon to copy its name
            </p>
          </div>

          {/* Search and Filters */}
          <div
            style={{
              background: "white",
              padding: "24px",
              borderRadius: "12px",
              marginBottom: "24px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            }}
          >
            {/* Search Bar */}
            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "#374151",
                  marginBottom: "8px",
                }}
              >
                Search Icons
              </label>
              <input
                type="text"
                placeholder="Search by name (e.g., car, arrow, home)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  fontSize: "14px",
                  outline: "none",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#3b82f6";
                  e.currentTarget.style.boxShadow =
                    "0 0 0 3px rgba(59, 130, 246, 0.1)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#d1d5db";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
            </div>

            {/* Size Selector */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "#374151",
                  marginBottom: "8px",
                }}
              >
                Preview Size
              </label>
              <select
                value={iconSize}
                onChange={(e) => setIconSize(e.target.value as IconSize)}
                style={{
                  padding: "8px 12px",
                  border: "1px solid #d1d5db",
                  borderRadius: "6px",
                  fontSize: "14px",
                  background: "white",
                  cursor: "pointer",
                }}
              >
                <option value="sm">Small</option>
                <option value="base">Base</option>
                <option value="lg">Large</option>
                <option value="xl">XL</option>
                <option value="2xl">2XL</option>
                <option value="3xl">3XL</option>
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div style={{ marginBottom: "16px" }}>
            <p style={{ fontSize: "14px", color: "#6b7280" }}>
              {filteredIcons.length} icon{filteredIcons.length !== 1 ? "s" : ""}{" "}
              found
              {searchQuery && (
                <span>
                  {" "}
                  for "<strong>{searchQuery}</strong>"
                </span>
              )}
            </p>
          </div>

          {/* Icons Grid */}
          {filteredIcons.length === 0 ? (
            <div
              style={{
                background: "white",
                padding: "64px 24px",
                borderRadius: "12px",
                textAlign: "center",
              }}
            >
              <i
                className="magnifying-glass-outline icon-4xl"
                style={{ color: "#d1d5db", marginBottom: "16px" }}
              />
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: "600",
                  color: "#374151",
                  marginBottom: "8px",
                }}
              >
                No icons found
              </h3>
              <p style={{ fontSize: "14px", color: "#6b7280" }}>
                Try a different search term
              </p>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
                gap: "12px",
              }}
            >
              {filteredIcons.map((icon) => {
                const isCopied = copiedIcon === icon;

                return (
                  <div
                    key={icon}
                    onClick={() => handleCopyIcon(icon)}
                    style={{
                      padding: "16px 12px",
                      border: isCopied
                        ? "2px solid #10b981"
                        : "1px solid #e5e7eb",
                      borderRadius: "8px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      textAlign: "center",
                      background: isCopied ? "#f0fdf4" : "white",
                      transition: "all 0.2s ease",
                      cursor: "pointer",
                      position: "relative",
                    }}
                    onMouseOver={(e) => {
                      if (!isCopied) {
                        e.currentTarget.style.boxShadow =
                          "0 4px 12px rgba(0,0,0,0.1)";
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.borderColor = "#3b82f6";
                      }
                    }}
                    onMouseOut={(e) => {
                      if (!isCopied) {
                        e.currentTarget.style.boxShadow = "none";
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.borderColor = "#e5e7eb";
                      }
                    }}
                  >
                    {isCopied && (
                      <div
                        style={{
                          position: "absolute",
                          top: "8px",
                          right: "8px",
                          background: "#10b981",
                          color: "white",
                          padding: "2px 6px",
                          borderRadius: "4px",
                          fontSize: "10px",
                          fontWeight: "600",
                        }}
                      >
                        Copied!
                      </div>
                    )}
                    <i
                      className={getIconClass(icon, iconSize)}
                      style={{
                        color: isCopied ? "#10b981" : "#374151",
                        marginBottom: "8px",
                      }}
                    />
                    <span
                      style={{
                        fontSize: "11px",
                        color: isCopied ? "#10b981" : "#6b7280",
                        wordBreak: "break-all",
                        lineHeight: "1.4",
                      }}
                    >
                      {icon}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  },
};

// Size Comparison Story
export const SizeComparison: Story = {
  render: () => {
    const sizes: IconSize[] = [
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
    ];
    const sampleIcon = "car-outline";

    return (
      <div style={{ padding: "20px" }}>
        <h3
          style={{ marginBottom: "20px", fontSize: "18px", fontWeight: "600" }}
        >
          Icon Sizes
        </h3>
        <div
          style={{
            display: "flex",
            alignItems: "end",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {sizes.map((size) => (
            <div
              key={size}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <i
                className={`${sampleIcon} icon-${size}`}
                style={{ color: "#374151" }}
              />
              <span style={{ fontSize: "12px", color: "#6b7280" }}>
                icon-{size}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  },
};

// Color Variations Story
export const ColorVariations: Story = {
  render: () => {
    const colors = [
      { name: "Black", value: "#000000" },
      { name: "Gray", value: "#6b7280" },
      { name: "Blue", value: "#3b82f6" },
      { name: "Green", value: "#10b981" },
      { name: "Red", value: "#ef4444" },
      { name: "Yellow", value: "#f59e0b" },
      { name: "Purple", value: "#8b5cf6" },
      { name: "Pink", value: "#ec4899" },
    ];
    const sampleIcon = "car-outline";

    return (
      <div style={{ padding: "20px" }}>
        <h3
          style={{ marginBottom: "20px", fontSize: "18px", fontWeight: "600" }}
        >
          Color Variations
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            gap: "16px",
          }}
        >
          {colors.map((color) => (
            <div
              key={color.name}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                padding: "16px",
                borderRadius: "8px",
                background: "#f9fafb",
              }}
            >
              <i
                className={`${sampleIcon} icon-2xl`}
                style={{ color: color.value }}
              />
              <span style={{ fontSize: "12px", color: "#6b7280" }}>
                {color.name}
              </span>
              <code
                style={{
                  fontSize: "10px",
                  color: "#6b7280",
                  background: "#e5e7eb",
                  padding: "2px 4px",
                  borderRadius: "4px",
                }}
              >
                {color.value}
              </code>
            </div>
          ))}
        </div>
      </div>
    );
  },
};

// Usage Examples Story
export const UsageExamples: Story = {
  render: () => {
    return (
      <div style={{ padding: "20px" }}>
        <h3
          style={{ marginBottom: "20px", fontSize: "18px", fontWeight: "600" }}
        >
          Usage Examples
        </h3>

        <div style={{ marginBottom: "32px" }}>
          <h4
            style={{
              marginBottom: "12px",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            Basic Usage
          </h4>
          <div
            style={{
              background: "#f8fafc",
              padding: "16px",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
            }}
          >
            <pre style={{ margin: "0", fontSize: "14px", color: "#475569" }}>
              <code>{`<i className="car-outline"></i>`}</code>
            </pre>
          </div>
        </div>

        <div style={{ marginBottom: "32px" }}>
          <h4
            style={{
              marginBottom: "12px",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            With Size
          </h4>
          <div
            style={{
              background: "#f8fafc",
              padding: "16px",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
            }}
          >
            <pre style={{ margin: "0", fontSize: "14px", color: "#475569" }}>
              <code>{`<i className="car-outline icon-2xl"></i>`}</code>
            </pre>
          </div>
        </div>

        <div style={{ marginBottom: "32px" }}>
          <h4
            style={{
              marginBottom: "12px",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            Button Examples
          </h4>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 16px",
                background: "#3b82f6",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              <i className="plus-large-outline icon-sm" />
              Add New
            </button>
            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 16px",
                background: "#ef4444",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              <i className="cross-large-outline icon-sm" />
              Delete
            </button>
            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 16px",
                background: "#10b981",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              <i className="magnifying-glass-outline icon-sm" />
              Search
            </button>
          </div>
        </div>

        <div style={{ marginBottom: "32px" }}>
          <h4
            style={{
              marginBottom: "12px",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            Navigation Examples
          </h4>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px",
                background: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "6px",
              }}
            >
              <i className="home-round-door-outline icon-lg" />
              <span>Home</span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px",
                background: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "6px",
              }}
            >
              <i className="people-outline icon-lg" />
              <span>Users</span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px",
                background: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "6px",
              }}
            >
              <i className="store-outline icon-lg" />
              <span>Store</span>
            </div>
          </div>
        </div>

        <div>
          <h4
            style={{
              marginBottom: "12px",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            TypeScript Usage
          </h4>
          <div
            style={{
              background: "#f8fafc",
              padding: "16px",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
            }}
          >
            <pre style={{ margin: "0", fontSize: "14px", color: "#475569" }}>
              <code>{`import { getIconClass, type IconName } from '@cspl/theme';

const iconName: IconName = 'car-outline';
const className = getIconClass(iconName, 'lg'); // "car-outline icon-lg"`}</code>
            </pre>
          </div>
        </div>
      </div>
    );
  },
};
