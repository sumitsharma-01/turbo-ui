import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import type { ListCTA, WidgetHeader } from "../../../../utils/widget-header";
import ListFallback from "./fallback";
import List from "./index";
import type { ListConfiguration, ListItem } from "./types";

/** ---------- Sample data (same as before) ---------- */
const image =
  "https://images.unsplash.com/photo-1550353127-b0da3aeaa0ca?q=80&w=128&auto=format&fit=crop";

const longTitle =
  "This is a very long list item title that should wrap into two lines where needed for large, and single line for small";
const longSubtitle =
  "This is a longer subtitle intended to also wrap for large and be single line for small";

const itemsLight: ListItem[] = [
  {
    title: { text: "Title only" },
    media: { url: image, alt: "Title only" },
    icon: "chevron-right-filled",
  },
  {
    title: { text: "Title " },
    description: { text: longSubtitle },
    media: { url: image, alt: "Title with subtitle" },
    icon: "chevron-right-filled",
    tag: { text: "Success" },
  },
  {
    title: { text: longTitle },
    description: { text: "Short subtitle" },
    media: { url: image, alt: longTitle },
    icon: "chevron-right-filled",
  },
  { title: { text: "No image" }, icon: "chevron-right-filled" },
];

/** ---------- Storybook meta with Controls on all JSON props ---------- */
const meta: Meta<typeof List> = {
  title: "Components/List",
  component: List,
  parameters: {
    layout: "centered",
    controls: { expanded: true },
  },
  decorators: [
    (Story) => (
      <div className="w-full">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    configuration: { control: "object" },
    widgetHeader: { control: "object" },
    items: { control: "object" },
    cta: { control: "object" },
    onItemClick: { action: "item-clicked" },
    onPrimaryCtaClick: { action: "primary-cta-clicked" },
  },
  args: {
    configuration: {
      theme: "light",
      aspectRatioValue: "1/1",
      numberOfColumns: 3,
    } as ListConfiguration,
    widgetHeader: { title: "Large cards (light)" } as WidgetHeader,
    items: itemsLight,
    cta: undefined as unknown as ListCTA | undefined,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/** ---------- Your original comparison stories still work ---------- */
export const LargeCards: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
      <div className="w-full">
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Light Mode
        </h3>
        <List
          configuration={{
            theme: "light",
            aspectRatioValue: "1/1",
            numberOfColumns: 3,
          }}
          widgetHeader={{ title: "Large cards (light)" }}
          items={itemsLight}
        />
      </div>
      <div className="w-full">
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Dark Mode
        </h3>
        <List
          configuration={{
            theme: "dark",
            aspectRatioValue: "1/1",
            addExtraPadding: true,
          }}
          widgetHeader={{ title: "Large cards (dark)" }}
          items={itemsLight}
        />
      </div>
    </div>
  ),
  decorators: [],
  parameters: {
    docs: {
      description: {
        story:
          "Large cards showing all content types in both light and dark modes side by side.",
      },
    },
  },
};

export const SmallCards: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
      <div className="w-full">
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Light Mode
        </h3>
        <List
          configuration={{ theme: "light", aspectRatioValue: "4/3" }}
          widgetHeader={{ title: "Small cards (light)" }}
          items={itemsLight}
        />
      </div>
      <div className="w-full">
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Dark Mode
        </h3>
        <List
          configuration={{
            theme: "dark",
            aspectRatioValue: "4/3",
            addExtraPadding: true,
          }}
          widgetHeader={{ title: "Small cards (dark)" }}
          items={itemsLight}
        />
      </div>
    </div>
  ),
  decorators: [],
  parameters: {
    docs: {
      description: {
        story:
          "Small cards with single-line clamping in both light and dark modes side by side.",
      },
    },
  },
};

