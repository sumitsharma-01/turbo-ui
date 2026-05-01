import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import SegmentTabs, { EmptyState, TabSpinner } from "./index";
import type { SegmentTab, EmptyStateData } from "./index";

const meta: Meta<typeof SegmentTabs> = {
  title: "Components/SegmentTabs",
  component: SegmentTabs,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["light", "dark"],
      description: "Visual style variant of the segment control",
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
      description: "Size of the segment control",
    },
    fullWidth: {
      control: { type: "boolean" },
      description: "Whether tabs should take full width",
    },
    tabs: {
      control: { type: "object" },
      description: "Array of tab objects",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const basicTabs: SegmentTab[] = [
  { id: "tab1", label: "Tab 1" },
  { id: "tab2", label: "Tab 2" },
  { id: "tab3", label: "Tab 3" },
];

const iconTabs: SegmentTab[] = [
  { id: "home", label: "Home", leadingIcon: "home" },
  { id: "profile", label: "Profile", leadingIcon: "user" },
  { id: "settings", label: "Settings", leadingIcon: "gear" },
];

const mixedIconTabs: SegmentTab[] = [
  { id: "tab1", label: "Label", leadingIcon: "check" },
  { id: "tab2", label: "Label" },
  { id: "tab3", label: "Label", trailingIcon: "arrow-right" },
];

export const LightVariant: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    return (
      <SegmentTabs
        tabs={basicTabs}
        variant="light"
        size="md"
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
};

export const DarkVariant: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    return (
      <SegmentTabs
        tabs={basicTabs}
        variant="dark"
        size="md"
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
};

export const BrandVariant: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    return (
      <SegmentTabs
        tabs={basicTabs}
        variant="brand"
        size="md"
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Brand variant with brand blue background on active tab, white text, and no border.",
      },
    },
  },
};

export const SmallSize: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    return (
      <SegmentTabs
        tabs={basicTabs}
        variant="light"
        size="sm"
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
};

export const MediumSize: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    return (
      <SegmentTabs
        tabs={basicTabs}
        variant="light"
        size="md"
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
};

export const LargeSize: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    return (
      <SegmentTabs
        tabs={basicTabs}
        variant="light"
        size="lg"
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
};

export const WithLeadingIcons: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("home");
    return (
      <SegmentTabs
        tabs={iconTabs}
        variant="light"
        size="md"
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
};

export const WithMixedIcons: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    return (
      <SegmentTabs
        tabs={mixedIconTabs}
        variant="light"
        size="md"
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
};

export const WithDisabledTab: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    const tabs = [
      { id: "tab1", label: "Active" },
      { id: "tab2", label: "Normal" },
      { id: "tab3", label: "Disabled", disabled: true },
      { id: "tab4", label: "Normal" },
    ];
    return (
      <SegmentTabs
        tabs={tabs}
        variant="light"
        size="md"
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
};

export const FullWidth: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    return (
      <SegmentTabs
        tabs={basicTabs}
        variant="light"
        size="md"
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
  parameters: {
    layout: "padded",
  },
};

export const TwoTabs: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    const tabs = [
      { id: "tab1", label: "Label" },
      { id: "tab2", label: "Label" },
    ];
    return (
      <SegmentTabs
        tabs={tabs}
        variant="light"
        size="md"
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
};

export const FourTabs: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    const tabs = [
      { id: "tab1", label: "Label" },
      { id: "tab2", label: "Label" },
      { id: "tab3", label: "Label" },
      { id: "tab4", label: "Label" },
    ];
    return (
      <SegmentTabs
        tabs={tabs}
        variant="light"
        size="md"
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
};

export const FiveTabs: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    const tabs = [
      { id: "tab1", label: "Label" },
      { id: "tab2", label: "Label" },
      { id: "tab3", label: "Label" },
      { id: "tab4", label: "Label" },
      { id: "tab5", label: "Label" },
    ];
    return (
      <SegmentTabs
        tabs={tabs}
        variant="light"
        size="md"
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
};

