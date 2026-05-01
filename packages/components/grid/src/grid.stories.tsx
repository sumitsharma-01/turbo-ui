import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import Grid from "./index";
import type {
  GridConfiguration,
  GridCTA,
  GridItem,
  GridWidgetHeader,
} from "./types";

const Modes = {
  Light: "light",
  Dark: "dark",
};

// Sample data with long texts to test line clamping
const longTexts = {
  longTitle: "This is a long title",
  longSubtitle: "This is a very",
  longDescription:
    "This is a desc the grid item and will test how well the line-clamp-2 feature works with longer content that would normally span multiple lines",
  mediumTitle: "Medium length title that might wrap to two lines",
  mediumSubtitle: "A subtitle with moderate length for testing",
};

// Basic sample items
const basicItems: GridItem[] = [
  {
    id: "1",
    media: {
      url: "https://picsum.photos/600/400?random=1",
      type: "image",
      alt: "Nature landscape",
      id: "1",
    },
    title: { text: "Title with tag" },
    description: { text: "A breathtaking view of mountains and valleys" },
    tag: { text: "Featured" },
  },
  {
    id: "2",
    media: {
      url: "https://picsum.photos/600/400?random=2",
      type: "image",
      alt: "City",
      id: "2",
    },
    title: { text: "Modern City" },
    description: { text: "Contemporary buildings reaching for the sky" },
    tag: { text: "New" },
  },
  {
    id: "3",
    media: {
      url: "https://picsum.photos/600/400?random=3",
      type: "image",
      alt: "Ocean waves",
      id: "3",
    },
    title: { text: "Ocean Waves" },
    description: { text: "Peaceful ocean waves crashing on the shore" },
  },
  {
    id: "4",
    media: {
      url: "https://picsum.photos/600/400?random=4",
      type: "image",
      alt: "Forest path",
      id: "4",
    },
    title: { text: "Forest" },
    tag: { text: "Popular" },
  },
];

// Long text items for testing line clamping
const longTextItems: GridItem[] = [
  {
    id: "long1",
    media: {
      url: "https://picsum.photos/600/400?random=11",
      type: "image",
      alt: "Long text example",
      id: "long1",
    },
    title: { text: longTexts.longTitle },
    description: { text: longTexts.longDescription },
    tag: { text: "Long" },
  },
  {
    id: "long2",
    media: {
      url: "https://picsum.photos/600/400?random=12",
      type: "image",
      alt: "Medi text example",
      id: "long2",
    },
    title: { text: longTexts.mediumTitle },
    description: { text: "Medium length description for comparison" },
    tag: { text: "Medium" },
  },
  {
    id: "long3",
    media: {
      url: "https://picsum.photos/600/400?random=13",
      type: "image",
      alt: "Mixe ntent",
      id: "long3",
    },
    title: { text: "Short Title" },
    description: { text: "Short description" },
  },
  {
    id: "long4",
    media: {
      url: "https://picsum.photos/600/400?random=14",
      type: "image",
      alt: "Varied length",
      id: "long4",
    },
    title: { text: longTexts.longTitle },
    description: { text: longTexts.longDescription },
    tag: { text: "Varied" },
  },
];

