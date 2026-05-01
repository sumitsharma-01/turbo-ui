import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import FiltersBar from "./index";
import type { FilterItem, FiltersBarRef } from "./types";

const meta: Meta<typeof FiltersBar> = {
  title: "Molecules/FiltersBar",
  component: FiltersBar,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    filters: {
      control: { type: "object" },
      description: "Array of filter items to display",
    },
    onFilterClick: {
      action: "filterClicked",
      description: "Click handler for filter items",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample filter data matching the Figma design
const sampleFilters: FilterItem[] = [
  {
    id: "filters",
    type: "dropdown",
    label: "Filters",
    icon: "square-grid-circle-filled",
    showIconBg: true,
    selected: false,
  },
  {
    id: "sort-by",
    type: "dropdown",
    label: "Sort by",
    icon: "bars-three-filled",
    showIconBg: true,
    selected: false,
  },
  {
    id: "near-me",
    type: "chip",
    label: "Near me",
    icon: "gps-filled",
    showIconBg: true,
    selected: false,
  },
  {
    id: "car-category",
    type: "dropdown",
    label: "Car category",
    showIconBg: false,
    selected: false,
  },
  {
    id: "make-model",
    type: "dropdown",
    label: "Make and model",
    showIconBg: false,
    selected: false,
  },
  {
    id: "model-year",
    type: "dropdown",
    label: "Model year",
    showIconBg: false,
    selected: false,
  },
  {
    id: "return-assurance",
    type: "dropdown",
    label: "Return assurance",
    showIconBg: false,
    selected: false,
  },
  {
    id: "kms-driven",
    type: "dropdown",
    label: "KMs driven",
    showIconBg: false,
    selected: false,
  },
  {
    id: "fuel",
    type: "dropdown",
    label: "Fuel",
    showIconBg: false,
    selected: false,
  },
  {
    id: "body-type",
    type: "dropdown",
    label: "Body type",
    showIconBg: false,
    selected: false,
  },
  {
    id: "transmission",
    type: "dropdown",
    label: "Transmission",
    showIconBg: false,
    selected: false,
  },
  {
    id: "color",
    type: "dropdown",
    label: "Color",
    showIconBg: false,
    selected: false,
  },
  {
    id: "features",
    type: "dropdown",
    label: "Features",
    showIconBg: false,
    selected: false,
  },
  {
    id: "seats",
    type: "dropdown",
    label: "Seats",
    showIconBg: false,
    selected: false,
  },
  {
    id: "owners",
    type: "dropdown",
    label: "Owners",
    showIconBg: false,
    selected: false,
  },
  {
    id: "rto",
    type: "dropdown",
    label: "RTO",
    showIconBg: false,
    selected: false,
  },
  {
    id: "safety",
    type: "dropdown",
    label: "Safety",
    showIconBg: false,
    selected: false,
  },
  {
    id: "cars24-hub",
    type: "dropdown",
    label: "CARS24 HUB",
    showIconBg: false,
    selected: false,
  },
  {
    id: "discount",
    type: "dropdown",
    label: "Discount",
    showIconBg: false,
    selected: false,
  },
];

// Loading skeleton state
export const Loading: Story = {
  args: {
    isLoading: true,
  },
};

// Default FiltersBar
export const Default: Story = {
  args: {
    filters: sampleFilters,
  },
};

// Minimal FiltersBar
export const Minimal: Story = {
  args: {
    filters: [
      {
        id: "filters",
        type: "dropdown",
        label: "Filters",
        icon: "square-grid-circle-filled",
        showIconBg: true,
      },
      {
        id: "sort-by",
        type: "dropdown",
        label: "Sort by",
        icon: "bars-three-filled",
        showIconBg: true,
      },
      {
        id: "near-me",
        type: "chip",
        label: "Near me",
        icon: "gps-filled",
        showIconBg: true,
      },
    ],
  },
};

// Interactive example
export const Interactive: Story = {
  render: () => {
    const [filters, setFilters] = React.useState<FilterItem[]>(sampleFilters);

    const handleFilterClick = (
      _event: React.MouseEvent<HTMLButtonElement>,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      filterCategory: Record<string, any>,
    ) => {
      const filter = filterCategory as FilterItem;
      if (filter) {
        setFilters(
          filters.map((f) =>
            f.id === filter.id ? { ...f, selected: !f.selected } : f,
          ),
        );
      }
    };

    return (
      <div>
        <FiltersBar filters={filters} onFilterClick={handleFilterClick} />
        <div
          style={{ padding: "1rem", fontSize: "0.875rem", color: "#6b7280" }}
        >
          Selected:{" "}
          {filters
            .filter((f) => f.selected)
            .map((f) => f.label)
            .join(", ") || "None"}
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example where clicking filters toggles their selected state.",
      },
    },
  },
};

// Sticky header demonstration
export const StickyHeader: Story = {
  render: () => {
    const [isSticky, setIsSticky] = React.useState(false);
    const stickyRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
      const stickyElement = stickyRef.current;
      if (!stickyElement) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          setIsSticky(!entry.isIntersecting);
        },
        {
          threshold: [1],
          rootMargin: "-30px 0px 0px 0px",
        },
      );

      observer.observe(stickyElement);

      return () => observer.disconnect();
    }, []);

    return (
      <div style={{ minHeight: "300vh", background: "#f5f5f5" }}>
        {/* Status indicator */}
        <div
          style={{
            position: "fixed",
            bottom: "1rem",
            right: "1rem",
            zIndex: 1000,
            padding: "0.75rem 1rem",
            borderRadius: "0.5rem",
            background: isSticky ? "#059669" : "#6b7280",
            color: "white",
            fontWeight: 600,
            fontSize: "0.875rem",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transition: "background 0.2s",
          }}
        >
          Sticky: {isSticky ? "Yes ✓" : "No"}
        </div>

        {/* Header */}
        <div
          style={{
            padding: "1.5rem",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
          }}
        >
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700, margin: 0 }}>
            Used Cars in Delhi
          </h1>
          <p style={{ margin: "0.5rem 0 0", opacity: 0.9 }}>
            2,450 cars available
          </p>
        </div>

        {/* Sentinel */}
        <div ref={stickyRef} style={{ height: "1px" }} />

        {/* Sticky FiltersBar */}
        <div
          style={{
            position: "sticky",
            top: 0,
            zIndex: 100,
            background: "white",
            boxShadow: isSticky ? "0 4px 12px rgba(0,0,0,0.1)" : "none",
            transition: "box-shadow 0.2s",
          }}
        >
          <FiltersBar filters={sampleFilters} />
        </div>

        {/* Content */}
        <div style={{ padding: "1rem" }}>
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
            <strong>📌 Scroll down</strong> to see the sticky header effect.
          </p>

          {Array.from({ length: 20 }).map((_, index) => (
            <div
              key={index}
              style={{
                background: "white",
                borderRadius: "0.75rem",
                padding: "1rem",
                marginBottom: "1rem",
                boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              }}
            >
              <div
                style={{ display: "flex", gap: "1rem", alignItems: "center" }}
              >
                <div
                  style={{
                    width: "120px",
                    height: "80px",
                    background: "#e5e7eb",
                    borderRadius: "0.5rem",
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: "1rem",
                      color: "#1f2937",
                    }}
                  >
                    Car Listing {index + 1}
                  </div>
                  <div
                    style={{
                      fontSize: "0.875rem",
                      color: "#6b7280",
                      marginTop: "0.25rem",
                    }}
                  >
                    2022 • 25,000 km • Petrol • Automatic
                  </div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "1.125rem",
                      color: "#059669",
                      marginTop: "0.5rem",
                    }}
                  >
                    ₹{(8 + index * 0.5).toFixed(2)} Lakh
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Demonstrates sticky behavior. The parent controls the sticky positioning and shadow.",
      },
    },
  },
};

// Programmatic scroll control
export const ProgrammaticScrollControl: Story = {
  render: () => {
    const [filtersBarRef, setFiltersBarRef] =
      React.useState<FiltersBarRef | null>(null);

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
            onClick={() => filtersBarRef?.scrollToStart()}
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
            Scroll FiltersBar to Start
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

        <FiltersBar filters={sampleFilters} expose={setFiltersBarRef} />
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
