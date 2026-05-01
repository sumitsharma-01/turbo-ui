import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import InputRegNo from "./index";

const meta: Meta<typeof InputRegNo> = {
  title: "Atoms/InputRegNo",
  component: InputRegNo,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "Label text for the input field",
    },
    placeholder: {
      control: { type: "text" },
      description:
        "Placeholder text for the input field (appears in slate-300)",
    },
    helperText: {
      control: { type: "text" },
      description: "Helper text displayed below the input",
    },
    errorMessage: {
      control: { type: "text" },
      description: "Error message to display when error state is true",
    },
    leftIcon: {
      control: { type: "text" },
      description:
        "Icon class to display in the colored left slot (brand-blue-300 background)",
    },
    leftImage: {
      control: { type: "text" },
      description: "IND image",
    },
    rightIcon: {
      control: { type: "text" },
      description: "Icon class to display on the right side",
    },
    isDisabled: {
      control: { type: "boolean" },
      description: "Whether the input is disabled",
    },
    error: {
      control: { type: "boolean" },
      description:
        "Whether the input is in error state (shows race-flame border and ring)",
    },
    value: {
      control: { type: "text" },
      description:
        "Current value of the input (appears in slate-900, uppercase)",
    },
    leftIconClick: {
      action: "leftIconClicked",
      description: "Callback when left icon is clicked",
    },
    rightIconClick: {
      action: "rightIconClicked",
      description: "Callback when right icon is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Registration Number",
    placeholder: "(e.g. AB 12 CD 3456)",
  },
};

export const WithLeftIcon: Story = {
  args: {
    label: "Registration Number",
    placeholder: "(e.g. AB 12 CD 3456)",
    leftIcon: "chakra",
    leftImage:
      "https://static-cdn.cars24.com/qa/cms/2025/10/22/376cc907-2309-4996-a5aa-4b57e12dc4a0IND.svg",
  },
};

export const WithBothIcons: Story = {
  args: {
    label: "Registration Number",
    placeholder: "(e.g. AB 12 CD 3456)",
    leftIcon: "chakra",
    rightIcon: "chakra",
  },
};

export const WithValue: Story = {
  args: {
    label: "Registration Number",
    placeholder: "(e.g. AB 12 CD 3456)",
    value: "DL01AB1234",
    leftIcon: "chakra",
    rightIcon: "chakra",
  },
};

export const WithHelperText: Story = {
  args: {
    label: "Registration Number",
    placeholder: "(e.g. AB 12 CD 3456)",
    helperText: "Enter your vehicle registration number as shown on your RC",
    leftIcon: "chakra",
    rightIcon: "chakra",
  },
};

export const WithError: Story = {
  args: {
    label: "Registration Number",
    placeholder: "(e.g. AB 12 CD 3456)",
    error: true,
    errorMessage: "Please enter a valid registration number",
    value: "INVALID123",
    leftIcon: "chakra",
    rightIcon: "chakra",
  },
};

export const Disabled: Story = {
  args: {
    label: "Registration Number",
    placeholder: "(e.g. AB 12 CD 3456)",
    isDisabled: true,
    value: "DL01AB1234",
    leftIcon: "chakra",
    rightIcon: "chakra",
  },
};

export const WithPattern: Story = {
  args: {
    label: "Registration Number",
    placeholder: "(e.g. AB 12 CD 3456)",
    helperText:
      "Format: XX00XX0000 (State code, district code, series, number)",
    leftIcon: "chakra",
    rightIcon: "chakra",
  },
};

export const Interactive: Story = {
  args: {
    label: "Registration Number",
    placeholder: "(e.g. AB 12 CD 3456)",
    leftIcon: "chakra",
    rightIcon: "chakra",
    leftIconClick: () => alert("Left icon clicked - Select vehicle type"),
    rightIconClick: () =>
      alert("Right icon clicked - Scan registration number"),
  },
};

