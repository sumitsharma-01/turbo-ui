/* istanbul ignore file */
import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import CornerBadge from "./index";
import type { CornerBadgeVariant } from "./types";

const tagToVariantMap: Record<string, CornerBadgeVariant> = {
  FEATURED: "primary",
  "HOT OFFER": "orange",
  "BRAND NEW": "bright-blue",
  "IN DEMAND": "pink",
  SOLD: "error",
  "COMING SOON": "warning",
  RESERVED: "neutral",
  "Free %s yr warranty": "success",
  "1.99% interest rate*": "violet",
};

const allVariantCards: Array<{ title: string; variant: CornerBadgeVariant }> = [
  { title: "Recommended", variant: "primary" },
  { title: "GST Sale", variant: "success" },
  { title: "Under Service", variant: "warning" },
  { title: "Reserved", variant: "neutral" },
  { title: "Sold", variant: "error" },
  { title: "Top picks", variant: "pink" },
  { title: "Featured", variant: "bright-blue" },
  { title: "Hot offer", variant: "orange" },
  { title: "1.99% interest rate*", variant: "violet" },
];

const meta: Meta<typeof CornerBadge> = {
  title: "Components/CornerBadge",
  component: CornerBadge,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "primary",
        "success",
        "warning",
        "neutral",
        "error",
        "pink",
        "bright-blue",
        "orange",
        "violet",
      ],
      description: "Color variant of the badge",
    },
    title: {
      control: "text",
      description: "Title text to display",
    },
    leftIcon: {
      control: "text",
      description: "Optional left icon class name (e.g., sparkle-filled)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Recommended",
    leftIcon: "sparkle-filled",
    variant: "primary",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <CornerBadge
        variant="primary"
        title="Recommended"
        leftIcon="sparkle-filled"
      />
      <CornerBadge
        variant="success"
        title="GST Sale"
        leftIcon="sparkle-filled"
      />
      <CornerBadge
        variant="warning"
        title="Under Service"
        leftIcon="sparkle-filled"
      />
      <CornerBadge
        variant="neutral"
        title="Reserved"
        leftIcon="sparkle-filled"
      />
      <CornerBadge variant="error" title="Sold" leftIcon="sparkle-filled" />
      <CornerBadge variant="pink" title="Premium" leftIcon="sparkle-filled" />
      <CornerBadge
        variant="bright-blue"
        title="Top picks"
        leftIcon="sparkle-filled"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Overview of all available color variants.",
      },
    },
  },
};

export const Primary: Story = {
  args: {
    variant: "primary",
    title: "Recommended",
    leftIcon: "sparkle-filled",
  },
};

export const Success: Story = {
  args: {
    variant: "success",
    title: "GST Sale",
    leftIcon: "sparkle-filled",
  },
};

export const Warning: Story = {
  args: {
    variant: "warning",
    title: "Under Service",
    leftIcon: "sparkle-filled",
  },
};

export const Neutral: Story = {
  args: {
    variant: "neutral",
    title: "Reserved",
    leftIcon: "sparkle-filled",
  },
};

export const Error: Story = {
  args: {
    variant: "error",
    title: "Sold",
    leftIcon: "sparkle-filled",
  },
};

export const Pink: Story = {
  args: {
    variant: "pink",
    title: "Premium",
    leftIcon: "sparkle-filled",
  },
};

export const BrightBlue: Story = {
  args: {
    variant: "bright-blue",
    title: "Top picks",
    leftIcon: "sparkle-filled",
  },
};

export const WithoutIcon: Story = {
  args: {
    variant: "primary",
    title: "Upcoming",
  },
};

export const VariantCardsFromMapping: Story = {
  render: () => (
    <div className="w-full min-w-[720px]">
      <table className="w-full table-auto border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-slate-300">
            <th className="py-2 pr-4 font-semibold text-slate-800">Label</th>
            <th className="py-2 pr-4 font-semibold text-slate-800">Badge</th>
            <th className="py-2 font-semibold text-slate-800">Variant</th>
          </tr>
        </thead>
        <tbody>
          {allVariantCards.map(({ title, variant }) => (
            <tr
              key={`${variant}-${title}`}
              className="border-b border-slate-200"
            >
              <td className="py-3 pr-4 text-slate-700">{title}</td>
              <td className="py-3 pr-4">
                <CornerBadge
                  variant={variant}
                  title={title}
                  leftIcon="sparkle-filled"
                />
              </td>
              <td className="py-3 text-slate-700">{variant}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Shows one card for each corner badge variant, including the newly added violet variant.",
      },
    },
  },
};

export const AllTagsFromMapping: Story = {
  render: () => (
    <div className="w-full min-w-[820px]">
      <table className="w-full table-auto border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-slate-300">
            <th className="py-2 pr-4 font-semibold text-slate-800">Tag Key</th>
            <th className="py-2 pr-4 font-semibold text-slate-800">Badge</th>
            <th className="py-2 font-semibold text-slate-800">Variant</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(tagToVariantMap).map(([tag, variant]) => (
            <tr key={`${tag}-${variant}`} className="border-b border-slate-200">
              <td className="py-3 pr-4 text-slate-700">{tag}</td>
              <td className="py-3 pr-4">
                <CornerBadge
                  variant={variant}
                  title={tag.replace("%s", "2")}
                  leftIcon="sparkle-filled"
                />
              </td>
              <td className="py-3 text-slate-700">{variant}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Renders all requested tags using the tag-to-variant mapping. The '%s' placeholder is demonstrated with value '2'.",
      },
    },
  },
};
