import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import ChipSlider from "./index";
import type { ChipSliderItem } from "./index";

const meta: Meta<typeof ChipSlider> = {
  title: "Components/ChipSlider",
  component: ChipSlider,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div style={{ width: "360px" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const allChips: ChipSliderItem[] = [
  { id: "challan", label: "Challan", leadingIcon: "receipt" },
  { id: "all", label: "All" },
  { id: "pdi", label: "Pre-delivery inspection", leadingIcon: "wrench" },
  { id: "insurance", label: "Insurance", leadingIcon: "umbrella" },
  { id: "vhr", label: "Vehicle history report", leadingIcon: "document" },
  { id: "inspection", label: "Inspection report", leadingIcon: "clipboard" },
];

const singleRowItems = [allChips.slice(0, 5)];

const twoRowItems = [allChips.slice(0, 3), allChips.slice(3, 6)];

/** Helper: add trailingIcon "close" to selected items */
const withCloseIcon = (
  items: ChipSliderItem[][],
  selectedIds: string[],
): ChipSliderItem[][] => {
  const selectedSet = new Set(selectedIds);
  return items.map((row) =>
    row.map((item) => ({
      ...item,
      trailingIcon: selectedSet.has(item.id) ? "close" : undefined,
    })),
  );
};

export const SingleLine: Story = {
  args: {
    items: withCloseIcon(singleRowItems, ["challan"]),
    selectedIds: ["challan"],
  },
};

export const TwoLines: Story = {
  args: {
    items: withCloseIcon(twoRowItems, ["challan"]),
    selectedIds: ["challan"],
  },
};

export const MultiSelect: Story = {
  args: {
    items: withCloseIcon(twoRowItems, ["challan", "insurance"]),
    selectedIds: ["challan", "insurance"],
  },
};

export const NoSelection: Story = {
  args: {
    items: twoRowItems,
    selectedIds: [],
  },
};

export const InteractiveExample: Story = {
  render: () => {
    const [selectedIds, setSelectedIds] = React.useState<string[]>(["challan"]);

    const handleChipClick = (id: string) => {
      setSelectedIds((prev) =>
        prev.includes(id)
          ? prev.filter((selectedId) => selectedId !== id)
          : [...prev, id],
      );
    };

    /** Consumer controls trailing icon based on selection */
    const itemsWithIcons = withCloseIcon(twoRowItems, selectedIds);

    return (
      <ChipSlider
        items={itemsWithIcons}
        selectedIds={selectedIds}
        onChipClick={handleChipClick}
      />
    );
  },
};
