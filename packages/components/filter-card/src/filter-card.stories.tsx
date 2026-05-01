import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import FilterCard from "./index";
import type { FilterCardProps } from "./types";

const meta: Meta<typeof FilterCard> = {
  title: "Components/FilterCard",
  component: FilterCard,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A selectable filter card with checkbox or radio selection, media, badge, and content sections. Supports three sizes (small, medium, large) with different content layouts. Click anywhere on the card to toggle selection.",
      },
    },
  },
  argTypes: {
    title: {
      control: "text",
      description: "Main title/label text",
    },
    caption: {
      control: "object",
      description:
        'Caption array displayed inline (small/medium) or below title (large). E.g. [{ text: "138 Cars", color: "#62748e" }]',
    },
    description: {
      control: "text",
      description:
        "Description text. Takes precedence over items for small/medium sizes. Ignored for large size.",
    },
    items: {
      control: "object",
      description:
        "Bullet items — strings or { text, color } objects. Shown when no description (small/medium) or always (large).",
    },
    config: {
      control: false,
      description:
        "Configuration object — use the Size and Variant controls instead.",
    },
    selected: {
      control: "boolean",
      description: "Whether the card is currently selected",
    },
    disabled: {
      control: "boolean",
      description: "Whether the card is disabled (non-interactive)",
    },
    media: {
      control: "object",
      description:
        "Media image for the right side. Provide { url, alt, bgColor?, bgColorSecondary? }",
    },
    badge: {
      control: "object",
      description:
        "Badge image rendered beside the checkbox. Provide { url, alt }",
    },
    id: {
      control: "text",
      description: "Unique identifier passed to the selection control",
    },
    name: {
      control: "text",
      description: "Radio button group name (only used with radio variant)",
    },
    className: {
      control: "text",
      description: "Additional CSS classes on the root element",
    },
    ImageLoader: { control: false },
    onChange: { control: false },
    onClick: { control: false },
    onMediaClick: { control: false },
    mediaRedirection: { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof FilterCard>;

// ---------------------------------------------------------------------------
// Shared sample data
// ---------------------------------------------------------------------------

const carMedia = {
  url: "https://picsum.photos/seed/sedan/176/230",
  alt: "Sedan car",
};

const suvMedia = {
  url: "https://picsum.photos/seed/suv/176/230",
  alt: "SUV car",
};

const hatchbackMedia = {
  url: "https://picsum.photos/seed/hatchback/176/230",
  alt: "Hatchback car",
};

const badgeElite = {
  url: "https://picsum.photos/seed/badge/40/40",
  alt: "Cars24 Assured",
};

// ---------------------------------------------------------------------------
// Playground — fully controllable from the Controls panel
// ---------------------------------------------------------------------------

/**
 * Interactive playground with all controls.
 * Use the Controls panel to change size, variant, content, and media.
 */
export const Playground: Story = {
  args: {
    title: "Cars24 Assured",
    caption: [
      { text: "388 Cars", color: "#62748e" },
      { text: "2.5 km away", color: "#62748e" },
    ],
    description: "Fully inspected and certified pre-owned cars",
    items: ["Negotiable price", "Full service history", "6-month warranty"],
    config: {
      size: "small",
      variant: "checkbox",
    },
    media: carMedia,
    badge: badgeElite,
    selected: false,
    disabled: false,
  },
  render: (args) => {
    const [selected, setSelected] = useState(args.selected ?? false);

    // Sync with Storybook controls
    React.useEffect(() => {
      setSelected(args.selected ?? false);
    }, [args.selected]);

    return (
      <div className="max-w-[400px]">
        <FilterCard
          {...args}
          selected={selected}
          onChange={(newSelected) => {
            setSelected(newSelected);
          }}
        />
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// Size variants
// ---------------------------------------------------------------------------

/**
 * All three sizes compared side by side.
 *
 * - **Small** (79px) — title 1-line, description 1-line
 * - **Medium** (96px) — title 1-line, description 2-line
 * - **Large** (115px) — title 3-line, items always shown, caption below title
 */
export const Sizes: Story = {
  render: () => {
    const sizes: Array<{
      size: NonNullable<FilterCardProps["config"]>["size"];
      label: string;
      height: string;
    }> = [
      { size: "small", label: "Small", height: "79px" },
      { size: "medium", label: "Medium", height: "96px" },
      { size: "large", label: "Large", height: "115px" },
    ];

    return (
      <div className="flex flex-col gap-200 max-w-[400px]">
        {sizes.map(({ size, label, height }) => (
          <div key={size}>
            <p className="text-fs-130 font-medium text-slate-950 mb-60">
              {label} ({height})
            </p>
            <FilterCard
              title="Cars24 Assured"
              caption={[
                { text: "388 Cars", color: "#62748e" },
                { text: "2.5 km", color: "#62748e" },
              ]}
              description="Fully inspected and certified pre-owned cars with warranty"
              items={[
                "Negotiable price",
                "Full service history",
                "6-month warranty",
              ]}
              media={carMedia}
              config={{ size, variant: "checkbox" }}
              selected
              onChange={() => {}}
            />
          </div>
        ))}
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// Checkbox — multi-select
// ---------------------------------------------------------------------------

/**
 * Checkbox variant for multi-select filters.
 * Click any card to toggle its selection. Multiple cards can be selected.
 */
export const Checkbox: Story = {
  render: function CheckboxStory() {
    const [selectedIds, setSelectedIds] = useState<Set<string>>(
      new Set(["assured"]),
    );

    const toggle = (id: string) =>
      setSelectedIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        return next;
      });

    const filters = [
      {
        id: "assured",
        title: "Cars24 Assured",
        caption: [{ text: "(388)", color: "#62748e" }],
        description: "Fully inspected & certified pre-owned cars",
        media: carMedia,
        badge: badgeElite,
      },
      {
        id: "suv",
        title: "SUV",
        caption: [{ text: "(234)", color: "#62748e" }],
        description: "Spacious SUVs for family and adventure",
        media: suvMedia,
      },
      {
        id: "hatchback",
        title: "Hatchback",
        caption: [{ text: "(512)", color: "#62748e" }],
        description: "Compact and fuel-efficient hatchbacks",
        media: hatchbackMedia,
      },
    ];

    return (
      <div className="flex flex-col gap-120 max-w-[400px]">
        {filters.map((f) => (
          <FilterCard
            key={f.id}
            {...f}
            config={{ size: "small", variant: "checkbox" }}
            selected={selectedIds.has(f.id)}
            onChange={() => toggle(f.id)}
          />
        ))}
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// Radio — single-select
// ---------------------------------------------------------------------------

/**
 * Radio variant for single-select filters.
 * Clicking a card selects it and deselects the others.
 */
export const Radio: Story = {
  render: function RadioStory() {
    const [selectedId, setSelectedId] = useState("newest");

    const options = [
      {
        id: "newest",
        title: "Newest First",
        description: "Show latest listings first",
      },
      {
        id: "price-low",
        title: "Price: Low to High",
        description: "Most affordable cars first",
      },
      {
        id: "price-high",
        title: "Price: High to Low",
        description: "Premium cars first",
      },
      {
        id: "distance",
        title: "Nearest First",
        description: "Closest showrooms to you",
      },
    ];

    return (
      <div className="flex flex-col gap-120 max-w-[400px]">
        {options.map((opt) => (
          <FilterCard
            key={opt.id}
            {...opt}
            name="sort-order"
            config={{ size: "small", variant: "radio" }}
            selected={selectedId === opt.id}
            onChange={() => setSelectedId(opt.id)}
          />
        ))}
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// With badge
// ---------------------------------------------------------------------------

/**
 * Cards with badge icons next to the checkbox.
 * Badges maintain their aspect ratio via `object-contain`.
 */
export const WithBadge: Story = {
  render: function BadgeStory() {
    const [selectedIds, setSelectedIds] = useState<Set<string>>(
      new Set(["assured"]),
    );

    const toggle = (id: string) =>
      setSelectedIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        return next;
      });

    const cards = [
      {
        id: "assured",
        title: "Cars24 Assured",
        caption: [{ text: "(388)", color: "#62748e" }],
        items: ["6-month warranty", "Free RC transfer", "Fixed price"],
        badge: badgeElite,
        media: carMedia,
      },
      {
        id: "premium",
        title: "Premium Select",
        caption: [{ text: "(156)", color: "#62748e" }],
        items: ["Extended warranty", "Free home delivery", "Priority support"],
        badge: {
          url: "https://picsum.photos/seed/premium/40/40",
          alt: "Premium badge",
        },
        media: suvMedia,
      },
    ];

    return (
      <div className="flex flex-col gap-120 max-w-[400px]">
        {cards.map((c) => (
          <FilterCard
            key={c.id}
            {...c}
            config={{ size: "large", variant: "checkbox" }}
            selected={selectedIds.has(c.id)}
            onChange={() => toggle(c.id)}
          />
        ))}
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// Colored items
// ---------------------------------------------------------------------------

/**
 * Items can be plain strings or objects with custom text colours.
 * Useful for highlighting specific features.
 */
export const ColoredItems: Story = {
  args: {
    title: "Premium Benefits",
    caption: [{ text: "(156)", color: "#62748e" }],
    items: [
      { text: "Priority listing", color: "#4736fe" },
      { text: "Verified seller", color: "#10b981" },
      "Free home delivery",
      { text: "24/7 support", color: "#f59e0b" },
    ],
    media: carMedia,
    config: { size: "large", variant: "checkbox" },
    selected: false,
  },
  render: (args) => {
    const [selected, setSelected] = useState(false);

    return (
      <div className="max-w-[400px]">
        <FilterCard
          {...args}
          selected={selected}
          onChange={(v) => setSelected(v)}
        />
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// With caption
// ---------------------------------------------------------------------------

/**
 * Focused example for caption placement at the bottom-left of the content area.
 */
export const WithCaption: Story = {
  args: {
    title: "Cars24 Assured M3M Urbana Premium Golf Course Extension, Gurugram",
    caption: [
      { text: "388 Cars", color: "#62748e" },
      { text: "2.5 km away", color: "#62748e" },
    ],
    description: "Fully inspected and certified pre-owned cars",
    media: carMedia,
    config: { size: "large", variant: "checkbox" },
    selected: false,
  },
  render: (args) => {
    const [selected, setSelected] = useState(false);

    return (
      <div className="max-w-[400px]">
        <FilterCard
          {...args}
          selected={selected}
          onChange={(value) => setSelected(value)}
        />
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// Media background colour
// ---------------------------------------------------------------------------

/**
 * The media section supports optional `bgColor` and `bgColorSecondary`
 * for a solid or gradient background behind the image.
 */
export const MediaWithBackground: Story = {
  render: () => (
    <div className="flex flex-col gap-120 max-w-[400px]">
      <FilterCard
        title="Solid background"
        description="bgColor only"
        media={{
          ...carMedia,
          bgColor: "rgba(236, 243, 255, 0.6)",
        }}
        config={{ size: "small", variant: "checkbox" }}
        selected
        onChange={() => {}}
      />
      <FilterCard
        title="Gradient background"
        description="bgColor + bgColorSecondary"
        media={{
          ...carMedia,
          bgColor: "rgba(236, 243, 255, 0.6)",
          bgColorSecondary: "rgba(195, 219, 255, 0.6)",
        }}
        config={{ size: "small", variant: "checkbox" }}
        selected={false}
        onChange={() => {}}
      />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Disabled
// ---------------------------------------------------------------------------

/**
 * Disabled cards are non-interactive and visually faded.
 */
export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-120 max-w-[400px]">
      <FilterCard
        title="Disabled — selected"
        caption={[{ text: "(100)", color: "#62748e" }]}
        description="Cannot interact with this card"
        media={carMedia}
        config={{ size: "small", variant: "checkbox" }}
        selected
        disabled
        onChange={() => {}}
      />
      <FilterCard
        title="Disabled — unselected"
        caption={[{ text: "(50)", color: "#62748e" }]}
        description="Cannot interact with this card"
        media={suvMedia}
        config={{ size: "small", variant: "checkbox" }}
        disabled
        onChange={() => {}}
      />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Media click
// ---------------------------------------------------------------------------

/**
 * When `onMediaClick` is provided, clicking the media section fires a
 * separate callback with the media data and optional redirect URL.
 * The card click still toggles selection independently.
 */
export const MediaClick: Story = {
  render: function MediaClickStory() {
    const [selected, setSelected] = useState(false);
    const [lastEvent, setLastEvent] = useState<string>("");

    return (
      <div className="max-w-[400px] flex flex-col gap-120">
        <FilterCard
          title="Click the image area"
          description="Media click fires a separate callback"
          media={carMedia}
          mediaRedirection="https://example.com/car-details"
          config={{ size: "medium", variant: "checkbox" }}
          selected={selected}
          onChange={(v) => {
            setSelected(v);
            setLastEvent(`Card toggled → ${v ? "selected" : "deselected"}`);
          }}
          onMediaClick={(_e, { mediaRedirection }) => {
            setLastEvent(`Media clicked → redirect: ${mediaRedirection}`);
          }}
        />
        {lastEvent && <p className="text-fs-110 text-slate-500">{lastEvent}</p>}
      </div>
    );
  },
};
