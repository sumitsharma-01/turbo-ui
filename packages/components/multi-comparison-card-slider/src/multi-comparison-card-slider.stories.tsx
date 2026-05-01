import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import MultiComparisonCardSlider from "./index";
import type { CardItem } from "./index";

const meta: Meta<typeof MultiComparisonCardSlider> = {
  title: "Components/MultiComparisonCardSlider",
  component: MultiComparisonCardSlider,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A rotating carousel component with MultiComparisonCard, flexible aspect ratios, dark/light theme support, and customizable CTA buttons.",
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
      description: "Array of card items with cardContent and savings",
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
const sampleCardList: CardItem[] = [
  {
    id: "card-1",
    cardContent: [
      {
        title: "New Car",
        subTitle: "Honda City XZ CVT",
        price: "₹18.38 Lakh",
        image: {
          aspectRatio: 1.24,
          aspectRatioValue: "64/40",
          url: "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
          altText: "Honda City New",
        },
      },
      {
        title: "Used Car",
        subTitle: "Honda City XZ CVT",
        price: "₹16.25 Lakh",
        image: {
          aspectRatio: 1.24,
          aspectRatioValue: "64/40",
          url: "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
          altText: "Honda City Used",
        },
      },
    ],
    savings: {
      title: "Savings",
      price: "₹2.13 Lakh",
    },
    backgroundGradientColors: [],
  },
  {
    id: "card-2",
    cardContent: [
      {
        title: "New Car",
        subTitle: "BMW 3 Series",
        price: "₹45 Lakh",
        image: {
          aspectRatio: 1.24,
          aspectRatioValue: "64/40",
          url: "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
          altText: "BMW 3 Series New",
        },
      },
      {
        title: "Used Car",
        subTitle: "BMW 3 Series",
        price: "₹35 Lakh",
        image: {
          aspectRatio: 1.24,
          aspectRatioValue: "64/40",
          url: "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
          altText: "BMW 3 Series Used",
        },
      },
    ],
    savings: {
      title: "Total Savings",
      price: "₹10 Lakh",
    },
    backgroundGradientColors: [],
  },
  {
    id: "card-3",
    cardContent: [
      {
        title: "New Car",
        subTitle: "Mercedes-Benz C-Class",
        price: "₹58 Lakh",
        image: {
          aspectRatio: 1.24,
          aspectRatioValue: "64/40",
          url: "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
          altText: "Mercedes C-Class New",
        },
      },
      {
        title: "Used Car",
        subTitle: "Mercedes-Benz C-Class",
        price: "₹42 Lakh",
        image: {
          aspectRatio: 1.24,
          aspectRatioValue: "64/40",
          url: "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
          altText: "Mercedes C-Class Used",
        },
      },
    ],
    savings: {
      title: "Savings",
      price: "₹16 Lakh",
    },
    backgroundGradientColors: [],
  },
];

const defaultConfiguration = {
  aspectRatioValue: "auto",
  aspectRatio: "auto",
  theme: "light" as const,
  backgroundColor: "#ffffff",
  autoPlay: false,
  autoPlayInterval: 3000,
  addExtraPadding: false,
};

export const LightTheme: Story = {
  args: {
    cardList: sampleCardList,
    configuration: defaultConfiguration,
    widgetHeader: {
      title: "Compare new vs used car costs",
      subTitle: "See how much you can save",
    },
    cta: {
      text: "Explore used cars",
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
  backgroundColor: "#000000",
  autoPlay: false,
  autoPlayInterval: 3000,
  addExtraPadding: false,
};

export const DarkTheme: Story = {
  args: {
    cardList: sampleCardList,
    configuration: darkConfiguration,
    widgetHeader: {
      title: "Compare new vs used car costs",
      subTitle: "See how much you can save",
    },
    cta: {
      text: "Explore used cars",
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
