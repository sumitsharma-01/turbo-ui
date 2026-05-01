import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import BrandCardGroup from "./index";

const meta: Meta<typeof BrandCardGroup> = {
  title: "Components/BrandCardGroup",
  component: BrandCardGroup,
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
  argTypes: {},
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleItems = [
  {
    name: "Maruti\nSuzuki",
    media: {
      url: "https://picsum.photos/24?1",
      fallbackUrl: "https://picsum.photos/24?fallback=1",
      alt: "Maruti Suzuki",
      type: "image",
    },
  },
  {
    name: "Hyundai",
    media: {
      url: "https://picsum.photos/24?2",
      fallbackUrl: "https://picsum.photos/24?fallback=2",
      alt: "Hyundai",
      type: "image",
    },
  },
  {
    name: "Honda",
    media: {
      url: "https://picsum.photos/24?3",
      fallbackUrl: "https://picsum.photos/24?fallback=3",
      alt: "Honda",
      type: "image",
    },
  },
  {
    name: "Tata",
    media: {
      url: "https://picsum.photos/24?4",
      fallbackUrl: "https://picsum.photos/24?fallback=4",
      alt: "Tata",
      type: "image",
    },
  },
  {
    name: "Mahindra",
    media: {
      url: "https://picsum.photos/24?5",
      fallbackUrl: "https://picsum.photos/24?fallback=5",
      alt: "Mahindra",
      type: "image",
    },
  },
  {
    name: "Toyota",
    media: {
      url: "https://picsum.photos/24?6",
      fallbackUrl: "https://picsum.photos/24?fallback=6",
      alt: "Toyota",
      type: "image",
    },
  },
  {
    name: "Kia",
    media: {
      url: "https://picsum.photos/24?7",
      fallbackUrl: "https://picsum.photos/24?fallback=7",
      alt: "Kia",
      type: "image",
    },
  },
  {
    name: "Renault",
    media: {
      url: "https://picsum.photos/24?8",
      fallbackUrl: "https://picsum.photos/24?fallback=8",
      alt: "Renault",
      type: "image",
    },
  },
  {
    name: "Nissan",
    media: {
      url: "https://picsum.photos/24?9",
      fallbackUrl: "https://picsum.photos/24?fallback=9",
      alt: "Nissan",
      type: "image",
    },
  },
  {
    name: "Skoda",
    media: {
      url: "https://picsum.photos/24?10",
      fallbackUrl: "https://picsum.photos/24?fallback=10",
      alt: "Skoda",
      type: "image",
    },
  },
];

export const Default: Story = {
  args: {
    items: [sampleItems.slice(0, 3)],
  },
};

export const WithWidgetHeader: Story = {
  args: {
    widgetHeader: {
      title: "Popular Brands",
    },
    items: [sampleItems.slice(0, 3)],
  },
};

export const WithWidgetHeaderAndSubtitle: Story = {
  args: {
    widgetHeader: {
      title: "This is a title (H3) - 17px",
      subTitle: "This is a title (H4) - 17px",
    },
    items: [sampleItems.slice(0, 3)],
  },
};

export const WithWidgetHeaderAndCTA: Story = {
  args: {
    widgetHeader: {
      title: "This is a title (H3) - 17px",
      subTitle: "This is a title (H4) - 17px",
      cta: {
        text: "View all",
        trailingIcon: "chevron-right-outline",
      },
    },
    items: [sampleItems.slice(0, 3)],
  },
};

export const WithSearchBar: Story = {
  args: {
    widgetHeader: {
      title: "All Brands",
    },
    searchBar: {
      visible: true,
      placeholder: "Search",
    },
    items: [sampleItems.slice(0, 3)],
  },
};

export const WithCTA: Story = {
  args: {
    widgetHeader: {
      title: "Popular Brands",
    },
    items: [sampleItems.slice(0, 3)],
    cta: {
      visible: true,
      text: "Primary Button",
      variant: "primary",
    },
    mode: "light",
  },
};

export const ThreeItemsLayout: Story = {
  args: {
    widgetHeader: {
      title: "Popular Brands",
    },
    searchBar: {
      visible: true,
      placeholder: "Search",
    },
    items: [sampleItems.slice(0, 3)],
    cta: {
      visible: true,
      text: "View All Brands",
      variant: "primary",
    },
  },
};

export const AllItemsLayout: Story = {
  args: {
    widgetHeader: {
      title: "All Brands",
    },
    searchBar: {
      visible: true,
      placeholder: "Search",
    },
    items: [sampleItems],
    cta: {
      visible: true,
      text: "View All Brands",
      variant: "primary",
    },
  },
};

export const InteractiveExample: Story = {
  render: () => {
    const [searchValue, setSearchValue] = React.useState("");

    return (
      <BrandCardGroup
        widgetHeader={{
          title: "Find Your Brand",
        }}
        searchBar={{
          visible: true,
          placeholder: "Search brands...",
          value: searchValue,
          onChange: setSearchValue,
          onSearch: (value) => console.log("Searching for:", value),
        }}
        items={[
          sampleItems.filter((brand) =>
            brand.name.toLowerCase().includes(searchValue.toLowerCase()),
          ),
        ]}
        cta={{
          visible: true,
          text: "Explore All",
          variant: "primary",
          onClick: () => console.log("CTA clicked"),
        }}
      />
    );
  },
};

export const TwoRowsLayout: Story = {
  args: {
    widgetHeader: {
      title: "All Brands",
      subTitle: "Choose from multiple categories",
    },
    searchBar: {
      visible: true,
      placeholder: "Search",
    },
    items: [
      sampleItems.slice(0, 5), // First row: Maruti, Hyundai, Honda, Tata, Mahindra
      sampleItems.slice(5, 10), // Second row: Toyota, Kia, Renault, Nissan, Skoda
    ],
    cta: {
      text: "View All Brands",
      variant: "primary",
    },
  },
};