export const WithPrimaryButton: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
      <div className="w-full">
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Light Mode
        </h3>
        <List
          configuration={{ theme: "light", aspectRatioValue: "1/1" }}
          widgetHeader={{ title: "With primary button" }}
          cta={{ text: "Primary Button" }}
          items={[
            {
              title: { text: "Title only" },
              media: { url: image },
              icon: "chevron-right-filled",
            },
            {
              title: { text: "Title with subtitle" },
              description: { text: "Subtitle" },
              media: { url: image },
              icon: "chevron-right-filled",
            },
            { title: { text: "No image" }, icon: "chevron-right-filled" },
          ]}
          onPrimaryCtaClick={() =>
            console.log("Light mode primary button clicked")
          }
        />
      </div>
      <div className="w-full">
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Dark Mode
        </h3>
        <List
          configuration={{
            theme: "dark",
            aspectRatioValue: "1/1",
            addExtraPadding: true,
          }}
          widgetHeader={{ title: "With primary button" }}
          cta={{ text: "Primary Button" }}
          items={[
            {
              title: { text: "Title only" },
              media: { url: image },
              icon: "chevron-right-filled",
            },
            {
              title: { text: "Title with subtitle" },
              description: { text: "Subtitle" },
              media: { url: image },
              icon: "chevron-right-filled",
            },
            { title: { text: "No image" }, icon: "chevron-right-filled" },
          ]}
          onPrimaryCtaClick={() =>
            console.log("Dark mode primary button clicked")
          }
        />
      </div>
    </div>
  ),
  decorators: [],
  parameters: {
    docs: {
      description: {
        story: "Lists with primary buttons in both light and dark modes.",
      },
    },
  },
};

export const WithLinkButton: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
      <div className="w-full">
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Light Mode
        </h3>
        <List
          configuration={{ theme: "light", aspectRatioValue: "1/1" }}
          widgetHeader={{
            title: "With link button",
            cta: { text: "View all" },
          }}
          items={[
            {
              title: { text: "Title only" },
              media: { url: image },
              icon: "chevron-right-filled",
            },
            {
              title: { text: "Title with subtitle" },
              description: { text: "Subtitle" },
              media: { url: image },
              icon: "chevron-right-filled",
            },
          ]}
        />
      </div>
      <div className="w-full">
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Dark Mode
        </h3>
        <List
          configuration={{
            theme: "dark",
            aspectRatioValue: "1/1",
            addExtraPadding: true,
          }}
          widgetHeader={{
            title: "With link button",
            cta: { text: "View all" },
          }}
          items={[
            {
              title: { text: "Title only" },
              media: { url: image },
              icon: "chevron-right-filled",
            },
            {
              title: { text: "Title with subtitle" },
              description: { text: "Subtitle" },
              media: { url: image },
              icon: "chevron-right-filled",
            },
          ]}
        />
      </div>
    </div>
  ),
  decorators: [],
  parameters: {
    docs: {
      description: {
        story: "Lists with link buttons in both light and dark modes.",
      },
    },
  },
};

export const MutualExclusivity: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
      <div className="w-full">
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Header CTA Hidden (Primary Button Present)
        </h3>
        <List
          configuration={{ theme: "light", aspectRatioValue: "1/1" }}
          widgetHeader={{
            title: "Both CTAs provided",
            cta: { text: "Header Link" },
          }}
          cta={{ text: "Primary Button" }}
          items={[
            {
              title: { text: "Title only" },
              media: { url: image },
              icon: "chevron-right-filled",
            },
            {
              title: { text: "Title with subtitle" },
              description: { text: "Subtitle" },
              media: { url: image },
              icon: "chevron-right-filled",
            },
          ]}
          onPrimaryCtaClick={() => console.log("Primary button clicked")}
        />
      </div>
      <div className="w-full">
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Header CTA Visible (No Primary Button)
        </h3>
        <List
          configuration={{ theme: "light", aspectRatioValue: "1/1" }}
          widgetHeader={{
            title: "Only header CTA",
            cta: { text: "Header Link" },
          }}
          items={[
            {
              title: { text: "Title only" },
              media: { url: image },
              icon: "chevron-right-filled",
            },
            {
              title: { text: "Title with subtitle" },
              description: { text: "Subtitle" },
              media: { url: image },
              icon: "chevron-right-filled",
            },
          ]}
        />
      </div>
    </div>
  ),
  decorators: [],
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates mutual exclusivity: when both header CTA and primary button are provided, only the primary button shows. When only header CTA is provided, it displays normally.",
      },
    },
  },
};

export const CustomItemTypography: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
      <div className="w-full">
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Item titles as h2, descriptions as h3
        </h3>
        <List
          configuration={{
            theme: "light",
            aspectRatioValue: "1/1",
            itemTitleTypography: "h2",
            itemDescriptionTypography: "h3",
          }}
          widgetHeader={{ title: "Custom Typography" }}
          items={itemsLight}
        />
      </div>
      <div className="w-full">
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Default (p tags)
        </h3>
        <List
          configuration={{
            theme: "light",
            aspectRatioValue: "1/1",
          }}
          widgetHeader={{ title: "Default Typography" }}
          items={itemsLight}
        />
      </div>
    </div>
  ),
  decorators: [],
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates itemTitleTypography and itemDescriptionTypography for parent-driven SEO control. Inspect DOM to verify custom heading tags vs default p tags.",
      },
    },
  },
};