export const AllStates: Story = {
  render: (args) => (
    <div className="space-y-6 w-96">
      <div>
        <h3 className="text-lg font-semibold mb-2">Default State</h3>
        <InputRegNo
          {...args}
          label="Registration Number"
          placeholder="(e.g. AB 12 CD 3456)"
          leftIcon="chakra"
          rightIcon="chakra"
          leftImage="https://static-cdn.cars24.com/qa/cms/2025/10/22/376cc907-2309-4996-a5aa-4b57e12dc4a0IND.svg"
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2">With Value</h3>
        <InputRegNo
          {...args}
          label="Registration Number"
          placeholder="(e.g. AB 12 CD 3456)"
          value="DL01AB1234"
          leftIcon="chakra"
          rightIcon="chakra"
          leftImage="https://static-cdn.cars24.com/qa/cms/2025/10/22/376cc907-2309-4996-a5aa-4b57e12dc4a0IND.svg"
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2">With Helper Text</h3>
        <InputRegNo
          {...args}
          label="Registration Number"
          placeholder="(e.g. AB 12 CD 3456)"
          helperText="Enter your vehicle registration number as shown on your RC"
          leftIcon="chakra"
          rightIcon="chakra"
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2">Error State</h3>
        <InputRegNo
          {...args}
          label="Registration Number"
          placeholder="(e.g. AB 12 CD 3456)"
          error={true}
          errorMessage="Please enter a valid registration number"
          value="INVALID123"
          leftIcon="chakra"
          rightIcon="chakra"
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2">Disabled State</h3>
        <InputRegNo
          {...args}
          label="Registration Number"
          placeholder="(e.g. AB 12 CD 3456)"
          isDisabled={true}
          value="DL01AB1234"
          leftIcon="chakra"
          rightIcon="chakra"
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2">
          Focus States (Interactive)
        </h3>
        <div className="space-y-3">
          <InputRegNo
            {...args}
            label="Normal Focus"
            placeholder="Click to see blue ring"
            leftIcon="chakra"
            rightIcon="chakra"
          />
          <InputRegNo
            {...args}
            label="Error Focus"
            placeholder="Click to see red ring"
            error={true}
            errorMessage="Error state focus ring"
            leftIcon="chakra"
            rightIcon="chakra"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Overview of all available states including focus behavior with colored rings.",
      },
    },
  },
};

const themes = [
  { name: "cars24" as const, label: "Cars24", accent: "#4736fe" },
  { name: "carsinfo" as const, label: "CarsInfo", accent: "#15303B" },
  { name: "vehicleinfo" as const, label: "Vehicle Info", accent: "#456DFF" },
];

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
          Multi-Theme InputRegNo
        </h3>
        <p
          style={{
            marginBottom: "24px",
            fontSize: "14px",
            color: "#6b7280",
            lineHeight: "1.5",
          }}
        >
          The left slot background, focus border, and focus ring automatically
          switch brand colors via <code>data-theme</code>.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "24px",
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
            </div>

            <div
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
              <InputRegNo
                label="Registration Number"
                placeholder="(e.g. AB 12 CD 3456)"
                leftIcon="chakra"
                rightIcon="chakra"
                leftImage="https://static-cdn.cars24.com/qa/cms/2025/10/22/376cc907-2309-4996-a5aa-4b57e12dc4a0IND.svg"
              />
              <InputRegNo
                label="With Value"
                placeholder="(e.g. AB 12 CD 3456)"
                value="DL01AB1234"
                leftIcon="chakra"
                rightIcon="chakra"
                leftImage="https://static-cdn.cars24.com/qa/cms/2025/10/22/376cc907-2309-4996-a5aa-4b57e12dc4a0IND.svg"
              />
              <InputRegNo
                label="Error State"
                placeholder="(e.g. AB 12 CD 3456)"
                error={true}
                errorMessage="Invalid registration"
                value="INVALID"
                leftIcon="chakra"
                rightIcon="chakra"
              />
              <InputRegNo
                label="Disabled"
                placeholder="(e.g. AB 12 CD 3456)"
                isDisabled={true}
                value="DL01AB1234"
                leftIcon="chakra"
                rightIcon="chakra"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates how the InputRegNo component responds to `data-theme`. The left slot background, focus border, and focus ring switch brand colors automatically.",
      },
    },
  },
};

export const DesignShowcase: Story = {
  render: () => (
    <div className="space-y-8 w-96">
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Design Features</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-sm text-gray-700 mb-2">
              Colored Left Slot
            </h4>
            <InputRegNo
              label="Vehicle Registration"
              placeholder="Enter registration number"
              leftIcon="chakra"
              helperText="Blue background slot with white icon"
            />
          </div>

          <div>
            <h4 className="font-medium text-sm text-gray-700 mb-2">
              Typography & Colors
            </h4>
            <InputRegNo
              label="Registration Number"
              placeholder="Placeholder in slate-300"
              value="VALUE IN SLATE-900 UPPERCASE"
              leftIcon="chakra"
              rightIcon="chakra"
              helperText="Helper text in slate-500"
            />
          </div>

          <div>
            <h4 className="font-medium text-sm text-gray-700 mb-2">
              12px Border Radius
            </h4>
            <InputRegNo
              placeholder="Rounded corners (12px radius)"
              leftIcon="chakra"
              rightIcon="chakra"
            />
          </div>

          <div>
            <h4 className="font-medium text-sm text-gray-700 mb-2">
              12px Icon Spacing
            </h4>
            <InputRegNo
              placeholder="12px gap between icon and text"
              leftIcon="chakra"
              rightIcon="chakra"
              helperText="Consistent 12px spacing throughout"
            />
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Showcase of key design features: colored left slot, typography, spacing, and border radius.",
      },
    },
  },
};
