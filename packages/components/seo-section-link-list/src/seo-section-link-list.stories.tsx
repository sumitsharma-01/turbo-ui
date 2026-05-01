import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import SeoSectionLinkList from "./index";

const meta: Meta<typeof SeoSectionLinkList> = {
  title: "Components/SeoSectionLinkList",
  component: SeoSectionLinkList,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleItems = [
  {
    title: "Budget",
    heading: "Browse by Price",
    category: "POPULAR_BUDGET",
    links: [
      {
        cityCode: "CC_2598",
        key: "POPULAR_BUDGET_CITY",
        title: "Under 7 lakhs",
        description: "Used Cars Under 7 lakhs in Nashik",
        url: "buy-used-cars-under-7-lakhs-nashik/",
      },
      {
        cityCode: "CC_2598",
        key: "POPULAR_BUDGET_CITY",
        title: "Under 4 lakhs",
        description: "Used Cars Under 4 lakhs in Nashik",
        url: "buy-used-cars-under-4-lakhs-nashik/",
      },
      {
        cityCode: "CC_2598",
        key: "POPULAR_BUDGET_CITY",
        title: "Under 3 lakhs",
        description: "Used Cars Under 3 lakhs in Nashik",
        url: "buy-used-cars-under-3-lakhs-nashik/",
      },
      {
        cityCode: "CC_2598",
        key: "POPULAR_BUDGET_CITY",
        title: "Under 2 lakhs",
        description: "Used Cars Under 2 lakhs in Nashik",
        url: "buy-used-cars-under-2-lakhs-nashik/",
      },
    ],
  },
  {
    title: "Popular Cities",
    heading: "Browse by Location",
    category: "POPULAR_CITIES",
    links: [
      {
        cityCode: "CC_2598",
        key: "POPULAR_CITY",
        title: "Mumbai",
        description: "Used Cars in Mumbai",
        url: "buy-used-cars-mumbai/",
      },
      {
        cityCode: "CC_2598",
        key: "POPULAR_CITY",
        title: "Pune",
        description: "Used Cars in Pune",
        url: "buy-used-cars-pune/",
      },
      {
        cityCode: "CC_2598",
        key: "POPULAR_CITY",
        title: "Ahmedabad",
        description: "Used Cars in Ahmedabad",
        url: "buy-used-cars-ahmedabad/",
      },
      {
        cityCode: "CC_2598",
        key: "POPULAR_CITY",
        title: "Surat",
        description: "Used Cars in Surat",
        url: "buy-used-cars-surat/",
      },
      {
        cityCode: "CC_2598",
        key: "POPULAR_CITY",
        title: "Vadodara",
        description: "Used Cars in Vadodara",
        url: "buy-used-cars-vadodara/",
      },
      {
        cityCode: "CC_2598",
        key: "POPULAR_CITY",
        title: "Rajkot",
        description: "Used Cars in Rajkot",
        url: "buy-used-cars-rajkot/",
      },
    ],
  },
  {
    title: "Car Types",
    heading: "Browse by Type",
    category: "CAR_TYPES",
    links: [
      {
        cityCode: "CC_2598",
        key: "CAR_TYPE",
        title: "SUV",
        description: "Used SUVs for Sale",
        url: "buy-used-suv-cars/",
      },
      {
        cityCode: "CC_2598",
        key: "CAR_TYPE",
        title: "Sedan",
        description: "Used Sedans for Sale",
        url: "buy-used-sedan-cars/",
      },
      {
        cityCode: "CC_2598",
        key: "CAR_TYPE",
        title: "Hatchback",
        description: "Used Hatchbacks for Sale",
        url: "buy-used-hatchback-cars/",
      },
    ],
  },
];

const largeSampleItems = [
  {
    title: "Brands",
    heading: "Browse by Brand",
    category: "BRANDS",
    links: Array.from({ length: 25 }, (_, i) => ({
      cityCode: "CC_2598",
      key: `BRAND_${i}`,
      title: `Brand ${i + 1}`,
      description: `Used ${["Toyota", "Honda", "Ford", "BMW", "Audi", "Mercedes", "Hyundai", "Tata", "Mahindra", "Maruti"][i % 10]} Cars for Sale`,
      url: `buy-used-${["toyota", "honda", "ford", "bmw", "audi", "mercedes", "hyundai", "tata", "mahindra", "maruti"][i % 10]}-cars/`,
    })),
  },
  {
    title: "Models",
    heading: "Browse by Model",
    category: "MODELS",
    links: Array.from({ length: 30 }, (_, i) => ({
      cityCode: "CC_2598",
      key: `MODEL_${i}`,
      title: `Model ${String.fromCharCode(65 + (i % 26))}${i + 1}`,
      description: `Used Model ${String.fromCharCode(65 + (i % 26))}${i + 1} Cars for Sale`,
      url: `buy-used-model-${String.fromCharCode(65 + (i % 26)).toLowerCase()}${i + 1}-cars/`,
    })),
  },
];

export const Default: Story = {
  args: {
    widgetHeader: {
      title: "SEO Links",
      subTitle: "Find cars by category",
    },
    items: sampleItems,
    configuration: {
      openFirstByDefault: true,
    },
  },
};

export const WithoutHeader: Story = {
  args: {
    items: sampleItems,
  },
};

export const SingleCategory: Story = {
  args: {
    widgetHeader: {
      title: "Budget Options",
      subTitle: "Choose your budget range",
    },
    items: [sampleItems[0]],
  },
};

export const WithCustomBackground: Story = {
  args: {
    widgetHeader: {
      title: "SEO Links",
      subTitle: "Find cars by category",
    },
    items: sampleItems,
    configuration: {
      backgroundColor: "#f8fafc",
      gap: 20,
    },
  },
};

export const LargeDataset: Story = {
  args: {
    widgetHeader: {
      title: "All Options",
      subTitle: "Comprehensive car selection",
    },
    items: largeSampleItems,
  },
};

export const CompactLayout: Story = {
  args: {
    items: sampleItems,
    configuration: {
      gap: 10,
      openFirstByDefault: false,
    },
  },
};

export const EmptyState: Story = {
  args: {
    widgetHeader: {
      title: "No Results",
      subTitle: "Try different filters",
    },
    items: [],
  },
};

export const WithCTA: Story = {
  args: {
    widgetHeader: {
      title: "Find Your Car",
      subTitle: "Browse our extensive collection",
      cta: {
        text: "View All Cars",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "/cars",
            target: "_self",
          },
        },
      },
    },
    items: sampleItems,
  },
};

