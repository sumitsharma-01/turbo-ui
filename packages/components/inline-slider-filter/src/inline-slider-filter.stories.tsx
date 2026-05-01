/* istanbul ignore file */
import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import InlineSliderFilter from "./index";

// Mode constants (avoid importing from @/utils/mode in stories to prevent type errors)
const Modes = {
  Light: "light" as const,
  Dark: "dark" as const,
};

const meta = {
  title: "Components/InlineSliderFilter",
  component: InlineSliderFilter,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    mode: {
      control: "select",
      options: [Modes.Light, Modes.Dark],
      description: "Mode for theming (light/dark)",
    },
    facetType: {
      control: "select",
      options: ["single", "multiple"],
      description:
        "Facet type: 'multiple' for horizontal chips, 'single' for vertical card slider",
    },
    onFilterClick: {
      action: "filter-clicked",
      description: "Callback when a filter item is clicked",
    },
    onButtonClick: {
      action: "button-clicked",
      description: "Callback when the button is clicked",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-[360px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof InlineSliderFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

// Helper function to create filter items
const createFilterItems = (count: number, firstSelected = false) =>
  Array.from({ length: count }, (_, i) => ({
    id: `${i + 1}`,
    label: "T1 H6 med",
    caption: "(Cap)",
    icon: "car-filled",
    selected: i === 0 && firstSelected,
  }));

// Helper function to create filter rows
const createFilterRows = (
  rowCount: number,
  itemsPerRow = 8,
  firstItemSelected = false,
) =>
  Array.from({ length: rowCount }, (_, i) => ({
    id: `row-${i + 1}`,
    label: "Label",
    items: createFilterItems(itemsPerRow, i === 0 && firstItemSelected),
  }));

const defaultFilterRows = createFilterRows(3, 8, true);

const defaultWidgetHeader = {
  title: "This is a title (H3) - 17px",
  tag: "New",
  subTitle: "This is a title (H3) - 17px",
  description: "Description of (H4) 15px",
  cta: {
    text: "View all",
    redirection: {
      action: "DEEP_LINK" as const,
      data: {},
    },
  },
};

const defaultButton = {
  text: "Primary Button",
  variant: "primary" as const,
  size: "medium" as const,
  leadingIcon: "home-round-door-filled",
  trailingIcon: "home-round-door-filled",
};

export const Default: Story = {
  args: {
    filterRows: defaultFilterRows,
    widgetHeader: defaultWidgetHeader,
    button: defaultButton,
    mode: Modes.Light,
  },
};

export const WithoutHeader: Story = {
  args: {
    filterRows: defaultFilterRows,
    button: {
      text: "Primary Button",
      variant: "primary",
      size: "medium",
    },
    mode: Modes.Light,
  },
};

export const WithoutButton: Story = {
  args: {
    filterRows: defaultFilterRows,
    widgetHeader: {
      title: "This is a title (H3) - 17px",
      tag: "New",
      cta: {
        text: "View all",
        redirection: {
          action: "DEEP_LINK" as const,
          data: {},
        },
      },
    },
    mode: Modes.Light,
  },
};

export const MinimalConfiguration: Story = {
  args: {
    filterRows: [
      {
        id: "row-1",
        label: "Budget",
        items: [
          { id: "1", label: "Under 5L", selected: true },
          { id: "2", label: "5L - 10L" },
          { id: "3", label: "10L - 15L" },
          { id: "4", label: "15L - 20L" },
          { id: "5", label: "Above 20L" },
        ],
      },
      {
        id: "row-2",
        label: "Body Type",
        items: [
          { id: "1", label: "Sedan", icon: "car-filled" },
          { id: "2", label: "SUV", icon: "car-filled" },
          { id: "3", label: "Hatchback", icon: "car-filled" },
          { id: "4", label: "MUV", icon: "car-filled" },
        ],
      },
    ],
    mode: Modes.Light,
  },
};

export const DarkMode: Story = {
  args: {
    filterRows: defaultFilterRows,
    widgetHeader: defaultWidgetHeader,
    button: {
      text: "Primary Button",
      variant: "primary",
      size: "medium",
    },
    mode: Modes.Dark,
  },
  parameters: {
    backgrounds: {
      default: "dark",
    },
  },
};

export const CustomBackgroundColor: Story = {
  args: {
    filterRows: defaultFilterRows,
    widgetHeader: {
      title: "Custom Background",
      tag: "New",
      description: "Dark mode with custom background color",
      cta: {
        text: "View all",
        redirection: {
          action: "DEEP_LINK",
          data: {},
        },
      },
    },
    button: {
      text: "Apply Filters",
      variant: "primary",
      size: "medium",
    },
    mode: Modes.Dark,
    backgroundColor: "#1e3a5f",
  },
  parameters: {
    backgrounds: {
      default: "dark",
    },
  },
};

export const SingleRow: Story = {
  args: {
    filterRows: [
      {
        id: "row-1",
        label: "Fuel Type",
        items: [
          { id: "1", label: "Petrol", selected: true },
          { id: "2", label: "Diesel" },
          { id: "3", label: "CNG" },
          { id: "4", label: "Electric" },
          { id: "5", label: "Hybrid" },
        ],
      },
    ],
    widgetHeader: {
      title: "Filter Cars",
      cta: {
        text: "Clear all",
        redirection: {
          action: "DEEP_LINK",
          data: {},
        },
      },
    },
    button: {
      text: "Apply Filters",
      variant: "primary",
      size: "medium",
    },
    mode: Modes.Light,
  },
};

// Single Facet Type Stories (Vertical Card Slider View)

// Helper function to create filter items with icons for single facet view
const createSingleFacetFilterItems = (count: number, firstSelected = false) =>
  Array.from({ length: count }, (_, i) => ({
    id: `${i + 1}`,
    label: "Chip label...",
    caption: "(Cap)",
    icon: "car-filled",
    selected: i === 0 && firstSelected,
  }));

export const SingleFacetType: Story = {
  args: {
    filterRows: [
      {
        id: "row-1",
        label: "Make & Model",
        items: createSingleFacetFilterItems(8, true),
        filterCategory: {
          key: "MAKE_MODEL",
          facet: "Make & Model",
        },
      },
    ],
    widgetHeader: {
      title: "This is a title (H3) - 17px",
      tag: "New",
      subTitle: "This is a title (H4) - 17px",
      description: "Description of (H4) 15px",
      cta: {
        text: "View all",
        redirection: {
          action: "DEEP_LINK" as const,
          data: {},
        },
      },
    },
    button: {
      text: "Primary Button",
      variant: "primary",
      size: "medium",
      leadingIcon: "home-round-door-filled",
      trailingIcon: "home-round-door-filled",
    },
    facetType: "single",
    mode: Modes.Light,
  },
};

export const SingleFacetTypeDarkMode: Story = {
  args: {
    filterRows: [
      {
        id: "row-1",
        label: "Make & Model",
        items: createSingleFacetFilterItems(8, true),
        filterCategory: {
          key: "MAKE_MODEL",
          facet: "Make & Model",
        },
      },
    ],
    widgetHeader: {
      title: "This is a title (H3) - 17px",
      tag: "New",
      subTitle: "This is a title (H4) - 17px",
      description: "Description of (H4) 15px",
      cta: {
        text: "View all",
        redirection: {
          action: "DEEP_LINK" as const,
          data: {},
        },
      },
    },
    button: {
      text: "Primary Button",
      variant: "primary",
      size: "medium",
    },
    facetType: "single",
    mode: Modes.Dark,
  },
  parameters: {
    backgrounds: {
      default: "dark",
    },
  },
};

export const SingleFacetTypeWithRealData: Story = {
  args: {
    filterRows: [
      {
        id: "row-1",
        label: "Make",
        items: [
          { id: "1", label: "Maruti", caption: "(245)", icon: "car-filled" },
          { id: "2", label: "Hyundai", caption: "(189)", icon: "car-filled" },
          { id: "3", label: "Tata", caption: "(156)", icon: "car-filled" },
          { id: "4", label: "Honda", caption: "(98)", icon: "car-filled" },
          { id: "5", label: "Toyota", caption: "(76)", icon: "car-filled" },
          { id: "6", label: "Mahindra", caption: "(64)", icon: "car-filled" },
        ],
        filterCategory: {
          key: "MAKE_MODEL",
          facet: "Make & Model",
        },
      },
    ],
    widgetHeader: {
      title: "Inline listing filter",
      cta: {
        text: "View all",
        redirection: {
          action: "DEEP_LINK" as const,
          data: {},
        },
      },
    },
    button: {
      text: "All filters",
      variant: "primary",
      size: "medium",
    },
    facetType: "single",
    mode: Modes.Light,
  },
};

export const SingleFacetTypeCustomSliderConfig: Story = {
  args: {
    filterRows: [
      {
        id: "row-1",
        label: "Body Type",
        items: [
          { id: "1", label: "Sedan", caption: "(120)", icon: "car-filled" },
          { id: "2", label: "SUV", caption: "(245)", icon: "car-filled" },
          { id: "3", label: "Hatchback", caption: "(189)", icon: "car-filled" },
          { id: "4", label: "MUV", caption: "(56)", icon: "car-filled" },
          { id: "5", label: "Coupe", caption: "(23)", icon: "car-filled" },
        ],
        filterCategory: {
          key: "BODY_TYPE",
          facet: "Body Type",
        },
      },
    ],
    widgetHeader: {
      title: "Select Body Type",
    },
    facetType: "single",
    sliderConfiguration: {
      cardsPerView: 4,
      gap: "0.75rem",
      edgeGap: "1rem",
    },
    mode: Modes.Light,
  },
};

export const SingleFacetTypeWithoutHeader: Story = {
  args: {
    filterRows: [
      {
        id: "row-1",
        label: "Fuel Type",
        items: [
          { id: "1", label: "Petrol", caption: "(450)", icon: "car-filled" },
          { id: "2", label: "Diesel", caption: "(320)", icon: "car-filled" },
          { id: "3", label: "CNG", caption: "(89)", icon: "car-filled" },
          { id: "4", label: "Electric", caption: "(45)", icon: "car-filled" },
          { id: "5", label: "Hybrid", caption: "(12)", icon: "car-filled" },
        ],
        filterCategory: {
          key: "FUEL_TYPE",
          facet: "Fuel Type",
        },
      },
    ],
    button: {
      text: "Apply Filters",
      variant: "primary",
      size: "medium",
    },
    facetType: "single",
    mode: Modes.Light,
  },
};

// Interactive Story with Dynamic Counts and Disabled States
export const Interactive: Story = {
  args: {
    filterRows: [
      {
        id: "row-1",
        label: "Budget",
        items: [
          { id: "1", label: "Under 5L", caption: "(245)" },
          { id: "2", label: "5L - 10L", caption: "(320)" },
          { id: "3", label: "10L - 15L", caption: "(156)" },
          { id: "4", label: "15L - 20L", caption: "(89)" },
          { id: "5", label: "Above 20L", caption: "(40)" },
        ],
        filterCategory: { key: "BUDGET", facet: "Budget" },
      },
      {
        id: "row-2",
        label: "Body Type",
        items: [
          { id: "1", label: "Sedan", icon: "car-filled", caption: "(280)" },
          { id: "2", label: "SUV", icon: "car-filled", caption: "(350)" },
          {
            id: "3",
            label: "Hatchback",
            icon: "car-filled",
            caption: "(150)",
          },
          { id: "4", label: "MUV", icon: "car-filled", caption: "(70)" },
          {
            id: "5",
            label: "Coupe",
            icon: "car-filled",
            caption: "(0)",
            disabled: true,
          },
        ],
        filterCategory: { key: "BODY_TYPE", facet: "Body Type" },
      },
      {
        id: "row-3",
        label: "Fuel Type",
        items: [
          { id: "1", label: "Petrol", caption: "(450)" },
          { id: "2", label: "Diesel", caption: "(320)" },
          { id: "3", label: "CNG", caption: "(65)" },
          { id: "4", label: "Electric", caption: "(15)" },
          { id: "5", label: "Hybrid", caption: "(0)", disabled: true },
        ],
        filterCategory: { key: "FUEL_TYPE", facet: "Fuel Type" },
      },
      {
        id: "row-4",
        label: "Transmission",
        items: [
          { id: "1", label: "Manual", caption: "(520)" },
          { id: "2", label: "Automatic", caption: "(330)" },
        ],
        filterCategory: { key: "TRANSMISSION", facet: "Transmission" },
      },
    ],
    widgetHeader: {
      title: "Find Your Perfect Car",
      description: "Click filters to see real-time updates",
      cta: {
        text: "View all cars",
        redirection: {
          action: "DEEP_LINK",
          data: {},
        },
      },
    },
    button: {
      text: "Apply Filters",
      variant: "primary",
      size: "medium",
      trailingIcon: "arrow-right",
    },
    mode: Modes.Light,
    facetType: "multiple",
  },
  render: (args) => {
    const [selectedFilters, setSelectedFilters] = React.useState<Set<string>>(
      new Set(["BUDGET-1", "BODY_TYPE-2"]),
    );

    // Simulated car inventory counts based on filter combinations
    const [carCounts, setCarCounts] = React.useState({
      total: 850,
      budget: { "1": 245, "2": 320, "3": 156, "4": 89, "5": 40 },
      bodyType: { "1": 280, "2": 350, "3": 150, "4": 70, "5": 0 },
      fuelType: { "1": 450, "2": 320, "3": 65, "4": 15, "5": 0 },
      transmission: { "1": 520, "2": 330 },
    });

    // Recalculate counts based on selections
    React.useEffect(() => {
      const hasBodyTypeSUV = selectedFilters.has("BODY_TYPE-2");
      const hasBudgetUnder5L = selectedFilters.has("BUDGET-1");
      const hasFuelElectric = selectedFilters.has("FUEL_TYPE-4");

      let newTotal = 850;
      if (hasBodyTypeSUV) newTotal = 350;
      if (hasBudgetUnder5L) newTotal = Math.min(newTotal, 245);
      if (hasFuelElectric) newTotal = 15;

      setCarCounts({
        total: newTotal,
        budget: {
          "1": hasBodyTypeSUV ? 120 : 245,
          "2": hasBodyTypeSUV ? 180 : 320,
          "3": hasBodyTypeSUV ? 50 : 156,
          "4": hasBodyTypeSUV ? 0 : 89,
          "5": 40,
        },
        bodyType: {
          "1": hasBudgetUnder5L ? 100 : 280,
          "2": hasBudgetUnder5L ? 120 : 350,
          "3": hasBudgetUnder5L ? 25 : 150,
          "4": 70,
          "5": 0, // Always disabled
        },
        fuelType: {
          "1": newTotal > 100 ? 450 : 50,
          "2": newTotal > 100 ? 320 : 30,
          "3": 65,
          "4": 15,
          "5": 0, // Always disabled
        },
        transmission: {
          "1": newTotal > 100 ? 520 : 200,
          "2": newTotal > 100 ? 330 : 150,
        },
      });
    }, [selectedFilters]);

    // Update filter rows with dynamic counts and disabled states
    const dynamicFilterRows = args.filterRows.map((row) => ({
      ...row,
      items: row.items.map((item) => {
        const categoryKey = row.filterCategory?.key;
        let count = 0;
        let disabled = false;

        if (categoryKey === "BUDGET") {
          count = carCounts.budget[item.id as keyof typeof carCounts.budget];
          disabled = count === 0;
        } else if (categoryKey === "BODY_TYPE") {
          count =
            carCounts.bodyType[item.id as keyof typeof carCounts.bodyType];
          disabled = count === 0;
        } else if (categoryKey === "FUEL_TYPE") {
          count =
            carCounts.fuelType[item.id as keyof typeof carCounts.fuelType];
          disabled = count === 0;
        } else if (categoryKey === "TRANSMISSION") {
          count =
            carCounts.transmission[
              item.id as keyof typeof carCounts.transmission
            ];
          disabled = count === 0;
        }

        return {
          ...item,
          caption: `(${count})`,
          disabled,
        };
      }),
    }));

    const handleFilterClick = (
      item: { id: string; label: string },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      filterCategory?: Record<string, any>,
      selected?: boolean,
    ) => {
      const filterId = `${filterCategory?.key}-${item.id}`;
      setSelectedFilters((prev) => {
        const newSet = new Set(prev);
        if (selected) {
          newSet.add(filterId);
        } else {
          newSet.delete(filterId);
        }
        return newSet;
      });
    };

    const isOptionSelected = (
      item: { id: string; label: string },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      filterCategory?: Record<string, any>,
    ) => {
      const filterId = `${filterCategory?.key}-${item.id}`;
      return selectedFilters.has(filterId);
    };

    const handleClearAll = () => {
      setSelectedFilters(new Set());
    };

    const handleApplyFilters = () => {
      const selectedList = Array.from(selectedFilters)
        .map((id) => {
          const [category, itemId] = id.split("-");
          const row = dynamicFilterRows.find(
            (r) => r.filterCategory?.key === category,
          );
          const item = row?.items.find((i) => i.id === itemId);
          return item ? `${row?.label}: ${item.label}` : id;
        })
        .join("\n");

      alert(
        `Showing ${carCounts.total} cars with filters:\n\n${selectedList || "No filters selected"}`,
      );
    };

    return (
      <div>
        <div
          style={{
            padding: "1rem",
            background: "#f0f9ff",
            marginBottom: "1rem",
            borderRadius: "0.5rem",
            border: "1px solid #bae6fd",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "0.5rem",
            }}
          >
            <div>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: "1.25rem",
                  color: "#0369a1",
                }}
              >
                {carCounts.total} Cars Available
              </div>
              <div
                style={{
                  fontSize: "0.875rem",
                  color: "#075985",
                  marginTop: "0.25rem",
                }}
              >
                {selectedFilters.size} filter(s) applied
              </div>
            </div>
            <button
              onClick={handleClearAll}
              disabled={selectedFilters.size === 0}
              style={{
                padding: "0.5rem 1rem",
                background: selectedFilters.size === 0 ? "#d1d5db" : "#ef4444",
                color: "white",
                border: "none",
                borderRadius: "0.25rem",
                cursor: selectedFilters.size === 0 ? "not-allowed" : "pointer",
                fontWeight: 600,
                fontSize: "0.875rem",
              }}
            >
              Clear All
            </button>
          </div>
          <div
            style={{
              padding: "0.75rem",
              background: "white",
              borderRadius: "0.375rem",
              fontSize: "0.75rem",
              color: "#64748b",
            }}
          >
            💡 <strong>Tip:</strong> Try selecting "SUV" or "Under 5L" to see
            counts update dynamically. Some options become disabled when no cars
            match!
          </div>
        </div>

        <InlineSliderFilter
          {...args}
          filterRows={dynamicFilterRows}
          button={{
            ...args.button,
            text:
              selectedFilters.size > 0
                ? `Show ${carCounts.total} Cars`
                : args.button?.text || "Apply Filters",
          }}
          onFilterClick={handleFilterClick}
          isOptionSelected={isOptionSelected}
          onButtonClick={handleApplyFilters}
          disabledButton={carCounts.total === 0}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Comprehensive interactive example demonstrating:\n" +
          "- Dynamic count updates based on filter selections\n" +
          "- Automatic disabled states when no cars match\n" +
          "- Real-time total car count calculation\n" +
          "- Button state changes based on available results\n" +
          "- Clear all functionality with disabled state\n" +
          "- Works with Storybook controls!",
      },
    },
  },
};

