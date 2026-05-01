import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import Badge from "./index";

// Example icons for the stories
const InfoIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor">
    <path d="M8 12A4 4 0 1 0 8 4a4 4 0 0 0 0 8ZM8 6a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 6ZM8 3.25a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor">
    <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.75.75 0 0 1 1.06-1.06L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
  </svg>
);

const ErrorIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor">
    <path d="M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16ZM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646Z" />
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor">
    <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256Z" />
  </svg>
);

const meta: Meta<typeof Badge> = {
  title: "Atoms/Badge",
  component: Badge,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: [
        "neutral",
        "information",
        "feature",
        "success",
        "warning",
        "error",
        "sky-surge",
        "drive-pink",
      ],
      description: "Tone of the badge",
    },
    appearance: {
      control: { type: "select" },
      options: ["subtle", "solid", "stroke"],
      description: "Appearance of the badge",
    },
    size: {
      control: { type: "select" },
      options: ["2xs", "xs", "md"],
      description: "Size of the component",
    },
    borderRadius: {
      control: { type: "select" },
      options: ["none", "curve", "full"],
      description: "Border radius style",
    },
    text: {
      control: { type: "text" },
      description: "Text content to display inside the badge",
    },
    leadingIcon: {
      control: false,
      description: "Optional leading icon to display (React element)",
    },
    trailingIcon: {
      control: false,
      description: "Optional trailing icon to display (React element)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    text: "Badge",
    variant: "neutral",
    appearance: "subtle",
    size: "xs",
  },
};

export const WithIcons: Story = {
  args: {
    text: "Information",
    variant: "information",
    size: "xs",
    leadingIcon: <InfoIcon />,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold mb-3">Standard Variants</h3>
        <div className="flex flex-wrap gap-3">
          <Badge variant="neutral" text="Neutral" />
          <Badge variant="information" text="Information" />
          <Badge variant="feature" text="Feature" />
          <Badge variant="success" text="Success" />
          <Badge variant="warning" text="Warning" />
          <Badge variant="error" text="Error" />
          <Badge variant="sky-surge" text="Sky Surge" />
          <Badge variant="drive-pink" text="Drive Pink" />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Solid Appearance</h3>
        <div className="flex flex-wrap gap-3">
          <Badge appearance="solid" variant="neutral" text="Neutral" />
          <Badge appearance="solid" variant="information" text="Information" />
          <Badge appearance="solid" variant="feature" text="Feature" />
          <Badge appearance="solid" variant="success" text="Success" />
          <Badge appearance="solid" variant="warning" text="Warning" />
          <Badge appearance="solid" variant="error" text="Error" />
          <Badge appearance="solid" variant="sky-surge" text="Sky Surge" />
          <Badge appearance="solid" variant="drive-pink" text="Drive Pink" />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Stroke Appearance</h3>
        <div className="flex flex-wrap gap-3">
          <Badge appearance="stroke" variant="neutral" text="Neutral" />
          <Badge appearance="stroke" variant="information" text="Information" />
          <Badge appearance="stroke" variant="feature" text="Feature" />
          <Badge appearance="stroke" variant="success" text="Success" />
          <Badge appearance="stroke" variant="warning" text="Warning" />
          <Badge appearance="stroke" variant="error" text="Error" />
          <Badge appearance="stroke" variant="sky-surge" text="Sky Surge" />
          <Badge appearance="stroke" variant="drive-pink" text="Drive Pink" />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">All Sizes</h3>
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="information" size="2xs" text="2XS" />
          <Badge variant="information" size="xs" text="XS" />
          <Badge variant="information" size="md" text="MD" />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Border Radius Options</h3>
        <div className="flex flex-wrap gap-3">
          <Badge variant="information" borderRadius="none" text="None" />
          <Badge variant="information" borderRadius="curve" text="Curve" />
          <Badge variant="information" borderRadius="full" text="Full" />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Icon Examples</h3>
        <div className="space-y-2">
          <div className="flex flex-wrap gap-3">
            <Badge
              variant="information"
              leadingIcon={<InfoIcon />}
              text="Leading Icon"
            />
            <Badge
              variant="success"
              trailingIcon={<CheckIcon />}
              text="Trailing Icon"
            />
            <Badge
              variant="error"
              leadingIcon={<ErrorIcon />}
              trailingIcon={<StarIcon />}
              text="Both Icons"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <Badge
              appearance="solid"
              variant="information"
              leadingIcon={<InfoIcon />}
              text="Solid + Leading"
            />
            <Badge
              appearance="stroke"
              variant="success"
              trailingIcon={<CheckIcon />}
              text="Stroke + Trailing"
            />
            <Badge
              appearance="stroke"
              variant="error"
              leadingIcon={<ErrorIcon />}
              trailingIcon={<StarIcon />}
              text="Both + Stroke"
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
          "Comprehensive overview of all badge variants, sizes, border radius options, and icon combinations.",
      },
    },
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="flex items-center space-x-4">
        <Badge variant="information" size="2xs" text="2XS" />
        <Badge variant="information" size="xs" text="XS" />
        <Badge variant="information" size="md" text="MD" />
      </div>
      <div className="flex items-center space-x-4">
        <Badge
          variant="success"
          size="2xs"
          leadingIcon={<CheckIcon />}
          text="2XS"
        />
        <Badge
          variant="success"
          size="xs"
          leadingIcon={<CheckIcon />}
          text="XS"
        />
        <Badge
          variant="success"
          size="md"
          leadingIcon={<CheckIcon />}
          text="MD"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Comparison of all three available sizes with and without icons.",
      },
    },
  },
};

