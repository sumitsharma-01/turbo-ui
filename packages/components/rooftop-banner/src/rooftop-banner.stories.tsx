import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import data from "./data.json";
import RooftopBanner, { type TabData } from "./index";

// Cast JSON fixture data to TabData[] — required because the linter cannot
// resolve BaseTabData from @cspl/app-bar when dist/ is absent, so the
// extended TabData appears to have only its own 4 fields to the type checker.
const storyTabs = data.tabs as unknown as TabData[];
const noop = {
  onView: () => {},
};

const meta: Meta<typeof RooftopBanner> = {
  title: "Components/RooftopBanner",
  component: RooftopBanner,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    useGridLayout: {
      control: "boolean",
      description: "Use grid layout for tabs",
    },
    hideChipIcons: {
      control: "boolean",
      description: "Hide icons in chips",
    },
    showBottomBanner: {
      control: "boolean",
      description: "Show bottom banner placeholder",
    },
    activeTabIndex: {
      control: "number",
      description: "Active tab index (controlled)",
    },
    animationConfig: {
      control: "object",
      description:
        "Animation configuration (disableAppBarAnimation, typingSpeed, pauseDuration, clearingSpeed)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    header: {
      location: {
        selectedCity: "New York",
        area: "New York",
      },
      theme: "dark",
    },
    tabs: storyTabs,
    aqi: {
      text: "AQI 267",
    },
    configuration: {
      theme: "dark",
    },
    actions: {
      onLocationClick: () => {
        console.log("clicked location");
      },

      onAqiClick: () => {
        console.log("clicked AQI");
      },
      onMenuClick: () => {
        console.log("clicked menu");
      },
      onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        console.log("search clicked with event:", e);
      },
      onTabChange: (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        tab: TabData,
        index: number,
      ) => {
        console.log("tab changed:", index);
      },
      onChipClick: (chipId: string) => {
        console.log("chip clicked:", chipId);
      },
      ...noop,
    },
  },
  render: (args) => {
    return (
      <div className="w-[300px] overflow-hidden">
        <RooftopBanner {...args} />
      </div>
    );
  },
};

export const WithChips: Story = {
  args: {
    header: {
      location: {
        selectedCity: "New York",
        area: "New York",
      },
      notification: {
        hasNotification: false,
      },
      theme: "dark",
    },
    chips: [
      {
        id: "all",
        label: "All",
        leadingIcon: "🏪",
      },
      {
        id: "buy_used_car",
        label: "Buy used car",
        leadingIcon: "🚗",
      },
      {
        id: "sell_car",
        label: "Sell car",
        leadingIcon: "💰",
      },
      {
        id: "get_loans",
        label: "Get loan",
        leadingIcon: "🏦",
      },
      {
        id: "car_check",
        label: "Car check",
        leadingIcon: "🔍",
      },
      {
        id: "new_car",
        label: "New cars",
        leadingIcon: "✨",
      },
    ],
    aqi: {
      text: "AQI 125",
    },
    configuration: {
      theme: "dark",
    },
    actions: {
      onLocationClick: () => {
        console.log("clicked location");
      },

      onAqiClick: () => {
        console.log("clicked AQI");
      },
      onMenuClick: () => {
        console.log("clicked menu");
      },
      onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        console.log("search clicked with event:", e);
      },
      onTabChange: (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        tab: TabData,
        index: number,
      ) => {
        console.log("Chip selected:", index);
      },
      onChipClick: (chipId: string) => {
        console.log("Chip clicked:", chipId);
      },
      ...noop,
    },
  },
  render: (args) => (
    <div className="w-[400px] overflow-x-hidden">
      <RooftopBanner {...args} />
    </div>
  ),
};

const stickySection = (top: number, zIndex = 50): React.CSSProperties => ({
  position: "sticky",
  top,
  zIndex,
});

