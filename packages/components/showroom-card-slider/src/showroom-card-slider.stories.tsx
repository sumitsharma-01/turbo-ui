import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import ShowroomCardSlider from "./index";
import type { ShowroomCardSliderProps } from "./types";

const mockShowroomData: ShowroomCardSliderProps = {
  widgetHeader: {
    title: "This is title T1",
    subTitle: "This is title T2",
    description: "This is a description 14px",
    tag: "New",
    cta: {
      text: "View all",
      redirection: {
        action: "DEEP_LINK",
        data: {},
        ga: {},
      },
    },
  },
  configuration: {
    backgroundColor: "black",
    addExtraPadding: false,
    theme: "dark",
  },
  items: [
    {
      id: "1",
      location: {
        leftText: "4.5km away from Piyush Mahendra Mall Showroom",
        rightIcon: "arrow-lbow-up-right",
        rightText: "Get directions",
      },
      locationRedirection: {
        action: "DEEP_LINK",
        data: {
          url: "https://maps.app.goo.gl/example1",
        },
        ga: {
          eventAction: "action_clicked",
          eventCategory: "Piyush Mahendra Mall | showroom_location_click",
          eventLabel: "showroom_location_click",
        },
      },
      media: {
        alt: "Piyush Mahendra Mall Showroom",
        fallbackUrl:
          "https://images.pexels.com/photos/346529/pexels-photo-346529.jpeg",
        type: "image",
        url: "https://images.pexels.com/photos/346529/pexels-photo-346529.jpeg",
      },
      numberOfCars: "135+ cars",
      primaryCta: {
        redirection: {
          action: "DEEP_LINK",
          data: {
            code: "LC_1",
            url: "https://example.com/showroom/1",
          },
          ga: {
            eventAction: "action_clicked",
            eventCategory: "Piyush Mahendra Mall | view_all_click",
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
            eventCategory: "Piyush Mahendra Mall | call_click",
            eventLabel: "call_click",
          },
        },
        text: "Call us now",
      },
      showroomStatus: {
        leftText: "Open",
        rightText: "Closes at 8 PM",
        statusColor: "#008236",
      },
      viewGa: {
        eventAction: "user_car",
        eventCategory: "super_app_sdk_home_page",
        eventLabel: "all",
      },
      title: "Piyush Mahendra Mall",
      subTitle: "Sector 56, Gurgaon",
    },
    {
      id: "2",
      location: {
        leftText: "2.1km away",
        rightIcon: "arrow-lbow-up-right",
        rightText: "Get directions",
      },
      locationRedirection: {
        action: "DEEP_LINK",
        data: {
          url: "https://maps.app.goo.gl/example2",
        },
        ga: {
          eventAction: "action_clicked",
          eventCategory: "DLF Cyber City | showroom_location_click",
          eventLabel: "showroom_location_click",
        },
      },
      media: {
        alt: "DLF Cyber City Showroom",
        fallbackUrl:
          "https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg",
        type: "image",
        url: "https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg",
      },
      numberOfCars: "89+ cars",
      primaryCta: {
        redirection: {
          action: "DEEP_LINK",
          data: {
            code: "LC_2",
            url: "https://example.com/showroom/2",
          },
          ga: {
            eventAction: "action_clicked",
            eventCategory: "DLF Cyber City | view_all_click",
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
            url: "+919876543211",
          },
          ga: {
            eventAction: "action_clicked",
            eventCategory: "DLF Cyber City | call_click",
            eventLabel: "call_click",
          },
        },
        text: "Call us now",
      },
      showroomStatus: {
        leftText: "Closed",
        rightText: "Opens at 10 AM",
        statusColor: "#DC2626",
      },
      viewGa: {
        eventAction: "user_car",
        eventCategory: "super_app_sdk_home_page",
        eventLabel: "all",
      },
      title: "DLF Cyber City",
      subTitle: "Sector 24, Gurgaon",
    },
  ],
  viewGa: {
    eventAction: "user_car",
    eventCategory: "super_app_sdk_home_page",
    eventLabel: "all",
  },
  redirectionLinks: {
    "view-showroom":
      "https://stage-catalog-web-in.qac24svc.dev/hub-description",
  },
};

