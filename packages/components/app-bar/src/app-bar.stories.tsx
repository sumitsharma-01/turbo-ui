import type { Meta, StoryObj } from "@storybook/react-vite";
import MobileTabs, { type TabData as MobileTabData } from "./index";
import React from "react";

const makeSampleImageUrl = (label: string, bg: string, fg: string) => {
  const bgHex = bg.replace("#", "");
  const fgHex = fg.replace("#", "");
  return `https://dummyimage.com/40x40/${bgHex}/${fgHex}.png&text=${encodeURIComponent(label)}`;
};

const sampleData = [
  {
    id: "2a7a2929-86dc-4e05-b407-c52ffd74ba22",
    icon: "grid-outline",
    selectedIcon: "grid-filled",
    text: "All",
    color: "#392BCB",
    theme: "dark",
    redirection: {},
  },
  {
    id: "8af98f32-1edf-458e-948b-8645a36a02fd",
    icon: "car-outline",
    selectedIcon: "car-filled",
    text: "Buy used car",
    color: "#392BCB",
    theme: "dark",
    redirection: {},
  },
  {
    id: "2b13eac9-c1f7-4aac-afce-b7cc97523e66",
    icon: "sell-outline",
    selectedIcon: "sell-filled",
    text: "Sell car",
    color: "#392BCB",
    theme: "dark",
    redirection: {},
  },
  {
    id: "99f76584-eba2-45f5-8de8-258501ee41d8",
    icon: "loan-outline",
    selectedIcon: "loan-filled",
    text: "Get loans",
    color: "#392BCB",
    theme: "dark",
    redirection: {},
  },
  {
    id: "b42f09f0-889b-47b0-a41e-7b5556e6d8fe",
    icon: "check-outline",
    selectedIcon: "check-filled",
    text: "Car check",
    color: "#392BCB",
    theme: "dark",
    redirection: {},
  },
  {
    id: "99f76584-eba2-45f5-8de8-258501ee41d8",
    icon: "loan-outline",
    selectedIcon: "loan-filled",
    text: "Get loans",
    color: "#392BCB",
    theme: "dark",
    redirection: {},
  },
  {
    id: "b42f09f0-889b-47b0-a41e-7b5556e6d8fe",
    icon: "check-outline",
    selectedIcon: "check-filled",
    text: "Car check",
    color: "#392BCB",
    theme: "dark",
    redirection: {},
  },
  {
    id: "99f76584-eba2-45f5-8de8-258501ee41d8",
    icon: "loan-outline",
    selectedIcon: "loan-filled",
    text: "Get loans",
    color: "#392BCB",
    theme: "dark",
    redirection: {},
  },
  {
    id: "b42f09f0-889b-47b0-a41e-7b5556e6d8fe",
    icon: "check-outline",
    selectedIcon: "check-filled",
    text: "Car check",
    color: "#392BCB",
    theme: "dark",
    redirection: {},
  },
  {
    id: "99f76584-eba2-45f5-8de8-258501ee41d8",
    icon: "loan-outline",
    selectedIcon: "loan-filled",
    text: "Get loans",
    color: "#392BCB",
    theme: "dark",
    redirection: {},
  },
  {
    id: "b42f09f0-889b-47b0-a41e-7b5556e6d8fe",
    icon: "check-outline",
    selectedIcon: "check-filled",
    text: "Car check",
    color: "#392BCB",
    theme: "dark",
    redirection: {},
  },
  {
    id: "99f76584-eba2-45f5-8de8-258501ee41d8",
    icon: "loan-outline",
    selectedIcon: "loan-filled",
    text: "Get loans",
    color: "#392BCB",
    theme: "dark",
    redirection: {},
  },
  {
    id: "b42f09f0-889b-47b0-a41e-7b5556e6d8fe",
    icon: "check-outline",
    selectedIcon: "check-filled",
    text: "Car check",
    color: "#392BCB",
    theme: "dark",
    redirection: {},
  },
];