export const StickyFullBanner: Story = {
  parameters: { layout: "fullscreen" },
  args: {
    tabs: storyTabs,
    header: {
      location: {
        selectedCity: "New York",
        area: "New York",
      },
      notification: {
        hasNotification: false,
      },
      theme: "dark",
    },
    aqi: {
      text: "AQI 89",
    },
    configuration: {
      theme: "dark",
    },
    sectionStyles: {
      header: stickySection(0),
      searchBar: stickySection(56),
      tabs: stickySection(112),
    },
    actions: {
      onLocationClick: () => console.log("clicked location"),
      onAqiClick: () => console.log("clicked AQI"),
      onMenuClick: () => console.log("clicked menu"),
      onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) =>
        console.log("search clicked", e),
      onTabChange: (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        tab: TabData,
        index: number,
      ) => console.log("tab changed:", index),
      onChipClick: (chipId: string) => console.log("chip clicked:", chipId),
      ...noop,
    },
  },
  render: (args) => (
    <div>
      <RooftopBanner {...args} />
      <div className="bg-gray-50 p-6">
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm">
          <p className="font-semibold text-blue-800 mb-1">
            All sections sticky — header, search bar, and tabs each pin
            independently (JS-free)
          </p>
          <p className="text-blue-700">
            Each section uses its own <code>sectionStyles.&lt;section&gt;</code>{" "}
            with stacked <code>top</code> offsets so they accumulate at the top
            of the viewport.
          </p>
        </div>
        {Array.from({ length: 30 }, (_, i) => (
          <div
            key={i}
            className="p-4 mb-3 bg-white rounded-lg shadow-sm border"
          >
            <h3 className="font-semibold text-gray-800">
              Content Block {i + 1}
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              Scroll to verify all banner sections stick at the viewport top.
            </p>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const WithoutAqi: Story = {
  args: {
    tabs: storyTabs,
    header: {
      location: {
        selectedCity: "New York",
        area: "New York",
      },
      notification: {
        hasNotification: false,
      },
      theme: "dark",
    },
    configuration: {
      theme: "dark",
    },
    // No aqi prop - should not show AQI tag
    actions: {
      onLocationClick: () => {
        console.log("clicked location");
      },
      onAqiClick: () => {
        console.log("clicked AQI");
      },
      onMenuClick: () => {
        console.log("clicked menu");
      },
      onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        console.log("search clicked with event:", e);
      },
      onTabChange: (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        tab: TabData,
        index: number,
      ) => {
        console.log("tab changed:", index);
      },
      onChipClick: (chipId: string) => {
        console.log("chip clicked:", chipId);
      },
      ...noop,
    },
  },
  render: (args) => (
    <div className="w-[400px] overflow-x-hidden">
      <RooftopBanner {...args} />
    </div>
  ),
};

export const StickySearchAndTabsOnly: Story = {
  parameters: { layout: "fullscreen" },
  args: {
    tabs: storyTabs,
    header: {
      location: {
        selectedCity: "New York",
        area: "New York",
      },
      notification: {
        hasNotification: false,
      },
      theme: "dark",
    },
    aqi: {
      text: "AQI 156",
    },
    configuration: {
      theme: "dark",
    },
    sectionStyles: {
      searchBar: stickySection(0),
      tabs: stickySection(56),
    },
    actions: {
      onLocationClick: () => console.log("clicked location"),
      onAqiClick: () => console.log("clicked AQI"),
      onMenuClick: () => console.log("clicked menu"),
      onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) =>
        console.log("search clicked", e),
      onTabChange: (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        tab: TabData,
        index: number,
      ) => console.log("tab changed:", index),
      onChipClick: (chipId: string) => console.log("chip clicked:", chipId),
      ...noop,
    },
  },
  render: (args) => (
    <div>
      <RooftopBanner {...args} />
      <div className="bg-gray-50 p-6">
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg text-sm">
          <p className="font-semibold text-amber-800 mb-1">
            Header scrolls off — only search bar and tabs stick (JS-free)
          </p>
          <p className="text-amber-700">
            Header has no <code>sectionStyles</code> so it scrolls normally.
            Search bar sticks at <code>top: 0</code>, tabs stick at{" "}
            <code>top: 56px</code> (below search bar).
          </p>
        </div>
        {Array.from({ length: 30 }, (_, i) => (
          <div
            key={i}
            className="p-4 mb-3 bg-white rounded-lg shadow-sm border"
          >
            <h3 className="font-semibold text-gray-800">
              Content Block {i + 1}
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              Scroll to see the header slide off while search bar and tabs
              stick.
            </p>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const ControlledTabIndex: Story = {
  args: {
    tabs: storyTabs,
    activeTabIndex: 2, // Start with the third tab active
    header: {
      location: {
        selectedCity: "Mumbai",
        area: "Andheri West",
      },
      notification: {
        hasNotification: true,
      },
      theme: "dark",
    },
    aqi: {
      text: "AQI 198",
    },
    configuration: {
      theme: "dark",
    },
    actions: {
      onLocationClick: () => {
        console.log("clicked location");
      },
      onAqiClick: () => {
        console.log("clicked AQI");
      },
      onMenuClick: () => {
        console.log("clicked menu");
      },
      onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        console.log("search clicked with event:", e);
      },
      onTabChange: (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        tab: TabData,
        index: number,
      ) => {
        console.log("Controlled tab changed to index:", index);
      },
      onChipClick: (chipId: string) => {
        console.log("chip clicked:", chipId);
      },
      ...noop,
    },
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTabIndex || 0);

    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: TabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.actions.onTabChange(e, tab, index);
    };

    return (
      <div className="w-[400px] overflow-x-hidden">
        <div className="mb-4 p-4 bg-white rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">External Tab Control</h3>
          <p className="text-sm text-gray-600 mb-3">
            Use buttons below to control the active tab externally via
            activeTabIndex prop:
          </p>
          <div className="flex gap-2 flex-wrap">
            {storyTabs.map((tab, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  activeTab === index
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                Tab {index + 1}: {(tab as unknown as { text: string }).text}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Currently active: Tab {activeTab + 1} (
            {(storyTabs[activeTab] as unknown as { text?: string })?.text})
          </p>
        </div>
        <RooftopBanner
          {...args}
          activeTabIndex={activeTab}
          actions={{
            ...args.actions,
            onTabChange: handleTabChange,
          }}
        />
      </div>
    );
  },
};

export const TabSpecificPlaceholders: Story = {
  args: {
    tabs: storyTabs,
    activeTabIndex: 0,
    header: {
      location: {
        selectedCity: "Delhi",
        area: "Connaught Place",
      },
      notification: {
        hasNotification: false,
      },
      theme: "dark",
    },
    aqi: {
      text: "AQI 245",
    },
    configuration: {
      theme: "dark",
    },
    animationConfig: {
      disableAppBarAnimation: false,
      typingSpeed: 100,
      pauseDuration: 1000,
      clearingSpeed: 50,
    },
    actions: {
      onLocationClick: () => {
        console.log("clicked location");
      },
      onAqiClick: () => {
        console.log("clicked AQI");
      },
      onMenuClick: () => {
        console.log("clicked menu");
      },
      onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        console.log("search clicked with event:", e);
      },
      onTabChange: (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        tab: TabData,
        index: number,
      ) => {
        console.log("Tab changed to:", index, "- Animation will reset");
      },
      onChipClick: (chipId: string) => {
        console.log("chip clicked:", chipId);
      },
      ...noop,
    },
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTabIndex || 0);

    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: TabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.actions.onTabChange(e, tab, index);
    };

    return (
      <div className="w-[400px] overflow-x-hidden">
        <div className="mb-4 p-4 bg-white rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">
            Tab-Specific Placeholders
          </h3>
          <p className="text-sm text-gray-600 mb-3">
            Each tab now has its own placeholder data that animates differently:
          </p>
          <ul className="text-xs text-gray-500">
            <li className="mb-1">
              <strong>All:</strong> "Search for BMW X5, Mercedes C-Class..."
            </li>
            <li className="mb-1">
              <strong>Buy used car:</strong> "Buy BMW 3 Series, Audi A4..."
            </li>
            <li className="mb-1">
              <strong>Sell car:</strong> "Sell your BMW, your Mercedes..."
            </li>
            <li className="mb-1">
              <strong>Get loans:</strong> "Apply for car loan, bike loan..."
            </li>
            <li className="mb-1">
              <strong>Car check:</strong> "Check BMW history, Mercedes
              report..."
            </li>
          </ul>
          <p className="text-xs text-gray-500 mt-2">
            Click different tabs to see placeholder animations reset with new
            content!
          </p>
          <p className="text-xs text-blue-600 mt-1">
            Currently active: Tab {activeTab + 1} (
            {(storyTabs[activeTab] as unknown as { text?: string })?.text})
          </p>
        </div>
        <RooftopBanner
          {...args}
          activeTabIndex={activeTab}
          actions={{
            ...args.actions,
            onTabChange: handleTabChange,
          }}
        />
      </div>
    );
  },
};

export const WithProfileWithoutTabs: Story = {
  args: {
    header: {
      location: {
        selectedCity: "New York",
        area: "New York",
      },
      theme: "dark",
      hasMenu: false,
      profile: {
        name: "John Doe",
        showProfileIcon: true,
      },
    },
    placeholder: {
      fixed: "Search",
      animated: [""],
    },
    animationConfig: {
      disableAppBarAnimation: true,
    },
    tabs: [],
    configuration: {
      theme: "dark",
      backgroundColor: "#392BCB",
    },
    searchBar: {
      theme: "light",
    },
    activity: {
      icon: "heart",
    },
    actions: {
      onLocationClick: () => {
        console.log("clicked location");
      },

      onAqiClick: () => {
        console.log("clicked AQI");
      },
      onMenuClick: () => {
        console.log("clicked menu");
      },
      onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        console.log("search clicked with event:", e);
      },
      onActivityClick: () => {
        console.log("clicked activity");
      },
      onTabChange: () => {
        console.log("tab changed");
      },
      onChipClick: () => {
        console.log("chip clicked");
      },
      onView: () => {
        console.log("view changed");
      },
    },
  },
  render: (args) => {
    return (
      <div className="w-[300px] overflow-hidden">
        <RooftopBanner {...args} />
      </div>
    );
  },
};

export const WithChipsNoIcon: Story = {
  args: {
    placeholder: {
      fixed: "Search for cars, brands, models...",
      animated: ["BMW", "Mercedes", "Audi"],
    },
    hideChipIcons: true,
    tabs: [
      {
        id: "2a7a2929-86dc-4e05-b407-c52ffd74ba22",
        text: "Buy car",
        color: "#392BCB",
        theme: "dark" as const,
        selectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/selected_buy.png",
        unSelectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/unselected_buy.png",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://stage-home-page-india-website.qac24svc.dev/",
          },
          ga: {},
        },
        icon: "",
        selectedIcon: "",
      },
      {
        id: "8af98f32-1edf-458e-948b-8645a36a02fd",
        text: "Sell car",
        color: "#002B88",
        theme: "dark" as const,
        selectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/selected_buy.png",
        unSelectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/unselected_buy.png",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://stage-home-page-india-website.qac24svc.dev/buy-used-cars",
          },
          ga: {},
        },
        icon: "",
        selectedIcon: "",
      },
      {
        id: "2b13eac9-c1f7-4aac-afce-b7cc97523e66",
        text: "Get Loans",
        color: "#2A6B4A",
        theme: "dark" as const,
        selectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/selected_buy.png",
        unSelectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/unselected_buy.png",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://stage-home-page-india-website.qac24svc.dev/sell-car/",
          },
          ga: {},
        },
        icon: "",
        selectedIcon: "",
      },
      {
        id: "99f76584-eba2-45f5-8de8-258501ee41d8",
        text: "Car Service",
        color: "#0463F0",
        theme: "dark" as const,
        selectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/selected_buy.png",
        unSelectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/unselected_buy.png",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://stage-home-page-india-website.qac24svc.dev/loans/",
          },
          ga: {},
        },
        icon: "",
        selectedIcon: "",
      },
      {
        id: "b42f09f0-889b-47b0-a41e-7b5556e6d8fe",
        text: "Hire Driver",
        color: "#6B2100",
        theme: "dark" as const,
        selectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/selected_buy.png",
        unSelectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/unselected_buy.png",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://stage-home-page-india-website.qac24svc.dev/car-check/",
          },
          ga: {},
        },
        icon: "",
        selectedIcon: "",
      },
    ] as unknown as TabData[],
    configuration: {
      theme: "dark",
      backgroundColor: "#4F46E5",
    },
    searchBar: {
      theme: "light",
    },
    activity: {
      icon: "heart-outline",
    },
    showBottomBanner: true,
    media: {
      id: "c008cc89-81ad-4881-8b18-b286bbe788a8",
      alt: "Banner Content",
      url: "https://static-cdn.cars24.com/qa/cms/2026/01/07/2eab387a-1933-4be1-b77f-f8695eb2495aBanner%20Content.png",
      lazy: true,
      type: "image",
    },
    actions: {
      onLocationClick: () => {
        console.log("clicked location");
      },
      onAqiClick: () => {
        console.log("clicked AQI");
      },
      onMenuClick: () => {
        console.log("clicked menu");
      },
      onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        console.log("search clicked with event:", e);
      },
      onTabChange: (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        tab: TabData,
        index: number,
      ) => {
        console.log("Chip selected (no icon): index", index);
      },
      onChipClick: (chipId: string) => {
        console.log("Chip clicked (no icon):", chipId);
      },
      onView: (index: number) => {
        console.log("Chip viewed:", index);
      },
      onActivityClick: () => {
        console.log("Wishlist clicked");
      },
    },
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(0);

    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: TabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.actions.onTabChange(e, tab, index);
    };

    return (
      <div className="w-[400px] overflow-x-hidden">
        <div className="mb-4 p-4 bg-white rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">
            Chips Variant (No Header, No Icons)
          </h3>
          <p className="text-sm text-gray-600 mb-2">
            Clean variant without header, showing text-only chips with wishlist
            icon next to search.
          </p>
          <ul className="text-xs text-gray-500">
            <li className="mb-1">• No header/location section</li>
            <li className="mb-1">
              • Text-only chips (no icons) rendered from tabs data
            </li>
            <li className="mb-1">• Search bar with wishlist heart icon</li>
            <li className="mb-1">• Bottom banner placeholder</li>
            <li className="mb-1">• Same layout as grid variant</li>
            <li className="mb-1">• Matches Figma design</li>
            <li className="font-semibold text-blue-600">
              Currently active:{" "}
              {(args.tabs[activeTab] as unknown as { text?: string })?.text}{" "}
              (index {activeTab})
            </li>
          </ul>
        </div>
        <RooftopBanner
          {...args}
          activeTabIndex={activeTab}
          actions={{
            ...args.actions,
            onTabChange: handleTabChange,
          }}
        />
      </div>
    );
  },
};

