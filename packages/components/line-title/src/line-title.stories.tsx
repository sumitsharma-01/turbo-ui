import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import LineTitle from "./index";

type WidgetHeader = {
  title: string;
  subTitle?: string;
  description?: string;
  tag?: string;
  cta?: { text: string };
  titleAlignment?: "left" | "center" | "right";
  showDivider?: boolean;
};

const meta: Meta<typeof LineTitle> = {
  title: "Atoms/LineTitle",
  component: LineTitle,
  parameters: {
    layout: "centered",
    controls: { expanded: true },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 640 }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    widgetHeader: { control: "object" },
    mode: { control: "select", options: ["light", "dark"] },
  },
  args: {
    mode: "light",
    widgetHeader: {
      title: "Line Title",
      subTitle: "Optional subtitle",
      description: "Optional description text that provides more context",
      cta: { text: "View all" },
    } as WidgetHeader,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/** Basic examples showing different content combinations */
export const Basic: Story = {
  args: {
    widgetHeader: {
      title: "Basic Section",
      titleIcon: "air-conditoner-filled",
      subTitle: "Subtitle",
      subTitleIcon: "air-conditoner-filled",
    } as WidgetHeader,
  },
};

export const Complete: Story = {
  args: {
    widgetHeader: {
      title: "Complete Section Header",
      subTitle: "With all features enabled",
      description:
        "This example shows all available content options working together",
      tag: "Featured",
      cta: { text: "View all" },
      onLinkClick: () => console.log("View all clicked!"),
    } as WidgetHeader,
  },
};

/** Theme comparison showing light and dark modes side by side */
export const ThemeComparison: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
      <div style={{ width: "300px" }}>
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Light Theme
        </h3>
        <div
          style={{
            padding: "20px",
            background: "#ffffff",
            borderRadius: "8px",
            border: "1px solid #e5e7eb",
          }}
        >
          <LineTitle
            mode="light"
            widgetHeader={{
              title: "Light Theme Example",
              subTitle: "Subtitle text",
              description: "Description for light theme",
              tag: "New",
              cta: { text: "View all" },
              onLinkClick: () => console.log("Light theme clicked!"),
            }}
          />
        </div>
      </div>
      <div style={{ width: "300px" }}>
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Dark Theme
        </h3>
        <div
          style={{
            padding: "20px",
            background: "#1f2937",
            borderRadius: "8px",
          }}
        >
          <LineTitle
            mode="dark"
            widgetHeader={{
              title: "Dark Theme Example",
              subTitle: "Subtitle text",
              description: "Description for dark theme",
              tag: "New",
              cta: { text: "View all" },
              onLinkClick: () => console.log("Dark theme clicked!"),
            }}
          />
        </div>
      </div>
    </div>
  ),
  decorators: [],
  parameters: {
    docs: {
      description: {
        story:
          "Comparison of light and dark themes showing identical content with different styling.",
      },
    },
  },
};

/** Text overflow example showing ellipsis behavior */
export const TextOverflow: Story = {
  args: {
    widgetHeader: {
      title:
        "This is an extremely long title that should demonstrate the line-clamp-2 behavior by wrapping to multiple lines and then showing ellipsis when it exceeds the two line limit",
      subTitle:
        "This is also a very long subtitle text that will wrap to multiple lines and show ellipsis after reaching the maximum of two lines to maintain clean layout",
      description:
        "This description can be as long as needed since it doesn't have line clamping applied. It will wrap naturally and show all content without truncation.",
      tag: "Long Text",
      cta: { text: "View all" },
      onLinkClick: () => console.log("View all clicked with long text!"),
    } as WidgetHeader,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates how title and subtitle text gets truncated with ellipsis after 2 lines to maintain layout consistency.",
      },
    },
  },
};

/** Icon examples showing titleIcon and subTitleIcon */
export const WithIcons: Story = {
  args: {
    widgetHeader: {
      title: "Section with Icons",
      titleIcon: "car-filled",
      subTitle: "Subtitle with icon",
      subTitleIcon: "location-filled",
      description: "Icons automatically match the text color for each theme",
      cta: { text: "View all" },
    } as WidgetHeader,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Icons are displayed before the title and subtitle text. The icon colors automatically match the text colors based on the theme (slate-900 for light, white-500 for dark).",
      },
    },
  },
};