const meta: Meta<typeof ShowroomCardSlider> = {
  title: "Components/ShowroomCardSlider",
  component: ShowroomCardSlider,
  decorators: [
    (Story) => (
      <div style={{ width: "600px", margin: "0 auto" }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    widgetHeader: {
      control: { type: "object" },
      description:
        "Header configuration with title, subtitle, description, tag and CTA",
    },
    configuration: {
      control: { type: "object" },
      description: "Theme and layout configuration",
    },
    items: {
      control: { type: "object" },
      description: "Array of showroom card items",
    },
    viewGa: {
      control: { type: "object" },
      description: "Google Analytics tracking configuration",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    ...mockShowroomData,
  },
};

export const LightTheme: Story = {
  args: {
    ...mockShowroomData,
    configuration: {
      ...mockShowroomData.configuration,
      backgroundColor: "#ffffff",
      theme: "light",
    },
  },
};

export const WithExtraPadding: Story = {
  args: {
    ...mockShowroomData,
    configuration: {
      ...mockShowroomData.configuration,
      addExtraPadding: true,
    },
  },
};

export const WithoutTag: Story = {
  args: {
    ...mockShowroomData,
    widgetHeader: {
      ...mockShowroomData.widgetHeader,
      tag: "",
    },
  },
};

export const EmptyItems: Story = {
  args: {
    ...mockShowroomData,
    items: [],
  },
};

export const WithSideNavigation: Story = {
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: "1200px", margin: "0 auto" }}>
        <Story />
      </div>
    ),
  ],
  args: {
    ...mockShowroomData,
    configuration: {
      ...mockShowroomData.configuration,
      backgroundColor: "#f8fafc",
      gap: 24,
      theme: "light",
      cardsPerView: 3,
      showSideNavigation: true,
    },
    items: [
      ...mockShowroomData.items,
      {
        id: "3",
        location: {
          leftText: "3.5km away",
          rightIcon: "arrow-lbow-up-right",
          rightText: "Get directions",
        },
        locationRedirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://maps.app.goo.gl/example3",
          },
          ga: {
            eventAction: "action_clicked",
            eventCategory: "Ambience Mall | showroom_location_click",
            eventLabel: "showroom_location_click",
          },
        },
        media: {
          alt: "Ambience Mall Showroom",
          fallbackUrl:
            "https://images.pexels.com/photos/1005638/pexels-photo-1005638.jpeg",
          type: "image",
          url: "https://images.pexels.com/photos/1005638/pexels-photo-1005638.jpeg",
        },
        numberOfCars: "200+ cars",
        primaryCta: {
          redirection: {
            action: "DEEP_LINK",
            data: {
              code: "LC_3",
              url: "https://example.com/showroom/3",
            },
            ga: {
              eventAction: "action_clicked",
              eventCategory: "Ambience Mall | view_all_click",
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
              url: "+919876543212",
            },
            ga: {
              eventAction: "action_clicked",
              eventCategory: "Ambience Mall | call_click",
              eventLabel: "call_click",
            },
          },
          text: "Call us now",
        },
        showroomStatus: {
          leftText: "Open",
          rightText: "Closes at 9 PM",
          statusColor: "#008236",
        },
        viewGa: {
          eventAction: "user_car",
          eventCategory: "super_app_sdk_home_page",
          eventLabel: "all",
        },
        title: "Ambience Mall",
        subTitle: "Vasant Kunj, Delhi",
      },
      {
        id: "4",
        location: {
          leftText: "5.2km away",
          rightIcon: "arrow-lbow-up-right",
          rightText: "Get directions",
        },
        locationRedirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://maps.app.goo.gl/example4",
          },
          ga: {
            eventAction: "action_clicked",
            eventCategory: "Pacific Mall | showroom_location_click",
            eventLabel: "showroom_location_click",
          },
        },
        media: {
          alt: "Pacific Mall Showroom",
          fallbackUrl:
            "https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg",
          type: "image",
          url: "https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg",
        },
        numberOfCars: "75+ cars",
        primaryCta: {
          redirection: {
            action: "DEEP_LINK",
            data: {
              code: "LC_4",
              url: "https://example.com/showroom/4",
            },
            ga: {
              eventAction: "action_clicked",
              eventCategory: "Pacific Mall | view_all_click",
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
              url: "+919876543213",
            },
            ga: {
              eventAction: "action_clicked",
              eventCategory: "Pacific Mall | call_click",
              eventLabel: "call_click",
            },
          },
          text: "Call us now",
        },
        showroomStatus: {
          leftText: "Open",
          rightText: "Closes at 10 PM",
          statusColor: "#008236",
        },
        viewGa: {
          eventAction: "user_car",
          eventCategory: "super_app_sdk_home_page",
          eventLabel: "all",
        },
        title: "Pacific Mall",
        subTitle: "Tagore Garden, Delhi",
      },
      {
        id: "5",
        location: {
          leftText: "6.8km away",
          rightIcon: "arrow-lbow-up-right",
          rightText: "Get directions",
        },
        locationRedirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://maps.app.goo.gl/example5",
          },
          ga: {
            eventAction: "action_clicked",
            eventCategory: "Select Citywalk | showroom_location_click",
            eventLabel: "showroom_location_click",
          },
        },
        media: {
          alt: "Select Citywalk Showroom",
          fallbackUrl:
            "https://images.pexels.com/photos/1007410/pexels-photo-1007410.jpeg",
          type: "image",
          url: "https://images.pexels.com/photos/1007410/pexels-photo-1007410.jpeg",
        },
        numberOfCars: "150+ cars",
        primaryCta: {
          redirection: {
            action: "DEEP_LINK",
            data: {
              code: "LC_5",
              url: "https://example.com/showroom/5",
            },
            ga: {
              eventAction: "action_clicked",
              eventCategory: "Select Citywalk | view_all_click",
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
              url: "+919876543214",
            },
            ga: {
              eventAction: "action_clicked",
              eventCategory: "Select Citywalk | call_click",
              eventLabel: "call_click",
            },
          },
          text: "Call us now",
        },
        showroomStatus: {
          leftText: "Closed",
          rightText: "Opens at 11 AM",
          statusColor: "#DC2626",
        },
        viewGa: {
          eventAction: "user_car",
          eventCategory: "super_app_sdk_home_page",
          eventLabel: "all",
        },
        title: "Select Citywalk",
        subTitle: "Saket, Delhi",
      },
    ],
  },
};