export const InteractiveExample: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");

    return (
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-semibold mb-4">Light Variant</h3>
          <SegmentTabs
            tabs={basicTabs}
            variant="light"
            size="md"
            activeTabId={activeTab}
            onTabChange={setActiveTab}
          />
          <p className="mt-4 text-sm text-slate-600">
            Active Tab: <strong>{activeTab}</strong>
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Dark Variant</h3>
          <SegmentTabs
            tabs={basicTabs}
            variant="dark"
            size="md"
            activeTabId={activeTab}
            onTabChange={setActiveTab}
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">With Icons</h3>
          <SegmentTabs
            tabs={iconTabs}
            variant="light"
            size="md"
            activeTabId={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
      </div>
    );
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          "Interactive example demonstrating state management and tab switching with slide animation.",
      },
    },
  },
};

export const AllSizesComparison: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    return (
      <div className="space-y-6">
        <div>
          <p className="text-sm text-slate-600 mb-2">Small</p>
          <SegmentTabs
            tabs={basicTabs}
            variant="light"
            size="sm"
            activeTabId={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
        <div>
          <p className="text-sm text-slate-600 mb-2">Medium</p>
          <SegmentTabs
            tabs={basicTabs}
            variant="light"
            size="md"
            activeTabId={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
        <div>
          <p className="text-sm text-slate-600 mb-2">Large</p>
          <SegmentTabs
            tabs={basicTabs}
            variant="light"
            size="lg"
            activeTabId={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
      </div>
    );
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story: "Comparison of all available sizes.",
      },
    },
  },
};

export const AllVariantsComparison: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    return (
      <div className="space-y-6">
        <div>
          <p className="text-sm text-slate-600 mb-2">Light</p>
          <SegmentTabs
            tabs={basicTabs}
            variant="light"
            size="md"
            activeTabId={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
        <div>
          <p className="text-sm text-slate-600 mb-2">Dark</p>
          <SegmentTabs
            tabs={basicTabs}
            variant="dark"
            size="md"
            activeTabId={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
        <div>
          <p className="text-sm text-slate-600 mb-2">Brand</p>
          <SegmentTabs
            tabs={basicTabs}
            variant="brand"
            size="md"
            activeTabId={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
      </div>
    );
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story: "Comparison of all available variants.",
      },
    },
  },
};

export const RoundedVariant: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    return (
      <SegmentTabs
        tabs={basicTabs}
        variant="light"
        size="md"
        rounded={true}
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          "Fully rounded variant with border-radius: 99px (rounded-full) applied to container, slider, and tabs.",
      },
    },
  },
};

export const RoundedVsDefault: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    return (
      <div className="space-y-6">
        <div>
          <p className="text-sm text-slate-600 mb-2">Default</p>
          <SegmentTabs
            tabs={basicTabs}
            variant="light"
            size="md"
            rounded={false}
            activeTabId={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
        <div>
          <p className="text-sm text-slate-600 mb-2">Rounded</p>
          <SegmentTabs
            tabs={basicTabs}
            variant="light"
            size="md"
            rounded={true}
            activeTabId={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
      </div>
    );
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story: "Comparison of default border radius vs fully rounded variant.",
      },
    },
  },
};

export const RoundedWithIcons: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("home");
    return (
      <SegmentTabs
        tabs={iconTabs}
        variant="light"
        size="md"
        rounded={true}
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story: "Rounded variant with leading icons.",
      },
    },
  },
};

export const BrandWithIcons: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("home");
    return (
      <SegmentTabs
        tabs={iconTabs}
        variant="brand"
        size="md"
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          "Brand variant with leading icons. Active tab has brand blue background with white text and icons.",
      },
    },
  },
};

export const BrandRounded: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    return (
      <SegmentTabs
        tabs={basicTabs}
        variant="brand"
        size="md"
        rounded={true}
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story: "Brand variant with fully rounded style.",
      },
    },
  },
};

const tabsWithContent: SegmentTab[] = [
  {
    id: "tab1",
    label: "Alerts",
  },
  {
    id: "tab2",
    label: "Messages",
  },
  {
    id: "tab3",
    label: "Settings",
  },
];

export const WithContentArea: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    return (
      <SegmentTabs
        tabs={tabsWithContent}
        variant="light"
        size="md"
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          "Tabs with optional content areas. Each tab can display an icon, heading, and subheading when active.",
      },
    },
  },
};

