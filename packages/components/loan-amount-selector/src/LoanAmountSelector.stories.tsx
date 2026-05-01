import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import LoanAmountSelector from "./index";

const meta: Meta<typeof LoanAmountSelector> = {
  title: "Components/LoanAmountSelector",
  component: LoanAmountSelector,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    configuration: {
      control: { type: "object" },
      description: "Configuration object for the loan amount selector",
      table: {
        type: {
          summary: "LoanAmountSelectorConfiguration",
          detail: `{
  minAmount: number;
  maxAmount: number;
  amount: number;
  nodeCount?: 8 | 12 | 16 | 20;
  currencySymbol?: string;
  manualEntryText?: string;
  theme?: "light" | "dark";
  size?: "small" | "medium" | "large"; // Responsive: mobile=140/180/280px, desktop=150/200/400px
  customSize?: number; // Fixed size in pixels (disables responsive sizing)
  textSize?: "small" | "medium" | "large"; // Text size variant (automatically responsive)
}`,
        },
      },
    },
    onChange: {
      description: "Callback function when amount changes",
      table: {
        type: { summary: "(amount: number) => void" },
      },
    },
    onManualEntryClick: {
      description: "Callback function when manual entry button is clicked",
      table: {
        type: { summary: "() => void" },
      },
    },
    className: {
      description: "Additional CSS classes",
      table: {
        type: { summary: "string" },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    configuration: {
      minAmount: 100000,
      maxAmount: 5000000,
      amount: 2384700,
      nodeCount: 20,
      currencySymbol: "₹",
      manualEntryText: "Enter manually",
      theme: "light",
    },
  },
};

export const DarkTheme: Story = {
  args: {
    configuration: {
      minAmount: 100000,
      maxAmount: 5000000,
      amount: 2384700,
      nodeCount: 20,
      currencySymbol: "₹",
      manualEntryText: "Enter manually",
      theme: "dark",
    },
  },
};

export const WithoutManualEntry: Story = {
  args: {
    configuration: {
      minAmount: 100000,
      maxAmount: 5000000,
      amount: 2384700,
      nodeCount: 20,
      currencySymbol: "₹",
      theme: "light",
    },
  },
};

export const SmallRange: Story = {
  args: {
    configuration: {
      minAmount: 50000,
      maxAmount: 500000,
      amount: 250000,
      nodeCount: 16,
      currencySymbol: "₹",
      manualEntryText: "Enter manually",
      theme: "light",
    },
  },
};

export const LargeRange: Story = {
  args: {
    configuration: {
      minAmount: 500000,
      maxAmount: 10000000,
      amount: 5000000,
      nodeCount: 20,
      currencySymbol: "₹",
      manualEntryText: "Enter manually",
      theme: "light",
    },
  },
};

export const Interactive: Story = {
  render: () => {
    const [amount, setAmount] = useState(2384700);
    const [manualEntryClicked, setManualEntryClicked] = useState(false);

    return (
      <div>
        <LoanAmountSelector
          configuration={{
            minAmount: 100000,
            maxAmount: 5000000,
            amount: amount,
            nodeCount: 20,
            currencySymbol: "₹",
            manualEntryText: "Enter manually",
            theme: "light",
          }}
          onChange={(newAmount) => {
            setAmount(newAmount);
            console.log("Amount changed:", newAmount);
          }}
          onManualEntryClick={() => {
            setManualEntryClicked(true);
            console.log("Manual entry clicked");
            setTimeout(() => setManualEntryClicked(false), 2000);
          }}
        />
        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            padding: "16px",
            background: "white",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            zIndex: 1000,
          }}
        >
          <div
            style={{ fontSize: "14px", fontWeight: 600, marginBottom: "8px" }}
          >
            Current Amount:
          </div>
          <div style={{ fontSize: "24px", fontWeight: 700, color: "#4736fe" }}>
            ₹{amount.toLocaleString("en-IN")}
          </div>
          {manualEntryClicked && (
            <div
              style={{
                marginTop: "8px",
                fontSize: "12px",
                color: "#10b981",
                fontWeight: 600,
              }}
            >
              ✓ Manual entry clicked!
            </div>
          )}
        </div>
      </div>
    );
  },
};