export const InteractiveDemo: Story = {
  args: {
    widgetHeader: {
      title: "Interactive Demo",
      subTitle: "Test the callback functionality",
    },
    items: sampleItems,
    onItemClick: (e, item) => {
      console.log("🔗 Link clicked:", {
        event: e.type,
        item: {
          title: item.title,
          description: item.description,
          url: item.url,
          key: item.key,
        },
      });
    },
    onView: (item) => {
      console.log("👁️ Accordion opened:", {
        item,
      });
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive demo with onItemClick and onView callbacks. Open browser console to see callback data when you interact with the component.",
      },
    },
  },
};

export const DarkTheme: Story = {
  args: {
    widgetHeader: {
      title: "SEO Links",
      subTitle: "Find cars by category",
    },
    items: sampleItems,
    configuration: {
      theme: "dark",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Dark theme version with white text on black background.",
      },
    },
    backgrounds: {
      default: "dark",
    },
  },
};

export const DarkThemeWithCustomBackground: Story = {
  args: {
    widgetHeader: {
      title: "SEO Links",
      subTitle: "Find cars by category",
    },
    items: sampleItems,
    configuration: {
      theme: "dark",
      backgroundColor: "#1a1a1a",
      gap: 20,
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Dark theme with custom background color and spacing.",
      },
    },
    backgrounds: {
      default: "dark",
    },
  },
};

export const DarkThemeLargeDataset: Story = {
  args: {
    widgetHeader: {
      title: "All Options",
      subTitle: "Comprehensive car selection",
    },
    items: largeSampleItems,
    configuration: {
      theme: "dark",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Dark theme with large dataset showing multiple categories.",
      },
    },
    backgrounds: {
      default: "dark",
    },
  },
};

export const ThemeComparison: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">Light Theme</h3>
        <SeoSectionLinkList
          widgetHeader={{
            title: "SEO Links",
            subTitle: "Find cars by category",
          }}
          items={sampleItems}
          configuration={{ theme: "light" }}
        />
      </div>
      <div className="bg-black p-4 rounded">
        <h3 className="text-lg font-semibold mb-4 text-white">Dark Theme</h3>
        <SeoSectionLinkList
          widgetHeader={{
            title: "SEO Links",
            subTitle: "Find cars by category",
          }}
          items={sampleItems}
          configuration={{ theme: "dark" }}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Side-by-side comparison of light and dark themes.",
      },
    },
  },
};