export const ContentAreaMobile: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    const tabs = [
      { id: "tab1", label: "Notifications" },
      { id: "tab2", label: "Inbox" },
      { id: "tab3", label: "Tasks" },
    ];
    return (
      <SegmentTabs
        tabs={tabs}
        variant="light"
        size="sm"
        activeTabId={activeTab}
        onTabChange={setActiveTab}
      />
    );
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story: "Mobile-optimized tabs with content areas for empty states.",
      },
    },
    viewport: {
      defaultViewport: "mobile1",
    },
  },
};

export const InteractiveMobileWithContent: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("alerts");

    const mobileTabs = [
      {
        id: "alerts",
        label: "Alerts",
        content: {
          icon: "bell",
          heading: "You're all caught up!",
          subheading:
            "There are no alerts right now. Check back later for updates.",
        },
      },
      {
        id: "messages",
        label: "Messages",
        content: {
          icon: "message",
          heading: "No messages yet",
          subheading: "When you receive messages, they'll appear here.",
        },
      },
      {
        id: "profile",
        label: "Profile",
        content: {
          icon: "user",
          heading: "Your Profile",
          subheading: "Manage your account settings and preferences.",
        },
      },
    ];

    return (
      <div className="max-w-md mx-auto">
        <SegmentTabs
          tabs={mobileTabs}
          variant="light"
          size="sm"
          fullWidth
          activeTabId={activeTab}
          onTabChange={setActiveTab}
        />
      </div>
    );
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          "Interactive mobile example with content areas that change based on the active tab.",
      },
    },
  },
};

// EmptyState Component Stories
// Using a bell icon SVG as data URL for better reliability
const bellIconSvg = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 24 24' fill='none' stroke='%236366f1' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9'%3E%3C/path%3E%3Cpath d='M13.73 21a2 2 0 0 1-3.46 0'%3E%3C/path%3E%3C/svg%3E`;

const emptyStateExample: EmptyStateData = {
  media: {
    url: bellIconSvg,
    aspectRatio: 1,
    type: "IMAGE",
  },
  title: "You're all caught up!",
  description: "There are no alerts right now. Check back later for updates.",
};

export const EmptyStateBasic: StoryObj<typeof EmptyState> = {
  render: () => (
    <div className="w-full min-w-[400px]">
      <EmptyState data={emptyStateExample} />
    </div>
  ),
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          "Basic empty state component with image, title, and description.",
      },
    },
  },
};

export const EmptyStateWithDifferentAspectRatio: StoryObj<typeof EmptyState> = {
  render: () => {
    const calendarIconSvg = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='90' viewBox='0 0 24 24' fill='none' stroke='%236366f1' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='4' width='18' height='18' rx='2' ry='2'%3E%3C/rect%3E%3Cline x1='16' y1='2' x2='16' y2='6'%3E%3C/line%3E%3Cline x1='8' y1='2' x2='8' y2='6'%3E%3C/line%3E%3Cline x1='3' y1='10' x2='21' y2='10'%3E%3C/line%3E%3C/svg%3E`;

    return (
      <EmptyState
        data={{
          media: {
            url: calendarIconSvg,
            aspectRatio: 16 / 9,
            type: "IMAGE",
          },
          title: "No upcoming appointments",
          description:
            "You don't have any appointments scheduled at the moment.",
        }}
      />
    );
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story: "Empty state with 16:9 aspect ratio image.",
      },
    },
  },
};