const meta: Meta<typeof Grid> = {
  title: "Components/Grid",
  component: Grid,
  parameters: {
    layout: "centered",
    controls: { expanded: true },
    fullWidth: true,
  },
  decorators: [
    (Story, context) => (
      <div
        style={{
          width: context?.parameters?.fullWidth ? "100%" : "360px",
          maxWidth: "100%",
        }}
      >
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    widgetHeader: { control: "object" },
    configuration: { control: "object" },
    items: { control: "object" },
    cta: { control: "object" },
    onItemClick: { action: "item clicked" },
    onPrimaryCtaClick: { action: "cta clicked" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const TwoColumns: Story = {
  args: {
    widgetHeader: {
      title: "Popular Content",
      subTitle: "Two Column Layout",
      description:
        "Balanced layout for showcasing featured content with good readability",
      tag: "Popular",
      cta: { text: "See All" },
    },
    configuration: {
      numberOfColumns: 2,
      gap: 16,
      aspectRatioValue: "4/3",
      textPlacement: "inside",
      theme: Modes.Light,
    },
    items: basicItems.slice(0, 4),
    cta: { text: "Load More Content" },
    onItemClick: () => {},
    onPrimaryCtaClick: () => {},
  },
};

/** Text Outside (Below Image) */
export const TextOutside: Story = {
  args: {
    widgetHeader: {
      title: "Text Outside Images",
      subTitle: "Below Image Placement",
      description: "Text appears below the image with clean layout",
      tag: "Clean",
      cta: { text: "View All" },
    },
    configuration: {
      numberOfColumns: 3,
      gap: 16,
      aspectRatioValue: "16/9",
      textPlacement: "outside",
      theme: Modes.Light,
    },
    items: longTextItems.slice(0, 6),
    cta: { text: "See More" },
    onItemClick: () => {},
    onPrimaryCtaClick: () => {},
  },
};

/** Text Outside Start (Below Image) */
export const TextOutsideStart: Story = {
  args: {
    widgetHeader: {
      title: "Text Outside Start Images",
      description: "Text appears below the image with clean layout",
      tag: "Clean",
      cta: { text: "View All" },
    },
    configuration: {
      numberOfColumns: 3,
      gap: 16,
      aspectRatioValue: "16/9",
      textPlacement: "outsideStart",
      theme: Modes.Light,
    },
    items: longTextItems.slice(0, 6),
    cta: { text: "See More" },
    onItemClick: () => {},
    onPrimaryCtaClick: () => {},
  },
};

/** Image Object-Fit */
export const ImageObjectFitContain: Story = {
  args: {
    widgetHeader: {
      title: "Image Object-Fit",
      description: "Uses configuration.objectProperty to control object-fit",
      cta: { text: "Explore" },
    },
    configuration: {
      numberOfColumns: 3,
      gap: 16,
      aspectRatioValue: "16/9",
      textPlacement: "outside",
      theme: Modes.Light,
      objectProperty: "contain",
    },
    items: basicItems.slice(0, 6),
    onItemClick: () => {},
    onPrimaryCtaClick: () => {},
  },
};

/** Text Inside (Overlay) */
export const TextInside: Story = {
  args: {
    widgetHeader: {
      title: "Text Inside Images",
      subTitle: "Overlay Placement",
      description: "Text overlays on image with gradient background",
      tag: "Modern",
      cta: { text: "View All" },
    },
    configuration: {
      numberOfColumns: 3,
      gap: 16,
      aspectRatioValue: "16/9",
      textPlacement: "inside",
      theme: Modes.Dark,
    },
    items: longTextItems.slice(0, 6),
    cta: { text: "See More" },
    onItemClick: () => {},
    onPrimaryCtaClick: () => {},
  },
};

/** In-canvas JSON editor playground for Grid */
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

export const LiveJSONPlayground: Story = {
  render: () => {
    const [configText, setConfigText] = React.useState<string>(
      JSON.stringify(
        {
          theme: Modes.Light,
          aspectRatioValue: "16/9",
          numberOfColumns: 3,
          gap: 12,
          textPlacement: "inside",
          backgroundColor: "#f0f0f0",
        } as GridConfiguration,
        null,
        2,
      ),
    );
    const [headerText, setHeaderText] = React.useState<string>(
      JSON.stringify(
        {
          title: "JSON Playground",
          subTitle: "Paste/modify JSON below",
          description: "Try changing theme or aspectRatioValue.",
          tag: "Play",
          cta: { text: "View all" },
        } as GridWidgetHeader,
        null,
        2,
      ),
    );
    const [itemsText, setItemsText] = React.useState<string>(
      JSON.stringify(
        [
          {
            id: "1",
            media: {
              url: "https://picsum.photos/600/400?random=1",
              type: "image",
              alt: "one",
              id: "1",
            },
            title: { text: "Title 1" },
            description: { text: "Description 1" },
            tag: { text: "Featured" },
          },
          {
            id: "2",
            media: {
              url: "https://picsum.photos/600/400?random=2",
              type: "image",
              alt: "two",
              id: "2",
            },
            title: { text: "Title 2" },
            description: { text: "Description 2" },
          },
        ] as GridItem[],
        null,
        2,
      ),
    );
    const [ctaText, setCtaText] = React.useState<string>(
      JSON.stringify({ text: "Primary Button" } as GridCTA, null, 2),
    );

    const safeParse = <T,>(text: string): { value?: T; error?: string } => {
      try {
        return { value: JSON.parse(text) as T };
      } catch (e) {
        return { error: (e as Error)?.message ?? "Invalid JSON" };
      }
    };

    const parsedCfg = safeParse<GridConfiguration>(configText);
    const parsedHdr = safeParse<GridWidgetHeader>(headerText);
    const parsedItems = safeParse<GridItem[]>(itemsText);
    const parsedCta = safeParse<GridCTA>(ctaText);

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
              <code>aspectRatioValue</code>, or adjust{" "}
              <code>numberOfColumns</code>.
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
              <Grid
                configuration={parsedCfg.value}
                widgetHeader={parsedHdr.value}
                items={parsedItems.value}
                cta={parsedCta.value}
                onItemClick={(it) => console.log("item clicked", it)}
                onPrimaryCtaClick={() => console.log("primary button clicked")}
              />
            )}
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    fullWidth: true,
    docs: {
      description: {
        story:
          "Edit raw JSON in the canvas and see the Grid update live. Great for copy-pasting API payloads.",
      },
    },
  },
};

/** CTA with secondary variant from API data */
export const CtaSecondaryVariant: Story = {
  args: {
    widgetHeader: {
      title: "Trending New Cars",
      cta: { text: "View All" },
    },
    configuration: {
      numberOfColumns: 2,
      gap: 12,
      aspectRatioValue: "1/1",
      textPlacement: "inside",
      theme: Modes.Light,
    },
    items: basicItems.slice(0, 2),
    cta: { text: "View more", variant: "secondary" },
    onItemClick: () => {},
    onPrimaryCtaClick: () => {},
  },
};

// Text alignment: Center (default)
export const TextAlignmentCenter: StoryObj<typeof meta> = {
  args: {
    widgetHeader: {
      title: "Text Alignment Center",
      subTitle: "Default alignment",
      description: "Title and description are center-aligned by default",
    },
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.5625,
      numberOfColumns: 3,
      gap: 16,
      theme: Modes.Light,
      textAlignment: "center",
    },
    items: [
      {
        id: "1",
        media: {
          url: "https://picsum.photos/600/400?random=1",
          type: "image",
          alt: "Nature landscape",
          id: "1",
        },
        title: { text: "Title with tag" },
        description: { text: "A breathtaking view of mountains and valleys" },
        tag: { text: "Featured" },
      },
      {
        id: "2",
        media: {
          url: "https://picsum.photos/600/400?random=2",
          type: "image",
          alt: "City",
          id: "2",
        },
        title: { text: "Modern City" },
        description: { text: "Contemporary buildings reaching for the sky" },
      },
      {
        id: "3",
        media: {
          url: "https://picsum.photos/600/400?random=3",
          type: "image",
          alt: "Ocean waves",
          id: "3",
        },
        title: { text: "Ocean Waves" },
        description: { text: "Peaceful ocean waves crashing on the shore" },
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the default center text alignment for titles and descriptions in grid items.",
      },
    },
  },
};

// Text alignment: Left
export const TextAlignmentLeft: StoryObj<typeof meta> = {
  args: {
    widgetHeader: {
      title: "Text Alignment Left",
      subTitle: "Left-aligned text",
      description:
        "Title and description are left-aligned for better readability",
    },
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.5625,
      numberOfColumns: 3,
      gap: 16,
      theme: Modes.Light,
      textAlignment: "left",
    },
    items: basicItems,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates left text alignment for titles and descriptions. Useful for content-heavy layouts.",
      },
    },
  },
};

