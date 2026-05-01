import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import SearchInput from "./index";

const meta: Meta<typeof SearchInput> = {
  title: "Components/SearchInput",
  component: SearchInput,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    placeholder: {
      control: { type: "text" },
      description: "Placeholder text for the input",
    },
    value: {
      control: { type: "text" },
      description: "Current search value (controlled)",
    },
    onChange: {
      action: "onChange",
      description: "Handler for input value changes",
    },
    onSearchClick: {
      action: "onSearchClick",
      description: "Handler for search action (click or Enter key)",
    },
    theme: {
      control: { type: "select" },
      options: ["light", "dark"],
      description: "Visual theme variant",
    },
    size: {
      control: { type: "select" },
      options: ["small", "large"],
      description: "Size of the component - small (14px) or large (16px)",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the component is disabled",
    },
    error: {
      control: { type: "boolean" },
      description:
        "Error state — 1px solid Race flame/700 border on the input container",
    },
    name: {
      control: { type: "text" },
      description: "Input name attribute for form handling",
    },
    showIcon: {
      control: { type: "boolean" },
      description: "Whether to show the search icon",
    },
    leftIcon: {
      control: { type: "text" },
      description:
        "Icon class name for the left icon (used when showIcon is false)",
    },
    leftIconClick: {
      action: "leftIconClick",
      description: "Handler for left icon click",
    },
    rightIcon: {
      control: { type: "text" },
      description: "Icon class name for the right icon",
    },
    rightIconClick: {
      action: "rightIconClick",
      description: "Handler for right icon click",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Search for vehicles",
    theme: "light",
    onSearchClick: (value: string) => console.log("Search clicked:", value),
    onChange: (value: string) => console.log("Input changed:", value),
  },
  render: (args) => (
    <div className="w-[400px] p-4 bg-gray-50">
      <SearchInput {...args} />
    </div>
  ),
};

export const DarkTheme: Story = {
  args: {
    theme: "dark",
    placeholder: "Search for",
    onSearchClick: (value: string) => console.log("Search clicked:", value),
    onChange: (value: string) => console.log("Input changed:", value),
  },
  render: (args) => (
    <div className="w-[400px] p-4 bg-gray-900 rounded-lg">
      <SearchInput {...args} />
    </div>
  ),
};

export const Error: Story = {
  args: {
    placeholder: "Search for vehicles",
    theme: "light",
    error: true,
    onSearchClick: (value: string) => console.log("Search clicked:", value),
    onChange: (value: string) => console.log("Input changed:", value),
  },
  render: (args) => (
    <div className="w-[400px] p-4 bg-gray-50">
      <SearchInput {...args} />
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="space-y-6 w-[400px]">
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">
          Small (14px, font-weight 400)
        </h3>
        <SearchInput
          {...args}
          size="small"
          placeholder="Small search input"
          onSearchClick={(value) => console.log("Small search:", value)}
        />
      </div>
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">
          Large (16px, font-weight 400)
        </h3>
        <SearchInput
          {...args}
          size="large"
          placeholder="Large search input"
          onSearchClick={(value) => console.log("Large search:", value)}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Comparison of the two available sizes with their respective font sizes and weights.",
      },
    },
  },
};

export const SmallSize: Story = {
  args: {
    placeholder: "Search for",
    size: "small",
    theme: "light",
    showIcon: true,
  },
  render: (args) => (
    <div className="w-[400px] p-4 bg-gray-50">
      <SearchInput {...args} />
    </div>
  ),
};

export const LargeSize: Story = {
  args: {
    placeholder: "Search for",
    size: "large",
    theme: "light",
    showIcon: true,
  },
  render: (args) => (
    <div className="w-[400px] p-4 bg-gray-50">
      <SearchInput {...args} />
    </div>
  ),
};

export const WithoutIcon: Story = {
  args: {
    showIcon: false,
    placeholder: "Search without icon",
    onSearchClick: (value: string) => console.log("Search clicked:", value),
  },
  render: (args) => (
    <div className="w-[400px]">
      <SearchInput {...args} />
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    disabled: true,
    placeholder: "Disabled search",
    onSearchClick: (value: string) => console.log("Search clicked:", value),
  },
  render: (args) => (
    <div className="w-[400px]">
      <SearchInput {...args} />
    </div>
  ),
};

