import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import TabbedTopHeader from "./index";
import AppliedFiltersBar from "@cspl/applied-filters-bar";

const meta: Meta<typeof TabbedTopHeader> = {
  title: "Components/TabbedTopHeader",
  component: TabbedTopHeader,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    backgroundColor: {
      control: { type: "color" },
      description: "Background color for the header",
    },
    showSearch: {
      control: { type: "boolean" },
      description: "Show search bar",
    },
    showActionIcon: {
      control: { type: "boolean" },
      description: "Show action icon button",
    },
    searchPlaceholder: {
      control: { type: "text" },
      description: "Search placeholder text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const WithBannerAndTabs: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("1");
    const tabs = [
      {
        id: "1",
        text: "All",
        active: activeTab === "1",
        image:
          "https://www.figma.com/api/mcp/asset/4674e28d-22d5-4532-899b-4e4bd8339d46",
        onClick: () => setActiveTab("1"),
      },
      {
        id: "2",
        text: "Buy Car",
        active: activeTab === "2",
        image:
          "https://www.figma.com/api/mcp/asset/306a9ec1-3ab8-4fd7-82e0-6fbedd29ff1e",
        onClick: () => setActiveTab("2"),
      },
      {
        id: "3",
        text: "Sell Car",
        active: activeTab === "3",
        image:
          "https://www.figma.com/api/mcp/asset/7b3ff99f-86cc-4e43-9e90-4af4dc76b913",
        onClick: () => setActiveTab("3"),
      },
      {
        id: "4",
        text: "Get Loans",
        active: activeTab === "4",
        image:
          "https://www.figma.com/api/mcp/asset/c3b5cf34-ac83-4e53-bd58-e3146b5bfe89",
        onClick: () => setActiveTab("4"),
      },
      {
        id: "5",
        text: "Car Service",
        active: activeTab === "5",
        image:
          "https://www.figma.com/api/mcp/asset/ecaf3728-4a01-42a6-9935-f77537d39c5d",
        onClick: () => setActiveTab("5"),
      },
    ];
    return (
      <TabbedTopHeader
        backgroundColor="#4736fe"
        showSearch
        showActionIcon
        searchPlaceholder="Search"
        tabs={tabs}
        banner={{
          content: (
            <div className="text-center text-white h-full flex items-center justify-center">
              ↳ place your content here
            </div>
          ),
          size: "small",
        }}
      />
    );
  },
};

export const WithoutBannerWithTabs: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("1");
    const tabs = [
      {
        id: "1",
        text: "All",
        active: activeTab === "1",
        image:
          "https://www.figma.com/api/mcp/asset/4674e28d-22d5-4532-899b-4e4bd8339d46",
        onClick: () => setActiveTab("1"),
      },
      {
        id: "2",
        text: "Buy Car",
        active: activeTab === "2",
        image:
          "https://www.figma.com/api/mcp/asset/306a9ec1-3ab8-4fd7-82e0-6fbedd29ff1e",
        onClick: () => setActiveTab("2"),
      },
      {
        id: "3",
        text: "Sell Car",
        active: activeTab === "3",
        image:
          "https://www.figma.com/api/mcp/asset/7b3ff99f-86cc-4e43-9e90-4af4dc76b913",
        onClick: () => setActiveTab("3"),
      },
      {
        id: "4",
        text: "Get Loans",
        active: activeTab === "4",
        image:
          "https://www.figma.com/api/mcp/asset/c3b5cf34-ac83-4e53-bd58-e3146b5bfe89",
        onClick: () => setActiveTab("4"),
      },
      {
        id: "5",
        text: "Car Service",
        active: activeTab === "5",
        image:
          "https://www.figma.com/api/mcp/asset/ecaf3728-4a01-42a6-9935-f77537d39c5d",
        onClick: () => setActiveTab("5"),
      },
    ];
    return (
      <TabbedTopHeader
        backgroundColor="#4736fe"
        showSearch
        showActionIcon
        searchPlaceholder="Search"
        tabs={tabs}
      />
    );
  },
};

export const ScrolledUpState: Story = {
  args: {
    backgroundColor: "#4736fe",
    showSearch: true,
    showActionIcon: true,
    searchPlaceholder: "Search",
    tabs: [],
  },
};