/** Text and icon inside on the left */
export const TextInsideLeft: StoryObj<typeof meta> = {
  args: {
    widgetHeader: {
      title: "Quick Actions",
    },
    configuration: {
      numberOfColumns: 3,
      gap: 12,
      aspectRatioValue: "3/2",
      textPlacement: "inside",
      textAlignment: "left",
      theme: Modes.Light,
    },
    items: [
      {
        id: "1",
        media: {
          url: "https://picsum.photos/600/400?random=20",
          type: "image",
          alt: "My cars",
          id: "1",
        },
        icon: { name: "car-front-view-filled" },
        title: { text: "My cars" },
      },
      {
        id: "2",
        media: {
          url: "https://picsum.photos/600/400?random=21",
          type: "image",
          alt: "Settings",
          id: "2",
        },
        icon: { name: "settings-gear-filled" },
        title: { text: "Settings" },
      },
      {
        id: "3",
        media: {
          url: "https://picsum.photos/600/400?random=22",
          type: "image",
          alt: "Support",
          id: "3",
        },
        icon: { name: "support-filled" },
        title: { text: "Support" },
      },
    ],
    onItemClick: () => {},
    onPrimaryCtaClick: () => {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "Grid variant with text and icon inside the card, aligned to the left. Matches the quick-action card pattern from the design.",
      },
    },
  },
};

// Text alignment with dark theme and long descriptions
export const TextAlignmentLeftDark: StoryObj<typeof meta> = {
  args: {
    widgetHeader: {
      title: "Left Aligned Dark Theme",
      subTitle: "Dark mode with left alignment",
      description:
        "Combining dark theme with left text alignment and line clamping",
    },
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 0.5625,
      numberOfColumns: 3,
      gap: 16,
      theme: Modes.Dark,
      textAlignment: "left",
      backgroundColor: "#1f2937",
    },
    items: longTextItems,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates left text alignment with dark theme. The description uses line-clamp-4 on desktop screens to prevent overflow.",
      },
    },
  },
};