/** Icon theme comparison */
export const IconThemeComparison: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
      <div style={{ width: "300px" }}>
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Light Theme Icons
        </h3>
        <div
          style={{
            padding: "20px",
            background: "#ffffff",
            borderRadius: "8px",
            border: "1px solid #e5e7eb",
          }}
        >
          <LineTitle
            mode="light"
            widgetHeader={{
              title: "Cars Available",
              titleIcon: "car-filled",
              subTitle: "Multiple Locations",
              subTitleIcon: "location-filled",
              description: "Icons match slate-900 text color",
            }}
          />
        </div>
      </div>
      <div style={{ width: "300px" }}>
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Dark Theme Icons
        </h3>
        <div
          style={{
            padding: "20px",
            background: "#1f2937",
            borderRadius: "8px",
          }}
        >
          <LineTitle
            mode="dark"
            widgetHeader={{
              title: "Cars Available",
              titleIcon: "car-filled",
              subTitle: "Multiple Locations",
              subTitleIcon: "location-filled",
              description: "Icons match white-500 text color",
            }}
          />
        </div>
      </div>
    </div>
  ),
  decorators: [],
  parameters: {
    docs: {
      description: {
        story:
          "Icon colors automatically adapt to match text colors in both light and dark themes. Light theme uses slate-900, dark theme uses white-500.",
      },
    },
  },
};

/** Various icon combinations */
export const IconVariations: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <div>
        <h4
          style={{ marginBottom: "0.5rem", fontSize: "12px", color: "#6b7280" }}
        >
          Title Icon Only
        </h4>
        <LineTitle
          widgetHeader={{
            title: "Featured Cars",
            titleIcon: "car-filled",
            description: "Only the title has an icon",
          }}
        />
      </div>
      <div>
        <h4
          style={{ marginBottom: "0.5rem", fontSize: "12px", color: "#6b7280" }}
        >
          Subtitle Icon Only
        </h4>
        <LineTitle
          widgetHeader={{
            title: "Available Vehicles",
            subTitle: "Near You",
            subTitleIcon: "location-filled",
            description: "Only the subtitle has an icon",
          }}
        />
      </div>
      <div>
        <h4
          style={{ marginBottom: "0.5rem", fontSize: "12px", color: "#6b7280" }}
        >
          Both Icons
        </h4>
        <LineTitle
          widgetHeader={{
            title: "Premium Collection",
            titleIcon: "sparkle-filled",
            subTitle: "Exclusive Deals",
            subTitleIcon: "tag-filled",
            description: "Both title and subtitle have icons",
          }}
        />
      </div>
      <div>
        <h4
          style={{ marginBottom: "0.5rem", fontSize: "12px", color: "#6b7280" }}
        >
          Icons with Tag and CTA
        </h4>
        <LineTitle
          widgetHeader={{
            title: "Special Offers",
            titleIcon: "gift-filled",
            subTitle: "Limited Time",
            subTitleIcon: "clock-filled",
            description: "Complete example with all features",
            tag: "Hot",
            cta: { text: "View all" },
          }}
        />
      </div>
    </div>
  ),
  decorators: [],
  parameters: {
    docs: {
      description: {
        story:
          "Different combinations of titleIcon and subTitleIcon. Icons can be used independently or together, and work seamlessly with other features like tags and CTAs.",
      },
    },
  },
};

/** Small variant with icons */
export const SmallVariantWithIcons: Story = {
  args: {
    widgetHeader: {
      title: "Compact Header",
      titleIcon: "home-round-door-filled",
      subTitle: "Small size variant",
      subTitleIcon: "info-circle-filled",
      description: "Icons work with both large and small variants",
      variant: "small",
      cta: { text: "More" },
    } as WidgetHeader,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Icons are fully compatible with the small variant, maintaining proper proportions and color matching.",
      },
    },
  },
};

/** Center-aligned title with gradient divider lines on both sides */
export const CenterWithDivider: Story = {
  args: {
    widgetHeader: {
      title: "Top Services",
      titleAlignment: "center",
      showDivider: true,
    } as WidgetHeader,
  },
  parameters: {
    docs: {
      description: {
        story:
          "When `titleAlignment` is `center` and `showDivider` is `true`, the title is centered with gradient SVG divider lines flanking it on both sides.",
      },
    },
  },
};

