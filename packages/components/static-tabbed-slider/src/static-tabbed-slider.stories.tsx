import type { Meta, StoryObj } from "@storybook/react-vite";
import StaticTabbedSlider from "./index";
import type { StaticTabbedSliderProps } from "./types";

const meta: Meta<typeof StaticTabbedSlider> = {
  title: "Components/StaticTabbedSlider",
  component: StaticTabbedSlider,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof StaticTabbedSlider>;

const mockItems = [
  [
    {
      id: "1",
      media: {
        url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
        alt: "Luxury Car 1",
      },
      title: { text: "BMW 5 Series" },
      description: { text: "Premium sedan with advanced features" },
      tag: { text: "Featured" },
    },
    {
      id: "2",
      media: {
        url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
        alt: "Luxury Car 2",
      },
      title: { text: "Mercedes-Benz E-Class" },
      description: { text: "Elegant design and comfort" },
    },
  ],
  [
    {
      id: "3",
      media: {
        url: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&q=80",
        alt: "Luxury Car 3",
      },
      title: { text: "Audi A6" },
      description: { text: "Technology meets performance" },
      tag: { text: "New" },
    },
    {
      id: "4",
      media: {
        url: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&q=80",
        alt: "Luxury Car 4",
      },
      title: { text: "Tesla Model S" },
      description: { text: "Electric luxury redefined" },
    },
  ],
];

const mockSUVItems = [
  [
    {
      id: "5",
      media: {
        url: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80",
        alt: "SUV 1",
      },
      title: { text: "Range Rover Sport" },
      description: { text: "Luxury SUV with off-road capability" },
      tag: { text: "Popular" },
    },
    {
      id: "6",
      media: {
        url: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
        alt: "SUV 2",
      },
      title: { text: "BMW X5" },
      description: { text: "Spacious and powerful" },
    },
  ],
];

const defaultProps: StaticTabbedSliderProps = {
  widgetHeader: {
    title: "Explore Our Collection",
    subTitle: "Premium vehicles for every lifestyle",
  },
  tabs: [
    {
      id: "tab1",
      key: "sedans",
      name: "Sedans",
      label: "Sedans",
    },
    {
      id: "tab2",
      key: "suvs",
      name: "SUVs",
      label: "SUVs",
    },
  ],
  items: {
    sedans: mockItems,
    suvs: mockSUVItems,
  },
  configuration: {
    theme: "light",
    cardsPerView: 2.5,
    gap: 16,
    aspectRatioValue: "16/9",
    textPlacement: "outside",
  },
  cta: {
    text: "View All Vehicles",
  },
};

export const Default: Story = {
  args: defaultProps,
};

export const WithInsideTextPlacement: Story = {
  args: {
    ...defaultProps,
    configuration: {
      ...defaultProps.configuration,
      textPlacement: "inside",
    },
  },
};

export const DarkTheme: Story = {
  args: {
    ...defaultProps,
    configuration: {
      ...defaultProps.configuration,
      theme: "dark",
      backgroundColor: "#1f2937",
    },
  },
};

export const WithTabIcons: Story = {
  args: {
    ...defaultProps,
    tabs: [
      {
        id: "tab1",
        key: "sedans",
        name: "Sedans",
        label: "Sedans",
        leadingIcon: "car",
      },
      {
        id: "tab2",
        key: "suvs",
        name: "SUVs",
        label: "SUVs",
        leadingIcon: "truck",
      },
    ],
  },
};

export const WithTabImages: Story = {
  args: {
    ...defaultProps,
    tabs: [
      {
        id: "tab1",
        key: "sedans",
        name: "Sedans",
        label: "Sedans",
        leadingImage: {
          url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=32&h=32&q=80&fit=crop",
          alt: "Sedan icon",
        },
      },
      {
        id: "tab2",
        key: "suvs",
        name: "SUVs",
        label: "SUVs",
        leadingImage: {
          url: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=32&h=32&q=80&fit=crop",
          alt: "SUV icon",
        },
      },
    ],
  },
};

export const LargeCards: Story = {
  args: {
    ...defaultProps,
    configuration: {
      ...defaultProps.configuration,
      cardsPerView: 1.2,
      aspectRatioValue: "4/3",
    },
  },
};

export const SmallCards: Story = {
  args: {
    ...defaultProps,
    configuration: {
      ...defaultProps.configuration,
      cardsPerView: 3.5,
      aspectRatioValue: "1/1",
    },
  },
};

export const WithSideNavigation: Story = {
  args: {
    ...defaultProps,
    showSideNavigation: true,
  },
};

export const SingleTab: Story = {
  args: {
    ...defaultProps,
    tabs: [
      {
        id: "tab1",
        key: "sedans",
        name: "Sedans",
        label: "Sedans",
      },
    ],
    items: {
      sedans: mockItems,
    },
  },
};

export const WithExtraPadding: Story = {
  args: {
    ...defaultProps,
    configuration: {
      ...defaultProps.configuration,
      addExtraPadding: true,
    },
  },
};

export const CustomAspectRatio: Story = {
  args: {
    ...defaultProps,
    configuration: {
      ...defaultProps.configuration,
      aspectRatioValue: "21/9",
      cardsPerView: 2,
    },
  },
};
