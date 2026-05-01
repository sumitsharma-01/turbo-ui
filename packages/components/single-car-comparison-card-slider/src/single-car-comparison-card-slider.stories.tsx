import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import SingleCarComparisonCardSlider from "./index";

const meta: Meta<typeof SingleCarComparisonCardSlider> = {
  title: "Components/SingleCarComparisonCardSlider",
  component: SingleCarComparisonCardSlider,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A rotating carousel component with SingleCarComparisonCard, flexible aspect ratios, dark/light theme support, and customizable CTA buttons.",
      },
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "390px", overflow: "hidden" }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    cardList: {
      control: { type: "object" },
      description:
        "Array of card items with title, description, image, comparison, and cardContent",
    },
    configuration: {
      control: { type: "object" },
      description:
        "Configuration object for aspect ratio, autoplay, theme, and styling",
    },
    cta: {
      control: { type: "object" },
      description:
        "Call-to-action button configuration with text and redirection",
    },
    widgetHeader: {
      control: { type: "object" },
      description:
        "Header configuration with title, subtitle, description, tag, and CTA",
    },
    slideWidth: {
      control: { type: "text" },
      description: "Width of the carousel (percentage or pixels)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample card list for stories
const sampleCardList = [
  {
    id: "card-1",
    title: "Audi A4 2020",
    description: "5 years ownership cost",
    image: {
      aspectRatio: 1.2,
      aspectRatioValue: "64/60",
      imageUrl:
        "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
      altText: "Audi A4 2020",
    },
    comparison: {
      title: "You can save up to",
      price: "₹30 Lakh",
    },
    cardContent: [
      {
        title: "New Car",
        finalPrice: {
          icon: "",
          color: "#FF6467",
          value: "₹6.7 Cr",
        },
        values: [
          {
            title: "On road price",
            value: "₹53.7 Lakh",
          },
          {
            title: "Insurance",
            value: "₹1.8L",
          },
          {
            title: "Maintenance",
            value: "₹1.2L",
          },
        ],
        type: "bad" as const,
      },
      {
        title: "Used Car",
        finalPrice: {
          icon: "",
          color: "#FF6467",
          value: "₹4.2 Cr",
        },
        values: [
          {
            title: "On road price",
            value: "₹35.2 Lakh",
          },
          {
            title: "Insurance",
            value: "₹1.2L",
          },
          {
            title: "Maintenance",
            value: "₹0.8L",
          },
        ],
        type: "good" as const,
      },
    ],
    backgroundGradientColors: [],
    redirection: {
      data: {
        url: "https://www.cars24.com/",
      },
      action: "DEEP_LINK" as const,
      ga: {},
    },
  },
  {
    id: "card-2",
    title: "BMW 3 Series 2021",
    description: "320d Luxury Line",
    image: {
      aspectRatio: 1.2,
      aspectRatioValue: "64/60",
      imageUrl:
        "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
      altText: "BMW 3 Series 2021",
    },
    comparison: {
      title: "Total savings",
      price: "₹25 Lakh",
    },
    cardContent: [
      {
        title: "New Car",
        finalPrice: {
          icon: "",
          color: "#FF6467",
          value: "₹5.8 Cr",
        },
        values: [
          {
            title: "On road price",
            value: "₹45.2 Lakh",
          },
          {
            title: "Insurance",
            value: "₹1.8L",
          },
          {
            title: "Maintenance",
            value: "₹1.2L",
          },
        ],
        type: "bad" as const,
      },
      {
        title: "Used Car",
        finalPrice: {
          icon: "",
          color: "#FF6467",
          value: "₹4.2 Cr",
        },
        values: [
          {
            title: "On road price",
            value: "₹30.2 Lakh",
          },
          {
            title: "Insurance",
            value: "₹1.2L",
          },
          {
            title: "Maintenance",
            value: "₹0.8L",
          },
        ],
        type: "good" as const,
      },
    ],
    backgroundGradientColors: [],
    redirection: {
      data: {
        url: "https://www.cars24.com/",
      },
      action: "DEEP_LINK" as const,
      ga: {},
    },
  },
  {
    id: "card-3",
    title: "Mercedes-Benz C-Class",
    description: "C 220d AMG Line",
    image: {
      aspectRatio: 1.2,
      aspectRatioValue: "64/60",
      imageUrl:
        "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
      altText: "Mercedes-Benz C-Class",
    },
    comparison: {
      title: "Compare and save",
      price: "₹35 Lakh",
    },
    cardContent: [
      {
        title: "New Car",
        finalPrice: {
          icon: "",
          color: "#FF6467",
          value: "₹7.2 Cr",
        },
        values: [
          {
            title: "On road price",
            value: "₹58.5 Lakh",
          },
          {
            title: "Insurance",
            value: "₹2.2L",
          },
          {
            title: "Maintenance",
            value: "₹1.8L",
          },
        ],
        type: "bad" as const,
      },
      {
        title: "Used Car",
        finalPrice: {
          icon: "",
          color: "#FF6467",
          value: "₹5.5 Cr",
        },
        values: [
          {
            title: "On road price",
            value: "₹42.5 Lakh",
          },
          {
            title: "Insurance",
            value: "₹1.5L",
          },
          {
            title: "Maintenance",
            value: "₹1.0L",
          },
        ],
        type: "good" as const,
      },
    ],
    backgroundGradientColors: [],
    redirection: {
      data: {
        url: "https://www.cars24.com/",
      },
      action: "DEEP_LINK" as const,
      ga: {},
    },
  },
];

const defaultConfiguration = {
  aspectRatioValue: "auto",
  aspectRatio: "auto",
  theme: "light" as const,
  backgroundColor: "white",
  autoPlay: false,
  autoPlayInterval: 3000,
  addExtraPadding: false,
};

export const LightTheme: Story = {
  args: {
    cardList: sampleCardList,
    configuration: defaultConfiguration,
    widgetHeader: {
      title: "Why choose used luxury car vs new car?",
      subTitle: "Same luxury, smarter spend",
    },
    cta: {
      text: "Explore used luxury cars",
      size: "large",
      variant: "primary",
      redirection: {
        data: {
          url: "https://www.cars24.com/",
        },
        action: "DEEP_LINK",
        ga: {},
      },
    },
    slideWidth: "75%",
  },
};

const darkConfiguration = {
  aspectRatioValue: "auto",
  aspectRatio: "auto",
  theme: "dark" as const,
  backgroundColor: "black",
  autoPlay: false,
  autoPlayInterval: 3000,
  addExtraPadding: false,
};

export const DarkTheme: Story = {
  args: {
    cardList: sampleCardList,
    configuration: darkConfiguration,
    widgetHeader: {
      title: "Why choose used luxury car vs new car?",
      subTitle: "Same luxury, smarter spend",
    },
    cta: {
      text: "Explore used luxury cars",
      size: "large",
      variant: "white",
      redirection: {
        data: {
          url: "https://www.cars24.com/",
        },
        action: "DEEP_LINK",
        ga: {},
      },
    },
    slideWidth: "75%",
  },
};
