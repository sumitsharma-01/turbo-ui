import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import BottomNav from "./index";

const meta: Meta<typeof BottomNav> = {
  title: "Components/BottomNav",
  component: BottomNav,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    theme: {
      control: { type: "select" },
      options: ["light", "dark"],
      description: "Theme variant of the component",
    },
    hideOnScroll: {
      control: { type: "boolean" },
      description: "Whether to hide navigation on scroll down",
    },
    activeTab: {
      control: { type: "text" },
      description: "Currently active tab ID",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Custom nav items for different examples
const customNavItems = [
  { id: "shop", label: "Shop", icon: "icon-shopping-cart" },
  { id: "favorites", label: "Favorites", icon: "icon-heart" },
  { id: "profile", label: "Profile", icon: "icon-user" },
];

const ecommerceNavItems = [
  {
    id: "home",
    label: "Home",
    icon: "home-round-door-outline",
    selectedIcon: "home-round-door-filled",
    color: "#90A1B9",
    selectedColor: "#4736FE",
  },
  {
    id: "search",
    label: "Search",
    icon: "icon-search",
    selectedIcon: "icon-search",
    color: "#90A1B9",
    selectedColor: "#4736FE",
  },
  {
    id: "cart",
    label: "Cart",
    icon: "icon-shopping-cart",
    selectedIcon: "icon-shopping-cart",
    color: "#90A1B9",
    selectedColor: "#4736FE",
  },
  {
    id: "favorites",
    label: "Favorites",
    icon: "icon-heart",
    selectedIcon: "icon-heart",
    color: "#90A1B9",
    selectedColor: "#4736FE",
  },
  {
    id: "profile",
    label: "Profile",
    icon: "icon-user",
    selectedIcon: "icon-user",
    color: "#90A1B9",
    selectedColor: "#4736FE",
  },
];

// Example with Font Awesome icons
const fontAwesomeNavItems = [
  { id: "home", label: "Home", icon: "fas fa-home" },
  { id: "search", label: "Search", icon: "fas fa-search" },
  { id: "cart", label: "Cart", icon: "fas fa-shopping-cart" },
  { id: "favorites", label: "Favorites", icon: "fas fa-heart" },
  { id: "profile", label: "Profile", icon: "fas fa-user" },
];

export const Default: Story = {
  args: {
    activeTab: "home",
  },
  render: (args) => (
    <div className="min-h-screen bg-slate-50 p-8 relative">
      <h2 className="text-2xl font-bold mb-4">Default BottomNav</h2>
      <p className="text-slate-600 mb-8">
        This is the default bottom navigation with standard mobile nav items.
      </p>
      {/* Add some scrollable content */}
      <div className="space-y-4 pb-20">
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} className="bg-white p-4 rounded-lg shadow-sm">
            <h3 className="font-semibold">Content Item {i + 1}</h3>
            <p className="text-slate-600 mt-2">
              Some example content to demonstrate scrolling behavior.
            </p>
          </div>
        ))}
      </div>
      <BottomNav {...args} />
    </div>
  ),
};

export const LightTheme: Story = {
  args: {
    theme: "light",
    activeTab: "explore",
  },
  render: (args) => (
    <div className="min-h-screen bg-slate-50 p-8 relative">
      <h2 className="text-2xl font-bold mb-4">Light Theme</h2>
      <div className="pb-20">
        <p className="text-slate-600">Light theme bottom navigation example.</p>
      </div>
      <BottomNav {...args} />
    </div>
  ),
};

export const DarkTheme: Story = {
  args: {
    theme: "dark",
    activeTab: "my-car",
  },
  render: (args) => (
    <div className="min-h-screen bg-slate-900 p-8 relative">
      <h2 className="text-2xl font-bold mb-4 text-white">Dark Theme</h2>
      <div className="pb-20">
        <p className="text-slate-300">Dark theme bottom navigation example.</p>
      </div>
      <BottomNav {...args} />
    </div>
  ),
};

export const CustomNavItems: Story = {
  args: {
    navItems: customNavItems,
    activeTab: "shop",
  },
  render: (args) => (
    <div className="min-h-screen bg-slate-50 p-8 relative">
      <h2 className="text-2xl font-bold mb-4">Custom Navigation Items</h2>
      <div className="pb-20">
        <p className="text-slate-600">
          Example with custom navigation items passed as props.
        </p>
      </div>
      <BottomNav {...args} />
    </div>
  ),
};

export const EcommerceExample: Story = {
  args: {
    navItems: ecommerceNavItems,
    activeTab: "home",
    theme: "light",
  },
  render: (args) => (
    <div className="min-h-screen bg-slate-50 p-8 relative">
      <h2 className="text-2xl font-bold mb-4">E-commerce Navigation</h2>
      <div className="pb-20">
        <p className="text-slate-600">
          Navigation items typical for an e-commerce mobile app.
        </p>
      </div>
      <BottomNav {...args} />
    </div>
  ),
};

export const NoScrollHide: Story = {
  args: {
    hideOnScroll: false,
    activeTab: "home",
  },
  render: (args) => (
    <div className="min-h-screen bg-slate-50 p-8 relative">
      <h2 className="text-2xl font-bold mb-4">Always Visible</h2>
      <p className="text-slate-600 mb-8">
        This bottom nav stays visible even when scrolling down.
      </p>
      <div className="space-y-4 pb-20">
        {Array.from({ length: 30 }, (_, i) => (
          <div key={i} className="bg-white p-4 rounded-lg shadow-sm">
            <h3 className="font-semibold">Scroll Content {i + 1}</h3>
            <p className="text-slate-600 mt-2">
              The navigation will remain visible while scrolling through this
              content.
            </p>
          </div>
        ))}
      </div>
      <BottomNav {...args} />
    </div>
  ),
};