export const AllNodeVariants: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "40px",
        padding: "40px",
        background: "#f8fafc",
      }}
    >
      <div>
        <h3
          style={{
            textAlign: "center",
            marginBottom: "20px",
            fontSize: "18px",
            fontWeight: 600,
          }}
        >
          20 Nodes
        </h3>
        <LoanAmountSelector
          configuration={{
            minAmount: 100000,
            maxAmount: 5000000,
            amount: 2500000,
            nodeCount: 20,
            currencySymbol: "₹",
            theme: "light",
          }}
        />
      </div>
      <div>
        <h3
          style={{
            textAlign: "center",
            marginBottom: "20px",
            fontSize: "18px",
            fontWeight: 600,
          }}
        >
          16 Nodes
        </h3>
        <LoanAmountSelector
          configuration={{
            minAmount: 100000,
            maxAmount: 5000000,
            amount: 2500000,
            nodeCount: 16,
            currencySymbol: "₹",
            theme: "light",
          }}
        />
      </div>
      <div>
        <h3
          style={{
            textAlign: "center",
            marginBottom: "20px",
            fontSize: "18px",
            fontWeight: 600,
          }}
        >
          12 Nodes
        </h3>
        <LoanAmountSelector
          configuration={{
            minAmount: 100000,
            maxAmount: 5000000,
            amount: 2500000,
            nodeCount: 12,
            currencySymbol: "₹",
            theme: "light",
          }}
        />
      </div>
      <div>
        <h3
          style={{
            textAlign: "center",
            marginBottom: "20px",
            fontSize: "18px",
            fontWeight: 600,
          }}
        >
          8 Nodes
        </h3>
        <LoanAmountSelector
          configuration={{
            minAmount: 100000,
            maxAmount: 5000000,
            amount: 2500000,
            nodeCount: 8,
            currencySymbol: "₹",
            theme: "light",
          }}
        />
      </div>
    </div>
  ),
};

export const SmallSize: Story = {
  args: {
    configuration: {
      minAmount: 100000,
      maxAmount: 5000000,
      amount: 2384700,
      nodeCount: 20,
      currencySymbol: "₹",
      manualEntryText: "Enter manually",
      theme: "light",
      size: "small",
    },
  },
};

export const LargeSize: Story = {
  args: {
    configuration: {
      minAmount: 100000,
      maxAmount: 5000000,
      amount: 2384700,
      nodeCount: 20,
      currencySymbol: "₹",
      manualEntryText: "Enter manually",
      theme: "light",
      size: "large",
    },
  },
};

export const CustomSize: Story = {
  args: {
    configuration: {
      minAmount: 100000,
      maxAmount: 5000000,
      amount: 2384700,
      nodeCount: 20,
      currencySymbol: "₹",
      manualEntryText: "Enter manually",
      theme: "light",
      customSize: 250,
    },
  },
};

export const CustomTextSize: Story = {
  args: {
    configuration: {
      minAmount: 100000,
      maxAmount: 5000000,
      amount: 2384700,
      nodeCount: 20,
      currencySymbol: "₹",
      manualEntryText: "Enter manually",
      theme: "light",
      size: "large",
      textSize: "small",
    },
  },
};

export const AllSizeVariants: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "40px",
        padding: "40px",
        background: "#f8fafc",
        alignItems: "center",
      }}
    >
      <div style={{ width: "100%", maxWidth: "300px" }}>
        <h3
          style={{
            textAlign: "center",
            marginBottom: "20px",
            fontSize: "16px",
            fontWeight: 600,
          }}
        >
          Small (150px)
        </h3>
        <LoanAmountSelector
          configuration={{
            minAmount: 100000,
            maxAmount: 5000000,
            amount: 2500000,
            nodeCount: 20,
            currencySymbol: "₹",
            theme: "light",
            size: "small",
          }}
        />
      </div>
      <div style={{ width: "100%", maxWidth: "400px" }}>
        <h3
          style={{
            textAlign: "center",
            marginBottom: "20px",
            fontSize: "16px",
            fontWeight: 600,
          }}
        >
          Medium (200px)
        </h3>
        <LoanAmountSelector
          configuration={{
            minAmount: 100000,
            maxAmount: 5000000,
            amount: 2500000,
            nodeCount: 20,
            currencySymbol: "₹",
            theme: "light",
            size: "medium",
          }}
        />
      </div>
      <div style={{ width: "100%", maxWidth: "600px" }}>
        <h3
          style={{
            textAlign: "center",
            marginBottom: "20px",
            fontSize: "16px",
            fontWeight: 600,
          }}
        >
          Large (400px)
        </h3>
        <LoanAmountSelector
          configuration={{
            minAmount: 100000,
            maxAmount: 5000000,
            amount: 2500000,
            nodeCount: 20,
            currencySymbol: "₹",
            theme: "light",
            size: "large",
          }}
        />
      </div>
      <div style={{ width: "100%", maxWidth: "450px" }}>
        <h3
          style={{
            textAlign: "center",
            marginBottom: "20px",
            fontSize: "16px",
            fontWeight: 600,
          }}
        >
          Custom (250px)
        </h3>
        <LoanAmountSelector
          configuration={{
            minAmount: 100000,
            maxAmount: 5000000,
            amount: 2500000,
            nodeCount: 20,
            currencySymbol: "₹",
            theme: "light",
            customSize: 250,
          }}
        />
      </div>
    </div>
  ),
};

