/* istanbul ignore file */
import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import FloatingActionButton from "./index";
import type { FABMenuItem, FABPosition, SafeAreaMargin } from "./types";

// Utility function for classnames
const cn = (...classes: (string | boolean | undefined)[]) =>
  classes.filter(Boolean).join(" ");

const meta: Meta<typeof FloatingActionButton> = {
  title: "Components/FloatingActionButton",
  component: FloatingActionButton,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A draggable floating action button (FAB) with expandable menu. Snaps to left or right edge with smooth animations and touch support.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    mainIcon: { control: "text" },
    disabled: { control: "boolean" },
    draggable: { control: "boolean" },
    inactiveIcon: { control: "text" },
    activeIcon: { control: "text" },
    configuration: { control: "object" },
    items: { control: "object" },
    isExpanded: { control: "boolean" },
    showDimmer: { control: "boolean" },
    initialEdge: {
      control: { type: "select" },
      options: ["left", "right"],
    },
    safeAreaMargin: { control: "object" },
    onClick: { action: "clicked" },
    onToggle: { action: "toggled" },
    onMenuItemClick: { action: "menu item clicked" },
    onPositionChange: { action: "position changed" },
  },
};

export default meta;
type Story = StoryObj<typeof FloatingActionButton>;

const defaultMenuItems: FABMenuItem[] = [
  {
    id: "1",
    label: { text: "Chat with us" },
    icon: "send-filled",
    rightIcon: "chevron-right-filled",
    disabled: false,
  },
  {
    id: "2",
    label: { text: "Call us" },
    icon: "call-filled",
    rightIcon: "chevron-right-filled",
    disabled: false,
  },
  {
    id: "3",
    label: { text: "View message" },
    icon: "map-filled",
    rightIcon: "chevron-right-filled",
    disabled: false,
  },
];

const defaultProps = {
  mainIcon: "plus-large-filled",
  disabled: false,
  draggable: true,
  inactiveIcon: "plus-large-filled",
  activeIcon: "cross-large-filled",
};

export const Default: Story = {
  args: {
    ...defaultProps,
    items: defaultMenuItems,
    showDimmer: true,
    initialEdge: "right",
    onMenuItemClick: (item, redirection) =>
      console.log("Menu item clicked:", item, redirection),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default FAB with menu items. Click to expand and see menu items with right icons. Menu opens above the button.",
      },
    },
  },
};

export const WithSafeArea: Story = {
  render: () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [position, setPosition] = useState<FABPosition | null>(null);
    // 7% of viewport height
    const safeAreaMargin = Math.round(window.innerHeight * 0.07);

    return (
      <div className="relative w-full h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        {/* Safe area visualization */}
        <div
          className="absolute border-2 border-dashed border-brand-blue-300 pointer-events-none z-0 rounded-120"
          style={{
            top: `${safeAreaMargin}px`,
            left: `${safeAreaMargin}px`,
            right: `${safeAreaMargin}px`,
            bottom: `${safeAreaMargin}px`,
          }}
        >
          <div className="absolute -top-240 left-0 text-xs font-medium text-brand-blue-600 bg-brand-blue-50 px-120 py-60 rounded-80">
            Safe Area Boundary (7% of viewport height)
          </div>
        </div>

        {/* Status panel */}
        <div className="absolute top-320 left-320 bg-white-500 p-160 rounded-120 shadow-lg z-10 border border-slate-200">
          <div className="flex items-center gap-80 mb-120">
            <div
              className={cn(
                "size-80 rounded-full",
                isExpanded ? "bg-green-500" : "bg-slate-300",
              )}
            />
            <h3 className="font-semibold text-slate-900">
              {isExpanded ? "Menu Open" : "Menu Closed"}
            </h3>
          </div>
          {position && (
            <div className="space-y-40 text-sm text-slate-600">
              <p>
                <span className="font-medium">Edge:</span>{" "}
                <span className="capitalize">{position.edge}</span>
              </p>
              <p>
                <span className="font-medium">Position:</span> (
                {Math.round(position.x)}, {Math.round(position.y)})
              </p>
            </div>
          )}
          <p className="text-xs text-slate-500 mt-120 pt-120 border-t border-slate-200">
            💡 Drag the FAB around - it snaps to left or right edge
          </p>
        </div>

        <FloatingActionButton
          {...defaultProps}
          items={defaultMenuItems}
          isExpanded={isExpanded}
          onToggle={setIsExpanded}
          onPositionChange={setPosition}
          safeAreaMargin={safeAreaMargin}
          onMenuItemClick={(item) => console.log("Clicked:", item)}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive demo with safe area visualization. Drag the FAB - it stays within bounds and snaps to the nearest edge (left or right).",
      },
    },
  },
};

