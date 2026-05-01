import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import TopHeader from "./index";

const meta: Meta<typeof TopHeader> = {
  title: "Components/TopHeader",
  component: TopHeader,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    configuration: {
      control: "object",
      description: "Configuration for theme and backgroundColor",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default - Header only (logo, use app, hamburger)
export const Default: Story = {
  args: {
    logo: {
      url: "https://media-ae.cars24.com/blog/cms/cms/2025/03/10/7787f62d-d47d-436f-9802-e4124d82fb39Group%20632017.png",
      alt: "Cars24 Logo",
    },
    showUseAppButton: true,
    showSearchBar: false,
    configuration: {
      theme: "dark",
      backgroundColor: "#4338ca",
    },
    actions: {
      onUseAppClick: () => console.log("Use app clicked"),
      onMenuClick: () => console.log("Menu clicked"),
    },
  },
  render: (args) => (
    <div style={{ minHeight: "200vh" }}>
      <TopHeader {...args} />
      <div
        className="p-8 bg-gray-100"
        style={{ maxWidth: "400px", margin: "0 auto" }}
      >
        <h2 className="text-xl font-bold mb-4">Default Header (Sticky)</h2>
        <p className="text-gray-600 mb-4">
          Header only with logo, use app button, and hamburger menu. Scroll down
          to see the sticky behavior.
        </p>
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} className="mb-4 p-4 bg-white rounded shadow">
            <h3 className="font-semibold">Content Block {i + 1}</h3>
            <p className="text-sm text-gray-600">
              Scroll to test sticky header behavior.
            </p>
          </div>
        ))}
      </div>
    </div>
  ),
};

// With Search
export const WithSearch: Story = {
  args: {
    logo: {
      url: "https://media-ae.cars24.com/blog/cms/cms/2025/03/10/7787f62d-d47d-436f-9802-e4124d82fb39Group%20632017.png",
      alt: "Cars24 Logo",
    },
    showUseAppButton: true,
    showSearchBar: true,
    searchPlaceholder: "Search",
    showLikeIcon: false,
    configuration: {
      theme: "dark",
      backgroundColor: "#4338ca",
    },
    actions: {
      onUseAppClick: () => console.log("Use app clicked"),
      onMenuClick: () => console.log("Menu clicked"),
      onSearchClick: (e) => {
        e?.preventDefault();
        console.log("Search clicked");
      },
    },
  },
  render: (args) => (
    <div className="w-full h-[600px] overflow-y-auto border border-gray-300">
      <TopHeader {...args} />
      <div className="p-8 bg-gray-100">
        <h2 className="text-xl font-bold mb-4">With Search Bar</h2>
      </div>
    </div>
  ),
};

// With Search and Like
export const WithSearchAndLike: Story = {
  args: {
    logo: {
      url: "https://media-ae.cars24.com/blog/cms/cms/2025/03/10/7787f62d-d47d-436f-9802-e4124d82fb39Group%20632017.png",
      alt: "Cars24 Logo",
    },
    showUseAppButton: true,
    showSearchBar: true,
    searchPlaceholder: "Search",
    showLikeIcon: true,
    configuration: {
      theme: "dark",
      backgroundColor: "#4338ca",
    },
    actions: {
      onUseAppClick: () => console.log("Use app clicked"),
      onMenuClick: () => console.log("Menu clicked"),
      onSearchClick: (e) => {
        e?.preventDefault();
        console.log("Search clicked");
      },
      onLikeClick: () => console.log("Like clicked"),
    },
  },
  render: (args) => (
    <div className="w-full h-[600px] overflow-y-auto border border-gray-300">
      <TopHeader {...args} />
      <div className="p-8 bg-gray-100">
        <h2 className="text-xl font-bold mb-4">With Search and Like Icon</h2>
      </div>
    </div>
  ),
};