const themes = [
  { name: "cars24" as const, label: "Cars24" },
  { name: "carsinfo" as const, label: "CarsInfo" },
  { name: "vehicleinfo" as const, label: "Vehicle Info" },
];

export const ThemeShowcase: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "24px",
      }}
    >
      {themes.map((t) => (
        <div key={t.name} data-theme={t.name} style={{ padding: "20px" }}>
          <p>{t.label}</p>
          <Badge text="Information" variant="information" appearance="subtle" />
          <Badge text="Information" variant="information" appearance="solid" />
          <Badge text="Information" variant="information" appearance="stroke" />
        </div>
      ))}
    </div>
  ),
};

export const IconCombinations: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-medium mb-2">Single Icons</h4>
        <div className="flex flex-wrap gap-3">
          <Badge
            variant="information"
            leadingIcon={<InfoIcon />}
            text="Leading Only"
          />
          <Badge
            variant="success"
            trailingIcon={<CheckIcon />}
            text="Trailing Only"
          />
        </div>
      </div>
      <div>
        <h4 className="text-sm font-medium mb-2">Both Icons</h4>
        <div className="flex flex-wrap gap-3">
          <Badge
            variant="warning"
            leadingIcon={<InfoIcon />}
            trailingIcon={<CheckIcon />}
            text="Both Icons"
          />
          <Badge
            appearance="solid"
            variant="error"
            leadingIcon={<ErrorIcon />}
            trailingIcon={<StarIcon />}
            text="Solid Both"
          />
        </div>
      </div>
      <div>
        <h4 className="text-sm font-medium mb-2">Different Sizes</h4>
        <div className="flex flex-wrap items-center gap-3">
          <Badge
            variant="feature"
            size="2xs"
            leadingIcon={<StarIcon />}
            trailingIcon={<CheckIcon />}
            text="2XS"
          />
          <Badge
            variant="feature"
            size="xs"
            leadingIcon={<StarIcon />}
            trailingIcon={<CheckIcon />}
            text="XS"
          />
          <Badge
            variant="feature"
            size="md"
            leadingIcon={<StarIcon />}
            trailingIcon={<CheckIcon />}
            text="MD"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples showing different icon combinations: leading only, trailing only, and both icons together.",
      },
    },
  },
};
