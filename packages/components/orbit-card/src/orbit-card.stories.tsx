import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import OrbitCard from "./index";

const meta: Meta<typeof OrbitCard> = {
  title: "Components/OrbitCard",
  component: OrbitCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "430px", height: "386px" }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    configuration: {
      control: { type: "object" },
      description: "Configuration settings for the card",
    },
    widgetHeader: {
      control: { type: "object" },
      description: "Widget header configuration",
    },
    cta: {
      control: { type: "object" },
      description: "Call-to-action configuration",
    },
    sliderItems: {
      control: { type: "object" },
      description: "Array of slider items with actions",
    },
    media: {
      control: { type: "object" },
      description: "Media configuration with URL",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    configuration: {
      theme: "light",
      addExtraPadding: false,
    },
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
    media: {
      url: "https://static-cdn.cars24.com/prod/cms/2025/08/21/c11db4a8-b325-4308-98e5-6944c408a1a3Grid.png",
    },
    sliderItems: [
      {
        registrationNumber: "HR29AW0104",
        vehicleImage:
          "https://static-cdn.cars24.com/qa/cms/2025/08/21/d23aab07-24e1-4fc9-a127-48119d25a3ccimage%2084139611.png",
        actions: [
          {
            id: "challan",
            title: "Challan",
            caption: "Traffic",
            description: "Check now",
            cta: {
              text: "Check",
              leftIcon: "warning",
              rightIcon: "arrow-right",
              redirection: {
                action: "DEEP_LINK",
                data: { service: "challan", regNo: "HR29AW0104" },
                ga: { eventAction: "challan_check", eventLabel: "HR29AW0104" },
              },
            },
            tag: {
              text: "2",
              color: "red",
            },
            withApiRefreshControlNode: {
              icon: "arrow-rotate-left-right",
              redirection: {
                data: {
                  regNo: "HR29AW0104",
                  type: "challan",
                },
                ga: {
                  eventAction: "refresh_challan_data",
                  eventLabel: "HR29AW0104",
                },
                pageUrl: "/orbit/update_api_node_data",
              },
            },
          },
          {
            id: "insurance",
            title: "Insurance",
            caption: "Policy",
            description: "View now",
            cta: {
              text: "View Policy",
              leftIcon: "shield",
              rightIcon: "external-link",
              redirection: {
                action: "DEEP_LINK",
                data: { service: "insurance", regNo: "HR29AW0104" },
                ga: { eventAction: "insurance_view", eventLabel: "HR29AW0104" },
              },
            },
            tag: {
              text: "Active",
              color: "green",
            },
            withApiRefreshControlNode: {
              icon: "refresh",
              redirection: {
                data: {
                  regNo: "HR29AW0104",
                  type: "insurance",
                },
                ga: {
                  eventAction: "refresh_insurance_data",
                  eventLabel: "HR29AW0104",
                },
                pageUrl: "/orbit/update_api_node_data",
              },
            },
          },
        ],
      },
      {
        registrationNumber: "DL08AB1234",
        vehicleImage:
          "https://static-cdn.cars24.com/qa/cms/2025/08/21/d23aab07-24e1-4fc9-a127-48119d25a3ccimage%2084139611.png",
        actions: [
          {
            id: "service",
            title: "Service",
            caption: "Maintenance",
            description: "Book now",
            cta: {
              text: "Book Now",
              leftIcon: "calendar",
              rightIcon: "chevron-right",
              redirection: {
                action: "DEEP_LINK",
                data: { service: "maintenance", regNo: "DL08AB1234" },
                ga: {
                  eventAction: "service_booking",
                  eventLabel: "DL08AB1234",
                },
              },
            },
            tag: {
              text: "Urgent",
              color: "orange",
            },
            withApiRefreshControlNode: {
              icon: "sync",
              redirection: {
                data: {
                  regNo: "DL08AB1234",
                  type: "service",
                },
                ga: {
                  eventAction: "refresh_service_data",
                  eventLabel: "DL08AB1234",
                },
                pageUrl: "/orbit/update_api_node_data",
              },
            },
          },
        ],
      },
    ],
  },
};