export const RowThemeOverrideDark: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
      <div className="w-full">
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Light Container, Dark Items
        </h3>
        <List
          configuration={{
            theme: "light",
            aspectRatioValue: "1/1",
            itemTheme: "dark",
            addExtraPadding: true,
          }}
          widgetHeader={{ title: "itemTheme override (dark)" }}
          items={itemsLight}
        />
      </div>
    </div>
  ),
  decorators: [],
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates using configuration.itemTheme to render dark rows inside a light container.",
      },
    },
  },
};

export const RowThemeOverrideLight: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
      <div className="w-full">
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Dark Container, Light Items
        </h3>
        <List
          configuration={{
            theme: "dark",
            aspectRatioValue: "1/1",
            itemTheme: "light",
          }}
          widgetHeader={{ title: "itemTheme override (light)" }}
          items={itemsLight}
        />
      </div>
    </div>
  ),
  decorators: [],
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates using configuration.itemTheme to render light rows inside a dark container.",
      },
    },
  },
};

export const FallbackShimmer: Story = {
  render: (args) => (
    <div className="w-full">
      <ListFallback {...args} />
    </div>
  ),
  args: {
    configuration: {
      theme: "light",
      aspectRatioValue: "1/1",
    } as ListConfiguration,
    widgetHeader: { title: "Loading list..." } as WidgetHeader,
    items: itemsLight,
    cta: undefined,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Displays the List shimmer fallback. This is what shows while a lazy List is loading.",
      },
    },
  },
};

/** ---------- NEW: In-canvas JSON editor playground ---------- */
const Panel: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <div
    style={{
      padding: "12px",
      border: "1px solid #e5e7eb",
      borderRadius: 8,
      background: "var(--sb-panel-bg, #fff)",
    }}
  >
    <div
      style={{ fontWeight: 600, fontSize: 12, marginBottom: 8, opacity: 0.9 }}
    >
      {title}
    </div>
    {children}
  </div>
);

export const WithRedirections: Story = {
  render: () => {
    const redirectionItems: ListItem[] = [
      {
        id: "deep-link-item",
        title: { text: "Deep Link Item" },
        description: { text: "Click to navigate to external URL" },
        media: { url: image, alt: "Deep link item" },
        icon: "chevron-right-filled",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.example.com" },
          ga: { eventAction: "click", eventCategory: "list" },
        },
      },
    ];

    return (
      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        <div style={{ width: "400px" }}>
          <h3
            style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}
          >
            Redirection Types Demo
          </h3>
          <List
            configuration={{ theme: "light", aspectRatioValue: "1/1" }}
            widgetHeader={{
              title: "Mixed Redirection Actions",
              description:
                "Different items show different redirection behaviors",
            }}
            items={redirectionItems}
            onItemClick={(e, item, index) => {
              console.log(
                "onItemClick called for:",
                item.title?.text,
                "at index:",
                index,
              );
              alert(
                `Clicked item: ${item.title?.text}\nAction: ${item.redirection?.action || "No redirection"}`,
              );
            }}
          />
        </div>
        <div style={{ width: "400px" }}>
          <h3
            style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}
          >
            Expected Behavior
          </h3>
          <div style={{ fontSize: "12px", lineHeight: "1.4", color: "#666" }}>
            <p>
              <strong>Deep Link Item:</strong> Renders as anchor tag with href.
              No onItemClick callback fired.
            </p>
            <p>
              <strong>Bottom Sheet Item:</strong> Renders as div. onItemClick
              callback fired with BOTTOM_SHEET action.
            </p>
            <p>
              <strong>Full Page Modal Item:</strong> Renders as div. onItemClick
              callback fired with FULL_PAGE_MODAL action.
            </p>
            <p>
              <strong>Regular Item:</strong> Renders as div. onItemClick
              callback fired with no redirection.
            </p>
            <p>
              <strong>Deep Link (No URL):</strong> Renders as div since no URL
              provided. onItemClick callback fired.
            </p>
          </div>
        </div>
      </div>
    );
  },
  decorators: [],
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the redirection container pattern where items with DEEP_LINK action and URL render as anchor tags for direct navigation, while other actions render as divs that trigger the onItemClick callback.",
      },
    },
  },
};

