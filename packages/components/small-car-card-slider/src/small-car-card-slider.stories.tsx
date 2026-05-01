import type { Meta, StoryObj } from "@storybook/react-vite";

import SmallCarCardSlider from "./index";
import type { SmallCarCardSliderItem } from "./types";

// Sample car data using the new SmallCarCard structure
const createCarItem = (
  id: string,
  overrides: Partial<SmallCarCardSliderItem> = {},
): SmallCarCardSliderItem => ({
  id,
  media: {
    url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
    alt: "Car image",
  },
  title: { text: "2019 Tata Nexon" },
  subTitle: { text: "XMA Zxi Plus" },
  price: {
    current: { text: "₹4.31 lakh" },
    original: "₹4.91 lakh",
  },
  ...overrides,
});

const sampleCarData: SmallCarCardSliderItem[] = [
  createCarItem("1"),
  createCarItem("2", {
    title: { text: "2020 Hyundai Creta" },
    subTitle: { text: "SX 1.5 Diesel" },
    price: { current: { text: "₹8.65 lakh" } },
  }),
  createCarItem("3", {
    title: { text: "2021 Maruti Swift" },
    subTitle: { text: "ZXi+ Petrol" },
    price: { current: { text: "₹6.25 lakh" }, original: "₹7.10 lakh" },
  }),
  createCarItem("4", {
    title: { text: "2022 Honda City" },
    subTitle: { text: "V CVT Petrol" },
    price: { current: { text: "₹12.50 lakh" } },
  }),
  createCarItem("5", {
    title: { text: "2019 Kia Seltos" },
    subTitle: { text: "HTX Diesel" },
    price: { current: { text: "₹11.20 lakh" }, original: "₹12.50 lakh" },
  }),
];

const meta: Meta<typeof SmallCarCardSlider> = {
  title: "Components/SmallCarCardSlider",
  component: SmallCarCardSlider,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    widgetHeader: {
      control: "object",
      description: "Widget header configuration",
    },
    items: {
      control: "object",
      description: "Object with keys matching tab keys",
    },
    configuration: {
      control: "object",
      description: "Slider configuration options",
    },
    isLoading: {
      control: "boolean",
      description: "Loading state",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    widgetHeader: {
      title: "Continue where you left",
      description: "Pick up from your last session",
    },
    items: sampleCarData,
    configuration: {
      theme: "light",
      gap: 12,
    },
  },
};

export const WithoutHeader: Story = {
  args: {
    items: sampleCarData,
    configuration: {
      theme: "light",
      gap: 12,
    },
  },
};

export const WithDeleteButton: Story = {
  args: {
    widgetHeader: {
      title: "Your Shortlist",
      description: "Remove cars you no longer want",
    },
    items: sampleCarData,
    configuration: {
      theme: "light",
      gap: 12,
    },
    onDeleteClick: (item) => console.log("Delete clicked", item),
  },
};

export const WithCornerBadges: Story = {
  args: {
    widgetHeader: {
      title: "Featured Cars",
      description: "Top picks for you",
    },
    items: sampleCarData,
    configuration: {
      theme: "light",
      gap: 12,
    },
  },
};

export const Loading: Story = {
  args: {
    widgetHeader: {
      title: "Loading Cars",
    },
    items: sampleCarData,
    isLoading: true,
    configuration: {
      theme: "light",
      gap: 12,
    },
  },
};

export const WithDisabledItems: Story = {
  args: {
    widgetHeader: {
      title: "Cars",
      description: "Some cars are sold out",
    },
    items: sampleCarData,
    configuration: {
      theme: "light",
      gap: 12,
    },
  },
};

export const CustomGap: Story = {
  args: {
    widgetHeader: {
      title: "Cars with Custom Gap",
    },
    items: sampleCarData,
    configuration: {
      theme: "light",
      gap: 24,
    },
  },
};

export const EmptyState: Story = {
  args: {
    widgetHeader: {
      title: "No Cars Found",
    },
    items: [],
    configuration: {
      theme: "light",
      gap: 12,
    },
  },
};