export const FontAwesomeExample: Story = {
  args: {
    navItems: fontAwesomeNavItems,
    activeTab: "home",
    theme: "light",
  },
  render: (args) => (
    <div className="min-h-screen bg-slate-50 p-8 relative">
      <h2 className="text-2xl font-bold mb-4">Font Awesome Icons</h2>
      <div className="pb-20">
        <p className="text-slate-600 mb-4">
          Example using Font Awesome icon classes (fas fa-*).
        </p>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            <strong>Note:</strong> This example shows the class structure. In a
            real app, you would need to include Font Awesome CSS for the icons
            to display properly.
          </p>
        </div>
      </div>
      <BottomNav {...args} />
    </div>
  ),
};

const seoLinkNavItems = [
  {
    id: "home",
    label: "Home",
    icon: "home-round-door-outline",
    selectedIcon: "home-round-door-filled",
    color: "#90A1B9",
    selectedColor: "#4736FE",
    href: "/",
  },
  {
    id: "search",
    label: "Search",
    icon: "icon-search",
    selectedIcon: "icon-search",
    color: "#90A1B9",
    selectedColor: "#4736FE",
    href: "/search",
  },
  {
    id: "cart",
    label: "Cart",
    icon: "icon-shopping-cart",
    selectedIcon: "icon-shopping-cart",
    color: "#90A1B9",
    selectedColor: "#4736FE",
    href: "/cart",
  },
  {
    id: "favorites",
    label: "Favorites",
    icon: "icon-heart",
    selectedIcon: "icon-heart",
    color: "#90A1B9",
    selectedColor: "#4736FE",
    href: "/favorites",
  },
  {
    id: "profile",
    label: "Profile",
    icon: "icon-user",
    selectedIcon: "icon-user",
    color: "#90A1B9",
    selectedColor: "#4736FE",
    href: "/profile",
  },
];

export const SEOCrawlableLinks: Story = {
  args: {
    navItems: seoLinkNavItems,
    activeTab: "home",
    theme: "light",
  },
  render: (args) => {
    const [activeTab, setActiveTab] = React.useState(args.activeTab || "home");

    return (
      <div className="min-h-screen bg-slate-50 p-8 relative">
        <h2 className="text-2xl font-bold mb-4">SEO Crawlable Links</h2>
        <div className="pb-20">
          <p className="text-slate-600 mb-4">
            Nav items render as {"<a>"} tags with href for search engine
            crawlability. The parent uses e.preventDefault() to handle
            client-side routing while keeping links discoverable by crawlers.
          </p>
          <p className="text-slate-600 mb-4">
            Current active tab: <strong>{activeTab}</strong>
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Inspect the DOM:</strong> Each nav item is an {"<a>"} tag
              with a real href attribute. Right-click and inspect to verify.
            </p>
          </div>
        </div>
        <BottomNav
          {...args}
          activeTab={activeTab}
          onTabChange={(tabId, e) => {
            e?.preventDefault();
            setActiveTab(tabId);
          }}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "SEO-friendly navigation using <a> tags with href. Parent calls e.preventDefault() in onTabChange to control navigation while keeping links crawlable.",
      },
    },
  },
};

export const InteractiveExample: Story = {
  render: () => {
    const [activeTab, setActiveTab] = React.useState("home");
    const [theme, setTheme] = React.useState<"light" | "dark">("light");

    return (
      <div
        className={`min-h-screen p-8 relative ${theme === "dark" ? "bg-slate-900" : "bg-slate-50"}`}
      >
        <div
          className={`mb-6 ${theme === "dark" ? "text-white" : "text-slate-900"}`}
        >
          <h2 className="text-2xl font-bold mb-4">Interactive Example</h2>
          <p className={theme === "dark" ? "text-slate-300" : "text-slate-600"}>
            Current active tab: <strong>{activeTab}</strong>
          </p>
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="mt-4 px-4 py-2 bg-brand-blue-300 text-white rounded-lg hover:bg-brand-blue-400 transition-colors"
          >
            Toggle to {theme === "light" ? "Dark" : "Light"} Theme
          </button>
        </div>
        <div className="pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              className={`p-6 rounded-lg ${theme === "dark" ? "bg-slate-800" : "bg-white"} shadow-sm`}
            >
              <h3
                className={`font-semibold mb-2 ${theme === "dark" ? "text-white" : "text-slate-900"}`}
              >
                TTF Icon Support
              </h3>
              <p
                className={
                  theme === "dark" ? "text-slate-300" : "text-slate-600"
                }
              >
                Now supports TTF font icons instead of SVG components.
              </p>
            </div>
            <div
              className={`p-6 rounded-lg ${theme === "dark" ? "bg-slate-800" : "bg-white"} shadow-sm`}
            >
              <h3
                className={`font-semibold mb-2 ${theme === "dark" ? "text-white" : "text-slate-900"}`}
              >
                Features
              </h3>
              <ul
                className={`space-y-1 ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}
              >
                <li>• TTF/Icon font support</li>
                <li>• Theme switching support</li>
                <li>• Customizable nav items</li>
                <li>• Scroll hide functionality</li>
              </ul>
            </div>
          </div>
        </div>
        <BottomNav
          activeTab={activeTab}
          onTabChange={setActiveTab}
          theme={theme}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example showing tab switching and theme toggling with TTF icon support.",
      },
    },
  },
};
