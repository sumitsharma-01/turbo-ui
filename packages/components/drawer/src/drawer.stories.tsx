import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import Button from "@cspl/button";
import Drawer from "./index";

const meta: Meta<typeof Drawer> = {
  title: "Components/Drawer",
  component: Drawer,
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    isOpen: {
      control: "boolean",
    },
    position: {
      control: { type: "select" },
      options: ["left", "right"],
    },
    width: {
      control: "text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Drawer>;

const DrawerWrapper = ({ children, ...args }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-240">
      <Button
        cta={{
          text: "Open Drawer",
          variant: "primary",
          size: "large",
        }}
        onClick={() => setIsOpen(true)}
      />
      <Drawer {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
        {children}
      </Drawer>
    </div>
  );
};

export const Default: Story = {
  render: (args) => (
    <DrawerWrapper {...args}>
      <div className="space-y-240 p-4">
        <p className="text-slate-900">
          This is the default drawer content. You can place any content here
          including forms, lists, or other components.
        </p>
        <div className="bg-slate-100 p-160 rounded-120">
          <h4 className="font-semibold mb-80">Example Section</h4>
          <p className="text-sm text-slate-600">
            Content sections can be styled as needed for your use case.
          </p>
        </div>
      </div>
    </DrawerWrapper>
  ),
  args: {
    title: "Drawer Title",
    subTitle: "Optional subtitle for additional context",
    buttons: [
      { text: "Cancel", type: "secondary" },
      { text: "Save Changes", type: "primary" },
    ],
  },
};

export const WithoutSubtitle: Story = {
  render: (args) => (
    <DrawerWrapper {...args}>
      <div className="space-y-160 p-4">
        <p>A drawer with just a title and no subtitle.</p>
        <ul className="list-disc list-inside space-y-80">
          <li>List item one</li>
          <li>List item two</li>
          <li>List item three</li>
        </ul>
      </div>
    </DrawerWrapper>
  ),
  args: {
    title: "Simple Drawer",
    buttons: [{ text: "Close", type: "primary" }],
  },
};

export const LeftPosition: Story = {
  render: (args) => (
    <DrawerWrapper {...args}>
      <div className="space-y-200 p-4">
        <p>This drawer slides in from the left side.</p>
        <div className="bg-blue-50 p-160 rounded-120 border border-blue-200">
          <p className="text-blue-800">
            The position prop controls which side the drawer appears from.
          </p>
        </div>
      </div>
    </DrawerWrapper>
  ),
  args: {
    title: "Left Drawer",
    subTitle: "Slides in from the left",
    position: "left",
    buttons: [
      { text: "Cancel", type: "secondary" },
      { text: "Confirm", type: "primary" },
    ],
  },
};

export const WideDrawer: Story = {
  render: (args) => (
    <DrawerWrapper {...args}>
      <div className="space-y-240 p-4">
        <p>This drawer is wider than the default size.</p>
        <div className="grid grid-cols-2 gap-160">
          <div className="bg-gray-50 p-120 rounded-80">
            <h5 className="font-medium mb-80">Column 1</h5>
            <p className="text-sm">Content for first column.</p>
          </div>
          <div className="bg-gray-50 p-120 rounded-80">
            <h5 className="font-medium mb-80">Column 2</h5>
            <p className="text-sm">Content for second column.</p>
          </div>
        </div>
      </div>
    </DrawerWrapper>
  ),
  args: {
    title: "Wide Drawer",
    subTitle: "More space for complex layouts",
    width: "512",
    buttons: [
      { text: "Reset", type: "secondary", onClick: () => console.log("Reset") },
      { text: "Apply", type: "primary", onClick: () => console.log("Apply") },
    ],
  },
};

export const MinimalDrawer: Story = {
  render: (args) => (
    <DrawerWrapper {...args}>
      <div className="text-center py-320 p-4">
        <p className="text-slate-600">
          A minimal drawer with no header and a single button.
        </p>
      </div>
    </DrawerWrapper>
  ),
  args: {
    buttons: [{ text: "Got It", type: "primary" }],
  },
};

export const ScrollableContent: Story = {
  render: (args) => (
    <DrawerWrapper {...args}>
      <div className="space-y-240 p-4">
        <div className="mb-200">
          <h4 className="text-fs-170 font-semibold text-slate-900 mb-80">
            Product List
          </h4>
          <p className="text-slate-600 text-sm">
            This drawer contains a large scrollable list to demonstrate how
            content overflows and becomes scrollable within the drawer body.
          </p>
        </div>

        <div className="space-y-120">
          {Array.from({ length: 25 }, (_, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-160 bg-white-500 border border-slate-200 rounded-120 hover:border-slate-300 transition-colors"
            >
              <div className="flex items-center space-x-120">
                <div className="w-480 h-480 bg-slate-100 rounded-80 flex items-center justify-center">
                  <span className="text-slate-500 text-xs font-medium">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h5 className="font-medium text-slate-900 mb-40">
                    Product Item {index + 1}
                  </h5>
                  <p className="text-sm text-slate-600">
                    Description for product item {index + 1}
                  </p>
                  <p className="text-xs text-slate-500 mt-20">
                    SKU: SKU-{String(index + 1).padStart(3, "0")}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-slate-900">
                  ${((index + 1) * 12.99).toFixed(2)}
                </p>
                <p className="text-xs text-slate-500">In Stock</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-200 border-t border-slate-200">
          <div className="bg-slate-50 p-160 rounded-120">
            <p className="text-sm text-slate-600 text-center">
              📜 You've reached the end of the list
            </p>
          </div>
        </div>
      </div>
    </DrawerWrapper>
  ),
  args: {
    title: "Scrollable Product List",
    subTitle: "Browse through items with smooth scrolling",
    width: "512",
    buttons: [
      { text: "Clear Selection", type: "secondary" },
      { text: "Add Selected Items", type: "primary" },
    ],
  },
};
