import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import AppliedFiltersBar from "./index";
import type { SelectedFilter, AppliedFiltersBarRef } from "./types";

const meta: Meta<typeof AppliedFiltersBar> = {
  title: "Molecules/AppliedFiltersBar",
  component: AppliedFiltersBar,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    selectedFilters: {
      control: { type: "object" },
      description: "Array of selected filters to display",
    },
    clearAllCta: {
      control: { type: "object" },
      description: 'CTA configuration for the "Clear all" link',
    },
    viewMoreCta: {
      control: { type: "object" },
      description: 'CTA configuration for the "View more" link',
    },
    onClearAll: {
      action: "clearAll",
      description: 'Click handler for "Clear all" link',
    },
    onViewMore: {
      action: "viewMore",
      description: 'Click handler for "View more" link',
    },
    onSelectedFilterRemove: {
      action: "selectedFilterRemoved",
      description: "Click handler for removing a selected filter",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleSelectedFilters: SelectedFilter[] = [
  { id: "selected-1", label: "Maruti Suzuki" },
  { id: "selected-2", label: "Hyundai" },
  { id: "selected-3", label: "Under 5 Lakhs" },
  { id: "selected-4", label: "Petrol" },
  { id: "selected-5", label: "Manual" },
  { id: "selected-6", label: "2020-2024" },
  { id: "selected-7", label: "First Owner" },
  { id: "selected-8", label: "Sunroof" },
];

// Loading skeleton state
export const Loading: Story = {
  args: {
    isLoading: true,
  },
};

// Default state
export const Default: Story = {
  args: {
    selectedFilters: sampleSelectedFilters,
    clearAllCta: {
      text: "Clear all",
    },
    viewMoreCta: {
      text: "View 4 more",
    },
  },
};

// With few filters
export const FewFilters: Story = {
  args: {
    selectedFilters: sampleSelectedFilters.slice(0, 3),
    clearAllCta: {
      text: "Clear all",
    },
  },
};

// Without view more link
export const WithoutViewMore: Story = {
  args: {
    selectedFilters: sampleSelectedFilters.slice(0, 4),
    clearAllCta: {
      text: "Clear all",
    },
  },
};

// With default cross icon
export const WithDefaultIcon: Story = {
  args: {
    selectedFilters: sampleSelectedFilters,
    clearAllCta: {
      text: "Clear all",
      // trailingIcon defaults to "cross-large-filled" if not provided
    },
    viewMoreCta: {
      text: "View 4 more",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "The Clear all link automatically includes a cross icon (cross-large-filled) by default.",
      },
    },
  },
};

// Custom text and icons
export const CustomCTA: Story = {
  args: {
    selectedFilters: sampleSelectedFilters,
    clearAllCta: {
      text: "Reset Filters",
      leadingIcon: "refresh",
      trailingIcon: "cross-circle", // Override default cross icon
    },
    viewMoreCta: {
      text: "Show All Filters",
      trailingIcon: "arrow-right",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "You can customize the CTA with custom text and icons using leadingIcon and trailingIcon properties.",
      },
    },
  },
};

// Interactive example
export const Interactive: Story = {
  render: () => {
    const [selectedFilters, setSelectedFilters] = React.useState<
      SelectedFilter[]
    >(sampleSelectedFilters);

    const handleClearAll = () => {
      setSelectedFilters([]);
    };

    const handleSelectedFilterRemove = (
      _event: React.MouseEvent<HTMLButtonElement>,
      filter: SelectedFilter,
    ) => {
      setSelectedFilters(selectedFilters.filter((f) => f.id !== filter.id));
    };

    const handleViewMore = () => {
      alert("View more clicked!");
    };

    const handleReset = () => {
      setSelectedFilters(sampleSelectedFilters);
    };

    return (
      <div>
        <div style={{ padding: "1rem", background: "#f5f5f5" }}>
          <button
            onClick={handleReset}
            style={{
              padding: "0.5rem 1rem",
              background: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "0.25rem",
              cursor: "pointer",
            }}
          >
            Reset Filters
          </button>
          <span style={{ marginLeft: "1rem", color: "#6b7280" }}>
            {selectedFilters.length} filters selected
          </span>
        </div>
        <AppliedFiltersBar
          selectedFilters={selectedFilters}
          clearAllCta={{ text: "Clear all" }}
          viewMoreCta={
            selectedFilters.length > 4
              ? { text: `View ${selectedFilters.length - 4} more` }
              : undefined
          }
          onClearAll={handleClearAll}
          onViewMore={handleViewMore}
          onSelectedFilterRemove={handleSelectedFilterRemove}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example where you can click filters to remove them.",
      },
    },
  },
};

// Programmatic scroll control
export const ProgrammaticScrollControl: Story = {
  render: () => {
    const [appliedFiltersRef, setAppliedFiltersRef] =
      React.useState<AppliedFiltersBarRef | null>(null);

    return (
      <div style={{ padding: "1rem" }}>
        <div
          style={{
            display: "flex",
            gap: "0.5rem",
            marginBottom: "1rem",
            padding: "1rem",
            background: "#f0fdf4",
            borderRadius: "0.5rem",
            border: "1px solid #86efac",
          }}
        >
          <span
            style={{ fontSize: "0.875rem", color: "#166534", fontWeight: 600 }}
          >
            🎮 Scroll Control:
          </span>
          <button
            onClick={() => appliedFiltersRef?.scrollToStart()}
            style={{
              padding: "0.25rem 0.75rem",
              background: "#22c55e",
              color: "white",
              border: "none",
              borderRadius: "0.25rem",
              fontWeight: 600,
              fontSize: "0.75rem",
              cursor: "pointer",
            }}
          >
            Scroll to Start
          </button>
        </div>

        <p
          style={{
            padding: "0.75rem",
            background: "#e0e7ff",
            borderRadius: "0.5rem",
            marginBottom: "1rem",
            fontSize: "0.875rem",
            color: "#4338ca",
          }}
        >
          <strong>📌 Instructions:</strong> Scroll the filters horizontally,
          then use the green button to scroll back to start.
        </p>

        <AppliedFiltersBar
          selectedFilters={sampleSelectedFilters}
          clearAllCta={{ text: "Clear all" }}
          viewMoreCta={{ text: "View 4 more" }}
          expose={setAppliedFiltersRef}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates programmatic scroll control using the `expose` prop.",
      },
    },
  },
};

// Empty state (renders nothing)
export const EmptyState: Story = {
  args: {
    selectedFilters: [],
    clearAllCta: { text: "Clear all" },
  },
  parameters: {
    docs: {
      description: {
        story:
          "When no filters are selected, the component renders nothing (returns null).",
      },
    },
  },
};