export const WithFilters: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("1");
    const tabs = [
      {
        id: "1",
        text: "All",
        active: activeTab === "1",
        image:
          "https://www.figma.com/api/mcp/asset/4674e28d-22d5-4532-899b-4e4bd8339d46",
        onClick: () => setActiveTab("1"),
      },
      {
        id: "2",
        text: "Buy Car",
        active: activeTab === "2",
        image:
          "https://www.figma.com/api/mcp/asset/306a9ec1-3ab8-4fd7-82e0-6fbedd29ff1e",
        onClick: () => setActiveTab("2"),
      },
      {
        id: "3",
        text: "Sell Car",
        active: activeTab === "3",
        image:
          "https://www.figma.com/api/mcp/asset/7b3ff99f-86cc-4e43-9e90-4af4dc76b913",
        onClick: () => setActiveTab("3"),
      },
      {
        id: "4",
        text: "Get Loans",
        active: activeTab === "4",
        image:
          "https://www.figma.com/api/mcp/asset/c3b5cf34-ac83-4e53-bd58-e3146b5bfe89",
        onClick: () => setActiveTab("4"),
      },
      {
        id: "5",
        text: "Car Service",
        active: activeTab === "5",
        image:
          "https://www.figma.com/api/mcp/asset/ecaf3728-4a01-42a6-9935-f77537d39c5d",
        onClick: () => setActiveTab("5"),
      },
    ];
    return (
      <TabbedTopHeader
        backgroundColor="#4736fe"
        showSearch
        showActionIcon
        searchPlaceholder="Search"
        tabs={tabs}
        filters={[
          { id: "filter1", label: "Filters", icon: "filter-filled" },
          { id: "filter2", label: "Sort by", icon: "Sort-outline" },
          { id: "filter3", label: "Brand" },
          { id: "filter4", label: "Budget" },
        ]}
      />
    );
  },
};

export const MinimalHeader: Story = {
  args: {
    backgroundColor: "#4736fe",
    showSearch: true,
    showActionIcon: false,
    searchPlaceholder: "Search",
  },
};

export const ChipStyleTabs: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("2");
    const tabs = [
      {
        id: "1",
        text: "All",
        active: activeTab === "1",
        onClick: () => setActiveTab("1"),
      },
      {
        id: "2",
        text: "Buy car",
        active: activeTab === "2",
        onClick: () => setActiveTab("2"),
      },
      {
        id: "3",
        text: "Sell car",
        active: activeTab === "3",
        onClick: () => setActiveTab("3"),
      },
      {
        id: "4",
        text: "Get loans",
        active: activeTab === "4",
        onClick: () => setActiveTab("4"),
      },
      {
        id: "5",
        text: "Service",
        active: activeTab === "5",
        onClick: () => setActiveTab("5"),
      },
      {
        id: "6",
        text: "Driver",
        active: activeTab === "6",
        onClick: () => setActiveTab("6"),
      },
      {
        id: "7",
        text: "New Car",
        active: activeTab === "7",
        onClick: () => setActiveTab("7"),
      },
    ];
    return (
      <TabbedTopHeader
        backgroundColor="#4736fe"
        showSearch
        showActionIcon
        searchPlaceholder="Search"
        tabs={tabs}
        tabStyle="chip"
        filters={[
          { id: "filter1", label: "Filters", icon: "filter-filled" },
          { id: "filter2", label: "Sort by", icon: "Sort-outline" },
          { id: "filter3", label: "Brand" },
          { id: "filter4", label: "Budget" },
        ]}
      />
    );
  },
};

export const ChipStyleTabsWithAppliedFilters: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("2");
    const [appliedFilters, setAppliedFilters] = useState([
      { id: "on-discount", label: "On discount" },
      { id: "aed-range", label: "AED 0 - AED 6,000" },
      { id: "as-good-as-new", label: "As good as new" },
      { id: "front-wheel-drive", label: "Front wheel drive" },
      { id: "suv", label: "SUV" },
      { id: "year-range", label: "2019 - 2026" },
      { id: "cruise-control", label: "Cruise control" },
      { id: "black", label: "Black" },
    ]);

    const tabs = [
      {
        id: "1",
        text: "All",
        active: activeTab === "1",
        onClick: () => setActiveTab("1"),
      },
      {
        id: "2",
        text: "Buy car",
        active: activeTab === "2",
        onClick: () => setActiveTab("2"),
      },
      {
        id: "3",
        text: "Sell car",
        active: activeTab === "3",
        onClick: () => setActiveTab("3"),
      },
      {
        id: "4",
        text: "Get loans",
        active: activeTab === "4",
        onClick: () => setActiveTab("4"),
      },
      {
        id: "5",
        text: "Service",
        active: activeTab === "5",
        onClick: () => setActiveTab("5"),
      },
    ];

    const handleFilterRemove = (
      e: React.MouseEvent<HTMLButtonElement>,
      filter: { id: string; label: string },
    ) => {
      setAppliedFilters(appliedFilters.filter((f) => f.id !== filter.id));
    };

    return (
      <>
        <TabbedTopHeader
          backgroundColor="#4736fe"
          showSearch
          showActionIcon
          searchPlaceholder="Search"
          tabs={tabs}
          tabStyle="chip"
          filters={[
            { id: "filter1", label: "Filters", icon: "filter-filled" },
            { id: "filter2", label: "Sort by", icon: "Sort-outline" },
            { id: "filter3", label: "Brand" },
            { id: "filter4", label: "Budget" },
            { id: "filter5", label: "Discount" },
          ]}
        />
        <div className="bg-slate-100">
          <AppliedFiltersBar
            selectedFilters={appliedFilters}
            showViewMore={appliedFilters.length > 0}
            onClearAll={() => setAppliedFilters([])}
            onViewMore={() => console.log("View more clicked", appliedFilters)}
            onSelectedFilterRemove={handleFilterRemove}
          />
        </div>
      </>
    );
  },
};