// Transform the sample data to match our TypeScript interface
const transformedSampleData: MobileTabData[] = sampleData.map((item) => ({
  id: item.id,
  text: item.text,
  icon: item.icon,
  selectedIcon: item.selectedIcon,
  color: item.color,
  theme: item.theme as "dark" | "light",
  redirection: undefined,
}));

// Figma-accurate colors for each tab
const imageTabColors: Record<string, string> = {
  All: "#392BCB",
  "Buy used car": "#002B88",
  "Sell car": "#2A6B4A",
  "Get loans": "#6B4400",
  "Car check": "#206B6E",
};

const imageTabsData: MobileTabData[] = transformedSampleData
  .slice(0, 5)
  .map((tab) => {
    const label = (tab.text?.trim()?.[0] || "T").toUpperCase();
    const tabColor = imageTabColors[tab.text] || tab.color;
    return {
      ...tab,
      color: tabColor,
      media: {
        id: `${tab.id}-media`,
        alt: `${tab.text} tab image`,
        url: makeSampleImageUrl(label, tabColor.replace("#", ""), "FFFFFF"),
        type: "image" as const,
      },
      selectedMedia: {
        id: `${tab.id}-selected-media`,
        alt: `${tab.text} tab image (selected)`,
        url: makeSampleImageUrl(label, "2563EB", "FFFFFF"),
        type: "image" as const,
      },
    };
  });

const meta: Meta<typeof MobileTabs> = {
  title: "atoms/MobileTabs",
  component: MobileTabs,
  parameters: {
    layout: "fullscreen",
    backgrounds: {
      default: "dark",
      values: [
        { name: "dark", value: "#1a1a1a" },
        { name: "light", value: "#ffffff" },
      ],
    },
  },
  tags: ["autodocs"],
  argTypes: {
    activeTab: {
      control: { type: "number", min: 0, max: 5 },
      description: "Index of the initially active tab",
    },
    tabVariant: {
      control: { type: "select" },
      options: ["icon", "image", ""],
      description:
        'Controls how the tab visual is rendered. "icon" (default) uses an icon CSS class; "image" renders a circular image via the tab\'s `media`/`selectedMedia` fields (falls back to a coloured initial on error); "" disables the visual entirely.',
    },
    theme: {
      control: { type: "select" },
      options: ["light", "dark"],
      description: "Theme variant for text and icon colors",
    },
    onTabChange: {
      action: "tab-changed",
      description: "Callback function when a tab is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    tabs: transformedSampleData,
    activeTab: 0,
    theme: "dark",
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTab);
    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: MobileTabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.onTabChange?.(e, tab, index); // Call the onTabChange action
    };
    return (
      <div className="p-4 bg-black">
        <MobileTabs
          {...args}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      </div>
    );
  },
};

export const ImageVariant: Story = {
  args: {
    tabs: imageTabsData,
    activeTab: 0,
    theme: "dark",
    tabVariant: "image",
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTab);
    const bgColor = imageTabsData[activeTab]?.color || "#392BCB";
    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: MobileTabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.onTabChange?.(e, tab, index);
    };
    return (
      <div
        className="p-4 transition-colors duration-500 ease-out"
        style={{ backgroundColor: bgColor }}
      >
        <MobileTabs
          {...args}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      </div>
    );
  },
};

export const WithSecondTabActive: Story = {
  args: {
    tabs: transformedSampleData,
    activeTab: 1,
    theme: "dark",
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTab);
    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: MobileTabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.onTabChange?.(e, tab, index);
    };
    return (
      <div className="p-4 bg-black">
        <MobileTabs
          {...args}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      </div>
    );
  },
};

export const MinimalTabs: Story = {
  args: {
    tabs: transformedSampleData.slice(0, 3), // Show only first 3 tabs
    activeTab: 1,
    theme: "dark",
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTab);
    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: MobileTabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.onTabChange?.(e, tab, index);
    };
    return (
      <div className="p-4 bg-black">
        <MobileTabs
          {...args}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      </div>
    );
  },
};

export const LightTheme: Story = {
  args: {
    tabs: transformedSampleData,
    activeTab: 2,
    theme: "light",
  },
  parameters: {
    backgrounds: { default: "light" },
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTab);
    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: MobileTabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.onTabChange?.(e, tab, index);
    };
    return (
      <div className="p-4 bg-white">
        <MobileTabs
          {...args}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      </div>
    );
  },
};