// Loading State - Multiple Facet
export const LoadingState: Story = {
  args: {
    filterRows: [
      {
        id: "model",
        label: "Model",
        items: [
          {
            id: "baleno",
            label: "Baleno",
            caption: "(100)",
            selected: false,
            showIconBg: false,
          },
          {
            id: "city",
            label: "Honda City",
            caption: "(100)",
            selected: false,
            showIconBg: false,
          },
        ],
        filterCategory: { key: "model", value: "model" },
      },
      {
        id: "budget",
        label: "Budget",
        items: [
          {
            id: "under-3",
            label: "Under 3 Lakhs",
            caption: "(100)",
            selected: false,
            showIconBg: false,
          },
          {
            id: "under-5",
            label: "Under 5 Lakhs",
            caption: "(100)",
            selected: false,
            showIconBg: false,
          },
        ],
        filterCategory: { key: "budget", value: "budget" },
      },
      {
        id: "fuel",
        label: "Fuel type",
        items: [
          {
            id: "petrol",
            label: "Petrol",
            caption: "(100)",
            selected: false,
            showIconBg: false,
          },
          {
            id: "diesel",
            label: "Diesel",
            caption: "(100)",
            selected: false,
            showIconBg: false,
          },
        ],
        filterCategory: { key: "fuel", value: "fuel" },
      },
    ],
    widgetHeader: {
      title: "Filter",
      cta: {
        text: "All filters",
      },
    },
    button: {
      text: "Apply filter",
      size: "medium",
    },
    mode: Modes.Dark,
    facetType: "multiple",
    isLoading: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "InlineSliderFilter with loading overlay. When isLoading is true, a semi-transparent overlay with a white spinner appears over the filter content.",
      },
    },
  },
};

// Loading State - Light Mode
export const LoadingStateLight: Story = {
  args: {
    filterRows: [
      {
        id: "model",
        label: "Model",
        items: [
          {
            id: "baleno",
            label: "Baleno",
            caption: "(100)",
            selected: false,
            showIconBg: false,
          },
          {
            id: "city",
            label: "Honda City",
            caption: "(100)",
            selected: false,
            showIconBg: false,
          },
        ],
        filterCategory: { key: "model", value: "model" },
      },
    ],
    widgetHeader: {
      title: "Filter",
    },
    button: {
      text: "Apply filter",
    },
    mode: Modes.Light,
    facetType: "multiple",
    isLoading: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Loading state in light mode. Shows the spinner overlay with proper contrast on light backgrounds.",
      },
    },
  },
};