export const FigmaGridVariant: Story = {
  args: {
    placeholder: {
      fixed: "Search for cars, brands, models...",
      animated: ["BMW", "Mercedes", "Audi"],
    },
    useGridLayout: true,
    activeTabIndex: 1, // Sell car is active
    tabs: [
      {
        id: "2a7a2929-86dc-4e05-b407-c52ffd74ba22",
        text: "",
        color: "#4736fe",
        theme: "dark" as const,
        selectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/selected_buy.png",
        unSelectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/unselected_buy.png",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://stage-home-page-india-website.qac24svc.dev/",
          },
          ga: {},
        },
        icon: "",
        selectedIcon: "",
      },
      {
        id: "8af98f32-1edf-458e-948b-8645a36a02fd",
        text: "",
        color: "#4736fe",
        theme: "dark" as const,
        selectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/selected_buy.png",
        unSelectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/unselected_buy.png",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://stage-home-page-india-website.qac24svc.dev/buy-used-cars",
          },
          ga: {},
        },
        icon: "",
        selectedIcon: "",
      },
      {
        id: "2b13eac9-c1f7-4aac-afce-b7cc97523e66",
        text: "",
        color: "#2A6B4A",
        theme: "dark" as const,
        selectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/selected_buy.png",
        unSelectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/unselected_buy.png",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://stage-home-page-india-website.qac24svc.dev/sell-car/",
          },
          ga: {},
        },
        icon: "",
        selectedIcon: "",
      },
      {
        id: "99f76584-eba2-45f5-8de8-258501ee41d8",
        text: "",
        color: "#0463F0",
        theme: "dark" as const,
        selectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/selected_buy.png",
        unSelectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/unselected_buy.png",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://stage-home-page-india-website.qac24svc.dev/loans/",
          },
          ga: {},
        },
        icon: "",
        selectedIcon: "",
      },
      {
        id: "b42f09f0-889b-47b0-a41e-7b5556e6d8fe",
        text: "",
        color: "#6B2100",
        theme: "dark" as const,
        selectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/selected_buy.png",
        unSelectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/unselected_buy.png",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://stage-home-page-india-website.qac24svc.dev/car-check/",
          },
          ga: {},
        },
        icon: "",
        selectedIcon: "",
      },
    ] as unknown as TabData[],
    configuration: {
      theme: "dark",
      backgroundColor: "#4736fe",
    },

    activity: {
      icon: "heart-outline",
    },
    showBottomBanner: true,
    media: {
      id: "c008cc89-81ad-4881-8b18-b286bbe788a8",
      alt: "Banner Content",
      url: "https://static-cdn.cars24.com/qa/cms/2026/01/07/2eab387a-1933-4be1-b77f-f8695eb2495aBanner%20Content.png",
      lazy: true,
      type: "image",
    },
    actions: {
      onLocationClick: () => {
        console.log("clicked location");
      },
      onAqiClick: () => {
        console.log("clicked AQI");
      },
      onMenuClick: () => {
        console.log("clicked menu");
      },
      onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        console.log("search clicked with event:", e);
      },
      onTabChange: (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        tab: TabData,
        index: number,
      ) => {
        console.log("Grid tile clicked at index:", index);
      },
      onChipClick: () => {
        console.log("chip clicked");
      },
      onView: (index: number) => {
        console.log("Grid tile viewed:", index);
      },
      onActivityClick: () => {
        console.log("Wishlist clicked");
      },
    },
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTabIndex ?? 1);

    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: TabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.actions.onTabChange(e, tab, index);
    };

    return (
      <div className="w-[400px] overflow-x-hidden">
        <div className="mb-4 p-4 bg-white rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">
            Grid Variant with Tabs Data
          </h3>
          <p className="text-sm text-gray-600 mb-2">
            Uses tabs data structure directly with grid layout. Click tiles to
            change active state.
          </p>
          <ul className="text-xs text-gray-500">
            <li className="mb-1">• No header section</li>
            <li className="mb-1">• Grid tiles rendered from tabs array</li>
            <li className="mb-1">• Click tiles to change active state</li>
            <li className="mb-1">• 70x70px tiles with 12px border radius</li>
            <li className="mb-1">• Gradient background for inactive tiles</li>
            <li className="mb-1">• White background for active tile</li>
            <li className="mb-1">• Geist Bold font, 15px, 18px line-height</li>
            <li className="mb-1">• Brand color: #4736fe (Figma design)</li>
            <li className="mb-1">• Wishlist heart icon next to search</li>
            <li className="mb-1">• Bottom banner placeholder</li>
            <li className="mb-1">
              • Uses selectedImage/unSelectedImage from tabs
            </li>
            <li className="font-semibold text-blue-600">
              Currently active:{" "}
              {(args.tabs[activeTab] as unknown as { text?: string })?.text}{" "}
              (index {activeTab})
            </li>
          </ul>
        </div>
        <RooftopBanner
          {...args}
          activeTabIndex={activeTab}
          actions={{
            ...args.actions,
            onTabChange: handleTabChange,
          }}
        />
      </div>
    );
  },
};