export const WithBackendEmptyStates: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("alerts");

    // SVG icons as data URLs for better reliability
    const alertsIconSvg = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 24 24' fill='none' stroke='%236366f1' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9'%3E%3C/path%3E%3Cpath d='M13.73 21a2 2 0 0 1-3.46 0'%3E%3C/path%3E%3C/svg%3E`;
    const appointmentsIconSvg = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 24 24' fill='none' stroke='%238b5cf6' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='4' width='18' height='18' rx='2' ry='2'%3E%3C/rect%3E%3Cline x1='16' y1='2' x2='16' y2='6'%3E%3C/line%3E%3Cline x1='8' y1='2' x2='8' y2='6'%3E%3C/line%3E%3Cline x1='3' y1='10' x2='21' y2='10'%3E%3C/line%3E%3C/svg%3E`;
    const ordersIconSvg = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 24 24' fill='none' stroke='%23ec4899' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z'%3E%3C/path%3E%3Cline x1='3' y1='6' x2='21' y2='6'%3E%3C/line%3E%3Cpath d='M16 10a4 4 0 0 1-8 0'%3E%3C/path%3E%3C/svg%3E`;

    // Example backend data structure
    const backendTabs: SegmentTab[] = [
      {
        id: "94dbd659-8ea4-4a19-8b32-2171e9c97c54",
        key: "alerts",
        label: "Alerts",
        emptyData: {
          media: {
            url: alertsIconSvg,
            aspectRatio: 1,
            type: "IMAGE",
          },
          title: "You're all caught up!",
          description:
            "There are no alerts right now. Check back later for updates.",
        },
      },
      {
        id: "35e65d27-0958-4690-917d-9830c10b5a21",
        key: "appointments",
        label: "Appointments",
        emptyData: {
          media: {
            url: appointmentsIconSvg,
            aspectRatio: 1,
            type: "IMAGE",
          },
          title: "No upcoming appointments",
          description:
            "You don't have any appointments scheduled at the moment.",
        },
      },
      {
        id: "dc9aa65c-e2b7-4cbc-b70c-a061bc0e58bd",
        key: "orders",
        label: "Orders",
        emptyData: {
          media: {
            url: ordersIconSvg,
            aspectRatio: 1,
            type: "IMAGE",
          },
          title: "No orders yet",
          description:
            "Your order history will appear here once you place an order.",
        },
      },
    ];

    // Simulate empty tab content (all tabs are empty)
    const tabContent: Record<string, unknown[]> = {
      alerts: [],
      appointments: [],
      orders: [],
    };

    // Find the active tab data
    const currentTab = backendTabs.find(
      (tab) => (tab.key || tab.id) === activeTab,
    );

    return (
      <div className="max-w-2xl mx-auto">
        <SegmentTabs
          tabs={backendTabs}
          activeTabId={activeTab}
          onTabChange={setActiveTab}
          variant="light"
          size="md"
        />

        <div className="mt-6 border border-slate-200 rounded-lg flex items-center justify-center bg-white w-full">
          {/* Show empty state if no content and emptyData is available */}
          {tabContent[activeTab]?.length === 0 && currentTab?.emptyData ? (
            <div className="w-full">
              <EmptyState data={currentTab.emptyData} />
            </div>
          ) : (
            <div className="p-6">
              {/* Your actual tab content would go here */}
              <p className="text-slate-600">Content for {activeTab}</p>
            </div>
          )}
        </div>
      </div>
    );
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          "Complete example showing tabs with backend-driven empty states. Each tab displays its corresponding empty state when there's no content.",
      },
    },
  },
};

export const EmptyStateCustomStyling: StoryObj<typeof EmptyState> = {
  render: () => (
    <div className="w-full min-w-[400px] max-w-2xl mx-auto">
      <EmptyState
        data={emptyStateExample}
        className="bg-slate-50 rounded-xl p-12 border-2 border-dashed border-slate-300"
      />
    </div>
  ),
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story: "Empty state with custom styling using className prop.",
      },
    },
  },
};

// Full Mobile App Page Example
export const FullMobileAppPage: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("alerts");
    const [activeBottomNav, setActiveBottomNav] = useState("activity");
    const [activeTopNav, setActiveTopNav] = useState("all");

    // Bell icon SVG with better styling to match reference
    const alertsIconSvg = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z' fill='%235b7cfa'/%3E%3C/svg%3E`;
    const appointmentsIconSvg = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z' fill='%238b5cf6'/%3E%3C/svg%3E`;
    const ordersIconSvg = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2zm6 16H6V8h2v2c0 .55.45 1 1 1s1-.45 1-1V8h4v2c0 .55.45 1 1 1s1-.45 1-1V8h2v12z' fill='%23ec4899'/%3E%3C/svg%3E`;

    const mobileTabs: SegmentTab[] = [
      {
        id: "alerts",
        label: "Alerts",
        emptyData: {
          media: {
            url: alertsIconSvg,
            aspectRatio: 1,
            type: "IMAGE",
          },
          title: "You're all caught up!",
          description:
            "There are no alerts right now. Check back later for updates.",
        },
      },
      {
        id: "appointments",
        label: "Appointments",
        emptyData: {
          media: {
            url: appointmentsIconSvg,
            aspectRatio: 1,
            type: "IMAGE",
          },
          title: "No upcoming appointments",
          description:
            "You don't have any appointments scheduled at the moment.",
        },
      },
      {
        id: "orders",
        label: "Orders",
        emptyData: {
          media: {
            url: ordersIconSvg,
            aspectRatio: 1,
            type: "IMAGE",
          },
          title: "No orders yet",
          description:
            "Your order history will appear here once you place an order.",
        },
      },
    ];

    // Navigation items for top horizontal menu
    const topNavItems = [
      { id: "all", label: "All", icon: "square-grid-circle-filled" },
      { id: "buy-car", label: "Buy used car", icon: "car-filled" },
      { id: "sell-car", label: "Sell car", icon: "key-filled" },
      { id: "loans", label: "Loans", icon: "rupee-filled" },
      { id: "car-check", label: "Car check", icon: "settings-gear-filled" },
    ];

    // Bottom navigation items
    const bottomNavItems = [
      { id: "home", label: "Home", icon: "home-round-door-filled" },
      { id: "explore", label: "Explore", icon: "cng-leaf-filled" },
      { id: "my-cars", label: "My Cars", icon: "car-filled" },
      { id: "showrooms", label: "Showrooms", icon: "store-filled" },
      { id: "activity", label: "Activity", icon: "file-text-filled" },
    ];

    const currentTab = mobileTabs.find((tab) => tab.id === activeTab);

    return (
      <div className="relative w-full h-screen max-w-md mx-auto bg-slate-50 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-white">
          {/* Location Selector */}
          <div className="flex items-center gap-2">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                fill="#1e293b"
              />
            </svg>
            <div className="flex items-center gap-1">
              <span className="text-base font-semibold text-slate-900">
                Gurugram
              </span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M7 10l5 5 5-5z" fill="#64748b" />
              </svg>
            </div>
          </div>

          {/* Profile Badge */}
          <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold text-sm">
            SG
          </div>
        </div>

        {/* Top Horizontal Navigation */}
        <div className="flex items-center gap-6 px-4 py-3 bg-white overflow-x-auto scrollbar-hide">
          {topNavItems.map((item) => {
            const isActive = activeTopNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTopNav(item.id)}
                className={`flex flex-col items-center gap-1.5 min-w-[56px] relative pb-1 ${
                  isActive
                    ? "text-indigo-600"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                <span className={`icon icon-${item.icon} text-[28px]`} />
                <span className="text-xs whitespace-nowrap font-medium">
                  {item.label}
                </span>
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Segment Tabs */}
        <div className="px-4 pt-4 pb-3 bg-slate-50">
          <SegmentTabs
            tabs={mobileTabs}
            activeTabId={activeTab}
            onTabChange={setActiveTab}
            variant="light"
            size="md"
          />
        </div>

        {/* Content Area with Empty State */}
        <div className="flex-1 overflow-y-auto bg-slate-50 px-4">
          {currentTab?.emptyData && (
            <div className="h-full flex items-center justify-center py-8">
              <EmptyState data={currentTab.emptyData} />
            </div>
          )}
        </div>

        {/* Bottom Navigation */}
        <div className="flex items-center bg-white border-t border-slate-200 safe-area-inset-bottom">
          {bottomNavItems.map((item) => {
            const isActive = activeBottomNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveBottomNav(item.id)}
                className="flex-1 flex flex-col items-center gap-1 py-2.5 relative"
              >
                {isActive && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-indigo-600 rounded-full" />
                )}
                <span
                  className={`icon icon-${item.icon} text-2xl ${
                    isActive ? "text-indigo-600" : "text-slate-400"
                  }`}
                />
                <span
                  className={`text-[11px] ${
                    isActive
                      ? "text-indigo-600 font-semibold"
                      : "text-slate-500 font-normal"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Complete mobile app page example replicating a real mobile app interface with header, navigation, segment tabs, empty states, and bottom navigation.",
      },
    },
  },
};

// ============================================
// EMPTY STATE STORIES
// ============================================

export const EmptyStateDefault: Story = {
  render: () => {
    const emptyData: EmptyStateData = {
      title: "No items found",
      description: "There are no items to display at the moment.",
    };

    return (
      <div className="w-full max-w-md">
        <EmptyState data={emptyData} />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default empty state with title and description using design tokens with rem-based sizing. Media can be provided via the data prop.",
      },
    },
  },
};

