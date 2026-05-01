import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import AccordionMenu from "./index";
import type { AccordionMenuItem } from "./types";

const meta: Meta<typeof AccordionMenu> = {
  title: "Components/AccordionMenu",
  component: AccordionMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "An expandable accordion menu component with checkbox selection support. Features expandable/collapsible sections, header and item checkboxes, indeterminate state, and visual feedback based on selection status.",
      },
    },
  },
  argTypes: {
    id: {
      description: "Unique identifier for the accordion",
      control: "text",
    },
    header: {
      description: "Header item data",
      control: "object",
    },
    items: {
      description: "Nested child items",
      control: "object",
    },
    expanded: {
      description: "Whether the accordion is expanded",
      control: "boolean",
    },
    headerSelected: {
      description: "Whether the header checkbox is selected",
      control: "boolean",
    },
    disabled: {
      description: "Whether the accordion is disabled",
      control: "boolean",
    },
    width: {
      description: "Custom width for the component",
      control: "text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof AccordionMenu>;

// Sample data
const sampleHeader: AccordionMenuItem = {
  id: "delhi",
  label: { text: "Label" },
  subText: { text: "Sub text" },
  description: { text: "City name" },
  caption: [{ text: "(388)" }],
};

const sampleChildren: AccordionMenuItem[] = [
  {
    id: "child-1",
    label: { text: "Label" },
    subText: { text: "Sub text" },
    description: { text: "City name" },
    caption: [{ text: "(388)" }],
  },
  {
    id: "child-2",
    label: { text: "Label" },
    subText: { text: "Sub text" },
    description: { text: "City name" },
    caption: [{ text: "(388)" }],
  },
  {
    id: "child-3",
    label: { text: "Label" },
    subText: { text: "Sub text" },
    description: { text: "City name" },
    caption: [{ text: "(388)" }],
  },
  {
    id: "child-4",
    label: { text: "Label" },
    description: { text: "City name" },
    caption: [{ text: "(388)" }],
  },
  {
    id: "child-5",
    label: { text: "Label" },
    description: { text: "City name" },
    caption: [{ text: "(388)" }],
  },
  {
    id: "child-6",
    label: { text: "Label" },
    description: { text: "City name" },
    caption: [{ text: "(388)" }],
  },
  {
    id: "child-7",
    label: { text: "Label" },
    description: { text: "City name" },
    caption: [{ text: "(388)" }],
  },
  {
    id: "child-8",
    label: { text: "Label" },
    description: { text: "City name" },
    caption: [{ text: "(388)" }],
  },
  {
    id: "child-9",
    label: { text: "Label" },
    description: { text: "City name" },
    caption: [{ text: "(388)" }],
  },
];

/**
 * Default collapsed state
 */
export const Collapsed: Story = {
  args: {
    id: "collapsed",
    header: sampleHeader,
    items: sampleChildren,
    expanded: false,
    width: 239,
  },
};

/**
 * Expanded state showing all nested items
 */
export const Expanded: Story = {
  args: {
    id: "expanded",
    header: sampleHeader,
    items: sampleChildren,
    expanded: true,
    width: 239,
  },
};

/**
 * Collapsed with selection (header is selected)
 */
export const CollapsedSelected: Story = {
  args: {
    id: "collapsed-selected",
    header: sampleHeader,
    items: sampleChildren,
    expanded: false,
    headerSelected: true,
    width: 239,
  },
};

/**
 * Expanded with partial selection (indeterminate state)
 */
export const ExpandedPartialSelection: Story = {
  args: {
    id: "expanded-partial",
    header: sampleHeader,
    items: [
      { ...sampleChildren[0], selected: true },
      { ...sampleChildren[1], selected: true },
      { ...sampleChildren[2], selected: true },
      ...sampleChildren.slice(3),
    ],
    expanded: true,
    width: 239,
  },
};

/**
 * Interactive example with state management
 */
export const Interactive: Story = {
  render: () => {
    const [expanded, setExpanded] = useState(false);
    const [headerSelected, setHeaderSelected] = useState(false);
    const [items, setItems] = useState<AccordionMenuItem[]>(sampleChildren);

    const handleToggle = (_id: string, newExpanded: boolean) => {
      setExpanded(newExpanded);
    };

    const handleHeaderSelect = (_id: string, selected: boolean) => {
      setHeaderSelected(selected);
      // Select/deselect all children when header is clicked
      setItems(items.map((child) => ({ ...child, selected })));
    };

    const handleChildSelect = (
      _accordionId: string,
      childId: string,
      selected: boolean,
    ) => {
      const newItems = items.map((child) =>
        child.id === childId ? { ...child, selected } : child,
      );
      setItems(newItems);

      // Update header selected state based on children
      const allSelected = newItems.every((child) => child.selected);
      const noneSelected = newItems.every((child) => !child.selected);

      if (allSelected) {
        setHeaderSelected(true);
      } else if (noneSelected) {
        setHeaderSelected(false);
      } else {
        // Partial selection - header should NOT be selected (indeterminate is shown by component)
        setHeaderSelected(false);
      }
    };

    return (
      <AccordionMenu
        id="interactive"
        header={sampleHeader}
        items={items}
        expanded={expanded}
        headerSelected={headerSelected}
        onToggle={handleToggle}
        onHeaderSelect={handleHeaderSelect}
        onChildSelect={handleChildSelect}
        width={239}
      />
    );
  },
};

/**
 * Disabled state
 */
export const Disabled: Story = {
  args: {
    id: "disabled",
    header: sampleHeader,
    items: sampleChildren,
    expanded: false,
    disabled: true,
    width: 239,
  },
};

/**
 * Without nested items (just header)
 */
export const HeaderOnly: Story = {
  args: {
    id: "header-only",
    header: sampleHeader,
    items: [],
    width: 239,
  },
};

/**
 * With icon in header (using icon name)
 */
export const WithIcon: Story = {
  args: {
    id: "with-icon",
    header: {
      ...sampleHeader,
      icon: { name: "location-filled" },
    },
    items: sampleChildren,
    expanded: true,
    width: 239,
  },
};

/**
 * With icon URL in header
 */
export const WithIconUrl: Story = {
  args: {
    id: "with-icon-url",
    header: {
      ...sampleHeader,
      icon: {
        url: "https://via.placeholder.com/24",
      },
    },
    items: sampleChildren,
    expanded: true,
    width: 239,
  },
};

/**
 * With nested item descriptions displayed below labels
 */
export const WithNestedDescriptions: Story = {
  args: {
    id: "with-nested-descriptions",
    header: {
      id: "cities-header",
      label: { text: "Cities" },
      description: { text: "All regions" },
      caption: [{ text: "(500)" }],
    },
    items: [
      {
        id: "item-1",
        label: { text: "South Delhi" },
        description: { text: "Premium localities" },
        caption: [{ text: "(120)" }],
      },
      {
        id: "item-2",
        label: { text: "North Delhi" },
        description: { text: "Historic areas" },
        caption: [{ text: "(98)" }],
      },
      {
        id: "item-3",
        label: { text: "East Delhi" },
        description: { text: "Emerging markets" },
        caption: [{ text: "(85)" }],
      },
      {
        id: "item-4",
        label: { text: "West Delhi" },
        description: { text: "Commercial hub" },
        caption: [{ text: "(110)" }],
      },
    ],
    expanded: true,
    width: 280,
  },
};

/**
 * With subText displayed to the right of label
 */
export const WithSubText: Story = {
  args: {
    id: "with-subtext",
    header: {
      id: "cities-header",
      label: { text: "Cities" },
      subText: { text: "NCR Region" },
      caption: [{ text: "(500)" }],
    },
    items: [
      {
        id: "item-1",
        label: { text: "South Delhi" },
        subText: { text: "Premium" },
        caption: [{ text: "(120)" }],
      },
      {
        id: "item-2",
        label: { text: "North Delhi" },
        subText: { text: "Historic" },
        caption: [{ text: "(98)" }],
      },
      {
        id: "item-3",
        label: { text: "East Delhi" },
        subText: { text: "Emerging" },
        caption: [{ text: "(85)" }],
      },
      {
        id: "item-4",
        label: { text: "West Delhi" },
        subText: {
          text: "This is a very long sub text that should be truncated",
        },
        caption: [{ text: "(110)" }],
      },
    ],
    expanded: true,
    width: 280,
  },
};

/**
 * Multiple accordions showing different states
 */
export const AllStates: Story = {
  render: () => (
    <div className="flex gap-4 flex-wrap">
      <AccordionMenu
        id="state-1"
        header={sampleHeader}
        items={sampleChildren}
        expanded={false}
        width={239}
      />
      <AccordionMenu
        id="state-2"
        header={sampleHeader}
        items={sampleChildren}
        expanded={true}
        width={239}
      />
      <AccordionMenu
        id="state-3"
        header={sampleHeader}
        items={[
          { ...sampleChildren[0], selected: true },
          { ...sampleChildren[1], selected: true },
          { ...sampleChildren[2], selected: true },
          ...sampleChildren.slice(3),
        ]}
        expanded={true}
        width={239}
      />
      <AccordionMenu
        id="state-4"
        header={sampleHeader}
        items={sampleChildren}
        expanded={false}
        headerSelected={true}
        width={239}
      />
    </div>
  ),
};
