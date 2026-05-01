import type { Meta, StoryObj } from "@storybook/react-vite";
import SeoSectionLinkGroup from "./index";
import React from "react";

const meta: Meta<typeof SeoSectionLinkGroup> = {
  title: "Components/SeoSectionLinkGroup",
  component: SeoSectionLinkGroup,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    widgetHeader: {
      control: { type: "object" },
      description: "Widget header object",
    },
    items: {
      control: { type: "object" },
      description: "Array of items",
    },
    onItemClick: {
      action: "item-clicked",
      description: "Callback when a link is clicked with item data and indices",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: "360px" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample data matching our component interface (only url and description needed)
const sampleItems = [
  { description: "Used Cars in Bangalore", url: "buy-used-cars-bangalore/" },
  { description: "Used Cars in Delhi NCR", url: "buy-used-cars-delhi-ncr/" },
  { description: "Used Cars in Hyderabad", url: "buy-used-cars-hyderabad/" },
  { description: "Used Cars in Mumbai", url: "buy-used-cars-mumbai/" },
  { description: "Used Cars in Ahmedabad", url: "buy-used-cars-ahmedabad/" },
  { description: "Used Cars in Chennai", url: "buy-used-cars-chennai/" },
  { description: "Used Cars in Pune", url: "buy-used-cars-pune/" },
  { description: "Used Cars in Jaipur", url: "buy-used-cars-jaipur/" },
  { description: "Used Cars in Kolkata", url: "buy-used-cars-kolkata/" },
  { description: "Used Cars in Kochi", url: "buy-used-cars-kochi/" },
];

// Large dataset to test pagination
const largeDataset = [
  ...sampleItems,
  { description: "Used Cars in Gurgaon", url: "buy-used-cars-gurgaon/" },
  { description: "Used Cars in Noida", url: "buy-used-cars-noida/" },
  { description: "Used Cars in Lucknow", url: "buy-used-cars-lucknow/" },
  { description: "Used Cars in Indore", url: "buy-used-cars-indore/" },
  { description: "Used Cars in Chandigarh", url: "buy-used-cars-chandigarh/" },
  { description: "Used Cars in Coimbatore", url: "buy-used-cars-coimbatore/" },
  { description: "Used Cars in Surat", url: "buy-used-cars-surat/" },
  { description: "Used Cars in Faridabad", url: "buy-used-cars-faridabad/" },
  { description: "Used Cars in Dehradun", url: "buy-used-cars-dehradun/" },
  { description: "Used Cars in Nagpur", url: "buy-used-cars-nagpur/" },
  { description: "Used Cars in Patna", url: "buy-used-cars-patna/" },
  { description: "Used Cars in Rajkot", url: "buy-used-cars-rajkot/" },
  { description: "Used Cars in Vadodara", url: "buy-used-cars-vadodara/" },
  { description: "Used Cars in Kanpur", url: "buy-used-cars-kanpur/" },
  { description: "Used Cars in Bhopal", url: "buy-used-cars-bhopal/" },
];

export const Default: Story = {
  args: {
    widgetHeader: {
      title: "Popular Car Searches",
      description: "Explore used cars in top cities",
    },
    items: sampleItems,
  },
  parameters: {
    docs: {
      description: {
        story: "Basic usage with 10 cities - all displayed in a single slide.",
      },
    },
  },
};

export const WithManyItems: Story = {
  args: {
    widgetHeader: {
      title: "Popular Car Searches",
      description: "Explore used cars across India",
    },
    items: largeDataset,
    configuration: {
      pageLength: 8, // Custom page length
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "25 cities with custom page length of 8 items per slide. Navigate using dots to see all slides.",
      },
    },
  },
};

export const SingleItem: Story = {
  args: {
    widgetHeader: {
      title: "Featured City",
      description: "Special offer for this location",
    },
    items: [sampleItems[0]],
  },
  parameters: {
    docs: {
      description: {
        story: "Component with a single city item.",
      },
    },
  },
};

export const EmptyState: Story = {
  args: {
    widgetHeader: {
      title: "No Cities Available",
      description: "Check back later for updates",
    },
    items: [],
  },
  parameters: {
    docs: {
      description: {
        story: "When no items are provided, the component renders nothing.",
      },
    },
  },
};

export const FewItems: Story = {
  args: {
    widgetHeader: {
      title: "Top 5 Cities",
      description: "Most popular destinations",
    },
    items: sampleItems.slice(0, 5),
  },
  parameters: {
    docs: {
      description: {
        story: "Component with only 5 cities - fits in a single slide.",
      },
    },
  },
};

// Interactive demo for onItemClick functionality
export const InteractiveDemo: Story = {
  args: {
    widgetHeader: {
      title: "Interactive Demo",
      description: "Test callback functionality",
    },
    items: largeDataset,
    configuration: {
      pageLength: 6,
    },
  },
  render: (args) => (
    <div className="p-8">
      <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">
          Interactive Demo Instructions
        </h3>
        <p className="text-blue-700 mb-2">Test the callback functionality:</p>
        <ul className="list-disc list-inside text-blue-700 space-y-1">
          <li>
            <strong>onItemClick:</strong> Click any city link to trigger item
            click callback
          </li>
          <li>
            <strong>Chunk Index:</strong> Zero-based index of the current slide
            (page)
          </li>
          <li>
            <strong>Item Index:</strong> Zero-based index of the item within the
            chunk
          </li>
        </ul>
        <p className="text-blue-700 mt-2">
          Check the browser console or Storybook's Actions panel to see detailed
          outputs.
        </p>
      </div>
      <SeoSectionLinkGroup
        {...args}
        onItemClick={(e, item, chunkIndex, itemIndex) => {
          e.preventDefault(); // Prevent navigation for demo
          console.log(`🔗 Link clicked:`, {
            item: {
              description: item.description,
              url: item.url,
            },
            chunkIndex,
            itemIndex,
            absoluteIndex:
              chunkIndex * (args.configuration?.pageLength || 10) + itemIndex,
          });
        }}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: `
This story demonstrates the onItemClick functionality:

**onItemClick:**
- Triggered when any city link within a chunk is clicked
- Receives event, item data, chunkIndex, and itemIndex
- Ideal for detailed link-level analytics
- Includes both relative (within chunk) and absolute indices

**Use cases:**
- SEO link performance tracking by location and position
- Pagination engagement analytics  
- User navigation pattern analysis
- A/B testing different city arrangements
- Heat mapping of popular destinations by slide position
        `,
      },
    },
  },
};

export const DarkTheme: Story = {
  args: {
    widgetHeader: {
      title: "Popular Car Searches",
      description: "Explore used cars in top cities",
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

export const DarkThemeWithManyItems: Story = {
  args: {
    widgetHeader: {
      title: "Popular Car Searches",
      description: "Explore used cars across India",
    },
    items: largeDataset,
    configuration: {
      theme: "dark",
      pageLength: 8,
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Dark theme with many items and custom pagination.",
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
        <SeoSectionLinkGroup
          widgetHeader={{
            title: "Popular Car Searches",
            description: "Explore used cars in top cities",
          }}
          items={sampleItems}
          configuration={{ theme: "light" }}
        />
      </div>
      <div className="bg-black p-4 rounded">
        <h3 className="text-lg font-semibold mb-4 text-white">Dark Theme</h3>
        <SeoSectionLinkGroup
          widgetHeader={{
            title: "Popular Car Searches",
            description: "Explore used cars in top cities",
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