export const CustomColors: Story = {
  render: () => {
    const configs: Array<{
      name: string;
      edge: "left" | "right";
    }> = [
      {
        name: "Green Theme",
        edge: "left",
        ...defaultProps,
      },
      {
        name: "Purple Theme",
        edge: "right",
        ...defaultProps,
      },
    ];

    return (
      <div className="relative w-full h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
        {/* Title */}
        <div className="absolute top-320 left-1/2 -translate-x-1/2 text-center z-10">
          <h2 className="text-2xl font-bold text-slate-900 mb-80">
            Custom Color Themes
          </h2>
          <p className="text-sm text-slate-600">
            Drag the FABs to see them snap to edges
          </p>
        </div>

        {/* Config legend */}
        <div className="absolute bottom-320 left-1/2 -translate-x-1/2 flex gap-240 z-10">
          {configs.map((item) => (
            <div
              key={item.name}
              className="bg-white-500 p-120 rounded-120 shadow-md border border-slate-200"
            >
              <div className="flex items-center gap-80">
                <div className="size-320 rounded-full bg-brand-blue-400" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-500 capitalize">
                    {item.edge} edge
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {configs.map((item, index) => (
          <FloatingActionButton
            key={index}
            id={`fab-${index}`}
            {...defaultProps}
            items={defaultMenuItems}
            initialEdge={item.edge}
            onMenuItemClick={(menuItem) =>
              console.log("Clicked:", menuItem, item.name)
            }
          />
        ))}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Customize FAB colors and icons for active and inactive states. Green theme uses plus icon, Purple theme uses sparkle icon.",
      },
    },
  },
};

export const LeftEdge: Story = {
  args: {
    ...defaultProps,
    initialEdge: "left",
    items: defaultMenuItems,
    onMenuItemClick: (item) => console.log("Clicked:", item),
  },
};

export const WithOnClick: Story = {
  render: () => {
    const [clickCount, setClickCount] = useState(0);
    const [lastClicked, setLastClicked] = useState<string>("");

    const menuItemsWithCallback: FABMenuItem[] = [
      {
        id: "share",
        label: { text: "Share" },
        icon: "send-filled",
        rightIcon: "arrow-right-filled",
        disabled: false,
      },
      {
        id: "download",
        label: { text: "Download" },
        icon: "call-filled",
        rightIcon: "chevron-right-filled",
        disabled: false,
      },
      {
        id: "delete",
        label: { text: "Delete" },
        icon: "cross-large-filled",
        disabled: false,
        // No rightIcon - won't show any icon
      },
    ];

    return (
      <div className="relative w-full h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        {/* Status panel */}
        <div className="absolute top-320 left-1/2 -translate-x-1/2 bg-white-500 p-240 rounded-160 shadow-xl z-10 border border-slate-200 min-w-[400px]">
          <h3 className="text-lg font-bold text-slate-900 mb-160">
            Click Events Demo
          </h3>
          <div className="space-y-120 text-sm">
            <div className="flex items-center justify-between p-120 bg-brand-blue-50 rounded-120">
              <span className="font-medium text-slate-700">
                FAB Button Clicks:
              </span>
              <span className="text-xl font-bold text-brand-blue-600">
                {clickCount}
              </span>
            </div>
            {lastClicked && (
              <div className="p-120 bg-green-50 rounded-120 border border-green-200">
                <p className="font-medium text-green-800 text-xs mb-40">
                  Last Action:
                </p>
                <p className="text-green-900">{lastClicked}</p>
              </div>
            )}
          </div>
          <div className="mt-160 pt-160 border-t border-slate-200">
            <p className="text-xs text-slate-600">
              💡 Click the FAB to increment counter
            </p>
            <p className="text-xs text-slate-600 mt-40">
              💡 Click menu items to see which one was clicked
            </p>
            <p className="text-xs text-slate-600 mt-40">
              💡 Notice "Delete" has no right icon
            </p>
          </div>
        </div>

        <FloatingActionButton
          {...defaultProps}
          items={menuItemsWithCallback}
          onClick={() => {
            setClickCount((prev) => prev + 1);
            setLastClicked("FAB Main Button");
            console.log("FAB clicked!");
          }}
          onMenuItemClick={(item) => {
            setLastClicked(`Menu: ${item.label} (${item.id})`);
            console.log("Menu item clicked:", item);
          }}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates onClick callbacks. FAB has onClick that fires on every click. Menu items receive the full item object with all data. Notice how rightIcon is optional.",
      },
    },
  },
};

export const CustomRightIcons: Story = {
  render: () => {
    const menuItemsWithCustomIcons: FABMenuItem[] = [
      {
        id: "1",
        label: { text: "External Link" },
        icon: "send-filled",
        rightIcon: "arrow-right-filled",
        disabled: false,
      },
      {
        id: "2",
        label: { text: "Navigate Forward" },
        icon: "map-filled",
        rightIcon: "arrow-right-filled",
        disabled: false,
      },
      {
        id: "3",
        label: { text: "Expand More" },
        icon: "minus-large-filled",
        rightIcon: "chevron-right-filled",
        disabled: false,
      },
      {
        id: "4",
        label: { text: "No Icon Item" },
        icon: "car-filled",
        disabled: false,
        // No rightIcon specified
      },
    ];

    return (
      <div className="relative w-full h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="absolute top-320 left-1/2 -translate-x-1/2 text-center z-10">
          <h2 className="text-2xl font-bold text-slate-900 mb-80">
            Custom Right Icons
          </h2>
          <p className="text-sm text-slate-600 max-w-md">
            Each menu item can have a different right icon, or no icon at all.
            <br />
            Check the console to see full item data on click.
          </p>
        </div>

        <FloatingActionButton
          {...defaultProps}
          items={menuItemsWithCustomIcons}
          onMenuItemClick={(item) => console.log("Clicked:", item)}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Menu items with various custom right icons. The rightIcon prop is optional - items without it won't show any right icon.",
      },
    },
  },
};

