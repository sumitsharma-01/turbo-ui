import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import CarListCard from "./index";
import type { CaDetailsProps } from "./types";

const defaultCarData: CaDetailsProps[] = [
  {
    media: {
      url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
      alt: "Hyundai Creta",
    },
    title: "Hyundai Creta",
    subTitle: "SX (O) Diesel AT",
    isChecked: false,
  },
  {
    media: {
      url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
      alt: "Maruti Swift",
    },
    title: "Maruti Swift",
    subTitle: "ZXi+ Petrol",
    isChecked: true,
  },
];

const meta: Meta<typeof CarListCard> = {
  title: "Components/CarSelectCard",
  component: CarListCard,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div style={{ padding: "20px", width: "336px" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    data: {
      control: "object",
      description:
        "Array of car details containing media, title, subtitle, price, isChecked. The component is controlled — update this prop in onSelectionChange to reflect user selections.",
    },
    headerConfig: {
      control: "object",
      description:
        "Optional header configuration for Select All / Deselect All support (checkbox mode only).",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const ControlledTemplate: React.FC<{
  initialData: CaDetailsProps[];
  showHeader?: boolean;
}> = ({ initialData, showHeader }) => {
  const [data, setData] = useState(initialData);

  return (
    <CarListCard
      data={data}
      rightAction={{
        type: "checkbox",
        onSelectionChange: (_selected, updatedData) => {
          setData(updatedData);
        },
      }}
      headerConfig={showHeader ? {} : undefined}
    />
  );
};

export const Default: Story = {
  render: () => <ControlledTemplate initialData={defaultCarData} />,
};

export const SingleCar: Story = {
  args: {
    data: [
      {
        media: {
          url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
          alt: "Hyundai Creta",
        },
        title: "Hyundai Creta",
        subTitle: "SX (O) Diesel AT",
        isChecked: false,
      },
    ],
  },
};

export const AllPreSelected: Story = {
  args: {
    data: defaultCarData.map((car) => ({ ...car, isChecked: true })),
  },
};

export const WithSelectionCallback: Story = {
  render: () => <ControlledTemplate initialData={defaultCarData} />,
};

export const WithSelectAllHeader: Story = {
  render: () => <ControlledTemplate initialData={defaultCarData} showHeader />,
};

export const WithCustomSelectionLabel: Story = {
  render: () => {
    const [data, setData] = useState(defaultCarData);

    return (
      <CarListCard
        data={data}
        rightAction={{
          type: "checkbox",
          onSelectionChange: (_selected, updatedData) => {
            setData(updatedData);
          },
        }}
        headerConfig={{
          selectionLabel: (count) => `${count} chosen`,
        }}
      />
    );
  },
};

export const LongText: Story = {
  args: {
    data: [
      {
        media: {
          url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
          alt: "Hyundai Grand i10 Nios",
        },
        title: "Hyundai Grand i10 Nios Sportz Dual Tone Special Edition",
        subTitle: "1.2 Kappa VTVT Dual Tone Petrol with Extended Warranty",
        isChecked: false,
      },
    ],
  },
};

export const WithoutImage: Story = {
  args: {
    data: [
      {
        media: {
          url: "",
          alt: "Car",
        },
        title: "Hyundai Creta",
        subTitle: "SX (O) Diesel AT",
        isChecked: false,
      },
    ],
  },
};

export const WithImageLoader: Story = {
  args: {
    data: defaultCarData,
    ImageLoader: ({ src, alt, className }) => (
      <img src={src} alt={alt} className={className} loading="lazy" />
    ),
  },
};

export const EmptyState: Story = {
  args: {
    data: [],
  },
};

export const WithIconAction: Story = {
  args: {
    data: defaultCarData,
    rightAction: {
      type: "icon",
      onClick: (data, index) => {
        console.log("Icon clicked for:", data.title, "at index:", index);
      },
    },
  },
};

export const WithCustomIcon: Story = {
  args: {
    data: defaultCarData,
    rightAction: {
      type: "icon",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M9 6L15 12L9 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      onClick: (data) => {
        console.log("Custom icon clicked for:", data.title);
      },
    },
  },
};

export const WithPrice: Story = {
  args: {
    data: [
      {
        ...defaultCarData[0],
        price: { discounted: "₹12.5 Lakh", original: "₹14 Lakh" },
      },
      {
        ...defaultCarData[1],
        price: { discounted: "₹8.2 Lakh", original: "₹9 Lakh" },
      },
    ],
  },
};

export const WithDiscountedPriceOnly: Story = {
  args: {
    data: [
      {
        ...defaultCarData[0],
        price: { discounted: "₹12.5 Lakh" },
      },
    ],
  },
};

export const MixedWithAndWithoutPrice: Story = {
  args: {
    data: [
      {
        ...defaultCarData[0],
        price: { discounted: "₹12.5 Lakh", original: "₹14 Lakh" },
      },
      defaultCarData[1],
    ],
  },
};

export const WithRadioButton: Story = {
  render: () => {
    const [data, setData] = useState(defaultCarData);

    return (
      <CarListCard
        data={data}
        rightAction={{
          type: "radio",
          onSelectionChange: (_selected, updatedData) => {
            setData(updatedData);
          },
        }}
      />
    );
  },
};
