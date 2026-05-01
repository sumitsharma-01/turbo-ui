import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import Text from "./index";

const meta: Meta<typeof Text> = {
  title: "Components/Text",
  component: Text,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    text: {
      control: "text",
      description: "Text content to display",
    },
    color: {
      control: "color",
      description: "Text color (hex, rgb, or named color)",
    },
    italics: {
      control: "boolean",
      description: "Whether text should be italicized",
    },
    className: {
      control: "text",
      description: "Additional CSS classes (font-size, etc.)",
    },
    as: {
      control: "select",
      options: ["span", "p", "div", "h1", "h2", "h3", "h4", "h5", "h6"],
      description: "HTML element to render",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Text>;

/**
 * Default playground with all controls available.
 * Use the Controls panel to experiment with different configurations.
 */
export const Playground: Story = {
  args: {
    text: "This is a text component",
    italics: false,
    color: undefined,
    className: "text-fs-150",
    as: "span",
  },
};

/**
 * Basic text examples with different styling options.
 */
export const BasicStyles: Story = {
  render: () => (
    <div className="flex flex-col gap-120">
      <Text text="Normal text" className="text-fs-130" />
      <Text text="Italic text" italics={true} className="text-fs-130" />
      <Text text="Colored text" color="#3b82f6" className="text-fs-130" />
      <Text
        text="Italic with color"
        italics={true}
        color="#10b981"
        className="text-fs-130"
      />
    </div>
  ),
};

/**
 * Text with different colors.
 */
export const WithColors: Story = {
  render: () => (
    <div className="flex flex-col gap-120">
      <Text text="Default color" className="text-fs-130" />
      <Text text="Red text" color="#ef4444" className="text-fs-130" />
      <Text text="Blue text" color="#3b82f6" className="text-fs-130" />
      <Text text="Green text" color="#10b981" className="text-fs-130" />
      <Text text="Purple text" color="#8b5cf6" className="text-fs-130" />
      <Text
        text="Orange italic text"
        color="#f59e0b"
        italics={true}
        className="text-fs-130"
      />
    </div>
  ),
};

/**
 * Different font sizes using className.
 */
export const FontSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-120">
      <Text text="Font size 110 (11px)" className="text-fs-110" />
      <Text text="Font size 130 (13px)" className="text-fs-130" />
      <Text text="Font size 150 (15px)" className="text-fs-150" />
      <Text text="Font size 170 (17px)" className="text-fs-170" />
      <Text text="Font size 200 (20px)" className="text-fs-200" />
    </div>
  ),
};

/**
 * Different HTML elements.
 */
export const DifferentElements: Story = {
  render: () => (
    <div className="flex flex-col gap-120">
      <Text text="Span element (default)" as="span" className="text-fs-130" />
      <Text text="Paragraph element" as="p" className="text-fs-130" />
      <Text text="Div element" as="div" className="text-fs-130" />
      <Text text="H1 Heading" as="h1" className="text-fs-200 font-bold" />
      <Text text="H2 Heading" as="h2" className="text-fs-170 font-bold" />
      <Text text="H3 Heading" as="h3" className="text-fs-150 font-bold" />
    </div>
  ),
};

/**
 * Complex combinations used in real components.
 */
export const RealWorldExamples: Story = {
  render: () => (
    <div className="flex flex-col gap-240">
      {/* Card title */}
      <div>
        <Text
          text="Card Title"
          as="h3"
          className="text-fs-150 text-slate-950 font-bold"
        />
      </div>

      {/* Price with discount */}
      <div className="flex gap-80 items-baseline">
        <Text
          text="₹12,50,000"
          className="text-fs-170 text-slate-950 font-bold"
        />
        <Text
          text="₹15,00,000"
          className="text-fs-130 text-slate-500 line-through"
        />
      </div>

      {/* Feature list */}
      <div className="flex flex-col gap-60">
        <Text
          text="Premium Features"
          color="#4736fe"
          className="text-fs-130 font-bold"
        />
        <Text
          text="Full service history"
          className="text-fs-110 text-slate-500"
        />
        <Text
          text="24/7 support"
          italics={true}
          className="text-fs-110 text-slate-500"
        />
      </div>

      {/* Status badge text */}
      <div className="flex gap-120">
        <Text
          text="Available"
          color="#10b981"
          className="text-fs-110 font-bold"
        />
        <Text
          text="Sold Out"
          color="#ef4444"
          className="text-fs-110 font-bold"
        />
      </div>
    </div>
  ),
};

/**
 * Interactive example with state.
 */
export const Interactive: Story = {
  render: function InteractiveExample() {
    const [italics, setItalics] = React.useState(false);
    const [color, setColor] = React.useState<string | undefined>(undefined);

    return (
      <div className="flex flex-col gap-240">
        <Text
          text="Interactive Text Component"
          italics={italics}
          color={color}
          className="text-fs-170"
        />

        <div className="flex flex-col gap-120">
          <label className="flex items-center gap-80">
            <input
              type="checkbox"
              checked={italics}
              onChange={(e) => setItalics(e.target.checked)}
            />
            <span className="text-fs-130">Italics</span>
          </label>

          <label className="flex items-center gap-80">
            <span className="text-fs-130">Color:</span>
            <input
              type="color"
              value={color || "#000000"}
              onChange={(e) => setColor(e.target.value)}
            />
            <button
              className="px-80 py-40 bg-slate-200 rounded-60 text-fs-110"
              onClick={() => setColor(undefined)}
            >
              Reset
            </button>
          </label>
        </div>
      </div>
    );
  },
};