export const WithSingleContextualCard: Story = {
  args: {
    placeholder: {
      fixed: "Search for cars, brands, models...",
      animated: ["BMW", "Mercedes", "Audi"],
    },
    useGridLayout: true,
    activeTabIndex: 0,
    tabs: [
      {
        id: "2a7a2929-86dc-4e05-b407-c52ffd74ba22",
        text: "",
        color: "#392BCB",
        theme: "dark" as const,
        selectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/selected_buy.png",
        unSelectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/unselected_buy.png",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://stage-home-page-india-website.qac24svc.dev/",
          },
          ga: {},
        },
        icon: "",
        selectedIcon: "",
      },
    ] as unknown as TabData[],
    configuration: {
      theme: "dark",
      backgroundColor: "#4736fe",
    },
    searchBar: {
      theme: "light",
    },
    activity: {
      icon: "heart-outline",
    },
    showBottomBanner: true,
    items: [
      {
        id: "contextual-card-1",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          alt: "Featured Car",
          lazy: true,
        },
        leftBadge: {
          iconBackgroundColor: "rgba(71, 54, 254, 1)",
          icon: "currency-rupee",
          text: "15.5 Lakh",
        },
        buName: "BUY USED CAR",
        buColor: "rgba(71, 54, 254, 1)",
        title: "Test drive available: Check out this premium car",
        subTitle: "2023 BMW X5 M Sport",
        badges: [
          { id: "1", title: "Verified" },
          { id: "2", title: "Best Deal" },
        ],
        cta: {
          text: "View Details",
          redirection: {},
        },
        onCardClick: () => console.log("Contextual card clicked"),
        onCtaClick: () => console.log("CTA clicked"),
      },
    ],
    actions: {
      onLocationClick: () => {
        console.log("clicked location");
      },
      onAqiClick: () => {
        console.log("clicked AQI");
      },
      onMenuClick: () => {
        console.log("clicked menu");
      },
      onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        console.log("search clicked with event:", e);
      },
      onTabChange: (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        tab: TabData,
        index: number,
      ) => {
        console.log("Grid tile clicked at index:", index);
      },
      onChipClick: () => {
        console.log("chip clicked");
      },
      onView: (index: number) => {
        console.log("Grid tile viewed:", index);
      },
      onActivityClick: () => {
        console.log("Wishlist clicked");
      },
    },
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTabIndex ?? 0);

    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: TabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.actions.onTabChange(e, tab, index);
    };

    return (
      <div className="w-[400px] overflow-x-hidden">
        <div className="mb-4 p-4 bg-white rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">Single Contextual Card</h3>
          <p className="text-sm text-gray-600 mb-2">
            Shows a single contextual card when only one item is provided.
          </p>
          <ul className="text-xs text-gray-500">
            <li className="mb-1">• Grid tiles at the top</li>
            <li className="mb-1">• Search bar with wishlist icon</li>
            <li className="mb-1">• Single ContextualCard shown at bottom</li>
            <li className="mb-1">• Padding applied for single card</li>
          </ul>
        </div>
        <RooftopBanner
          {...args}
          activeTabIndex={activeTab}
          actions={{
            ...args.actions,
            onTabChange: handleTabChange,
          }}
        />
      </div>
    );
  },
};

