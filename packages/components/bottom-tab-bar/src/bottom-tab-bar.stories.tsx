import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { IconName } from "@cspl/theme";
import BottomTabBar from "./index";
import type { NavItem } from "./types";

const meta: Meta<typeof BottomTabBar> = {
  title: "Components/BottomTabBar",
  component: BottomTabBar,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    hideOnScroll: {
      control: { type: "boolean" },
      description: "Whether to hide navigation on scroll down",
    },
    showHomeIndicator: {
      control: { type: "boolean" },
      description: "Show the iOS-style home indicator bar",
    },
    activeTab: {
      control: { type: "text" },
      description: "Currently active tab ID",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultNavItems: NavItem[] = [
  {
    id: "home",
    label: "Home",
    icon: "home-round-door-outline" as IconName,
    activeIcon: "home-round-door-filled" as IconName,
  },
  {
    id: "insurance",
    label: "Insurance",
    icon: "shield-badge-check-outline" as IconName,
    activeIcon: "shield-badge-check-filled" as IconName,
  },
  {
    id: "orders",
    label: "Orders",
    icon: "basket-1-cart-shopping-outline" as IconName,
    activeIcon: "basket-1-cart-shopping-filled" as IconName,
  },
  {
    id: "vehicles",
    label: "Vehicles",
    icon: "car-outline" as IconName,
    activeIcon: "car-filled" as IconName,
  },
  {
    id: "services",
    label: "Services",
    icon: "square-grid-circle-outline" as IconName,
    activeIcon: "square-grid-circle-filled" as IconName,
  },
];

const twoItemNav: NavItem[] = [
  {
    id: "home",
    label: "Home",
    icon: "home-round-door-outline" as IconName,
    activeIcon: "home-round-door-filled" as IconName,
  },
  {
    id: "profile",
    label: "Profile",
    icon: "people-circle-user-circle-avatar-profile-outline" as IconName,
    activeIcon: "people-circle-user-circle-avatar-profile-filled" as IconName,
  },
];

const threeItemNav: NavItem[] = [
  {
    id: "home",
    label: "Home",
    icon: "home-round-door-outline" as IconName,
    activeIcon: "home-round-door-filled" as IconName,
  },
  {
    id: "search",
    label: "Search",
    icon: "magnifying-glass-outline" as IconName,
  },
  {
    id: "profile",
    label: "Profile",
    icon: "people-circle-user-circle-avatar-profile-outline" as IconName,
    activeIcon: "people-circle-user-circle-avatar-profile-filled" as IconName,
  },
];

const fourItemNav: NavItem[] = [
  {
    id: "home",
    label: "Home",
    icon: "home-round-door-outline" as IconName,
    activeIcon: "home-round-door-filled" as IconName,
  },
  {
    id: "orders",
    label: "Orders",
    icon: "basket-1-cart-shopping-outline" as IconName,
    activeIcon: "basket-1-cart-shopping-filled" as IconName,
  },
  {
    id: "vehicles",
    label: "Vehicles",
    icon: "car-outline" as IconName,
    activeIcon: "car-filled" as IconName,
  },
  {
    id: "profile",
    label: "Profile",
    icon: "people-circle-user-circle-avatar-profile-outline" as IconName,
    activeIcon: "people-circle-user-circle-avatar-profile-filled" as IconName,
  },
];

const noActiveIconNav: NavItem[] = [
  {
    id: "home",
    label: "Home",
    icon: "home-round-door-outline" as IconName,
  },
  {
    id: "insurance",
    label: "Insurance",
    icon: "shield-badge-check-outline" as IconName,
  },
  {
    id: "orders",
    label: "Orders",
    icon: "basket-1-cart-shopping-outline" as IconName,
  },
  {
    id: "vehicles",
    label: "Vehicles",
    icon: "car-outline" as IconName,
  },
  {
    id: "services",
    label: "Services",
    icon: "square-grid-circle-outline" as IconName,
  },
];

export const Default: Story = {
  args: {
    navItems: defaultNavItems,
    activeTab: "home",
    hideOnScroll: false,
  },
  render: (args) => (
    <div className="min-h-screen bg-slate-50 p-80 relative">
      <h2 className="text-fs-200 font-bold mb-160">BottomTabBar - Default</h2>
      <p className="text-slate-600 mb-320">
        Floating pill-shaped bottom navigation with 5 items.
      </p>
      <div className="pb-800">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="bg-white p-160 rounded-120 shadow-xs mb-80">
            <h3 className="font-semibold">Content Item {i + 1}</h3>
            <p className="text-slate-600 mt-80">
              Example content to fill the page.
            </p>
          </div>
        ))}
      </div>
      <BottomTabBar {...args} />
    </div>
  ),
};

export const WithHomeIndicator: Story = {
  args: {
    navItems: defaultNavItems,
    activeTab: "orders",
    showHomeIndicator: true,
    hideOnScroll: false,
  },
  render: (args) => (
    <div className="min-h-screen bg-slate-50 p-80 relative">
      <h2 className="text-fs-200 font-bold mb-160">With Home Indicator</h2>
      <p className="text-slate-600 mb-320">
        Shows the iOS-style home indicator bar below the navigation.
      </p>
      <div className="pb-800" />
      <BottomTabBar {...args} />
    </div>
  ),
};

