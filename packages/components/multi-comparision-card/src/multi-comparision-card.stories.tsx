import type { Meta, StoryObj } from "@storybook/react-vite";
import MultiComparisonCard from "./index";

const meta: Meta<typeof MultiComparisonCard> = {
  title: "Components/MultiComparisonCard",
  component: MultiComparisonCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A comparison card component that displays multiple car options with dividers between items and a savings conclusion section.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    cardContent: {
      control: { type: "object" },
      description:
        "Array of card content items. Each item contains title, subTitle, price, and image properties. Dividers are automatically rendered between items.",
    },
    savings: {
      control: { type: "object" },
      description:
        "Savings object with title and price displayed in the conclusion section at the bottom of the card.",
    },
    backgroundGradientColors: {
      control: { type: "object" },
      description:
        "Optional array of gradient colors for custom background. If empty, uses the default gradient.",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes to apply to the card container.",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    cardContent: [
      {
        title: "New Car",
        subTitle: "Honda City XZ CVT",
        price: "₹18.38 Lakh",
        image: {
          aspectRatio: 1.24,
          aspectRatioValue: "64/40",
          url: "",
          altText: "",
        },
      },
      {
        title: "Used Car",
        subTitle: "Honda City XZ CVT",
        price: "₹16.25 Lakh",
        image: {
          aspectRatio: 1.24,
          aspectRatioValue: "64/40",
          url: "",
          altText: "",
        },
      },
    ],
    savings: {
      title: "Savings",
      price: "₹2.13 Lakh",
    },
    backgroundGradientColors: [],
  },
};

export const WithImages: Story = {
  args: {
    cardContent: [
      {
        title: "New Car",
        subTitle: "Honda City XZ CVT",
        price: "₹18.38 Lakh",
        image: {
          aspectRatio: 1.24,
          aspectRatioValue: "64/40",
          url: "https://media.cars24.com/hello-ar/dev/uploads/b4a63ad8-71fb-4498-b0a8-92cbfaf291f5/3d364e70-8d89-44aa-88c7-7bcad98b39ea/43.jpg",
          altText: "Honda City",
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
};

export const WithCustomGradient: Story = {
  args: {
    cardContent: [
      {
        title: "New Car",
        subTitle: "Audi A4",
        price: "₹42 Lakh",
        image: {
          aspectRatio: 1.24,
          aspectRatioValue: "64/40",
          url: "",
          altText: "",
        },
      },
      {
        title: "Used Car",
        subTitle: "Audi A4",
        price: "₹32 Lakh",
        image: {
          aspectRatio: 1.24,
          aspectRatioValue: "64/40",
          url: "",
          altText: "",
        },
      },
    ],
    savings: {
      title: "Savings",
      price: "₹10 Lakh",
    },
    backgroundGradientColors: [
      "rgba(6,6,6,1)",
      "rgba(42,42,42,1)",
      "rgba(81,81,81,1)",
    ],
  },
};

export const WithMultipleItems: Story = {
  args: {
    cardContent: [
      {
        title: "New Car",
        subTitle: "BMW 3 Series",
        price: "₹45 Lakh",
        image: {
          aspectRatio: 1.24,
          aspectRatioValue: "64/40",
          url: "",
          altText: "",
        },
      },
      {
        title: "Used Car",
        subTitle: "BMW 3 Series",
        price: "₹32 Lakh",
        image: {
          aspectRatio: 1.24,
          aspectRatioValue: "64/40",
          url: "",
          altText: "",
        },
      },
      {
        title: "Leased Car",
        subTitle: "BMW 3 Series",
        price: "₹38 Lakh",
        image: {
          aspectRatio: 1.24,
          aspectRatioValue: "64/40",
          url: "",
          altText: "",
        },
      },
    ],
    savings: {
      title: "Total Savings",
      price: "₹13 Lakh",
    },
    backgroundGradientColors: [],
  },
};