export const WithMultipleContextualCardsSlider: Story = {
  args: {
    placeholder: {
      fixed: "Search for cars, brands, models...",
      animated: ["BMW", "Mercedes", "Audi"],
    },
    useGridLayout: true,
    activeTabIndex: 0,
    tabs: [
      {
        id: "2a7a2929-86dc-4e05-b407-c52ffd74ba22",
        text: "",
        color: "#392BCB",
        theme: "dark" as const,
        selectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/selected_buy.png",
        unSelectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/unselected_buy.png",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://stage-home-page-india-website.qac24svc.dev/",
          },
          ga: {},
        },
        icon: "",
        selectedIcon: "",
      },
    ] as unknown as TabData[],
    configuration: {
      theme: "dark",
      backgroundColor: "#4736fe",
    },
    searchBar: {
      theme: "light",
    },
    activity: {
      icon: "heart-outline",
    },
    showBottomBanner: true,
    items: [
      {
        id: "contextual-card-1",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          alt: "BMW X5",
          lazy: true,
        },
        leftBadge: {
          iconBackgroundColor: "rgba(71, 54, 254, 1)",
          icon: "currency-rupee",
          text: "15.5 Lakh",
        },
        buName: "BUY USED CAR",
        buColor: "rgba(71, 54, 254, 1)",
        title: "Test drive available: BMW X5 M Sport",
        subTitle: "2023 BMW X5 M Sport",
        badges: [
          { id: "1", title: "Verified" },
          { id: "2", title: "Best Deal" },
        ],
        cta: {
          text: "View Details",
          redirection: {},
        },
        onCardClick: () => console.log("Card 1 clicked"),
        onCtaClick: () => console.log("CTA 1 clicked"),
      },
      {
        id: "contextual-card-2",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          alt: "Mercedes C-Class",
          lazy: true,
        },
        leftBadge: {
          iconBackgroundColor: "rgba(220, 38, 127, 1)",
          icon: "currency-rupee",
          text: "12.8 Lakh",
        },
        buName: "BUY USED CAR",
        buColor: "rgba(220, 38, 127, 1)",
        title: "Premium sedan with sunroof",
        subTitle: "2022 Mercedes C-Class",
        badges: [
          { id: "1", title: "Premium" },
          { id: "2", title: "Top Rated" },
        ],
        cta: {
          text: "View Details",
          redirection: {},
        },
        onCardClick: () => console.log("Card 2 clicked"),
        onCtaClick: () => console.log("CTA 2 clicked"),
      },
      {
        id: "contextual-card-3",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          alt: "Audi A4",
          lazy: true,
        },
        leftBadge: {
          iconBackgroundColor: "rgba(25, 118, 210, 1)",
          icon: "currency-rupee",
          text: "18.2 Lakh",
        },
        buName: "BUY USED CAR",
        buColor: "rgba(25, 118, 210, 1)",
        title: "Luxury sports sedan available",
        subTitle: "2024 Audi A4 Quattro",
        badges: [{ id: "1", title: "New Arrival" }],
        cta: {
          text: "View Details",
          redirection: {},
        },
        onCardClick: () => console.log("Card 3 clicked"),
        onCtaClick: () => console.log("CTA 3 clicked"),
      },
    ],
    actions: {
      onLocationClick: () => {
        console.log("clicked location");
      },
      onAqiClick: () => {
        console.log("clicked AQI");
      },
      onMenuClick: () => {
        console.log("clicked menu");
      },
      onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        console.log("search clicked with event:", e);
      },
      onTabChange: (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        tab: TabData,
        index: number,
      ) => {
        console.log("Grid tile clicked at index:", index);
      },
      onChipClick: () => {
        console.log("chip clicked");
      },
      onView: (index: number) => {
        console.log("Grid tile viewed:", index);
      },
      onActivityClick: () => {
        console.log("Wishlist clicked");
      },
    },
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTabIndex ?? 0);

    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: TabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.actions.onTabChange(e, tab, index);
    };

    return (
      <div className="w-[400px] overflow-x-hidden">
        <div className="mb-4 p-4 bg-white rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">
            Multiple Contextual Cards with Slider
          </h3>
          <p className="text-sm text-gray-600 mb-2">
            Shows a slider with dots when multiple items are provided. Slider
            displays 1.2 cards per view.
          </p>
          <ul className="text-xs text-gray-500">
            <li className="mb-1">• Grid tiles at the top</li>
            <li className="mb-1">• Search bar with wishlist icon</li>
            <li className="mb-1">• Slider with multiple ContextualCards</li>
            <li className="mb-1">• Shows 1.2 cards per view</li>
            <li className="mb-1">• Dots navigation enabled</li>
            <li className="mb-1">• 0.75rem gap between cards</li>
            <li className="mb-1">• 16px vertical padding (py-4)</li>
            <li className="mb-1">• 12px left padding on first card</li>
            <li className="mb-1">• 12px right padding on last card</li>
          </ul>
        </div>
        <RooftopBanner
          {...args}
          activeTabIndex={activeTab}
          actions={{
            ...args.actions,
            onTabChange: handleTabChange,
          }}
        />
      </div>
    );
  },
};

export const WithLogo: Story = {
  args: {
    tabs: storyTabs,
    header: {
      location: {
        selectedCity: "Gurgaon",
        area: "SAS Tower, Sector 38",
      },
      theme: "dark",
      logo: {
        id: "cars24-logo",
        alt: "Cars24",
        url: "https://static-cdn.cars24.com/prod/cms/2026/01/22/244d7828-5929-4f98-a068-7b2113c83339blue-brand-logo.svg",
        type: "image",
        lazy: false,
      },
      profile: {
        showProfileIcon: true,
      },
    },
    aqi: {
      text: "AQI 142",
    },
    configuration: {
      theme: "dark",
    },
    actions: {
      onLocationClick: () => console.log("location clicked"),
      onAqiClick: () => console.log("AQI clicked"),
      onMenuClick: () => console.log("menu / profile clicked"),
      onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) =>
        console.log("search clicked", e),
      onTabChange: (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        tab: TabData,
        index: number,
      ) => console.log("tab changed:", index),
      onChipClick: (chipId: string) => console.log("chip clicked:", chipId),
      ...noop,
    },
  },
  render: (args) => (
    <div className="w-[375px] overflow-x-hidden">
      <RooftopBanner {...args} />
    </div>
  ),
};