export const EmptyStateLoading: Story = {
  render: () => {
    return (
      <div className="w-full max-w-md">
        <EmptyState isLoading={true} size="md" />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Empty state in loading state showing the TabSpinner component.",
      },
    },
  },
};

export const EmptyStateWithoutImage: Story = {
  render: () => {
    const emptyData: EmptyStateData = {
      title: "No results found",
      description:
        "Try adjusting your search or filter to find what you're looking for.",
    };

    return (
      <div className="w-full max-w-md">
        <EmptyState data={emptyData} />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Empty state without media, showing only title and description.",
      },
    },
  },
};

export const EmptyStateWithMedia: Story = {
  render: () => {
    const emptyData: EmptyStateData = {
      media: {
        url: "https://via.placeholder.com/120",
        alt: "Empty state illustration",
        aspectRatio: 1,
        type: "IMAGE",
      },
      title: "No items available",
      description: "Add your own media URL to display an image or video.",
    };

    return (
      <div className="w-full max-w-md">
        <EmptyState data={emptyData} size="md" />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Empty state with media (image or video). Provide your own media URL via the data prop.",
      },
    },
  },
};

// ============================================
// TAB SPINNER STORIES
// ============================================

export const SpinnerSmall: Story = {
  render: () => {
    return (
      <div className="flex items-center justify-center p-8">
        <TabSpinner size="sm" />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Small spinner using design tokens (20px = 1.25rem).",
      },
    },
  },
};

