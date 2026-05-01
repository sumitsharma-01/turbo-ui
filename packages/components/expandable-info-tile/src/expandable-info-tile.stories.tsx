import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import ExpandableInfoTile from "./index";

const meta: Meta<typeof ExpandableInfoTile> = {
  title: "Components/ExpandableInfoTile",
  component: ExpandableInfoTile,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

const vehicleItems = [
  { title: "Manufacturer", subtitle: "Kia" },
  { title: "Model", subtitle: "Sonet" },
  { title: "Variant", subtitle: "D1.5 HTK Plus" },
  { title: "Class", subtitle: "Motor car (LMV)" },
  { title: "Fuel type", subtitle: "Diesel" },
  { title: "Emission norm", subtitle: "BS6" },
  { title: "Seating capacity", subtitle: "4" },
  {
    title: "RC status",
    badge: {
      text: "Active",
      variant: "success",
      size: "2xs",
      appearance: "solid",
    },
  },
  {
    title: "Virtual RC",
    badge: {
      text: "Verification pending",
      variant: "warning",
      size: "2xs",
      appearance: "solid",
    },
    cta: { cta: { text: "View", trailingIcon: "arrow-right-outline" } },
  },
];

export const ExpandableDefaultExpanded: Story = {
  args: {
    header: {
      title: "Vehicle details",
      isExpandable: true,
      defaultExpanded: true,
    },
    items: vehicleItems,
  },
};

export const ExpandableDefaultCollapsed: Story = {
  args: {
    header: {
      title: "Under the hood",
      isExpandable: true,
      defaultExpanded: false,
    },
    items: [
      { title: "Engine number", subtitle: "H______J______5" },
      { title: "Chassis number", subtitle: "H______J___________5" },
      { title: "Cubic capacity", subtitle: "2400 CC" },
      { title: "Number of cylinders", subtitle: "4" },
    ],
  },
};

export const NonExpandableHeader: Story = {
  args: {
    header: {
      title: "Vehicle details",
      isExpandable: false,
    },
    items: vehicleItems,
  },
};

export const WithoutHeader: Story = {
  args: {
    items: vehicleItems.slice(0, 4),
  },
};
