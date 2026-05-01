import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import ShowroomCard from "./index";
import type { ShowroomCardProps } from "./types";

const meta: Meta<typeof ShowroomCard> = {
  title: "Components/ShowroomCard",
  component: ShowroomCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    id: {
      control: { type: "text" },
      description: "Unique identifier for the showroom",
    },
    location: {
      control: { type: "object" },
      description: "Location information with distance and action text",
    },
    locationRedirection: {
      control: { type: "object" },
      description: "Redirection action for location/directions",
    },
    media: {
      control: { type: "object" },
      description: "Media object with image URL, alt text, and type",
    },
    numberOfCars: {
      control: { type: "text" },
      description: "Number of cars available as formatted string",
    },
    primaryCta: {
      control: { type: "object" },
      description: "Primary call-to-action button configuration",
    },
    secondaryCta: {
      control: { type: "object" },
      description: "Secondary call-to-action button configuration",
    },
    showroomStatus: {
      control: { type: "object" },
      description: "Showroom status with open/close information and color",
    },
    viewGa: {
      control: { type: "object" },
      description: "Google Analytics tracking information",
    },
    title: {
      control: { type: "text" },
      description: "Title/display name of the showroom",
    },
    subTitle: {
      control: { type: "text" },
      description: "Subtitle/locality information",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes",
    },
    theme: {
      control: { type: "select" },
      options: ["light", "dark"],
      description: "Theme variant for the showroom card",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const commonArgs: ShowroomCardProps = {
  id: "362",
  location: {
    leftText: "4.5km away from Piyush Mahendra Mall Showroom",
    rightIcon: "arrow-lbow-up-right",
    rightText: "Get directions",
  },
  locationRedirection: {
    action: "DEEP_LINK",
    data: {
      url: "https://maps.app.goo.gl/QkCKS6aKBTDUDCCv6",
    },
    ga: {
      eventAction: "action_clicked",
      eventCategory:
        "CARS24 Plus - Spaze Boulevard, Sector 47 | showroom_location_click",
      eventLabel: "showroom_location_click",
    },
  },
  media: {
    alt: "CARS24 Plus Showroom",
    fallbackUrl:
      "https://fastly-production.24c.in/india/homepage/3x-Photos/Group%20638908.png",
    type: "image",
  },
  numberOfCars: "7+ cars",
  primaryCta: {
    redirection: {
      action: "DEEP_LINK",
      data: {
        code: "LC_345",
        url: "https://stage-catalog-web-in.qac24svc.dev/hub-description",
      },
      ga: {
        eventAction: "action_clicked",
        eventCategory:
          "CARS24 Plus - Spaze Boulevard, Sector 47 | view_all_click",
        eventLabel: "view_all_click",
      },
    },
    text: "View showroom",
  },
  secondaryCta: {
    leftIcon: "call-outline",
    redirection: {
      action: "DEEP_LINK",
      data: {
        url: "+919876543210",
      },
      ga: {
        eventAction: "action_clicked",
        eventCategory: "CARS24 Plus - Spaze Boulevard, Sector 47 | call_click",
        eventLabel: "call_click",
      },
    },
    text: "Call us now",
  },
  showroomStatus: {
    leftText: "Open",
    rightText: "Closes at 08:00 PM",
    statusColor: "#008236",
  },
  viewGa: {
    eventAction: "user_car",
    eventCategory: "super_app_sdk_home_page",
    eventLabel: "all",
  },
  title: "CARS24 Plus - Piyush Mahendra Mall",
  subTitle: "Sector 56, Gurgaon",
  onItemClick: () => console.log("Card clicked"),
  onPrimaryCtaClick: (e) => console.log("Primary CTA clicked:", e),
  onSecondaryCtaClick: (e) => console.log("Secondary CTA clicked:", e),
  onTertiaryCtaClick: (e) => console.log("Location clicked:", e),
};

export const Default: Story = {
  args: commonArgs,
};

export const OpenShowroom: Story = {
  args: {
    ...commonArgs,
    id: "123",
    title: "CARS24 Plus - DLF Mall of India",
    subTitle: "Sector 18, Noida",
    numberOfCars: "85+ cars",
    location: {
      leftText: "2.1km away",
      rightIcon: "arrow-lbow-up-right",
      rightText: "Get directions",
    },
    showroomStatus: {
      leftText: "Open",
      rightText: "Closes at 10:00 PM",
      statusColor: "#008236",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Showroom that is currently open with extended hours.",
      },
    },
  },
};

export const ClosedShowroom: Story = {
  args: {
    ...commonArgs,
    id: "456",
    title: "CARS24 Plus - Phoenix MarketCity",
    subTitle: "Whitefield, Bangalore",
    numberOfCars: "220+ cars",
    location: {
      leftText: "8.3km away",
      rightIcon: "arrow-lbow-up-right",
      rightText: "Get directions",
    },
    showroomStatus: {
      leftText: "Closed",
      rightText: "Opens at 10:00 AM",
      statusColor: "#DC2626",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Showroom that is currently closed.",
      },
    },
  },
};