export const TwoItems: Story = {
  args: {
    navItems: twoItemNav,
    activeTab: "home",
    hideOnScroll: false,
  },
  render: (args) => (
    <div className="min-h-screen bg-slate-50 p-80 relative">
      <h2 className="text-fs-200 font-bold mb-160">Two Items</h2>
      <p className="text-slate-600 mb-320">Minimum practical item count.</p>
      <div className="pb-800" />
      <BottomTabBar {...args} />
    </div>
  ),
};

export const ThreeItems: Story = {
  args: {
    navItems: threeItemNav,
    activeTab: "home",
    hideOnScroll: false,
  },
  render: (args) => (
    <div className="min-h-screen bg-slate-50 p-80 relative">
      <h2 className="text-fs-200 font-bold mb-160">Three Items</h2>
      <p className="text-slate-600 mb-320">Navigation with only 3 items.</p>
      <div className="pb-800" />
      <BottomTabBar {...args} />
    </div>
  ),
};

export const FourItems: Story = {
  args: {
    navItems: fourItemNav,
    activeTab: "home",
    hideOnScroll: false,
  },
  render: (args) => (
    <div className="min-h-screen bg-slate-50 p-80 relative">
      <h2 className="text-fs-200 font-bold mb-160">Four Items</h2>
      <p className="text-slate-600 mb-320">Navigation with 4 items.</p>
      <div className="pb-800" />
      <BottomTabBar {...args} />
    </div>
  ),
};

export const ScrollHide: Story = {
  args: {
    navItems: defaultNavItems,
    activeTab: "home",
    hideOnScroll: true,
  },
  render: (args) => (
    <div className="min-h-screen bg-slate-50 p-80 relative">
      <h2 className="text-fs-200 font-bold mb-160">Scroll Hide Behavior</h2>
      <p className="text-slate-600 mb-320">
        Scroll down to hide, scroll up to show.
      </p>
      <div className="pb-800">
        {Array.from({ length: 30 }, (_, i) => (
          <div key={i} className="bg-white p-160 rounded-120 shadow-xs mb-80">
            <h3 className="font-semibold">Scroll Content {i + 1}</h3>
            <p className="text-slate-600 mt-80">
              The navigation hides when scrolling down.
            </p>
          </div>
        ))}
      </div>
      <BottomTabBar {...args} />
    </div>
  ),
};

export const InteractiveExample: Story = {
  render: () => {
    const [activeTab, setActiveTab] = React.useState("home");

    return (
      <div className="min-h-screen bg-slate-50 p-80 relative">
        <h2 className="text-fs-200 font-bold mb-160">Interactive Example</h2>
        <p className="text-slate-600 mb-320">
          Current active tab: <strong>{activeTab}</strong>
        </p>
        <div className="pb-800" />
        <BottomTabBar
          navItems={defaultNavItems}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          hideOnScroll={false}
        />
      </div>
    );
  },
};

export const NoActiveTab: Story = {
  args: {
    navItems: defaultNavItems,
    hideOnScroll: false,
  },
  render: (args) => (
    <div className="min-h-screen bg-slate-50 p-80 relative">
      <h2 className="text-fs-200 font-bold mb-160">No Active Tab</h2>
      <p className="text-slate-600 mb-320">
        No tab is selected — all items appear in their inactive state.
      </p>
      <div className="pb-800" />
      <BottomTabBar {...args} />
    </div>
  ),
};

export const WithoutActiveIcons: Story = {
  args: {
    navItems: noActiveIconNav,
    activeTab: "home",
    hideOnScroll: false,
  },
  render: (args) => (
    <div className="min-h-screen bg-slate-50 p-80 relative">
      <h2 className="text-fs-200 font-bold mb-160">Without Active Icons</h2>
      <p className="text-slate-600 mb-320">
        Items have no activeIcon — the same icon is used for both states.
      </p>
      <div className="pb-800" />
      <BottomTabBar {...args} />
    </div>
  ),
};

const themes = [
  { name: "cars24" as const, label: "Cars24", accent: "#4736fe" },
  { name: "carsinfo" as const, label: "CarsInfo", accent: "#15303B" },
  { name: "vehicleinfo" as const, label: "Vehicle Info", accent: "#456DFF" },
];

export const ThemeShowcase: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "32px",
        padding: "20px",
      }}
    >
      {themes.map((t) => (
        <div key={t.name} data-theme={t.name}>
          <p
            style={{
              fontWeight: 600,
              marginBottom: "12px",
              color: t.accent,
            }}
          >
            {t.label}
          </p>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <BottomTabBar
              navItems={defaultNavItems}
              activeTab="home"
              hideOnScroll={false}
              showHomeIndicator
              className="!relative !translate-y-0"
            />
          </div>
        </div>
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Renders the component across all three themes (Cars24, CarsInfo, VehicleInfo) side by side.",
      },
    },
  },
};