export const DarkTheme: Story = {
  args: {
    tabs: transformedSampleData,
    activeTab: 1,
    theme: "dark",
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTab);
    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: MobileTabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.onTabChange?.(e, tab, index);
    };
    return (
      <div className="p-4 bg-gray-900">
        <MobileTabs
          {...args}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      </div>
    );
  },
};

export const ThemeComparison: Story = {
  render: () => {
    const [lightActiveTab, setLightActiveTab] = React.useState(1);
    const [darkActiveTab, setDarkActiveTab] = React.useState(1);

    return (
      <div className="space-y-8 p-4">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Light Theme</h3>
          <p className="text-sm text-gray-600 mb-4">
            Dark slate text and icons on light backgrounds
          </p>
          <div className="bg-white p-4 rounded-lg border">
            <MobileTabs
              tabs={transformedSampleData}
              activeTab={lightActiveTab}
              onTabChange={(e, tab, index) => setLightActiveTab(index)}
              theme="light"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Dark Theme</h3>
          <p className="text-sm text-gray-300 mb-4">
            White text and icons on dark backgrounds
          </p>
          <div className="bg-gray-900 p-4 rounded-lg">
            <MobileTabs
              tabs={transformedSampleData}
              activeTab={darkActiveTab}
              onTabChange={(e, tab, index) => setDarkActiveTab(index)}
              theme="dark"
            />
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    backgrounds: { default: "light" },
  },
};

export const AllStates: Story = {
  render: () => {
    const [firstActiveTab, setFirstActiveTab] = React.useState(0);
    const [secondActiveTab, setSecondActiveTab] = React.useState(2);
    const [thirdActiveTab, setThirdActiveTab] = React.useState(
      transformedSampleData.length - 1,
    );
    const [fourthActiveTab, setFourthActiveTab] = React.useState(1);

    return (
      <div className="space-y-8 p-4 bg-gray-900 min-h-screen">
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">
            Default State
          </h3>
          <MobileTabs
            tabs={transformedSampleData}
            activeTab={firstActiveTab}
            onTabChange={(e, tab, index) => setFirstActiveTab(index)}
            theme="dark"
          />
        </div>

        <div>
          <h3 className="text-white text-lg font-semibold mb-4">
            Middle Tab Active
          </h3>
          <MobileTabs
            tabs={transformedSampleData}
            activeTab={secondActiveTab}
            onTabChange={(e, tab, index) => setSecondActiveTab(index)}
            theme="dark"
          />
        </div>

        <div>
          <h3 className="text-white text-lg font-semibold mb-4">
            Last Tab Active
          </h3>
          <MobileTabs
            tabs={transformedSampleData}
            activeTab={thirdActiveTab}
            onTabChange={(e, tab, index) => setThirdActiveTab(index)}
            theme="dark"
          />
        </div>

        <div>
          <h3 className="text-white text-lg font-semibold mb-4">
            Minimal Tabs
          </h3>
          <MobileTabs
            tabs={transformedSampleData.slice(0, 3)}
            activeTab={fourthActiveTab}
            onTabChange={(e, tab, index) => setFourthActiveTab(index)}
            theme="dark"
          />
        </div>
      </div>
    );
  },
};

export const Interactive: Story = {
  render: () => {
    const [activeTab, setActiveTab] = React.useState(0);

    return (
      <div className="p-4 bg-gray-900 min-h-screen">
        <div className="mb-6">
          <h3 className="text-white text-lg font-semibold mb-2">
            Interactive Mobile Tabs
          </h3>
          <p className="text-gray-400 text-sm mb-4">
            Click on tabs to see smooth animations and centering behavior
          </p>
          <div className="flex gap-2 mb-4">
            {transformedSampleData.map((tab, index) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(index)}
                className={`px-3 py-1 text-xs rounded ${
                  activeTab === index
                    ? "bg-blue-600 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                Set {tab.text} Active
              </button>
            ))}
          </div>
        </div>

        <MobileTabs
          tabs={transformedSampleData}
          activeTab={activeTab}
          onTabChange={(e, tab, index) => setActiveTab(index)}
          theme="dark"
        />

        <div className="mt-4 p-3 bg-gray-800 rounded text-white text-sm">
          <strong>Active Tab:</strong> {transformedSampleData[activeTab]?.text}{" "}
          (index: {activeTab})
        </div>
      </div>
    );
  },
};

// Animation Configuration Stories
export const DisabledAnimations: Story = {
  args: {
    tabs: transformedSampleData,
    activeTab: 0,
    theme: "dark",
    config: { disableAnimation: true },
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTab);
    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: MobileTabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.onTabChange?.(e, tab, index);
    };
    return (
      <div className="p-4 bg-brand-blue-500">
        <div className="mb-4">
          <h3 className="text-white text-lg font-semibold mb-2">
            Disabled Animations
          </h3>
          <p className="text-gray-400 text-sm">
            Using animation.disabled = true - overrides all other animation
            settings
          </p>
        </div>
        <MobileTabs
          {...args}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      </div>
    );
  },
};

export const HeaderVariant: Story = {
  args: {
    tabs: transformedSampleData.slice(0, 3), // Use fewer tabs for header
    activeTab: 1,
    theme: "light",
    config: { variant: "header" },
  },
  parameters: {
    backgrounds: { default: "light" },
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTab);
    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: MobileTabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.onTabChange?.(e, tab, index);
    };
    return (
      <div className="w-[360px] mx-auto bg-white">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold">Header Variant</h2>
          <p className="text-sm text-gray-600">
            Used in title headers with horizontal layout
          </p>
        </div>
        <MobileTabs
          {...args}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      </div>
    );
  },
};

export const NoAnimations: Story = {
  args: {
    tabs: imageTabsData,
    activeTab: 0,
    theme: "dark",
    tabVariant: "image",
    config: { disableAnimation: true },
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTab);
    const bgColor = imageTabsData[activeTab]?.color || "#392BCB";
    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: MobileTabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.onTabChange?.(e, tab, index);
    };
    return (
      <div
        className="p-4 transition-colors duration-500 ease-out"
        style={{ backgroundColor: bgColor }}
      >
        <div className="mb-4">
          <h3 className="text-white text-lg font-semibold mb-1">
            No Animations — Image Variant
          </h3>
          <p className="text-white/70 text-sm">
            Image tabVariant with all animations disabled (entrance slide-in
            skipped, tabs render immediately)
          </p>
        </div>
        <MobileTabs
          {...args}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      </div>
    );
  },
};

// Completed State Stories
const stepsData: MobileTabData[] = [
  {
    id: "step-1",
    icon: "icon-check-circle",
    selectedIcon: "number-1",
    text: "Personal Info",
    color: "#392BCB",
    theme: "light",
    completed: true,
  },
  {
    id: "step-2",
    icon: "icon-check-circle",
    selectedIcon: "number-2",
    text: "Documents",
    color: "#392BCB",
    theme: "light",
    completed: true,
  },
  {
    id: "step-3",
    icon: "number-3",
    selectedIcon: "number-3",
    text: "Verification",
    color: "#392BCB",
    theme: "light",
    completed: false,
  },
  {
    id: "step-4",
    icon: "number-4",
    selectedIcon: "number-4",
    text: "Payment",
    color: "#392BCB",
    theme: "light",
    completed: false,
  },
];

export const WithCompletedTabs: Story = {
  args: {
    tabs: stepsData,
    activeTab: 2,
    theme: "light",
    config: { disableAnimation: true },
  },
  parameters: {
    backgrounds: { default: "light" },
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTab);
    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: MobileTabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.onTabChange?.(e, tab, index);
    };
    return (
      <div className="w-[360px] mx-auto bg-white p-4">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Steps with Completed State
          </h3>
          <p className="text-sm text-gray-600">
            Steps 1 & 2 are completed (text-slate-900), Step 3 is active
            (text-brand-blue-500), Step 4 is inactive (text-slate-500)
          </p>
        </div>
        <MobileTabs
          {...args}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      </div>
    );
  },
};

export const CompletedTabsDarkTheme: Story = {
  args: {
    tabs: stepsData.map((tab) => ({ ...tab, theme: "dark" as const })),
    activeTab: 2,
    theme: "dark",
    config: { disableAnimation: true },
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTab);
    const handleTabChange = (
      e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
      tab: MobileTabData,
      index: number,
    ) => {
      setActiveTab(index);
      args.onTabChange?.(e, tab, index);
    };
    return (
      <div className="w-[360px] mx-auto bg-gray-900 p-4">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-white">
            Completed Tabs - Dark Theme
          </h3>
          <p className="text-sm text-gray-400">
            Completed tabs show text-white styling in dark theme
          </p>
        </div>
        <MobileTabs
          {...args}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      </div>
    );
  },
};

export const CompletedTabsComparison: Story = {
  render: () => {
    const [lightActiveTab, setLightActiveTab] = React.useState(2);
    const [darkActiveTab, setDarkActiveTab] = React.useState(2);

    return (
      <div className="space-y-8 p-4">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Light Theme - Completed State
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Completed: text-slate-900 | Active: text-brand-blue-500 | Inactive:
            text-slate-500
          </p>
          <div className="bg-white p-4 rounded-lg border">
            <MobileTabs
              tabs={stepsData}
              activeTab={lightActiveTab}
              onTabChange={(e, tab, index) => setLightActiveTab(index)}
              theme="light"
              config={{ disableAnimation: true }}
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">
            Dark Theme - Completed State
          </h3>
          <p className="text-sm text-gray-300 mb-4">
            Completed: text-white | Active: text-white | Inactive:
            text-white-alpha-60
          </p>
          <div className="bg-gray-900 p-4 rounded-lg">
            <MobileTabs
              tabs={stepsData.map((tab) => ({
                ...tab,
                theme: "dark" as const,
              }))}
              activeTab={darkActiveTab}
              onTabChange={(e, tab, index) => setDarkActiveTab(index)}
              theme="dark"
              config={{ disableAnimation: true }}
            />
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    backgrounds: { default: "light" },
  },
};

export const InteractiveSteps: Story = {
  render: () => {
    const [activeTab, setActiveTab] = React.useState(0);
    const [completedSteps, setCompletedSteps] = React.useState<Set<number>>(
      new Set(),
    );

    const tabs: MobileTabData[] = [
      {
        id: "step-1",
        icon: completedSteps.has(0) ? "icon-check-circle" : "number-1",
        selectedIcon: "number-1",
        text: "Step 1",
        color: "#392BCB",
        theme: "light",
        completed: completedSteps.has(0),
      },
      {
        id: "step-2",
        icon: completedSteps.has(1) ? "icon-check-circle" : "number-2",
        selectedIcon: "number-2",
        text: "Step 2",
        color: "#392BCB",
        theme: "light",
        completed: completedSteps.has(1),
      },
      {
        id: "step-3",
        icon: completedSteps.has(2) ? "icon-check-circle" : "number-3",
        selectedIcon: "number-3",
        text: "Step 3",
        color: "#392BCB",
        theme: "light",
        completed: completedSteps.has(2),
      },
      {
        id: "step-4",
        icon: completedSteps.has(3) ? "icon-check-circle" : "number-4",
        selectedIcon: "number-4",
        text: "Step 4",
        color: "#392BCB",
        theme: "light",
        completed: completedSteps.has(3),
      },
    ];

    const handleComplete = () => {
      setCompletedSteps((prev) => new Set([...prev, activeTab]));
      if (activeTab < tabs.length - 1) {
        setActiveTab(activeTab + 1);
      }
    };

    const handleReset = () => {
      setCompletedSteps(new Set());
      setActiveTab(0);
    };

    return (
      <div className="w-[360px] mx-auto bg-white p-4">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Interactive Step Wizard
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Click "Complete Step" to mark current step as completed and move to
            next
          </p>
        </div>

        <MobileTabs
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={(e, tab, index) => {
            // Only allow going to completed steps or current step
            if (completedSteps.has(index) || index <= activeTab) {
              setActiveTab(index);
            }
          }}
          theme="light"
          config={{ disableAnimation: true }}
        />

        <div className="mt-4 flex gap-2">
          <button
            onClick={handleComplete}
            disabled={
              activeTab >= tabs.length - 1 && completedSteps.has(activeTab)
            }
            className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Complete Step {activeTab + 1}
          </button>
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded"
          >
            Reset
          </button>
        </div>

        <div className="mt-4 p-3 bg-gray-100 rounded text-sm">
          <strong>Current Step:</strong> {activeTab + 1}
          <br />
          <strong>Completed Steps:</strong>{" "}
          {completedSteps.size > 0
            ? [...completedSteps].map((s) => s + 1).join(", ")
            : "None"}
        </div>
      </div>
    );
  },
  parameters: {
    backgrounds: { default: "light" },
  },
};

// --- New image variant stories ---

export const BackgroundColorTransition: Story = {
  render: () => {
    const [activeTab, setActiveTab] = React.useState(0);
    const bgColor = imageTabsData[activeTab]?.color || "#392BCB";

    return (
      <div className="min-h-[200px]">
        <div
          className="p-4 transition-colors duration-500 ease-out"
          style={{ backgroundColor: bgColor }}
        >
          <p className="text-white text-sm mb-3 opacity-80">
            Background color transitions smoothly when switching tabs
          </p>
          <MobileTabs
            tabs={imageTabsData}
            activeTab={activeTab}
            onTabChange={(e, tab, index) => setActiveTab(index)}
            theme="dark"
            tabVariant="image"
            config={{ disableAnimation: true }}
          />
          <div className="mt-3 p-2 rounded bg-black/20 text-white text-xs">
            Active: {imageTabsData[activeTab]?.text} | Color: {bgColor}
          </div>
        </div>
      </div>
    );
  },
};

/**
 * A sample ImageLoader that handles loading / loaded / error states.
 * Consumers can provide their own implementation via the ImageLoader prop.
 */
const SampleImageLoader: React.FC<
  React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
> = ({ src, alt, className, ...rest }) => {
  const [status, setStatus] = React.useState<
    "loading" | "loaded" | "error" | null
  >(null);

  const prevSrcRef = React.useRef(src);
  if (prevSrcRef.current !== src) {
    prevSrcRef.current = src;
    setStatus(null);
  }

  const imgCallbackRef = React.useCallback((img: HTMLImageElement | null) => {
    if (!img) return;
    if (img.complete) {
      setStatus(img.naturalWidth !== 0 ? "loaded" : "error");
    } else {
      setStatus("loading");
    }
  }, []);

  const initial = (alt?.trim()?.[0] || "?").toUpperCase();

  if (status === "error") {
    return (
      <div
        className="flex items-center justify-center rounded-full text-white text-sm font-semibold h-500 w-500"
        style={{ backgroundColor: "#6B7280" }}
        role="img"
        aria-label={alt}
      >
        {initial}
      </div>
    );
  }

  const isLoading = status === "loading" || status === null;

  return (
    <div className="relative h-500 w-500">
      {status === "loading" && (
        <div className="absolute inset-0 rounded-full animate-pulse bg-white/20" />
      )}
      <img
        key={src}
        ref={imgCallbackRef}
        src={src}
        alt={alt}
        className={`${className ?? ""} ${isLoading ? "opacity-0" : "animate-fade-in"}`}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        {...rest}
      />
    </div>
  );
};

/**
 * Demonstrates the three image states (loading / loaded / error) via the
 * ImageLoader prop. Tabs 2 & 4 have broken URLs so they show the error
 * fallback rendered by SampleImageLoader.
 */
export const ImageLoadingStates: Story = {
  render: () => {
    const [activeTab, setActiveTab] = React.useState(0);

    const tabs: MobileTabData[] = imageTabsData.map((tab, index) => {
      if (index === 1 || index === 3) {
        return {
          ...tab,
          media: {
            ...tab.media!,
            url: "https://broken-url-does-not-exist.invalid/img.png",
          },
        };
      }
      return tab;
    });

    return (
      <div className="p-4 bg-gray-900">
        <div className="mb-4">
          <h3 className="text-white text-lg font-semibold mb-1">
            Image Loading States (via ImageLoader)
          </h3>
          <p className="text-gray-400 text-sm">
            Tabs 2 & 4 have broken URLs. The SampleImageLoader handles loading
            skeleton, fade-in, and error fallback.
          </p>
        </div>
        <MobileTabs
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={(e, tab, index) => setActiveTab(index)}
          theme="dark"
          tabVariant="image"
          ImageLoader={SampleImageLoader}
          config={{ disableAnimation: true }}
        />
      </div>
    );
  },
};

/**
 * Interactive demo of all three image states with mode switching.
 * Uses SampleImageLoader to handle skeleton / fade-in / error.
 */
export const TabImageStates: Story = {
  render: () => {
    const [activeTab, setActiveTab] = React.useState(0);
    const [simulateMode, setSimulateMode] = React.useState<
      "mixed" | "all-slow" | "all-error"
    >("mixed");
    const [reloadKey, setReloadKey] = React.useState(0);

    const buildTabs = (): MobileTabData[] => {
      if (simulateMode === "all-error") {
        return imageTabsData.map((tab) => ({
          ...tab,
          media: {
            ...tab.media!,
            url: "https://broken-url-does-not-exist.invalid/img.png",
          },
          selectedMedia: {
            ...tab.selectedMedia!,
            url: "https://broken-url-does-not-exist.invalid/img.png",
          },
        }));
      }

      if (simulateMode === "all-slow") {
        return imageTabsData.map((tab) => ({
          ...tab,
          media: {
            ...tab.media!,
            url: `https://picsum.photos/800/800?random=${tab.id}&t=${reloadKey}`,
          },
          selectedMedia: {
            ...tab.selectedMedia!,
            url: `https://picsum.photos/800/800?random=${tab.id}-sel&t=${reloadKey}`,
          },
        }));
      }

      return imageTabsData.map((tab, index) => {
        if (index === 1 || index === 3) {
          return {
            ...tab,
            media: {
              ...tab.media!,
              url: `https://picsum.photos/800/800?random=${tab.id}&t=${reloadKey}`,
            },
            selectedMedia: {
              ...tab.selectedMedia!,
              url: `https://picsum.photos/800/800?random=${tab.id}-sel&t=${reloadKey}`,
            },
          };
        }
        if (index === 2) {
          return {
            ...tab,
            media: {
              ...tab.media!,
              url: "https://broken-url-does-not-exist.invalid/img.png",
            },
          };
        }
        return tab;
      });
    };

    const tabs = buildTabs();

    return (
      <div className="p-4 bg-gray-900 min-h-[300px]">
        <div className="mb-4">
          <h3 className="text-white text-lg font-semibold mb-1">
            TabImage States (via ImageLoader)
          </h3>
          <p className="text-gray-400 text-sm mb-3">
            All loading / error handling is done by the SampleImageLoader passed
            via the ImageLoader prop.
          </p>
          <div className="flex gap-2 flex-wrap mb-3">
            {(
              [
                ["mixed", "Mixed (normal + slow + broken)"],
                ["all-slow", "All Slow Loading"],
                ["all-error", "All Error"],
              ] as const
            ).map(([mode, label]) => (
              <button
                key={mode}
                onClick={() => {
                  setSimulateMode(mode);
                  setReloadKey((k) => k + 1);
                }}
                className={`px-3 py-1 text-xs rounded transition-colors ${
                  simulateMode === mode
                    ? "bg-blue-600 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => setReloadKey((k) => k + 1)}
              className="px-3 py-1 text-xs rounded bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors"
            >
              Reload
            </button>
          </div>
        </div>
        <MobileTabs
          key={reloadKey}
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={(e, tab, index) => setActiveTab(index)}
          theme="dark"
          tabVariant="image"
          ImageLoader={SampleImageLoader}
          config={{ disableAnimation: true }}
        />
      </div>
    );
  },
};

/**
 * Demonstrates src switching when changing tabs, with loading handled
 * by SampleImageLoader.
 */
export const ImageSrcSwitching: Story = {
  render: () => {
    const [activeTab, setActiveTab] = React.useState(0);
    const bgColor = imageTabsData[activeTab]?.color || "#392BCB";

    const tabs: MobileTabData[] = imageTabsData.map((tab) => ({
      ...tab,
      media: {
        ...tab.media!,
        url: `https://picsum.photos/seed/${tab.id}-unsel/100/100`,
      },
      selectedMedia: {
        ...tab.selectedMedia!,
        url: `https://picsum.photos/seed/${tab.id}-sel/100/100`,
      },
    }));

    return (
      <div className="min-h-[250px]">
        <div
          className="p-4 transition-colors duration-500 ease-out"
          style={{ backgroundColor: bgColor }}
        >
          <div className="mb-4">
            <h3 className="text-white text-lg font-semibold mb-1">
              Image Src Switching (via ImageLoader)
            </h3>
            <p className="text-white/70 text-sm">
              Click a tab to see it switch images. Loading / fade-in is handled
              by SampleImageLoader.
            </p>
          </div>
          <MobileTabs
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={(e, tab, index) => setActiveTab(index)}
            theme="dark"
            tabVariant="image"
            ImageLoader={SampleImageLoader}
            config={{ disableAnimation: true }}
          />
          <div className="mt-3 p-2 rounded bg-black/20 text-white text-xs">
            Active: {tabs[activeTab]?.text} | Src:{" "}
            {activeTab === 0 ? "selectedMedia" : "media"} variant
          </div>
        </div>
      </div>
    );
  },
};