export const WithoutImage: Story = {
  args: {
    ...commonArgs,
    id: "789",
    title: "CARS24 Plus - Under Construction Hub",
    subTitle: "Cyber City, Hyderabad",
    numberOfCars: "0+ cars",
    location: {
      leftText: "3.7km away",
      rightIcon: "arrow-lbow-up-right",
      rightText: "Get directions",
    },
    media: {
      alt: "Under Construction Hub",
      fallbackUrl: "",
      type: "image",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Showroom without image showing fallback UI.",
      },
    },
  },
};

export const DifferentCtaActions: Story = {
  args: {
    ...commonArgs,
    id: "101",
    title: "CARS24 Plus - Premium Cars Hub",
    subTitle: "Bandra West, Mumbai",
    numberOfCars: "300+ cars",
    location: {
      leftText: "0.8km away",
      rightIcon: "arrow-lbow-up-right",
      rightText: "Get directions",
    },
    primaryCta: {
      redirection: {
        action: "BOTTOM_SHEET",
        data: {
          code: "LC_101",
          url: "https://example.com/premium-hub",
        },
        ga: {
          eventAction: "premium_view_clicked",
          eventCategory: "CARS24 Plus - Premium Cars Hub | view_premium_click",
          eventLabel: "view_premium_click",
        },
      },
      text: "Explore Premium",
    },
    secondaryCta: {
      leftIcon: "whatsapp-outline",
      redirection: {
        action: "DEEP_LINK",
        data: {
          url: "+919876543210",
        },
        ga: {
          eventAction: "whatsapp_clicked",
          eventCategory: "CARS24 Plus - Premium Cars Hub | whatsapp_click",
          eventLabel: "whatsapp_click",
        },
      },
      text: "WhatsApp us",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Showroom with different CTA actions and icons.",
      },
    },
  },
};

export const VideoMedia: Story = {
  args: {
    ...commonArgs,
    id: "202",
    title: "CARS24 Plus - Tech Showroom Hub",
    subTitle: "Electronic City, Bangalore",
    numberOfCars: "180+ cars",
    media: {
      alt: "Tech Showroom Video",
      fallbackUrl:
        "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
      type: "video",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Showroom with video media instead of image.",
      },
    },
  },
};

export const InteractiveExample: Story = {
  args: {
    ...commonArgs,
    id: "303",
    title: "CARS24 Plus - Interactive Demo Showroom",
    subTitle: "Demo Location, Test City",
    onItemClick: () => alert("Card clicked!"),
    onPrimaryCtaClick: () => alert("Primary CTA clicked!"),
    onSecondaryCtaClick: () => alert("Secondary CTA clicked!"),
    onTertiaryCtaClick: () => alert("Location clicked!"),
  },
  parameters: {
    docs: {
      description: {
        story: "Interactive showroom card with alert handlers for testing.",
      },
    },
  },
};