/**
 * Responsive Design Showcase
 * This component automatically adapts to different screen sizes:
 * - Mobile (<768px): Smaller gauges for better mobile fit
 * - Desktop (≥768px): Full-size gauges
 *
 * Try resizing your browser to see the responsive behavior!
 */
export const ResponsiveShowcase: Story = {
  render: () => {
    const [amount, setAmount] = useState(2500000);

    return (
      <div className="p-4 bg-slate-50 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 text-slate-900">
            📱 Responsive Design Demo
          </h2>
          <p className="text-slate-600 mb-8">
            Resize your browser window to see how the component adapts to
            different screen sizes. On mobile (under 768px), gauges are
            optimized for smaller screens. On desktop, they display at full
            size.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center">
              <h3 className="text-lg font-semibold mb-2 text-center text-slate-700">
                Small
              </h3>
              <p className="text-sm text-slate-500 mb-4 text-center">
                Mobile: 140px | Desktop: 150px
              </p>
              <LoanAmountSelector
                configuration={{
                  minAmount: 100000,
                  maxAmount: 5000000,
                  amount: amount,
                  nodeCount: 20,
                  currencySymbol: "₹",
                  manualEntryText: "Enter manually",
                  theme: "light",
                  size: "small",
                }}
                onChange={setAmount}
              />
            </div>

            <div className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center">
              <h3 className="text-lg font-semibold mb-2 text-center text-slate-700">
                Medium
              </h3>
              <p className="text-sm text-slate-500 mb-4 text-center">
                Mobile: 180px | Desktop: 200px
              </p>
              <LoanAmountSelector
                configuration={{
                  minAmount: 100000,
                  maxAmount: 5000000,
                  amount: amount,
                  nodeCount: 20,
                  currencySymbol: "₹",
                  manualEntryText: "Enter manually",
                  theme: "light",
                  size: "medium",
                }}
                onChange={setAmount}
              />
            </div>

            <div className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center md:col-span-3 md:max-w-2xl md:mx-auto">
              <h3 className="text-lg font-semibold mb-2 text-center text-slate-700">
                Large
              </h3>
              <p className="text-sm text-slate-500 mb-4 text-center">
                Mobile: 280px | Desktop: 400px
              </p>
              <LoanAmountSelector
                configuration={{
                  minAmount: 100000,
                  maxAmount: 5000000,
                  amount: amount,
                  nodeCount: 20,
                  currencySymbol: "₹",
                  manualEntryText: "Enter manually",
                  theme: "light",
                  size: "large",
                }}
                onChange={setAmount}
              />
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2 text-blue-900">
              💡 Responsive Features
            </h3>
            <ul className="list-disc list-inside space-y-2 text-blue-800">
              <li>
                <strong>Automatic sizing:</strong> Gauges scale down on mobile,
                scale up on desktop
              </li>
              <li>
                <strong>Responsive text:</strong> Font sizes adjust for optimal
                readability
              </li>
              <li>
                <strong>Optimized spacing:</strong> Padding and margins adapt to
                screen size
              </li>
              <li>
                <strong>Touch-friendly:</strong> All interactive elements are
                mobile-optimized
              </li>
              <li>
                <strong>Consistent proportions:</strong> All elements scale
                proportionally
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  },
};
