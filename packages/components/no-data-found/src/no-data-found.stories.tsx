import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import NoDataFound from "./index";

const meta: Meta<typeof NoDataFound> = {
  title: "Components/NoDataFound",
  component: NoDataFound,
  decorators: [
    (Story) => (
      <div
        style={{
          width: "360px",
          minHeight: "500px",
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
        }}
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "NoDataFound component displays an empty state with optional title, subtitle, media, and call-to-action buttons. " +
          "It's useful for showing users when no data is available, search results are empty, or features are coming soon.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    configuration: {
      control: { type: "object" },
      description:
        "Configuration object for styling the component (e.g., backgroundColor)",
      table: {
        type: { summary: "NoDataFoundConfiguration" },
      },
    },
    item: {
      control: { type: "object" },
      description:
        "Item data containing title, subtitle, cta, secondaryCta, and media",
      table: {
        type: { summary: "NoDataFoundItem" },
      },
    },
    onPrimaryCtaClick: {
      action: "primaryCtaClicked",
      description: "Callback function when the primary CTA button is clicked",
      table: {
        type: {
          summary: "(e: React.MouseEvent, item: NoDataFoundItem) => void",
        },
      },
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes to apply to the component",
      table: {
        type: { summary: "string" },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================
// Basic Examples
// ============================================================

export const Default: Story = {
  args: {
    item: {
      title: {
        text: "No showroom in your city yet",
        properties: {},
      },
      subtitle: {
        text: "But we've got trusted showrooms nearby. Explore options in other cities to find the right car for you.",
        properties: {},
      },
      cta: {
        text: "Explore Nearby Cities",
        redirection: {
          action: "DEEPLINK",
          data: {
            appRedirection: "location-deeplink",
          },
        },
      },
      media: {
        url: "",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default example with title, subtitle, and a primary CTA button.",
      },
    },
  },
};

export const TitleOnly: Story = {
  args: {
    item: {
      title: {
        text: "No data available",
        properties: {},
      },
      media: {
        url: "",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Minimal example showing only a title.",
      },
    },
  },
};

export const NoButton: Story = {
  args: {
    item: {
      title: {
        text: "Coming Soon",
        properties: {},
      },
      subtitle: {
        text: "This feature is currently under development. Stay tuned for updates!",
        properties: {},
      },
      media: {
        url: "",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Example without any CTA buttons.",
      },
    },
  },
};

// ============================================================
// With Media (Images)
// ============================================================

export const WithImage: Story = {
  args: {
    item: {
      title: {
        text: "No cars found in your search",
        properties: {},
      },
      subtitle: {
        text: "Try adjusting your filters or search criteria to find more options.",
        properties: {},
      },
      cta: {
        text: "Reset Filters",
        redirection: {
          action: "INTERNAL",
          data: {
            route: "/search?reset=true",
          },
        },
      },
      media: {
        url: "https://images.unsplash.com/photo-1549399479-d57b4d97a90a?w=260&h=166&fit=crop&crop=center",
        alt: "Empty parking lot illustration",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Example with an image/media asset displayed above the content.",
      },
    },
  },
};

export const EmptyShoppingCart: Story = {
  args: {
    item: {
      title: {
        text: "Your cart is empty",
        properties: {},
      },
      subtitle: {
        text: "Looks like you haven't added anything to your cart yet. Start shopping to fill it up!",
        properties: {},
      },
      cta: {
        text: "Start Shopping",
        redirection: {
          action: "INTERNAL",
          data: {
            route: "/shop",
          },
        },
      },
      media: {
        url: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=260&h=166&fit=crop&crop=center",
        alt: "Empty shopping cart",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Shopping cart empty state with an image and call-to-action button.",
      },
    },
  },
};

export const NoSearchResults: Story = {
  args: {
    item: {
      title: {
        text: "No results found",
        properties: {},
      },
      subtitle: {
        text: "We couldn't find what you're looking for. Try different keywords or check your spelling.",
        properties: {},
      },
      cta: {
        text: "Clear Search",
        redirection: {
          action: "CLEAR_SEARCH",
          data: {},
        },
      },
      media: {
        url: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=260&h=166&fit=crop&crop=center",
        alt: "Magnifying glass with no results",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Search results empty state with an image.",
      },
    },
  },
};

// ============================================================
// With Styling & Configuration
// ============================================================

export const WithBackgroundColor: Story = {
  args: {
    configuration: {
      backgroundColor: "#f0f9ff",
    },
    item: {
      title: {
        text: "No showroom in your city yet",
        properties: {},
      },
      subtitle: {
        text: "But we've got trusted showrooms nearby. Explore options in other cities to find the right car for you.",
        properties: {},
      },
      cta: {
        text: "Explore Nearby Cities",
        redirection: {
          action: "DEEPLINK",
          data: {
            appRedirection: "location-deeplink",
          },
        },
      },
      media: {
        url: "",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example with a custom background color using the configuration prop.",
      },
    },
  },
};

export const WithCustomClassName: Story = {
  args: {
    item: {
      title: {
        text: "Customized Styling",
        properties: {},
      },
      subtitle: {
        text: "This example demonstrates using custom className for additional styling.",
        properties: {},
      },
      cta: {
        text: "Learn More",
        redirection: {
          action: "INTERNAL",
          data: {
            route: "/docs",
          },
        },
      },
      media: {
        url: "",
      },
    },
    className: "bg-slate-50 rounded-xl shadow-sm p-8",
  },
  parameters: {
    docs: {
      description: {
        story: "Example with custom className to apply additional styles.",
      },
    },
  },
};

// ============================================================
// With Multiple CTAs (Primary & Secondary)
// ============================================================

export const WithSecondaryCta: Story = {
  args: {
    item: {
      title: {
        text: "No saved cars",
        properties: {},
      },
      subtitle: {
        text: "You haven't saved any cars yet. Browse our inventory or check out recommended cars for you.",
        properties: {},
      },
      cta: {
        text: "Browse Inventory",
        redirection: {
          action: "INTERNAL",
          data: {
            route: "/inventory",
          },
        },
      },
      secondaryCta: {
        text: "View Recommendations",
        redirection: {
          action: "INTERNAL",
          data: {
            route: "/recommended",
          },
        },
      },
      media: {
        url: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=260&h=166&fit=crop&crop=center",
        alt: "Car illustration",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example with both primary and secondary CTA buttons. The primary CTA appears first with a primary button style, followed by the secondary CTA with a secondary button style.",
      },
    },
  },
};

export const WithMultipleCtasNoImage: Story = {
  args: {
    item: {
      title: {
        text: "Unable to complete action",
        properties: {},
      },
      subtitle: {
        text: "We encountered an issue processing your request. You can try again or contact support for help.",
        properties: {},
      },
      cta: {
        text: "Try Again",
        redirection: {
          action: "RETRY",
          data: {},
        },
      },
      secondaryCta: {
        text: "Contact Support",
        redirection: {
          action: "EXTERNAL",
          data: {
            url: "https://support.example.com",
          },
        },
      },
      media: {
        url: "",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example showing primary and secondary CTAs without an image, useful for error states or action prompts.",
      },
    },
  },
};

// ============================================================
// Interactive Examples
// ============================================================

export const InteractiveExample: Story = {
  args: {
    configuration: {
      backgroundColor: "#f8fafc",
    },
    item: {
      title: {
        text: "No notifications",
        properties: {},
      },
      subtitle: {
        text: "You're all caught up! We'll notify you when something important happens.",
        properties: {},
      },
      cta: {
        text: "Refresh",
        redirection: {
          action: "REFRESH",
          data: {},
        },
      },
      media: {
        url: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=260&h=166&fit=crop&crop=center",
        alt: "Empty inbox illustration",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example - click the button to see the onPrimaryCtaClick callback in action. Check the Actions panel at the bottom.",
      },
    },
  },
};
