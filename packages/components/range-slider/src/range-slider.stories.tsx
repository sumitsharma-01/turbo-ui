import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import RangeSlider from "./index";
import type { RangeSliderItem } from "./types";

const meta: Meta<typeof RangeSlider> = {
  title: "Components/RangeSlider",
  component: RangeSlider,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A vertical range slider component for selecting a range between minimum and maximum values. Lower values are displayed at the bottom, higher values at the top. The selected range is highlighted in brand blue. Features draggable handles, labeled tick marks, and visual feedback for the selected range.",
      },
    },
  },
  argTypes: {
    items: {
      description: "Array of range items to display",
      control: "object",
    },
    minIndex: {
      description: "Currently selected minimum value index",
      control: { type: "number" },
    },
    maxIndex: {
      description: "Currently selected maximum value index",
      control: { type: "number" },
    },
    rowHeight: {
      description: "Height of each row item in pixels",
      control: { type: "number", min: 16, max: 48, step: 2 },
    },
    disabled: {
      description: "Whether the slider is disabled",
      control: "boolean",
    },
    showMarkers: {
      description: "Whether to show tick markers on the track",
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof RangeSlider>;

// Sample data - Price range
const priceRangeItems: RangeSliderItem[] = [
  { id: "0", label: "₹0 L", value: 0 },
  { id: "1", label: "₹5 L", value: 500000 },
  { id: "2", label: "₹10 L", value: 1000000 },
  { id: "3", label: "₹15 L", value: 1500000 },
  { id: "4", label: "₹20 L", value: 2000000 },
  { id: "5", label: "₹25 L", value: 2500000 },
  { id: "6", label: "₹30 L", value: 3000000 },
  { id: "7", label: "₹35 L", value: 3500000 },
  { id: "8", label: "₹40 L", value: 4000000 },
  { id: "9", label: "₹45 L", value: 4500000 },
  { id: "10", label: "₹50 L", value: 5000000 },
  { id: "11", label: "₹55 L", value: 5500000 },
  { id: "12", label: "₹60 L", value: 6000000 },
  { id: "13", label: "₹65 L", value: 6500000 },
  { id: "14", label: "₹70 L+", value: 7000000 },
];

// Sample data - Year range
const yearRangeItems: RangeSliderItem[] = [
  { id: "2015", label: "2015", value: 2015 },
  { id: "2016", label: "2016", value: 2016 },
  { id: "2017", label: "2017", value: 2017 },
  { id: "2018", label: "2018", value: 2018 },
  { id: "2019", label: "2019", value: 2019 },
  { id: "2020", label: "2020", value: 2020 },
  { id: "2021", label: "2021", value: 2021 },
  { id: "2022", label: "2022", value: 2022 },
  { id: "2023", label: "2023", value: 2023 },
  { id: "2024", label: "2024", value: 2024 },
];

// Sample data - Kilometers driven
const kmRangeItems: RangeSliderItem[] = [
  { id: "0", label: "0 km", value: 0 },
  { id: "10k", label: "10,000 km", value: 10000 },
  { id: "20k", label: "20,000 km", value: 20000 },
  { id: "30k", label: "30,000 km", value: 30000 },
  { id: "40k", label: "40,000 km", value: 40000 },
  { id: "50k", label: "50,000 km", value: 50000 },
  { id: "60k", label: "60,000 km", value: 60000 },
  { id: "70k", label: "70,000 km", value: 70000 },
  { id: "80k", label: "80,000 km", value: 80000 },
  { id: "90k", label: "90,000 km", value: 90000 },
  { id: "100k", label: "1,00,000+ km", value: 100000 },
];

/**
 * Default story - Price range slider
 */
export const Default: Story = {
  args: {
    items: priceRangeItems,
    minIndex: 0,
    maxIndex: 7,
    rowHeight: 22,
    disabled: false,
    showMarkers: true,
  },
  render: (args) => {
    const [minIdx, setMinIdx] = useState(args.minIndex ?? 0);
    const [maxIdx, setMaxIdx] = useState(args.maxIndex ?? 7);

    return (
      <div className="p-4 bg-white rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4 text-slate-900">
          Price Range
        </h3>
        <RangeSlider
          {...args}
          minIndex={minIdx}
          maxIndex={maxIdx}
          onChange={(min, max) => {
            setMinIdx(min);
            setMaxIdx(max);
            console.log(
              `Range changed: ${args.items[min].label} - ${args.items[max].label}`,
            );
          }}
        />
        <div className="mt-4 text-sm text-slate-600">
          Selected: {args.items[minIdx].label} - {args.items[maxIdx].label}
        </div>
      </div>
    );
  },
};

/**
 * Year Range - Shows year selection
 */
export const YearRange: Story = {
  args: {
    items: yearRangeItems,
    minIndex: 2,
    maxIndex: 8,
    rowHeight: 22,
    showMarkers: true,
  },
  render: (args) => {
    const [minIdx, setMinIdx] = useState(args.minIndex ?? 2);
    const [maxIdx, setMaxIdx] = useState(args.maxIndex ?? 8);

    return (
      <div className="p-4 bg-white rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4 text-slate-900">
          Manufacturing Year
        </h3>
        <RangeSlider
          {...args}
          minIndex={minIdx}
          maxIndex={maxIdx}
          onChange={(min, max) => {
            setMinIdx(min);
            setMaxIdx(max);
          }}
        />
        <div className="mt-4 text-sm text-slate-600">
          Selected: {args.items[minIdx].label} - {args.items[maxIdx].label}
        </div>
      </div>
    );
  },
};

/**
 * Kilometers Driven - Shows distance selection
 */
export const KilometersDriven: Story = {
  args: {
    items: kmRangeItems,
    minIndex: 1,
    maxIndex: 6,
    rowHeight: 22,
    showMarkers: true,
  },
  render: (args) => {
    const [minIdx, setMinIdx] = useState(args.minIndex ?? 1);
    const [maxIdx, setMaxIdx] = useState(args.maxIndex ?? 6);

    return (
      <div className="p-4 bg-white rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4 text-slate-900">
          Kilometers Driven
        </h3>
        <RangeSlider
          {...args}
          minIndex={minIdx}
          maxIndex={maxIdx}
          onChange={(min, max) => {
            setMinIdx(min);
            setMaxIdx(max);
          }}
        />
        <div className="mt-4 text-sm text-slate-600">
          Selected: {args.items[minIdx].label} - {args.items[maxIdx].label}
        </div>
      </div>
    );
  },
};

/**
 * Disabled state
 */
export const Disabled: Story = {
  args: {
    items: priceRangeItems.slice(0, 8),
    minIndex: 1,
    maxIndex: 5,
    disabled: true,
    rowHeight: 22,
    showMarkers: true,
  },
  render: (args) => (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4 text-slate-900">
        Disabled Slider
      </h3>
      <RangeSlider {...args} />
      <div className="mt-4 text-sm text-slate-400">
        This slider is disabled and cannot be interacted with.
      </div>
    </div>
  ),
};

/**
 * Without markers
 */
export const WithoutMarkers: Story = {
  args: {
    items: priceRangeItems.slice(0, 10),
    minIndex: 2,
    maxIndex: 7,
    rowHeight: 22,
    showMarkers: false,
  },
  render: (args) => {
    const [minIdx, setMinIdx] = useState(args.minIndex ?? 2);
    const [maxIdx, setMaxIdx] = useState(args.maxIndex ?? 7);

    return (
      <div className="p-4 bg-white rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4 text-slate-900">
          Without Track Markers
        </h3>
        <RangeSlider
          {...args}
          minIndex={minIdx}
          maxIndex={maxIdx}
          onChange={(min, max) => {
            setMinIdx(min);
            setMaxIdx(max);
          }}
        />
      </div>
    );
  },
};

/**
 * Custom row height
 */
export const CustomRowHeight: Story = {
  args: {
    items: yearRangeItems.slice(0, 6),
    minIndex: 1,
    maxIndex: 4,
    rowHeight: 32,
    showMarkers: true,
  },
  render: (args) => {
    const [minIdx, setMinIdx] = useState(args.minIndex ?? 1);
    const [maxIdx, setMaxIdx] = useState(args.maxIndex ?? 4);

    return (
      <div className="p-4 bg-white rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4 text-slate-900">
          Larger Row Height (32px)
        </h3>
        <RangeSlider
          {...args}
          minIndex={minIdx}
          maxIndex={maxIdx}
          onChange={(min, max) => {
            setMinIdx(min);
            setMaxIdx(max);
          }}
        />
      </div>
    );
  },
};

/**
 * With callbacks
 */
export const WithCallbacks: Story = {
  args: {
    items: priceRangeItems.slice(0, 8),
    minIndex: 1,
    maxIndex: 5,
    rowHeight: 22,
    showMarkers: true,
  },
  render: (args) => {
    const [minIdx, setMinIdx] = useState(args.minIndex ?? 1);
    const [maxIdx, setMaxIdx] = useState(args.maxIndex ?? 5);
    const [isDragging, setIsDragging] = useState(false);

    return (
      <div className="p-4 bg-white rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4 text-slate-900">
          With Drag Callbacks
        </h3>
        <RangeSlider
          {...args}
          minIndex={minIdx}
          maxIndex={maxIdx}
          onChange={(min, max) => {
            setMinIdx(min);
            setMaxIdx(max);
          }}
          onDragStart={() => {
            setIsDragging(true);
            console.log("Drag started");
          }}
          onDragEnd={() => {
            setIsDragging(false);
            console.log("Drag ended");
          }}
        />
        <div className="mt-4 text-sm">
          <span
            className={`inline-block px-2 py-1 rounded ${isDragging ? "bg-brand-blue-100 text-brand-blue-600" : "bg-slate-100 text-slate-600"}`}
          >
            {isDragging ? "Dragging..." : "Not dragging"}
          </span>
        </div>
      </div>
    );
  },
};

/**
 * Compact view with fewer items
 */
export const CompactView: Story = {
  args: {
    items: [
      { id: "low", label: "Low", value: 1 },
      { id: "medium", label: "Medium", value: 2 },
      { id: "high", label: "High", value: 3 },
      { id: "very-high", label: "Very High", value: 4 },
    ],
    minIndex: 0,
    maxIndex: 3,
    rowHeight: 28,
    showMarkers: true,
  },
  render: (args) => {
    const [minIdx, setMinIdx] = useState(args.minIndex ?? 0);
    const [maxIdx, setMaxIdx] = useState(args.maxIndex ?? 3);

    return (
      <div className="p-4 bg-white rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4 text-slate-900">
          Priority Level
        </h3>
        <RangeSlider
          {...args}
          minIndex={minIdx}
          maxIndex={maxIdx}
          onChange={(min, max) => {
            setMinIdx(min);
            setMaxIdx(max);
          }}
        />
        <div className="mt-4 text-sm text-slate-600">
          Selected: {args.items[minIdx].label} - {args.items[maxIdx].label}
        </div>
      </div>
    );
  },
};
