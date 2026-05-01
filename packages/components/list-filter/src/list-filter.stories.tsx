import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import ListFilter from "./index";

const meta: Meta<typeof ListFilter> = {
  title: "Components/ListFilter",
  component: ListFilter,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A selectable filter item with checkbox or radio button, optional star rating, media image, caption, description, and bullet-point items. Uses design system tokens.",
      },
    },
  },
  argTypes: {
    id: {
      description: "Unique identifier for the filter item",
      control: "text",
    },
    label: {
      description: "Primary label configuration object",
      control: "object",
    },
    subText: {
      description:
        "Optional sub-text shown inline after the label (e.g., city name)",
      control: "object",
    },
    description: {
      description: "Optional description configuration object",
      control: "object",
    },
    items: {
      description: "Optional bullet point items shown below the label",
      control: "object",
    },
    caption: {
      description: "Caption array to display inline with bullet separator",
      control: "object",
    },
    showRating: {
      description: "Whether to show the star rating",
      control: "boolean",
    },
    rating: {
      description: "Number of filled stars (0-5)",
      control: { type: "range", min: 0, max: 5, step: 1 },
    },
    media: {
      description: "Media object with url for displaying an image",
      control: "object",
    },
    configuration: {
      description: "Configuration object for variant",
      control: "object",
    },
    selected: {
      description: "Whether the filter item is selected",
      control: "boolean",
    },
    disabled: {
      description: "Whether the filter item is disabled",
      control: "boolean",
    },
    width: {
      description: "Custom width for the component",
      control: "text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof ListFilter>;

/**
 * Default unselected state with all features
 */
export const Default: Story = {
  args: {
    id: "filter-1",
    label: { text: "Label" },
    description: { text: "Description" },
    caption: [{ text: "(388)" }],
    showRating: true,
    rating: 3,
    selected: false,
    width: 239,
  },
};

/**
 * Selected state with purple background and checked checkbox
 */
export const Selected: Story = {
  args: {
    id: "filter-2",
    label: { text: "Label" },
    description: { text: "Description" },
    caption: [{ text: "(388)" }],
    showRating: true,
    rating: 3,
    selected: true,
    width: 239,
  },
};

/**
 * With SubText - displays inline text after the label (e.g., city name)
 */
export const WithSubText: Story = {
  args: {
    id: "filter-subtext",
    label: { text: "Showroom Name" },
    subText: { text: "New Delhi" },
    description: { text: "Description" },
    caption: [{ text: "(388)" }],
    showRating: true,
    rating: 4,
    selected: false,
    width: 300,
  },
};

/**
 * Without star rating
 */
export const WithoutRating: Story = {
  args: {
    id: "filter-3",
    label: { text: "Label" },
    description: { text: "Description" },
    caption: [{ text: "(388)" }],
    showRating: false,
    selected: false,
    width: 239,
  },
};

/**
 * Without description
 */
export const WithoutDescription: Story = {
  args: {
    id: "filter-4",
    label: { text: "Label" },
    caption: [{ text: "(388)" }],
    showRating: true,
    rating: 4,
    selected: false,
    width: 239,
  },
};

/**
 * With bullet point items
 */
export const WithItems: Story = {
  args: {
    id: "filter-items",
    label: { text: "Premium Cars" },
    items: [{ text: "Verified seller" }, { text: "1 year warranty" }],
    caption: [{ text: "(388)" }],
    showRating: true,
    rating: 4,
    selected: false,
    width: 300,
  },
};

/**
 * With description and bullet point items
 */
export const WithDescriptionAndItems: Story = {
  args: {
    id: "filter-description-items",
    label: { text: "Premium Cars" },
    description: { text: "Certified and inspected vehicles" },
    items: [{ text: "Verified seller" }, { text: "1 year warranty" }],
    caption: [{ text: "(388)" }],
    showRating: true,
    rating: 4,
    selected: false,
    width: 300,
  },
};

/**
 * Without caption
 */
export const WithoutCaption: Story = {
  args: {
    id: "filter-5",
    label: { text: "Label" },
    description: { text: "Description" },
    showRating: true,
    rating: 2,
    selected: false,
    width: 239,
  },
};

/**
 * Multiple caption items with bullet separator
 */
export const MultipleCaption: Story = {
  args: {
    id: "filter-6",
    label: { text: "Premium Cars" },
    description: { text: "Certified and inspected" },
    caption: [{ text: "138 Cars" }, { text: "3.5km away" }],
    showRating: true,
    rating: 4,
    selected: false,
    width: 300,
  },
};

/**
 * With media image
 */
export const WithMedia: Story = {
  args: {
    id: "filter-7",
    label: { text: "Label" },
    description: { text: "Description" },
    caption: [{ text: "(388)" }],
    media: {
      url: "https://picsum.photos/32/32",
      alt: "Sample image",
    },
    showRating: true,
    rating: 3,
    selected: false,
    width: 280,
  },
};

/**
 * Minimal - only label
 */
export const Minimal: Story = {
  args: {
    id: "filter-8",
    label: { text: "Label" },
    selected: false,
    width: 239,
  },
};

/**
 * 5 star rating
 */
export const FiveStars: Story = {
  args: {
    id: "filter-9",
    label: { text: "Label" },
    description: { text: "Description" },
    caption: [{ text: "(388)" }],
    showRating: true,
    rating: 5,
    selected: false,
    width: 239,
  },
};

/**
 * 0 star rating
 */
export const ZeroStars: Story = {
  args: {
    id: "filter-10",
    label: { text: "Label" },
    description: { text: "Description" },
    caption: [{ text: "(388)" }],
    showRating: true,
    rating: 0,
    selected: false,
    width: 239,
  },
};

/**
 * 4.5 star rating (with half star)
 */
export const HalfStarRating: Story = {
  args: {
    id: "filter-11",
    label: { text: "Label" },
    description: { text: "Description" },
    caption: [{ text: "(388)" }],
    showRating: true,
    rating: 4.5,
    selected: false,
    width: 239,
  },
};

/**
 * 3.5 star rating (with half star)
 */
export const ThreeAndHalfStars: Story = {
  args: {
    id: "filter-12",
    label: { text: "Label" },
    description: { text: "Description" },
    caption: [{ text: "(388)" }],
    showRating: true,
    rating: 3.5,
    selected: false,
    width: 239,
  },
};

/**
 * Disabled state
 */
export const Disabled: Story = {
  args: {
    id: "filter-13",
    label: { text: "Label" },
    description: { text: "Description" },
    caption: [{ text: "(388)" }],
    showRating: true,
    rating: 3,
    selected: false,
    disabled: true,
    width: 239,
  },
};

/**
 * Disabled and selected
 */
export const DisabledSelected: Story = {
  args: {
    id: "filter-14",
    label: { text: "Label" },
    description: { text: "Description" },
    caption: [{ text: "(388)" }],
    showRating: true,
    rating: 3,
    selected: true,
    disabled: true,
    width: 239,
  },
};

/**
 * Interactive example with state management
 */
export const Interactive: Story = {
  render: () => {
    const [selected, setSelected] = useState(false);

    return (
      <ListFilter
        id="interactive"
        label={{ text: "Label" }}
        description={{ text: "Description" }}
        caption={[{ text: "(388)" }]}
        showRating={true}
        rating={3}
        selected={selected}
        onClick={(_id, newSelected) => setSelected(newSelected)}
        width={239}
      />
    );
  },
};

/**
 * Multiple filters showing different states
 */
export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <ListFilter
        id="state-1"
        label={{ text: "Unselected" }}
        description={{ text: "Description" }}
        caption={[{ text: "(388)" }]}
        showRating={true}
        rating={3}
        selected={false}
        width={239}
      />
      <ListFilter
        id="state-2"
        label={{ text: "Selected" }}
        description={{ text: "Description" }}
        caption={[{ text: "(388)" }]}
        showRating={true}
        rating={3}
        selected={true}
        width={239}
      />
      <ListFilter
        id="state-3"
        label={{ text: "Disabled" }}
        description={{ text: "Description" }}
        caption={[{ text: "(388)" }]}
        showRating={true}
        rating={3}
        selected={false}
        disabled={true}
        width={239}
      />
      <ListFilter
        id="state-4"
        label={{ text: "Without Rating" }}
        description={{ text: "Description" }}
        caption={[{ text: "(388)" }]}
        showRating={false}
        selected={false}
        width={239}
      />
      <ListFilter
        id="state-5"
        label={{ text: "Minimal" }}
        selected={false}
        width={239}
      />
    </div>
  ),
};