export const ControlledExample: Story = {
  render: () => {
    const [searchValue, setSearchValue] = React.useState("");
    const [searchHistory, setSearchHistory] = React.useState<string[]>([]);

    const handleSearch = (value: string) => {
      if (value.trim()) {
        setSearchHistory((prev) => [value, ...prev.slice(0, 4)]);
        setSearchValue("");
      }
    };

    return (
      <div className="w-[400px] space-y-4">
        <SearchInput
          value={searchValue}
          onChange={setSearchValue}
          onSearchClick={handleSearch}
          placeholder="Search for"
        />
        {searchHistory.length > 0 && (
          <div className="text-sm text-gray-600">
            <p className="font-medium mb-2">Recent searches:</p>
            <ul className="space-y-1">
              {searchHistory.map((item, index) => (
                <li key={index} className="px-2 py-1 bg-gray-100 rounded">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example showing controlled component usage with search history.",
      },
    },
  },
};

// CustomStyling story removed - className prop is no longer supported

export const WithLeftIcon: Story = {
  args: {
    placeholder: "Search",
    showIcon: false,
    leftIcon: "arrow-left-outline",
  },
  render: (args) => (
    <div className="w-[400px] p-4 bg-gray-50">
      <SearchInput {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Search input with a custom left icon (back arrow) for navigation.",
      },
    },
  },
};

export const WithRightIcon: Story = {
  args: {
    placeholder: "Search",
    showIcon: true,
    rightIcon: "close-circle-outline",
  },
  render: (args) => (
    <div className="w-[400px] p-4 bg-gray-50">
      <SearchInput {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Search input with a right clear icon for clearing the input.",
      },
    },
  },
};

export const WithBothIcons: Story = {
  args: {
    placeholder: "Search",
    showIcon: false,
    leftIcon: "arrow-left-outline",
    rightIcon: "close-circle-outline",
  },
  render: (args) => (
    <div className="w-[400px] p-4 bg-gray-50">
      <SearchInput {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Search input with both left (back arrow) and right (clear) icons - typical active state.",
      },
    },
  },
};

export const IconVariations: Story = {
  render: () => (
    <div className="space-y-6 w-[400px]">
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">
          Default Search Icon (Rest State)
        </h3>
        <SearchInput placeholder="Search" showIcon={true} />
      </div>
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">
          Back Arrow + Clear (Active State)
        </h3>
        <SearchInput
          placeholder="Search"
          showIcon={false}
          leftIcon="arrow-left-outline"
          rightIcon="close-circle-outline"
        />
      </div>
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">
          Search Icon + Clear (Error State)
        </h3>
        <SearchInput
          placeholder="Search"
          showIcon={true}
          rightIcon="close-circle-outline"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Comparison of different icon configurations matching DLS states.",
      },
    },
  },
};

export const DarkThemeWithIcons: Story = {
  args: {
    theme: "dark",
    placeholder: "Search",
    showIcon: false,
    leftIcon: "arrow-left-outline",
    rightIcon: "close-circle-outline",
  },
  render: (args) => (
    <div className="w-[400px] p-4 bg-gray-900 rounded-lg">
      <SearchInput {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Dark theme (Inverse) with custom left and right icons.",
      },
    },
  },
};

// Theme Showcase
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
          <div className="space-y-6">
            <p className="text-sm font-semibold text-lego-color-text-brand-primary-rest">
              {t.label}
            </p>
            <SearchInput placeholder="Search for vehicles" theme="light" />
            <SearchInput
              placeholder="Search"
              theme="light"
              showIcon={false}
              leftIcon="arrow-left-outline"
              rightIcon="close-circle-outline"
            />
            <SearchInput
              placeholder="Search"
              theme="light"
              size="small"
              showIcon={true}
            />
            <SearchInput
              placeholder="Disabled search"
              theme="light"
              disabled={true}
            />
            <div className="p-4 bg-gray-900 rounded-lg">
              <SearchInput placeholder="Search" theme="dark" />
            </div>
          </div>
        </div>
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Side-by-side comparison of the SearchInput across all three themes: Cars24, CarsInfo, and VehicleInfo. Each theme applies different border radii via CSS custom properties.",
      },
    },
  },
};