export const WithLogoSticky: Story = {
  parameters: { layout: "fullscreen" },
  args: {
    tabs: storyTabs,
    variant: "image",
    header: {
      location: {
        selectedCity: "Gurgaon",
        area: "SAS Tower, Sector 38",
      },
      theme: "dark",
      logo: {
        id: "cars24-logo",
        alt: "Cars24",
        url: "https://static-cdn.cars24.com/prod/cms/2026/01/22/244d7828-5929-4f98-a068-7b2113c83339blue-brand-logo.svg",
        type: "image",
        lazy: false,
      },
      profile: {
        showProfileIcon: true,
      },
    },
    configuration: {
      theme: "dark",
    },
    sectionStyles: {
      tabs: stickySection(0),
    },
    actions: {
      onLocationClick: () => console.log("location clicked"),
      onAqiClick: () => console.log("AQI clicked"),
      onMenuClick: () => console.log("menu / profile clicked"),
      onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) =>
        console.log("search clicked", e),
      onTabChange: (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        tab: TabData,
        index: number,
      ) => console.log("tab changed:", index),
      onChipClick: (chipId: string) => console.log("chip clicked:", chipId),
      ...noop,
    },
  },
  render: (args) => (
    <div>
      <RooftopBanner {...args} />
      <div className="bg-gray-50 p-6">
        <div className="mb-6 p-4 bg-indigo-50 border border-indigo-200 rounded-lg text-sm">
          <p className="font-semibold text-indigo-800 mb-1">
            Logo variant — tabs stick at top: 0, header scrolls off (JS-free)
          </p>
          <p className="text-indigo-700">
            Uses <code>sectionStyles.tabs</code> with{" "}
            <code>{`{ position: "sticky", top: 0 }`}</code>. The logo header
            scrolls normally while tabs pin at the viewport top.
          </p>
        </div>
        {Array.from({ length: 30 }, (_, i) => (
          <div
            key={i}
            className="p-4 mb-3 bg-white rounded-lg shadow-sm border"
          >
            <h3 className="font-semibold text-gray-800">
              Content Block {i + 1}
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              Scroll to see the logo header slide off while tabs stay pinned.
            </p>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const StickyTabsOnly: Story = {
  parameters: { layout: "fullscreen" },
  args: {
    tabs: storyTabs,
    placeholder: {
      fixed: "Search for cars, brands, models...",
      animated: ["BMW X5", "Mercedes C-Class", "Audi A4"],
    },
    header: {
      location: {
        selectedCity: "Bengaluru",
        area: "Indiranagar",
      },
      notification: {
        hasNotification: true,
      },
      theme: "dark",
    },
    aqi: {
      text: "AQI 178",
    },
    configuration: {
      theme: "dark",
    },
    sectionStyles: {
      tabs: stickySection(0),
    },
    actions: {
      onLocationClick: () => console.log("location clicked"),
      onAqiClick: () => console.log("AQI clicked"),
      onMenuClick: () => console.log("menu clicked"),
      onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) =>
        console.log("search clicked", e),
      onTabChange: (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        tab: TabData,
        index: number,
      ) => console.log("tab changed:", index),
      onChipClick: (chipId: string) => console.log("chip clicked:", chipId),
      onView: (index: number) => console.log("tab viewed:", index),
    },
  },
  render: (args) => (
    <div>
      <RooftopBanner {...args} />
      <div className="bg-gray-50 p-6">
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-sm">
          <p className="font-semibold text-green-800 mb-1">
            Only tabs stick — header and search bar scroll away (JS-free)
          </p>
          <p className="text-green-700">
            Only <code>sectionStyles.tabs</code> has{" "}
            <code>{`{ position: "sticky", top: 0 }`}</code>. Header and search
            bar scroll normally, tabs pin at the viewport top.
          </p>
        </div>
        {Array.from({ length: 30 }, (_, i) => (
          <div
            key={i}
            className="p-4 mb-3 bg-white rounded-lg shadow-sm border"
          >
            <h3 className="font-semibold text-gray-800">
              Content Block {i + 1}
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              Scroll to see header and search bar slide off while tabs stay
              pinned.
            </p>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const ImageVariant: Story = {
  args: {
    tabs: [
      {
        id: "2a7a2929-86dc-4e05-b407-c52ffd74ba22",
        text: "All",
        color: "#392BCB",
        theme: "dark" as const,
        redirection: {},
        icon: {
          id: "21bf362e-6331-46d4-8939-2f87a6b227c3",
          alt: "All unselected icon",
          url: "https://cdn.cars24.com/qa/vehicles/2025/08/22/square-grid-circle%2C%20layout%2C%20grid%2C%20list%2C%20category%2C%20categories-f8ffd41a-e8fa-49c1-a66f-64b8722726a1.png",
          type: "image" as const,
        },
        selectedIcon: {
          id: "cba56ebb-acc6-4d25-8050-b3496d9050c8",
          fallbackUrl:
            "https://cdn.cars24.com/qa/vehicles/2025/08/22/square-grid-circle%2C%20layout%2C%20grid%2C%20list%2C%20category%2C%20categories-1-f44418d4-a8b8-4e63-985b-402a4c462622.png",
        },
        media: {
          id: "all-media",
          alt: "All tab image",
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          type: "image" as const,
          lazy: false,
        },
        selectedMedia: {
          id: "all-selected-media",
          alt: "All tab selected image",
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          type: "image" as const,
          lazy: false,
        },
        placeholder: {
          fixed: "Search for",
          animated: ["BMW X5", "Mercedes C-Class", "Toyota Camry"],
        },
      },
      {
        id: "8af98f32-1edf-458e-948b-8645a36a02fd",
        text: "Buy used car",
        color: "#2563EB",
        theme: "dark" as const,
        redirection: {},
        icon: {
          id: "cc79f295-3553-4ebf-b32c-e017d4310b41",
          alt: "Buy used car unselected",
          url: "https://cdn.cars24.com/qa/vehicles/2025/08/22/Buy%20used%20car%20unselected-e16f4636-9fbc-4c6b-9729-ff3f7c6740b3.png",
          type: "image" as const,
        },
        selectedIcon: {
          id: "16545030-bd88-4577-a03a-2e0c5977921e",
          fallbackUrl:
            "https://cdn.cars24.com/qa/vehicles/2025/08/22/Buy%20used%20car%20selected-2-d0f45bc2-0258-4148-9166-505eb3fd6e01.png",
        },
        media: {
          id: "buy-media",
          alt: "Buy used car image",
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          type: "image" as const,
          lazy: false,
        },
        selectedMedia: {
          id: "buy-selected-media",
          alt: "Buy used car selected image",
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          type: "image" as const,
          lazy: false,
        },
        placeholder: {
          fixed: "Buy",
          animated: ["BMW 3 Series", "Audi A4", "Honda Accord"],
        },
      },
      {
        id: "2b13eac9-c1f7-4aac-afce-b7cc97523e66",
        text: "Sell car",
        color: "#DC2626",
        theme: "dark" as const,
        redirection: {},
        icon: {
          id: "ed7c519b-96a0-4407-8266-891ef9f459ab",
          alt: "Sell car unselected",
          url: "https://cdn.cars24.com/qa/vehicles/2025/08/22/Sell%20car%20unselected-1fb30b21-b185-46db-b50a-fc2c6f8ea8c1.png",
          type: "image" as const,
        },
        selectedIcon: {
          id: "c322baa9-e5a0-43e0-b222-60f6fe721d40",
          fallbackUrl:
            "https://cdn.cars24.com/qa/vehicles/2025/08/22/Sell%20car%20selected-4905e735-7c55-4449-9325-ce7578c6e8a1.png",
        },
        media: {
          id: "sell-media",
          alt: "Sell car image",
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          type: "image" as const,
          lazy: false,
        },
        selectedMedia: {
          id: "sell-selected-media",
          alt: "Sell car selected image",
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          type: "image" as const,
          lazy: false,
        },
        placeholder: {
          fixed: "Sell",
          animated: ["your BMW", "your Mercedes", "your Audi"],
        },
      },
      {
        id: "99f76584-eba2-45f5-8de8-258501ee41d8",
        text: "Get loans",
        color: "#059669",
        theme: "dark" as const,
        redirection: {},
        icon: {
          id: "03d4f7be-f885-4bfa-9c63-75a603f8e68c",
          alt: "Get loans unselected",
          url: "https://cdn.cars24.com/qa/vehicles/2025/08/22/Get%20loans%20unselected-1ec3e0a2-79bd-453c-b542-e5cb14d4716f.png",
          type: "image" as const,
        },
        selectedIcon: {
          id: "ddc45488-a0bc-40cc-9ef7-c491998a5870",
          fallbackUrl:
            "https://cdn.cars24.com/qa/vehicles/2025/08/22/Get%20loans%20selected-313ee0be-bb72-48d6-97f2-d3fc21b16251.png",
        },
        media: {
          id: "loans-media",
          alt: "Get loans image",
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          type: "image" as const,
          lazy: false,
        },
        selectedMedia: {
          id: "loans-selected-media",
          alt: "Get loans selected image",
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          type: "image" as const,
          lazy: false,
        },
        placeholder: {
          fixed: "Apply for",
          animated: ["car loan", "bike loan", "personal loan"],
        },
      },
      {
        id: "b42f09f0-889b-47b0-a41e-7b5556e6d8fe",
        text: "Car check",
        color: "#EA580C",
        theme: "dark" as const,
        redirection: {},
        icon: {
          id: "6f3b727d-a417-4c4f-b939-838245654915",
          alt: "Car check unselected",
          url: "https://cdn.cars24.com/qa/vehicles/2025/08/22/Car%20check%20unselected-56a04bba-6456-4780-8945-cf42cfbed2e4.png",
          type: "image" as const,
        },
        selectedIcon: {
          id: "4bbdaeea-ed8e-4bd3-8995-8ec7c2f1b9f5",
          fallbackUrl:
            "https://cdn.cars24.com/qa/vehicles/2025/08/22/Car%20check%20selected-2801781a-9e03-40f2-b36b-aacab7ffdaf5.png",
        },
        media: {
          id: "carcheck-media",
          alt: "Car check image",
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          type: "image" as const,
          lazy: false,
        },
        selectedMedia: {
          id: "carcheck-selected-media",
          alt: "Car check selected image",
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
          type: "image" as const,
          lazy: false,
        },
        placeholder: {
          fixed: "Check",
          animated: ["BMW history", "Mercedes report", "Honda inspection"],
        },
      },
    ] as unknown as TabData[],
    variant: "image",
    header: {
      location: {
        selectedCity: "Mumbai",
        area: "Bandra West",
      },
      notification: {
        hasNotification: false,
      },
      theme: "dark",
    },
    aqi: {
      text: "AQI 134",
    },
    configuration: {
      theme: "dark",
    },
    sectionStyles: {
      searchBar: stickySection(0),
      tabs: stickySection(-6, 10),
    },
    actions: {
      onLocationClick: () => console.log("location clicked"),
      onAqiClick: () => console.log("AQI clicked"),
      onMenuClick: () => console.log("menu clicked"),
      onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) =>
        console.log("search clicked", e),
      onTabChange: (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        tab: TabData,
        index: number,
      ) => console.log("tab changed:", index),
      onChipClick: (chipId: string) => console.log("chip clicked:", chipId),
      onView: (index: number) => console.log("tab viewed:", index),
    },
  },
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <div>
      <RooftopBanner {...args} />
      <div className="bg-gray-50 p-6">
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg text-sm">
          <p className="font-semibold text-amber-800 mb-1">
            Image variant — search bar sticks at top: 0, tabs at top: -6px
            (JS-free)
          </p>
          <p className="text-amber-700">
            Header scrolls off. Search bar pins at the viewport top. Tabs pin at{" "}
            <code>top: -6px</code> so they tuck slightly under the viewport
            edge.
          </p>
        </div>
        {Array.from({ length: 30 }, (_, i) => (
          <div
            key={i}
            className="p-4 mb-3 bg-white rounded-lg shadow-sm border"
          >
            <h3 className="font-semibold text-gray-800">
              Content Block {i + 1}
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              Scroll to see the header slide off while search bar and tabs
              stick.
            </p>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const HeaderOnly: Story = {
  args: {
    tabs: [],
    header: {
      location: {
        selectedCity: "Gurgaon",
        area: "SAS Tower, Sector 38",
      },
      theme: "dark",
      logo: {
        id: "vi-logo",
        alt: "Vehicle Info",
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/24/132e0601-0bc3-4785-9a66-7b1950be25baBrand%3DVehicle%20Info%2C%20Light%20mode%3DNo.png",
        type: "image",
        lazy: false,
      },
    },
    headerActions: [
      {
        leftIcon: "magnifying-glass-outline",
        ariaLabel: "Search",
        onClick: () => console.log("search clicked"),
      },
      {
        leftIcon: "garage-outline",
        label: "My garage",
        onClick: () => console.log("my garage clicked"),
      },
      {
        leftIcon: "people-outline",
        ariaLabel: "Profile",
        onClick: () => console.log("profile clicked"),
      },
    ],
    configuration: {
      theme: "dark",
      backgroundColor: "#392BCB",
    },
    actions: {
      onLocationClick: () => console.log("location clicked"),
      onAqiClick: () => {},
      onMenuClick: () => console.log("clicked menu"),
      onSearchClick: () => {},
      onTabChange: () => {},
      onChipClick: () => {},
      ...noop,
    },
  },
  render: (args) => (
    <div className="w-[360px] overflow-x-hidden">
      <RooftopBanner {...args} />
    </div>
  ),
};

export const StickyGridLayoutWithChips: Story = {
  parameters: { layout: "fullscreen" },
  args: {
    placeholder: {
      fixed: "Search for cars, brands, models...",
      animated: ["BMW", "Mercedes", "Audi"],
    },
    useGridLayout: true,
    activeTabIndex: 1,
    tabs: [
      {
        id: "2a7a2929-86dc-4e05-b407-c52ffd74ba22",
        text: "Buy car",
        color: "#4736fe",
        theme: "dark" as const,
        selectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/selected_buy.png",
        unSelectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/unselected_buy.png",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://stage-home-page-india-website.qac24svc.dev/",
          },
          ga: {},
        },
        icon: "",
        selectedIcon: "",
      },
      {
        id: "8af98f32-1edf-458e-948b-8645a36a02fd",
        text: "Sell car",
        color: "#2A6B4A",
        theme: "dark" as const,
        selectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/selected_buy.png",
        unSelectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/unselected_buy.png",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://stage-home-page-india-website.qac24svc.dev/sell-car/",
          },
          ga: {},
        },
        icon: "",
        selectedIcon: "",
      },
      {
        id: "99f76584-eba2-45f5-8de8-258501ee41d8",
        text: "Loans",
        color: "#0463F0",
        theme: "dark" as const,
        selectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/selected_buy.png",
        unSelectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/unselected_buy.png",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://stage-home-page-india-website.qac24svc.dev/loans/",
          },
          ga: {},
        },
        icon: "",
        selectedIcon: "",
      },
      {
        id: "b42f09f0-889b-47b0-a41e-7b5556e6d8fe",
        text: "Car check",
        color: "#6B2100",
        theme: "dark" as const,
        selectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/selected_buy.png",
        unSelectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/unselected_buy.png",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://stage-home-page-india-website.qac24svc.dev/car-check/",
          },
          ga: {},
        },
        icon: "",
        selectedIcon: "",
      },
      {
        id: "1144a061-54cf-44a0-887d-512154bfdcc4",
        text: "Challan",
        color: "#206B6E",
        theme: "dark" as const,
        selectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/selected_buy.png",
        unSelectedImage:
          "https://ik.imagekit.io/cars24uae/dummy/unselected_buy.png",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://stage-home-page-india-website.qac24svc.dev/vehicle-challan/",
          },
          ga: {},
        },
        icon: "",
        selectedIcon: "",
      },
    ] as unknown as TabData[],
    configuration: {
      theme: "dark",
      backgroundColor: "#4736fe",
    },
    searchBar: {
      theme: "light",
    },
    sectionStyles: {
      gridLayout: stickySection(0),
      searchBar: stickySection(86),
    },
    activity: {
      icon: "heart-outline",
    },
    showBottomBanner: true,
    media: {
      id: "c008cc89-81ad-4881-8b18-b286bbe788a8",
      alt: "Banner Content",
      url: "https://static-cdn.cars24.com/qa/cms/2026/01/07/2eab387a-1933-4be1-b77f-f8695eb2495aBanner%20Content.png",
      lazy: true,
      type: "image",
    },
    actions: {
      onLocationClick: () => console.log("clicked location"),
      onAqiClick: () => console.log("clicked AQI"),
      onMenuClick: () => console.log("clicked menu"),
      onSearchClick: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) =>
        console.log("search clicked", e),
      onTabChange: (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        tab: TabData,
        index: number,
      ) => console.log("Grid tile clicked at index:", index),
      onChipClick: () => console.log("chip clicked"),
      onView: (index: number) => console.log("Grid tile viewed:", index),
      onActivityClick: () => console.log("Activity clicked"),
    },
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTabIndex ?? 1);

    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: TabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.actions.onTabChange(e, tab, index);
    };

    return (
      <div>
        <RooftopBanner
          {...args}
          activeTabIndex={activeTab}
          actions={{
            ...args.actions,
            onTabChange: handleTabChange,
          }}
        />
        <div className="bg-gray-50 p-6">
          <div className="mb-6 p-4 bg-purple-50 border border-purple-200 rounded-lg text-sm">
            <p className="font-semibold text-purple-800 mb-1">
              Grid layout — grid tiles and search bar stick independently
              (JS-free)
            </p>
            <p className="text-purple-700">
              <code>sectionStyles.gridLayout</code> sticks at{" "}
              <code>top: 0</code>, <code>sectionStyles.searchBar</code> sticks
              at <code>top: 86px</code> (below grid tiles).
            </p>
          </div>
          {Array.from({ length: 30 }, (_, i) => (
            <div
              key={i}
              className="p-4 mb-3 bg-white rounded-lg shadow-sm border"
            >
              <h3 className="font-semibold text-gray-800">
                Content Block {i + 1}
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                Scroll to see grid tiles and search bar stick at the top.
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  },
};

// ─── headerActions: IconButton cases ─────────────────────────────────────────
// When headerActions items have NO label, RooftopBanner renders each as an
// IconButton.  The button theme is derived from the banner's configuration:
//   dark banner  →  theme="gray"      (bg-white-alpha-20, white icon)
//   light banner →  theme="tertiary"  (bg-transparent, slate-900 icon)

export const WithIconButtonActionsDark: Story = {
  name: "HeaderActions — IconButton (dark theme)",
  args: {
    tabs: storyTabs,
    header: {
      location: { selectedCity: "Gurgaon", area: "SAS Tower, Sector 38" },
      theme: "dark",
      hasMenu: false,
    },
    headerActions: [
      {
        leftIcon: "magnifying-glass-outline",
        ariaLabel: "Search",
        onClick: () => console.log("search clicked"),
      },
      {
        leftIcon: "heart-like-outline",
        ariaLabel: "Wishlist",
        onClick: () => console.log("wishlist clicked"),
      },
      {
        leftIcon: "people-outline",
        ariaLabel: "Profile",
        onClick: () => console.log("profile clicked"),
      },
    ],
    configuration: {
      theme: "dark",
      backgroundColor: "#392BCB",
    },
    actions: {
      onLocationClick: () => console.log("location clicked"),
      onAqiClick: () => {},
      onMenuClick: () => {},
      onSearchClick: () => {},
      onTabChange: () => {},
      onChipClick: () => {},
      ...noop,
    },
  },
  render: (args) => (
    <div className="w-[375px] overflow-x-hidden">
      <RooftopBanner {...args} />
    </div>
  ),
};

export const WithIconButtonActionsLight: Story = {
  name: "HeaderActions — IconButton (light theme)",
  args: {
    tabs: storyTabs,
    header: {
      location: { selectedCity: "Gurgaon", area: "SAS Tower, Sector 38" },
      theme: "light",
      hasMenu: false,
    },
    headerActions: [
      {
        leftIcon: "magnifying-glass-outline",
        ariaLabel: "Search",
        onClick: () => console.log("search clicked"),
      },
      {
        leftIcon: "heart-like-outline",
        ariaLabel: "Wishlist",
        onClick: () => console.log("wishlist clicked"),
      },
      {
        leftIcon: "people-outline",
        ariaLabel: "Profile",
        onClick: () => console.log("profile clicked"),
      },
    ],
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
    },
    searchBar: { theme: "light" },
    actions: {
      onLocationClick: () => console.log("location clicked"),
      onAqiClick: () => {},
      onMenuClick: () => {},
      onSearchClick: () => {},
      onTabChange: () => {},
      onChipClick: () => {},
      ...noop,
    },
  },
  render: (args) => (
    <div className="w-[375px] overflow-x-hidden">
      <RooftopBanner {...args} />
    </div>
  ),
};

// ─── headerActions: ChipButton cases ─────────────────────────────────────────
// When headerActions items have a label, RooftopBanner renders each as a
// ChipButton.  The button variant is derived from the banner's configuration:
//   dark banner  →  variant="translucent"  (bg-white-alpha-10, white text)
//   light banner →  variant="white"        (bg-white, black text)

export const WithChipButtonActionsDark: Story = {
  name: "HeaderActions — ChipButton (dark theme)",
  args: {
    tabs: storyTabs,
    header: {
      location: { selectedCity: "Mumbai", area: "Andheri West" },
      theme: "dark",
      hasMenu: false,
    },
    headerActions: [
      {
        leftIcon: "garage-outline",
        label: "My Garage",
        onClick: () => console.log("garage clicked"),
      },
      {
        leftIcon: "currency-rupee-outline",
        label: "Get Loan",
        onClick: () => console.log("loan clicked"),
      },
    ],
    configuration: {
      theme: "dark",
      backgroundColor: "#0F172B",
    },
    actions: {
      onLocationClick: () => console.log("location clicked"),
      onAqiClick: () => {},
      onMenuClick: () => {},
      onSearchClick: () => {},
      onTabChange: () => {},
      onChipClick: () => {},
      ...noop,
    },
  },
  render: (args) => (
    <div className="w-[375px] overflow-x-hidden">
      <RooftopBanner {...args} />
    </div>
  ),
};

export const WithChipButtonActionsLight: Story = {
  name: "HeaderActions — ChipButton (light theme)",
  args: {
    tabs: storyTabs,
    header: {
      location: { selectedCity: "Mumbai", area: "Andheri West" },
      theme: "light",
      hasMenu: false,
    },
    headerActions: [
      {
        leftIcon: "garage-outline",
        label: "My Garage",
        onClick: () => console.log("garage clicked"),
      },
      {
        leftIcon: "currency-rupee-outline",
        label: "Get Loan",
        onClick: () => console.log("loan clicked"),
      },
    ],
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
    },
    searchBar: { theme: "light" },
    actions: {
      onLocationClick: () => console.log("location clicked"),
      onAqiClick: () => {},
      onMenuClick: () => {},
      onSearchClick: () => {},
      onTabChange: () => {},
      onChipClick: () => {},
      ...noop,
    },
  },
  render: (args) => (
    <div className="w-[375px] overflow-x-hidden">
      <RooftopBanner {...args} />
    </div>
  ),
};