export const EdgeCases: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <ShowroomCard
        id="999"
        location={{
          leftText: "0.1km away",
          rightIcon: "arrow-lbow-up-right",
          rightText: "Get directions",
        }}
        locationRedirection={{
          action: "DEEP_LINK",
          data: {
            url: "https://maps.app.goo.gl/example999",
          },
          ga: {
            eventAction: "action_clicked",
            eventCategory: "Long Showroom Name | location_click",
            eventLabel: "location_click",
          },
        }}
        media={{
          alt: "Long Showroom Name",
          fallbackUrl: "",
          type: "image",
        }}
        numberOfCars="999+ cars"
        primaryCta={{
          redirection: {
            action: "DEEP_LINK",
            data: {
              code: "LC_999",
              url: "https://stage-catalog-web-in.qac24svc.dev/hub-description",
            },
            ga: {
              eventAction: "action_clicked",
              eventCategory: "Long Showroom Name | view_all_click",
              eventLabel: "view_all_click",
            },
          },
          text: "View showroom",
        }}
        secondaryCta={{
          leftIcon: "call-outline",
          redirection: {
            action: "DEEP_LINK",
            data: {
              url: "+919999999999",
            },
            ga: {
              eventAction: "action_clicked",
              eventCategory: "Long Showroom Name | call_click",
              eventLabel: "call_click",
            },
          },
          text: "Call us now",
        }}
        showroomStatus={{
          leftText: "Open",
          rightText: "24/7 Available",
          statusColor: "#008236",
        }}
        viewGa={{
          eventAction: "user_car",
          eventCategory: "super_app_sdk_home_page",
          eventLabel: "all",
        }}
        title="Very Long Showroom Name That Might Overflow The Card"
        subTitle="Long Address Street Name, Extended City Area Name"
      />

      <ShowroomCard
        id="777"
        location={{
          leftText: "Everywhere",
          rightIcon: "arrow-lbow-up-right",
          rightText: "Get directions",
        }}
        locationRedirection={{
          action: "DEEP_LINK",
          data: {
            url: "https://maps.app.goo.gl/everywhere",
          },
          ga: {
            eventAction: "action_clicked",
            eventCategory: "24/7 Hub | location_click",
            eventLabel: "location_click",
          },
        }}
        media={{
          alt: "24/7 Special Hub",
          fallbackUrl:
            "https://via.placeholder.com/300x150/ff0000/ffffff?text=RED",
          type: "image",
        }}
        numberOfCars="999999+ cars"
        primaryCta={{
          redirection: {
            action: "DEEP_LINK",
            data: {
              code: "LC_777",
              url: "https://stage-catalog-web-in.qac24svc.dev/hub-description",
            },
            ga: {
              eventAction: "action_clicked",
              eventCategory: "24/7 Hub | view_all_click",
              eventLabel: "view_all_click",
            },
          },
          text: "View showroom",
        }}
        secondaryCta={{
          leftIcon: "call-outline",
          redirection: {
            action: "DEEP_LINK",
            data: {
              url: "+919999999999",
            },
            ga: {
              eventAction: "action_clicked",
              eventCategory: "24/7 Hub | call_click",
              eventLabel: "call_click",
            },
          },
          text: "Call us now",
        }}
        showroomStatus={{
          leftText: "Open",
          rightText: "Always Available",
          statusColor: "#008236",
        }}
        viewGa={{
          eventAction: "user_car",
          eventCategory: "super_app_sdk_home_page",
          eventLabel: "all",
        }}
        title="24/7 Hub"
        subTitle="Everywhere, Always Available"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Various edge cases and unusual scenarios with the new contract structure.",
      },
    },
  },
};

export const DarkTheme: Story = {
  args: {
    ...commonArgs,
    theme: "dark",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Showroom card with dark theme styling. Perfect for dark mode interfaces and low-light environments.",
      },
    },
  },
};

export const DarkThemeOpenShowroom: Story = {
  args: {
    ...commonArgs,
    id: "123",
    title: "CARS24 Plus - DLF Mall of India",
    subTitle: "Sector 18, Noida",
    numberOfCars: "85+ cars",
    theme: "dark",
    location: {
      leftText: "2.1km away",
      rightIcon: "arrow-lbow-up-right",
      rightText: "Get directions",
    },
    showroomStatus: {
      leftText: "Open",
      rightText: "Closes at 10:00 PM",
      statusColor: "#008236",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Dark theme showroom that is currently open with extended hours.",
      },
    },
  },
};

export const DarkThemeClosedShowroom: Story = {
  args: {
    ...commonArgs,
    id: "456",
    title: "CARS24 Plus - Phoenix MarketCity",
    subTitle: "Whitefield, Bangalore",
    numberOfCars: "220+ cars",
    theme: "dark",
    location: {
      leftText: "8.3km away",
      rightIcon: "arrow-lbow-up-right",
      rightText: "Get directions",
    },
    showroomStatus: {
      leftText: "Closed",
      rightText: "Opens at 10:00 AM",
      statusColor: "#DC2626",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Dark theme showroom that is currently closed.",
      },
    },
  },
};

export const DarkThemeWithoutImage: Story = {
  args: {
    ...commonArgs,
    id: "789",
    title: "CARS24 Plus - Under Construction Hub",
    subTitle: "Cyber City, Hyderabad",
    numberOfCars: "0+ cars",
    theme: "dark",
    location: {
      leftText: "3.7km away",
      rightIcon: "arrow-lbow-up-right",
      rightText: "Get directions",
    },
    media: {
      alt: "Under Construction Hub",
      fallbackUrl: "",
      type: "image",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Dark theme showroom without image showing fallback UI.",
      },
    },
  },
};

export const ThemeComparison: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Light Theme</h3>
        <ShowroomCard {...(commonArgs as ShowroomCardProps)} theme="light" />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Dark Theme</h3>
        <ShowroomCard {...(commonArgs as ShowroomCardProps)} theme="dark" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Side-by-side comparison of light and dark theme showroom cards to demonstrate the visual differences.",
      },
    },
  },
};