/** Center divider with subtitle and description */
export const CenterDividerWithDetails: Story = {
  args: {
    widgetHeader: {
      title: "Explore Categories",
      subTitle: "Find what you need",
      description: "Browse our curated selection of top-rated services",
      titleAlignment: "center",
      showDivider: true,
    } as WidgetHeader,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Center divider variant with subtitle and description rendered centered below the title.",
      },
    },
  },
};

/** Center divider theme comparison */
export const CenterDividerThemeComparison: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
      <div style={{ width: "300px" }}>
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Light Theme
        </h3>
        <div
          style={{
            padding: "20px",
            background: "#ffffff",
            borderRadius: "8px",
            border: "1px solid #e5e7eb",
          }}
        >
          <LineTitle
            mode="light"
            widgetHeader={{
              title: "Top Services",
              titleAlignment: "center",
              showDivider: true,
            }}
          />
        </div>
      </div>
      <div style={{ width: "300px" }}>
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Dark Theme
        </h3>
        <div
          style={{
            padding: "20px",
            background: "#1f2937",
            borderRadius: "8px",
          }}
        >
          <LineTitle
            mode="dark"
            widgetHeader={{
              title: "Top Services",
              titleAlignment: "center",
              showDivider: true,
            }}
          />
        </div>
      </div>
    </div>
  ),
  decorators: [],
  parameters: {
    docs: {
      description: {
        story:
          "Center divider variant in both light and dark themes. The divider line color adapts automatically — slate gray for light, white for dark.",
      },
    },
  },
};

/** Custom title color override */
export const CustomTitleColor: Story = {
  args: {
    widgetHeader: {
      title: "Custom Colored Title",
      titleColor: "#e11d48",
      subTitle: "Subtitle retains default color",
      description:
        "The title uses a custom color while other text stays themed",
      cta: { text: "View all" },
    } as WidgetHeader,
  },
  parameters: {
    docs: {
      description: {
        story:
          "When `titleColor` is provided, it overrides the default theme color for the title. Other text elements remain unaffected.",
      },
    },
  },
};
/** Interactive CTA callback example */
export const InteractiveCTA: Story = {
  render: (args) => (
    <div>
      <div
        style={{
          marginBottom: "1rem",
          padding: "12px",
          backgroundColor: "#f3f4f6",
          borderRadius: "6px",
          fontSize: "14px",
          color: "#6b7280",
        }}
      >
        Click the "View all" button to see the callback in action. Check the
        browser console and Storybook's Actions panel for detailed output.
      </div>
      <LineTitle {...args} />
    </div>
  ),
  args: {
    widgetHeader: {
      title: "Interactive Header Example",
      subTitle: "Click the CTA button to test callback",
      description:
        "This story demonstrates the onLinkClick callback functionality with detailed logging.",
      tag: "Interactive",
      cta: { text: "View all" },
      onLinkClick: (e) => {
        e.preventDefault();
        console.log("🔗 Header CTA clicked!", {
          event: e,
          timestamp: new Date().toISOString(),
        });

        // Prevent default navigation for demo purposes
        e.preventDefault();

        // Show visual feedback
        const target = e.currentTarget as HTMLElement;
        const originalText = target.textContent;
        target.textContent = "Clicked! ✓";
        target.style.backgroundColor = "#10b981";
        target.style.color = "white";

        setTimeout(() => {
          target.textContent = originalText;
          target.style.backgroundColor = "";
          target.style.color = "";
        }, 1500);
      },
    } as WidgetHeader,
  },
  parameters: {
    docs: {
      description: {
        story: `
This story demonstrates the \`onLinkClick\` callback functionality:

- **Event handling**: The callback receives the click event and widget header data
- **Console logging**: Detailed information is logged to the browser console
- **Visual feedback**: The button shows a temporary "clicked" state
- **Data access**: Full access to widget header properties in the callback

The callback signature is:
\`\`\`typescript
onLinkClick?: (e: React.MouseEvent<HTMLAnchorElement>, widgetHeader: WidgetHeader) => void
\`\`\`

Use this pattern for:
- Analytics tracking
- Navigation handling
- Custom interactions
- Data collection
        `,
      },
    },
  },
};