export const ReducedMotion: Story = {
  render: () => {
    const [disableAnimation, setDisableAnimation] = React.useState(false);
    const [activeTab, setActiveTab] = React.useState(0);
    const [key, setKey] = React.useState(0);

    const handleToggle = () => {
      setDisableAnimation((prev) => !prev);
      setKey((k) => k + 1);
      setActiveTab(0);
    };

    return (
      <div className="p-4 bg-gray-900 min-h-[250px]">
        <div className="mb-4">
          <h3 className="text-white text-lg font-semibold mb-1">
            Reduced Motion
          </h3>
          <p className="text-gray-400 text-sm mb-3">
            Toggle the checkbox to simulate <code>prefers-reduced-motion</code>.
            When enabled, entrance animations are skipped and tabs appear
            immediately.
          </p>
          <label className="flex items-center gap-2 text-white text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={disableAnimation}
              onChange={handleToggle}
              className="w-4 h-4"
            />
            Disable animations (simulates prefers-reduced-motion)
          </label>
        </div>
        <MobileTabs
          key={key}
          tabs={imageTabsData}
          activeTab={activeTab}
          onTabChange={(e, tab, index) => setActiveTab(index)}
          theme="dark"
          tabVariant="image"
          config={{ disableAnimation }}
        />
      </div>
    );
  },
};

export const EntranceAnimationWithImages: Story = {
  render: () => {
    const [activeTab, setActiveTab] = React.useState(0);
    const [key, setKey] = React.useState(0);
    const bgColor = imageTabsData[activeTab]?.color || "#392BCB";

    const handleReplay = () => {
      setKey((k) => k + 1);
      setActiveTab(0);
    };

    return (
      <div className="min-h-[250px]">
        <div
          className="p-4 transition-colors duration-500 ease-out"
          style={{ backgroundColor: bgColor }}
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-white text-lg font-semibold mb-1">
                Entrance Animation with Images
              </h3>
              <p className="text-white/70 text-sm">
                Staggered slide-in animation (160ms stagger, 0.95s duration)
              </p>
            </div>
            <button
              onClick={handleReplay}
              className="px-3 py-1.5 bg-white/20 hover:bg-white/30 text-white text-sm rounded transition-colors"
            >
              Replay
            </button>
          </div>
          <MobileTabs
            key={key}
            tabs={imageTabsData}
            activeTab={activeTab}
            onTabChange={(e, tab, index) => setActiveTab(index)}
            theme="dark"
            tabVariant="image"
          />
        </div>
      </div>
    );
  },
};