/**
 * Filter list example with NCAP ratings (including half stars)
 */
export const FilterList: Story = {
  render: () => {
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    const filters = [
      {
        id: "ncap-5",
        label: { text: "5 Star" },
        rating: 5,
        caption: [{ text: "(45)" }],
      },
      {
        id: "ncap-4.5",
        label: { text: "4.5 Star" },
        rating: 4.5,
        caption: [{ text: "(82)" }],
      },
      {
        id: "ncap-4",
        label: { text: "4 Star" },
        rating: 4,
        caption: [{ text: "(120)" }],
      },
      {
        id: "ncap-3.5",
        label: { text: "3.5 Star" },
        rating: 3.5,
        caption: [{ text: "(65)" }],
      },
      {
        id: "ncap-3",
        label: { text: "3 Star" },
        rating: 3,
        caption: [{ text: "(85)" }],
      },
    ];

    const handleClick = (id: string, selected: boolean) => {
      if (selected) {
        setSelectedIds([...selectedIds, id]);
      } else {
        setSelectedIds(selectedIds.filter((filterId) => filterId !== id));
      }
    };

    return (
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-slate-900 mb-2">NCAP Rating</p>
        {filters.map((filter) => (
          <ListFilter
            key={filter.id}
            id={filter.id}
            label={filter.label}
            caption={filter.caption}
            showRating={true}
            rating={filter.rating}
            selected={selectedIds.includes(filter.id)}
            onClick={handleClick}
            width={239}
          />
        ))}
      </div>
    );
  },
};