export const SpinnerMedium: Story = {
  render: () => {
    return (
      <div className="flex items-center justify-center p-8">
        <TabSpinner size="md" />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Medium spinner using design tokens (24px = 1.5rem).",
      },
    },
  },
};

export const SpinnerLarge: Story = {
  render: () => {
    return (
      <div className="flex items-center justify-center p-8">
        <TabSpinner size="lg" />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Large spinner using design tokens (32px = 2rem).",
      },
    },
  },
};

export const SpinnerAllSizes: Story = {
  render: () => {
    return (
      <div className="flex items-center justify-center gap-8 p-8">
        <div className="flex flex-col items-center gap-2">
          <TabSpinner size="sm" />
          <span className="text-xs text-slate-600">Small</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <TabSpinner size="md" />
          <span className="text-xs text-slate-600">Medium</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <TabSpinner size="lg" />
          <span className="text-xs text-slate-600">Large</span>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "All spinner sizes side by side for comparison.",
      },
    },
  },
};

// ============================================
// COMPLETE INTEGRATION EXAMPLE
// ============================================

export const CompleteIntegrationExample: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("tab1");
    const [isLoading, setIsLoading] = useState(false);

    const tabs: SegmentTab[] = [
      {
        id: "tab1",
        label: "All Items",
        emptyData: {
          title: "No items yet",
          description: "Start adding items to see them here.",
        },
      },
      {
        id: "tab2",
        label: "Favorites",
        emptyData: {
          title: "No favorites",
          description: "Mark items as favorites to see them here.",
        },
      },
      {
        id: "tab3",
        label: "Recent",
        emptyData: {
          title: "No recent activity",
          description: "Your recent items will appear here.",
        },
      },
    ];

    const activeTabData = tabs.find((tab) => tab.id === activeTab);

    const simulateLoading = () => {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
      }, 2000);
    };

    return (
      <div className="w-full max-w-2xl p-8">
        <h2 className="text-2xl font-bold mb-4 text-slate-900">
          Complete Integration Example
        </h2>

        <div className="mb-4">
          <button
            onClick={simulateLoading}
            className="px-4 py-2 bg-brand-blue-300 text-white-500 rounded-lg hover:bg-brand-blue-400 transition-colors text-sm"
          >
            Simulate Loading
          </button>
        </div>

        <SegmentTabs
          tabs={tabs}
          activeTabId={activeTab}
          onTabChange={setActiveTab}
          variant="light"
          size="md"
          className="mb-8"
        />

        {activeTabData?.emptyData && (
          <EmptyState data={activeTabData.emptyData} isLoading={isLoading} />
        )}
      </div>
    );
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Complete integration example showing SegmentTabs with EmptyState and inline loading states. All components use design tokens with rem-based sizing.",
      },
    },
  },
};