export const LiveJSONPlayground: Story = {
  render: () => {
    const [configText, setConfigText] = useState<string>(
      JSON.stringify(
        {
          theme: "light",
          aspectRatioValue: "1/1",
          itemTheme: "light",
          addExtraPadding: false,
        },
        null,
        2,
      ),
    );
    const [headerText, setHeaderText] = useState<string>(
      JSON.stringify(
        {
          title: "JSON Playground",
          description:
            "Try changing theme to 'dark' or aspectRatioValue to '4/3'.",
          tag: "New",
          cta: { text: "View all" },
        },
        null,
        2,
      ),
    );
    const [itemsText, setItemsText] = useState<string>(
      JSON.stringify(itemsLight, null, 2),
    );
    const [ctaText, setCtaText] = useState<string>(
      JSON.stringify({ text: "Primary Button" }, null, 2),
    );

    const safeParse = <T,>(text: string): { value?: T; error?: string } => {
      try {
        return { value: JSON.parse(text) as T };
      } catch {
        return { error: "Invalid JSON" };
      }
    };

    const parsedCfg = safeParse<ListConfiguration>(configText);
    const parsedHdr = safeParse<WidgetHeader>(headerText);
    const parsedItems = safeParse<ListItem[]>(itemsText);
    const parsedCta = safeParse<ListCTA>(ctaText);

    // Collect and show errors
    const newErrors = {
      cfg: parsedCfg.error,
      hdr: parsedHdr.error,
      items: parsedItems.error,
      cta: parsedCta.error,
    };

    const hasError = Object.values(newErrors).some(Boolean);

    return (
      <div style={{ display: "grid", gap: 16, gridTemplateColumns: "1fr 1fr" }}>
        {/* Left: Editors */}
        <div style={{ display: "grid", gap: 12 }}>
          <Panel title="configuration (JSON)">
            <textarea
              value={configText}
              onChange={(e) => setConfigText(e.target.value)}
              spellCheck={false}
              style={{
                width: "100%",
                height: 160,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              }}
            />
            {newErrors.cfg && (
              <div style={{ color: "#b91c1c", marginTop: 6 }}>
                ⚠ {newErrors.cfg}
              </div>
            )}
          </Panel>

          <Panel title="widgetHeader (JSON)">
            <textarea
              value={headerText}
              onChange={(e) => setHeaderText(e.target.value)}
              spellCheck={false}
              style={{
                width: "100%",
                height: 160,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              }}
            />
            {newErrors.hdr && (
              <div style={{ color: "#b91c1c", marginTop: 6 }}>
                ⚠ {newErrors.hdr}
              </div>
            )}
          </Panel>

          <Panel title="items (JSON)">
            <textarea
              value={itemsText}
              onChange={(e) => setItemsText(e.target.value)}
              spellCheck={false}
              style={{
                width: "100%",
                height: 220,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              }}
            />
            {newErrors.items && (
              <div style={{ color: "#b91c1c", marginTop: 6 }}>
                ⚠ {newErrors.items}
              </div>
            )}
          </Panel>

          <Panel title="cta (JSON)">
            <textarea
              value={ctaText}
              onChange={(e) => setCtaText(e.target.value)}
              spellCheck={false}
              style={{
                width: "100%",
                height: 100,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              }}
            />
            {newErrors.cta && (
              <div style={{ color: "#b91c1c", marginTop: 6 }}>
                ⚠ {newErrors.cta}
              </div>
            )}
          </Panel>
        </div>

        {/* Right: Live Preview */}
        <div>
          <div
            style={{
              marginBottom: 12,
              display: "flex",
              gap: 8,
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 12, opacity: 0.8 }}>
              Tip: try <code>{'{ theme: "dark" }'}</code>, change{" "}
              <code>aspectRatioValue</code>, or set <code>itemTheme</code>.
            </span>
          </div>

          <div style={{ width: 340 }}>
            {hasError ? (
              <div
                style={{
                  padding: 12,
                  background: "#fef2f2",
                  color: "#991b1b",
                  border: "1px solid #fecaca",
                  borderRadius: 6,
                  fontSize: 14,
                }}
              >
                Fix JSON errors on the left to render the preview.
              </div>
            ) : (
              <List
                configuration={parsedCfg.value}
                widgetHeader={parsedHdr.value}
                items={parsedItems.value}
                cta={parsedCta.value}
                onPrimaryCtaClick={() => console.log("primary button clicked")}
                onItemClick={(e, it, i) => console.log("item clicked", i, it)}
              />
            )}
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Edit raw JSON in the canvas and see the List update live. Great for copy-pasting API payloads.",
      },
    },
  },
};

