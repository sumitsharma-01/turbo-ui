import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import FilterMenu from "./index";
import type { FilterMenuItem } from "./types";

const meta: Meta<typeof FilterMenu> = {
  title: "Components/FilterMenu",
  component: FilterMenu,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    items: {
      control: "object",
      description:
        "Array of menu items with id, label, and optional description",
    },
    activeItemId: {
      control: "text",
      description: "ID of the currently active menu item",
    },
    className: {
      control: "text",
      description: "Additional CSS classes",
    },
  },
};

export default meta;
type Story = StoryObj<typeof FilterMenu>;

// Sample menu items
const sampleItems: FilterMenuItem[] = [
  { id: "budget", label: "Budget" },
  { id: "make-model", label: "Make & model", size: "medium" },
  { id: "model-year", label: "Model year" },
  { id: "fuel", label: "Fuel" },
  { id: "transmission", label: "Transmission" },
  { id: "kms-driven", label: "KMs driven" },
  { id: "sellers", label: "Sellers" },
  {
    id: "assurance",
    label: "Assurance",
    description: "1 Selected",
    filterApplied: true,
  },
  { id: "warranty", label: "Warranty" },
  { id: "body-type", label: "Body type" },
  { id: "colors", label: "Colors" },
  { id: "features", label: "Features" },
  { id: "seats", label: "Seats" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "owners", label: "Owners" },
  { id: "rto", label: "RTO" },
  { id: "safety", label: "Safety" },
  { id: "airbags", label: "Airbags" },
  { id: "showrooms", label: "Showrooms" },
  { id: "discount", label: "Discount" },
];

/**
 * Default playground with all controls available.
 * Use the Controls panel to change active item and customize the menu.
 */
export const Playground: Story = {
  args: {
    items: sampleItems,
    activeItemId: "assurance",
  },
  render: (args) => (
    <div className="h-[500px]">
      <FilterMenu {...args} />
    </div>
  ),
};

/**
 * Interactive example with state management.
 * Click menu items to navigate and apply/clear filters.
 */
export const Interactive: Story = {
  render: function InteractiveComponent() {
    const [activeId, setActiveId] = React.useState<string>("assurance");
    const [appliedFilters, setAppliedFilters] = React.useState<
      Record<string, number>
    >({
      assurance: 1,
    });

    const baseItems: FilterMenuItem[] = [
      { id: "budget", label: "Budget" },
      { id: "make-model", label: "Make & model", size: "medium" },
      { id: "model-year", label: "Model year" },
      { id: "fuel", label: "Fuel" },
      { id: "transmission", label: "Transmission" },
      { id: "kms-driven", label: "KMs driven" },
      { id: "sellers", label: "Sellers" },
      { id: "assurance", label: "Assurance" },
      { id: "warranty", label: "Warranty" },
      { id: "body-type", label: "Body type" },
    ];

    const items: FilterMenuItem[] = baseItems.map((item) => ({
      ...item,
      filterApplied: !!appliedFilters[item.id],
      description: appliedFilters[item.id]
        ? `${appliedFilters[item.id]} Selected`
        : undefined,
    }));

    return (
      <div className="flex gap-240 h-[600px]">
        <FilterMenu
          items={items}
          activeItemId={activeId}
          onItemClick={(e, item) => setActiveId(item.id)}
        />
        <div className="flex-1 p-160 bg-slate-50 rounded-80">
          <h3 className="text-fs-150 font-semibold text-slate-900 mb-120">
            Active Filter: {items.find((i) => i.id === activeId)?.label}
          </h3>
          <p className="text-fs-110 text-slate-600 mb-160">
            Click the button below to simulate applying a filter
          </p>
          <button
            className="px-120 py-80 bg-brand-blue-300 text-white-500 rounded-80 font-medium text-fs-130"
            onClick={() => {
              setAppliedFilters((prev) => ({
                ...prev,
                [activeId]: (prev[activeId] || 0) + 1,
              }));
            }}
          >
            Apply Filter
          </button>
          {appliedFilters[activeId] && (
            <button
              className="ml-80 px-120 py-80 bg-slate-200 text-slate-900 rounded-80 font-medium text-fs-130"
              onClick={() => {
                setAppliedFilters((prev) => {
                  const newFilters = { ...prev };
                  delete newFilters[activeId];
                  return newFilters;
                });
              }}
            >
              Clear Filter
            </button>
          )}
        </div>
      </div>
    );
  },
};

/**
 * Scrollable menu with long list.
 * Demonstrates a long menu list in a fixed height container.
 */
export const WithScrolling: Story = {
  render: () => (
    <div className="h-[400px]">
      <FilterMenu items={sampleItems} activeItemId="safety" />
    </div>
  ),
};

/**
 * Mixed item sizes - small (47px) and medium (63px) heights.
 */
export const MixedSizes: Story = {
  render: () => {
    const mixedItems: FilterMenuItem[] = [
      { id: "budget", label: "Budget", size: "medium" },
      { id: "make-model", label: "Make & model", size: "medium" },
      {
        id: "assurance",
        label: "Assurance",
        description: "1 Selected",
        size: "medium",
      },
      { id: "fuel", label: "Fuel" },
    ];

    return (
      <div className="h-[400px]">
        <FilterMenu items={mixedItems} activeItemId="assurance" />
      </div>
    );
  },
};