/**
 * Radio variant - unselected state
 */
export const RadioUnselected: Story = {
  args: {
    id: "radio-1",
    label: { text: "Label" },
    description: { text: "Description" },
    caption: [{ text: "(388)" }],
    configuration: { variant: "radio" },
    selected: false,
    width: 239,
  },
};

/**
 * Radio variant - selected state
 */
export const RadioSelected: Story = {
  args: {
    id: "radio-2",
    label: { text: "Label" },
    description: { text: "Description" },
    caption: [{ text: "(388)" }],
    configuration: { variant: "radio" },
    selected: true,
    width: 239,
  },
};

/**
 * Radio variant with star rating
 */
export const RadioWithRating: Story = {
  args: {
    id: "radio-3",
    label: { text: "Label" },
    description: { text: "Description" },
    caption: [{ text: "(388)" }],
    configuration: { variant: "radio" },
    showRating: true,
    rating: 4,
    selected: false,
    width: 239,
  },
};

/**
 * Radio variant - disabled state
 */
export const RadioDisabled: Story = {
  args: {
    id: "radio-4",
    label: { text: "Label" },
    description: { text: "Description" },
    caption: [{ text: "(388)" }],
    configuration: { variant: "radio" },
    selected: false,
    disabled: true,
    width: 239,
  },
};

/**
 * Interactive radio group example (single selection)
 */
export const RadioGroupExample: Story = {
  render: () => {
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const options = [
      {
        id: "option-1",
        label: { text: "Option 1" },
        description: { text: "First option" },
      },
      {
        id: "option-2",
        label: { text: "Option 2" },
        description: { text: "Second option" },
      },
      {
        id: "option-3",
        label: { text: "Option 3" },
        description: { text: "Third option" },
      },
    ];

    const handleClick = (id: string) => {
      setSelectedId(id);
    };

    return (
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-slate-900 mb-2">
          Select an option
        </p>
        {options.map((option) => (
          <ListFilter
            key={option.id}
            id={option.id}
            label={option.label}
            description={option.description}
            configuration={{ variant: "radio" }}
            selected={selectedId === option.id}
            onClick={handleClick}
            width={239}
          />
        ))}
      </div>
    );
  },
};

/**
 * All variants comparison
 */
export const VariantComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-sm font-medium text-slate-900 mb-2">
          Checkbox Variant
        </p>
        <div className="flex flex-col gap-2">
          <ListFilter
            id="cb-1"
            label={{ text: "Unselected" }}
            description={{ text: "Checkbox unselected" }}
            configuration={{ variant: "checkbox" }}
            selected={false}
            width={239}
          />
          <ListFilter
            id="cb-2"
            label={{ text: "Selected" }}
            description={{ text: "Checkbox selected" }}
            configuration={{ variant: "checkbox" }}
            selected={true}
            width={239}
          />
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-slate-900 mb-2">Radio Variant</p>
        <div className="flex flex-col gap-2">
          <ListFilter
            id="rb-1"
            label={{ text: "Unselected" }}
            description={{ text: "Radio unselected" }}
            configuration={{ variant: "radio" }}
            selected={false}
            width={239}
          />
          <ListFilter
            id="rb-2"
            label={{ text: "Selected" }}
            description={{ text: "Radio selected" }}
            configuration={{ variant: "radio" }}
            selected={true}
            width={239}
          />
        </div>
      </div>
    </div>
  ),
};

/**
 * With media images
 */
export const WithMediaImages: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <ListFilter
        id="media-1"
        label={{ text: "Car Brand" }}
        description={{ text: "With brand logo" }}
        caption={[{ text: "(45)" }]}
        media={{ url: "https://picsum.photos/seed/1/32/32", alt: "Brand 1" }}
        selected={false}
        width={300}
      />
      <ListFilter
        id="media-2"
        label={{ text: "Showroom" }}
        description={{ text: "With showroom image" }}
        caption={[{ text: "(120)" }]}
        media={{ url: "https://picsum.photos/seed/2/32/32", alt: "Showroom" }}
        selected={false}
        width={300}
      />
      <ListFilter
        id="media-3"
        label={{ text: "Dealership" }}
        description={{ text: "With dealer image" }}
        caption={[{ text: "(85)" }]}
        media={{ url: "https://picsum.photos/seed/3/32/32", alt: "Dealer" }}
        selected={true}
        width={300}
      />
    </div>
  ),
};
