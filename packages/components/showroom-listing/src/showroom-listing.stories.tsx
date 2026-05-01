import type { Meta, StoryObj } from "@storybook/react-vite";
import ShowroomListing from "./index";
import { mockShowroomCardData } from "./contracts";

const meta: Meta<typeof ShowroomListing> = {
  title: "Components/ShowroomListing",
  component: ShowroomListing,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    configuration: {
      control: { type: "object" },
      description: "Configuration options for the listing",
    },
    items: {
      control: { type: "object" },
      description: "Array of showroom items to display",
    },
    widgetHeader: {
      control: { type: "object" },
      description: "Header configuration with title, subtitle, etc.",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    configuration: {
      backgroundColor: "#ffffff",
      theme: "light",
      addExtraPadding: false,
    },
    items: mockShowroomCardData,
  },
};

export const WithHeader: Story = {
  args: {
    widgetHeader: {
      title: "6 Nearby showrooms",
      subTitle: "",
      description: "",
      tag: "",
      cta: {
        text: "View All",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/showrooms" },
          ga: {
            eventAction: "view_all_clicked",
            eventCategory: "showroom_listing",
            eventLabel: "view_all",
          },
        },
      },
    },
    configuration: {
      backgroundColor: "#ffffff",
      theme: "light",
      addExtraPadding: true,
    },
    items: mockShowroomCardData,
  },
};

export const DarkTheme: Story = {
  args: {
    widgetHeader: {
      title: "Premium Showrooms",
      subTitle: "Dark themed listing",
      description: "Experience luxury at our premium locations",
      tag: "VIP",
      cta: {
        text: "Explore",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/showrooms" },
          ga: {
            eventAction: "explore_clicked",
            eventCategory: "showroom_listing",
            eventLabel: "explore",
          },
        },
      },
    },
    configuration: {
      backgroundColor: "#1e293b",
      theme: "dark",
      addExtraPadding: true,
    },
    items: mockShowroomCardData,
  },
};

// Create extended mock data with 10 cards for better scrolling testing
const extendedMockData = (() => {
  const result: typeof mockShowroomCardData = [];
  // Use the existing 2 cards as templates
  for (let i = 0; i < 10; i++) {
    const baseCard = mockShowroomCardData[i % 2]; // Alternate between the two templates
    const newCard = {
      ...JSON.parse(JSON.stringify(baseCard)),
      id: `extended-${i + 1}`,
      title: `Showroom ${i + 1}`,
      subTitle: `Location ${i + 1}, ${i % 2 === 0 ? "Gurgaon" : "Delhi"}`,
      location: {
        ...baseCard.location,
        leftText: `${(i * 1.5).toFixed(1)}km away`,
      },
      numberOfCars: `${50 + i * 10}+ cars`,
    };
    result.push(newCard);
  }
  return result;
})();

export const WithOnViewLogging: Story = {
  args: {
    widgetHeader: {
      title: "Showrooms with View Tracking",
      subTitle: "Demonstrates onView functionality",
      description: "Console logs when a showroom card comes into view",
      tag: "",
      cta: {
        text: "View All",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/showrooms" },
          ga: {
            eventAction: "view_all_clicked",
            eventCategory: "showroom_listing",
            eventLabel: "view_all",
          },
        },
      },
    },
    configuration: {
      backgroundColor: "#ffffff",
      theme: "light",
      addExtraPadding: true,
    },
    items: extendedMockData,
    onView: (item, index) => {
      console.log("Showroom card came into view:", { item, index });
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story demonstrates the onView functionality with 10 cards for better scrolling testing. When a showroom card becomes visible in the viewport, the onView callback is triggered and logs the item and index to the console.",
      },
    },
  },
};