export const InteractiveDemo: Story = {
  render: () => {
    const [clickedItem, setClickedItem] = React.useState<string>("");
    const [primaryClicked, setPrimaryClicked] = React.useState<number>(0);
    const [lastAction, setLastAction] = React.useState<string>("");

    const interactiveItems: ListItem[] = [
      {
        id: "interactive-1",
        title: { text: "Click me - Regular Item" },
        description: { text: "This will trigger onItemClick callback" },
        media: { url: image, alt: "Interactive item 1" },
        icon: "chevron-right-filled",
      },
      {
        id: "interactive-2",
        title: { text: "Click me - With Deep Link" },
        description: {
          text: "This has DEEP_LINK redirection (prevents onItemClick)",
        },
        media: { url: image, alt: "Interactive item 2" },
        icon: "chevron-right-filled",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://example.com" },
          ga: { eventAction: "click", eventCategory: "list" },
        },
      },
      {
        id: "interactive-3",
        title: { text: "Click me - Bottom Sheet Action" },
        description: {
          text: "This will trigger onItemClick with BOTTOM_SHEET action",
        },
        media: { url: image, alt: "Interactive item 3" },
        icon: "chevron-right-filled",
        redirection: {
          action: "BOTTOM_SHEET",
          data: { content: "modal content" },
          ga: { eventAction: "click", eventCategory: "list" },
        },
      },
    ];

    return (
      <div className="space-y-6">
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            Interactive Demo Instructions
          </h3>
          <p className="text-blue-700 mb-2">Test the callback functionality:</p>
          <ul className="list-disc list-inside text-blue-700 space-y-1">
            <li>
              <strong>onItemClick:</strong> Click list items to trigger callback
              (except deep links)
            </li>
            <li>
              <strong>onPrimaryCtaClick:</strong> Click the "Primary Button" to
              trigger CTA callback
            </li>
            <li>
              <strong>Deep Links:</strong> Items with DEEP_LINK action won't
              trigger onItemClick
            </li>
          </ul>
          <p className="text-blue-700 mt-2">
            Check the browser console or the status panel below to see callback
            results.
          </p>
        </div>

        <div style={{ width: "400px" }}>
          <List
            configuration={{ theme: "light", aspectRatioValue: "1/1" }}
            widgetHeader={{
              title: "Interactive Demo List",
              description: "Click items and buttons to test callbacks",
              cta: { text: "Header CTA" },
            }}
            items={interactiveItems}
            cta={{ text: "Primary Button" }}
            onItemClick={(e, item, index) => {
              const action = item.redirection?.action || "No redirection";
              const message = `Item clicked: "${item.title?.text}" (index: ${index}, action: ${action})`;
              setClickedItem(item.title?.text || "");
              setLastAction(message);
              console.log("🔗", message);
            }}
            onPrimaryCtaClick={() => {
              const count = primaryClicked + 1;
              setPrimaryClicked(count);
              setLastAction(`Primary CTA clicked (${count} times)`);
              console.log("🎯 Primary CTA clicked");
            }}
          />
        </div>

        <div className="p-4 bg-gray-100 rounded-lg text-sm space-y-2">
          <div>
            <strong>Last Action:</strong> {lastAction || "None yet"}
          </div>
          <div>
            <strong>Last Clicked Item:</strong> {clickedItem || "None"}
          </div>
          <div>
            <strong>Primary CTA Clicks:</strong> {primaryClicked}
          </div>
          <div className="text-xs text-gray-600 mt-3">
            <strong>Expected Behavior:</strong>
            <br />
            • Regular items and BOTTOM_SHEET items trigger onItemClick
            <br />
            • DEEP_LINK items navigate directly (no onItemClick)
            <br />
            • Primary button always triggers onPrimaryCtaClick
            <br />• Header CTA is visible when primary button is present
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: `
This story demonstrates the interactive functionality of the List component:

**onItemClick:**
- Triggered when list items are clicked
- Receives item data and index position
- NOT triggered for DEEP_LINK actions (they use href navigation)
- Triggered for BOTTOM_SHEET, FULL_PAGE_MODAL, or no redirection actions

**onPrimaryCtaClick:**
- Triggered when the primary CTA button is clicked
- Simple callback with no parameters
- Primary button and header CTA can both be visible simultaneously

**Redirection Behavior:**
- DEEP_LINK items render as anchor tags and navigate directly
- Other redirection types render as divs and trigger onItemClick
- Regular items (no redirection) also trigger onItemClick

**Use Cases:**
- List item analytics and tracking
- Modal/sheet opening for item details
- Primary action buttons for "View All", "Load More", etc.
- Different handling based on redirection type
        `,
      },
    },
  },
};
