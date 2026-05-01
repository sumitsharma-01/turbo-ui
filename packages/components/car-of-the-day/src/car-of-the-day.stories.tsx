import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import CarOfTheDay, { type CarOfTheDayData } from "./index";

// Sample car data following the contract structure
const sampleCarData: CarOfTheDayData = {
  title: "2023 Hyundai i20",
  subTitle: "Sport XI",
  items: [
    {
      title: "Kms driven",
      subTitle: "1,23,156 km",
    },
    {
      title: "Fuel type",
      subTitle: "CNG, Petrol",
    },
    {
      title: "Transmission",
      subTitle: "Manual, Automatic",
    },
    {
      title: "Owner",
      subTitle: "1st Owner",
    },
  ],
  listingImage: {
    id: "car_image",
    url: "https://media.cars24.com/hello-ar/dev/uploads/no_bg/c55bd976-0ed0-11ef-bd33-02ede2007fbe/663e1f143a24b0d05144ec17/fefb92a9-a1d1-4d2e-8b09-dc80ec490ae7/slot/10002384763-75fb17c493634fde82283855a5bfdf65-Exterior-7.png?w=250&auto=format?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    type: "image",
    alt: "2023 Hyundai i20 Sport XI",
    fallbackUrl: "https://c.animaapp.com/C2Ejq9TZ/img/pngegg--22--1@2x.png",
  },
  bgMedia: {
    id: "background_image",
    url: "https://static-cdn.cars24.com/qa/cms/2025/10/14/bd11f484-aedc-4f46-8a05-852b871977a8background.png",
    type: "image",
    alt: "Background",
    fallbackUrl: "",
  },
  price: {
    value: "₹ 11.12 lakh",
    textColor: "#2D20AF",
    bgMedia: {
      id: "price_bg",
      url: "https://c.animaapp.com/C2Ejq9TZ/img/vector-5288.svg",
      type: "image",
      alt: "Price ribbon background",
      fallbackUrl: "https://c.animaapp.com/C2Ejq9TZ/img/vector-5288.svg",
    },
  },
  configuration: {
    aspectRatio: 0.6341,
    aspectRatioValue: "9/11",
  },
  viewCta: {
    text: "View this car",
    redirection: {
      action: "DEEP_LINK",
      data: {
        appRedirection: "car_details_link",
        url: "car_details_link",
      },
    },
  },
};

const meta: Meta<typeof CarOfTheDay> = {
  title: "Components/CarOfTheDay",
  component: CarOfTheDay,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    onViewCtaClick: {
      action: "onViewCtaClick",
      description: "Callback when the CTA button is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    ...sampleCarData,
  },
  decorators: [
    (Story) => (
      <div style={{ width: "414px", margin: "0 auto" }}>
        <Story />
      </div>
    ),
  ],
};

export const WithCallback: Story = {
  args: {
    ...sampleCarData,
    onViewCtaClick: (e, viewCta) => {
      alert(`CTA clicked: ${viewCta.text}`);
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example with a click handler that shows an alert when the button is clicked.",
      },
    },
  },
};

export const MobileWidth: Story = {
  args: {
    ...sampleCarData,
  },
  decorators: [
    (Story) => (
      <div
        style={{ width: "375px", margin: "0 auto", border: "1px solid #ccc" }}
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: "Component displayed at mobile width (375px).",
      },
    },
  },
};

export const TabletWidth: Story = {
  args: {
    ...sampleCarData,
  },
  decorators: [
    (Story) => (
      <div
        style={{ width: "768px", margin: "0 auto", border: "1px solid #ccc" }}
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: "Component displayed at tablet width (768px).",
      },
    },
  },
};

export const DesktopWidth: Story = {
  args: {
    ...sampleCarData,
  },
  decorators: [
    (Story) => (
      <div
        style={{ width: "1200px", margin: "0 auto", border: "1px solid #ccc" }}
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: "Component displayed at desktop width (1200px).",
      },
    },
  },
};

export const FullScreenWidth: Story = {
  args: {
    ...sampleCarData,
  },
  decorators: [
    (Story) => (
      <div style={{ width: "100vw", border: "1px solid #ccc" }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: "Component displayed at full screen width.",
      },
    },
  },
};

export const CustomStyling: Story = {
  args: {
    ...sampleCarData,
    className: "shadow-2xl border-2 border-brand-blue-200",
  },
  decorators: [
    (Story) => (
      <div style={{ width: "500px", margin: "0 auto" }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story:
          "Example showing how to extend the component with custom className styles.",
      },
    },
  },
};