// With Filters
export const WithFilters: Story = {
  args: {
    logo: {
      url: "https://media-ae.cars24.com/blog/cms/cms/2025/03/10/7787f62d-d47d-436f-9802-e4124d82fb39Group%20632017.png",
      alt: "Cars24 Logo",
    },
    showUseAppButton: true,
    showSearchBar: true,
    searchPlaceholder: "Search",
    showLikeIcon: true,
    filtersBarProps: {
      filters: [
        {
          id: "filters",
          type: "chip",
          label: "Filters",
          icon: "arrow-rotate-left-right-outline",
          caption: "",
          showIconBg: false,
        },
        {
          id: "sort",
          type: "chip",
          label: "Sort by",
          icon: "arrow-rotate-left-right-outline",
          caption: "",
          showIconBg: false,
        },
        { id: "brand", type: "chip", label: "Brand", caption: "" },
        { id: "budget", type: "chip", label: "Budget", caption: "" },
      ],
      showSelectedRow: false,
      onFilterClick: (filterId: string) =>
        console.log("Filter clicked:", filterId),
    },
    configuration: {
      theme: "dark",
      backgroundColor: "#4338ca",
    },
    actions: {
      onUseAppClick: () => console.log("Use app clicked"),
      onMenuClick: () => console.log("Menu clicked"),
      onSearchClick: (e) => {
        e?.preventDefault();
        console.log("Search clicked");
      },
      onLikeClick: () => console.log("Like clicked"),
    },
  },
  render: (args) => (
    <div className="w-full h-[600px] overflow-y-auto border border-gray-300">
      <TopHeader {...args} />
      <div className="p-8 bg-gray-100">
        <h2 className="text-xl font-bold mb-4">With Filters Bar</h2>
      </div>
    </div>
  ),
};

// Scrolling Behavior Demo
export const ScrollingBehavior: Story = {
  args: {
    logo: {
      url: "https://media-ae.cars24.com/blog/cms/cms/2025/03/10/7787f62d-d47d-436f-9802-e4124d82fb39Group%20632017.png",
      alt: "Cars24 Logo",
    },
    showUseAppButton: true,
    showSearchBar: true,
    searchPlaceholder: "Search",
    showLikeIcon: true,
    filtersBarProps: {
      filters: [
        {
          id: "filters",
          type: "chip",
          label: "Filters",
          icon: "filter-filled",
        },
        { id: "sort", type: "chip", label: "Sort by", icon: "sort-filled" },
        { id: "brand", type: "chip", label: "Brand" },
        { id: "budget", type: "chip", label: "Budget" },
      ],
      showSelectedRow: false,
      onFilterClick: (filterId: string) =>
        console.log("Filter clicked:", filterId),
    },
    configuration: {
      theme: "dark",
      backgroundColor: "#4338ca",
    },
    actions: {
      onUseAppClick: () => console.log("Use app clicked"),
      onMenuClick: () => console.log("Menu clicked"),
      onSearchClick: (e) => {
        e?.preventDefault();
        console.log("Search clicked");
      },
      onLikeClick: () => console.log("Like clicked"),
    },
  },
  render: (args) => (
    <div style={{ minHeight: "200vh" }}>
      <TopHeader {...args} />
      <div
        className="bg-gray-100 p-8"
        style={{ maxWidth: "400px", margin: "0 auto" }}
      >
        <h2 className="text-2xl font-bold mb-4">
          All Features - Scrolling Test
        </h2>
        <div className="mb-6 p-4 bg-white rounded shadow">
          <h3 className="font-semibold mb-2">Sticky Rules:</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>
              ✅ <strong>No search, no chips</strong> → Header is sticky
            </li>
            <li>
              ✅ <strong>Search exists</strong> → Search is sticky, header NOT
              sticky
            </li>
            <li>
              ✅ <strong>Chips exist</strong> → Chips are sticky, header NOT
              sticky
            </li>
            <li>
              ✅ <strong>Both search and chips</strong> → Both sticky, header
              NOT sticky
            </li>
          </ul>
        </div>
        {Array.from({ length: 15 }, (_, i) => (
          <div key={i} className="mb-4 p-4 bg-white rounded shadow">
            <h3 className="font-semibold">Content Block {i + 1}</h3>
            <p className="text-sm text-gray-600">
              Scroll to see sticky behavior. Search bar and chips stick while
              header scrolls.
            </p>
          </div>
        ))}
      </div>
    </div>
  ),
};