export const DifferentSafeAreas: Story = {
  render: () => {
    const [activeConfig, setActiveConfig] = useState<string>("uniform");

    const safeAreaConfigs: Record<string, SafeAreaMargin> = {
      uniform: { top: 16, right: 16, bottom: 16, left: 16 },
      bottomHeavy: { top: 16, right: 16, bottom: 80, left: 16 },
      topHeavy: { top: 80, right: 16, bottom: 16, left: 16 },
      asymmetric: { top: 20, right: 40, bottom: 60, left: 20 },
    };

    const currentSafeArea = safeAreaConfigs[activeConfig];

    return (
      <div className="relative w-full h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        {/* Safe area visualization */}
        <div
          className="absolute border-2 border-dashed border-brand-blue-400 pointer-events-none z-0 rounded-120"
          style={{
            top: `${currentSafeArea.top}px`,
            left: `${currentSafeArea.left}px`,
            right: `${currentSafeArea.right}px`,
            bottom: `${currentSafeArea.bottom}px`,
          }}
        >
          <div className="absolute -top-240 left-0 text-xs font-medium text-brand-blue-600 bg-brand-blue-50 px-120 py-60 rounded-80">
            Safe Area Boundary
          </div>
        </div>

        {/* Control panel */}
        <div className="absolute top-320 left-1/2 -translate-x-1/2 bg-white-500 p-240 rounded-160 shadow-xl z-10 border border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-160">
            Safe Area Configurations
          </h3>
          <div className="space-y-80">
            {Object.entries(safeAreaConfigs).map(([key, value]) => (
              <button
                key={key}
                onClick={() => setActiveConfig(key)}
                className={cn(
                  "w-full text-left p-120 rounded-120 border-2 transition-all",
                  activeConfig === key
                    ? "border-brand-blue-500 bg-brand-blue-50"
                    : "border-slate-200 bg-white-500 hover:border-slate-300",
                )}
              >
                <div className="flex items-center justify-between mb-40">
                  <span className="font-semibold text-slate-900 capitalize">
                    {key.replace(/([A-Z])/g, " $1").trim()}
                  </span>
                  {activeConfig === key && (
                    <span className="text-xs bg-brand-blue-500 text-white-500 px-80 py-40 rounded-full">
                      Active
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-600 font-mono">
                  T:{value.top} R:{value.right} B:{value.bottom} L:{value.left}
                </div>
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-160 pt-160 border-t border-slate-200">
            💡 Drag the FAB to see it constrain within different safe areas
          </p>
        </div>

        <FloatingActionButton
          key={activeConfig}
          {...defaultProps}
          items={defaultMenuItems}
          safeAreaMargin={currentSafeArea}
          onMenuItemClick={(item) => console.log("Clicked:", item)}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates flexible safe area margins. You can specify different margins for top, right, bottom, and left edges. Useful for avoiding notches, navigation bars, or other UI elements.",
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    ...defaultProps,
    disabled: true,
  },
};
