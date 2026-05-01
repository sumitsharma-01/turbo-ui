import type { Meta, StoryObj } from "@storybook/react-vite";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from "react";
import SingleCarComparisonCard from "./index";
import type { CardContentData } from "./types";

const meta: Meta<typeof SingleCarComparisonCard> = {
  title: "Components/SingleCarComparisonCard",
  component: SingleCarComparisonCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "Car title",
    },
    description: {
      control: { type: "text" },
      description: "Car description",
    },
    image: {
      control: { type: "object" },
      description: "Image object with imageUrl and altText",
    },
    comparison: {
      control: { type: "object" },
      description: "Comparison object with title and price",
    },
    cardContent: {
      control: { type: "object" },
      description: "Array of card content data",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultCardContent: CardContentData[] = [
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
];

export const Default: Story = {
  args: {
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
    cardContent: defaultCardContent,
    backgroundGradientColors: [],
  },
};

export const WithPlaceholderImage: Story = {
  args: {
    title: "BMW 3 Series 2021",
    description: "320d Luxury Line",
    image: {
      aspectRatio: 1.2,
      aspectRatioValue: "64/60",
      imageUrl: "",
      altText: "",
    },
    comparison: {
      title: "Total savings",
      price: "₹25 Lakh",
    },
    cardContent: defaultCardContent,
    backgroundGradientColors: [],
  },
  parameters: {
    docs: {
      description: {
        story: "Component with placeholder image when no imageUrl is provided.",
      },
    },
  },
};

export const CustomGradient: Story = {
  args: {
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
    cardContent: defaultCardContent,
    backgroundGradientColors: [
      "rgba(30,30,30,1) 20%",
      "rgba(60,60,60,1) 71%",
      "rgba(100,100,100,1) 100%",
    ],
  },
  parameters: {
    docs: {
      description: {
        story: "Component with custom background gradient colors.",
      },
    },
  },
};

export const SingleColumn: Story = {
  args: {
    title: "Toyota Camry",
    description: "Hybrid LE",
    image: {
      aspectRatio: 1.2,
      aspectRatioValue: "64/60",
      imageUrl:
        "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
      altText: "Toyota Camry",
    },
    comparison: {
      title: "You save",
      price: "₹15 Lakh",
    },
    cardContent: [
      {
        title: "Cost Analysis",
        finalPrice: {
          icon: "",
          color: "#FF6467",
          value: "Total: ₹13.5L",
        },
        values: [
          {
            title: "Year 1",
            value: "₹5L",
          },
          {
            title: "Year 2",
            value: "₹4.5L",
          },
          {
            title: "Year 3",
            value: "₹4L",
          },
        ],
        type: "good" as const,
      },
    ] as CardContentData[],
    backgroundGradientColors: [],
  },
  parameters: {
    docs: {
      description: {
        story: "Component with a single comparison column.",
      },
    },
  },
};

export const MultipleColumns: Story = {
  args: {
    title: "Honda Accord",
    description: "VX MT",
    image: {
      aspectRatio: 1.2,
      aspectRatioValue: "64/60",
      imageUrl:
        "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
      altText: "Honda Accord",
    },
    comparison: {
      title: "Compare all options",
      price: "₹40 Lakh",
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
            title: "Fuel Cost",
            value: "₹2.5L",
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
            title: "Fuel Cost",
            value: "₹2.5L",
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
      {
        title: "Lease",
        finalPrice: {
          icon: "",
          color: "#FF6467",
          value: "₹3.8 Cr",
        },
        values: [
          {
            title: "Monthly",
            value: "₹50K",
          },
          {
            title: "Down Payment",
            value: "₹2L",
          },
          {
            title: "Duration",
            value: "36 months",
          },
        ],
        type: "good" as const,
      },
    ] as CardContentData[],
    backgroundGradientColors: [],
  },
  parameters: {
    docs: {
      description: {
        story: "Component with multiple comparison columns.",
      },
    },
  },
};

export const LongText: Story = {
  args: {
    title: "Volkswagen Passat 2020 Premium Plus Edition with Extended Warranty",
    description: "2.0 TDI Highline Plus Automatic Transmission",
    image: {
      aspectRatio: 1.2,
      aspectRatioValue: "64/60",
      imageUrl:
        "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
      altText: "Volkswagen Passat 2020",
    },
    comparison: {
      title: "Maximum savings available",
      price: "₹45 Lakh",
    },
    cardContent: defaultCardContent,
    backgroundGradientColors: [],
  },
  parameters: {
    docs: {
      description: {
        story: "Component with long text to test text truncation and ellipsis.",
      },
    },
  },
};