export const FiltersApplied: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("1");
    const [appliedFilters, setAppliedFilters] = useState([
      { id: "on-discount", label: "On discount" },
      { id: "aed-range", label: "AED 0 - AED 6,000" },
      { id: "as-good-as-new", label: "As good as new" },
      { id: "front-wheel-drive", label: "Front wheel drive" },
      { id: "suv", label: "SUV" },
      { id: "year-range", label: "2019 - 2026" },
      { id: "cruise-control", label: "Cruise control" },
      { id: "black", label: "Black" },
    ]);

    const tabs = [
      {
        id: "1",
        text: "All",
        active: activeTab === "1",
        image:
          "https://www.figma.com/api/mcp/asset/4674e28d-22d5-4532-899b-4e4bd8339d46",
        onClick: () => setActiveTab("1"),
      },
      {
        id: "2",
        text: "Sell Car",
        active: activeTab === "2",
        image:
          "https://www.figma.com/api/mcp/asset/7b3ff99f-86cc-4e43-9e90-4af4dc76b913",
        onClick: () => setActiveTab("2"),
      },
      {
        id: "3",
        text: "Get Loans",
        active: activeTab === "3",
        image:
          "https://www.figma.com/api/mcp/asset/c3b5cf34-ac83-4e53-bd58-e3146b5bfe89",
        onClick: () => setActiveTab("3"),
      },
      {
        id: "4",
        text: "Hire Driver",
        active: activeTab === "4",
        image:
          "https://www.figma.com/api/mcp/asset/ecaf3728-4a01-42a6-9935-f77537d39c5d",
        onClick: () => setActiveTab("4"),
      },
    ];

    const handleFilterRemove = (
      e: React.MouseEvent<HTMLButtonElement>,
      filter: { id: string; label: string },
    ) => {
      setAppliedFilters(appliedFilters.filter((f) => f.id !== filter.id));
    };

    return (
      <>
        <TabbedTopHeader
          backgroundColor="#4736fe"
          showSearch
          showActionIcon
          searchPlaceholder="Search"
          tabs={tabs}
          filters={[
            { id: "filter1", label: "Filters", icon: "filter-filled" },
            { id: "filter2", label: "Sort by", icon: "Sort-outline" },
            { id: "filter3", label: "Brand" },
            { id: "filter4", label: "Budget" },
            { id: "filter5", label: "Discount" },
          ]}
        />
        <div className="bg-slate-100">
          <AppliedFiltersBar
            selectedFilters={appliedFilters}
            showViewMore={appliedFilters.length > 0}
            onClearAll={() => setAppliedFilters([])}
            onViewMore={() => console.log("View more clicked", appliedFilters)}
            onSelectedFilterRemove={handleFilterRemove}
          />
        </div>
      </>
    );
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold mb-2">With Banner and Tabs</h3>
        <TabbedTopHeader
          backgroundColor="#4736fe"
          showSearch
          showActionIcon
          tabs={[
            { id: "1", text: "All", active: true },
            { id: "2", text: "Buy Car", active: false },
          ]}
          banner={{
            content: (
              <div className="text-center text-white">Banner Content</div>
            ),
            size: "small",
          }}
        />
      </div>
      <div>
        <h3 className="text-lg font-bold mb-2">Without Banner</h3>
        <TabbedTopHeader
          backgroundColor="#4736fe"
          showSearch
          tabs={[
            { id: "1", text: "All", active: true },
            { id: "2", text: "Buy Car", active: false },
          ]}
        />
      </div>
      <div>
        <h3 className="text-lg font-bold mb-2">With Filters</h3>
        <TabbedTopHeader
          backgroundColor="#4736fe"
          showSearch
          filters={[
            { id: "f1", label: "Filters" },
            { id: "f2", label: "Sort by" },
          ]}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Overview of all available variants and configurations.",
      },
    },
  },
};
