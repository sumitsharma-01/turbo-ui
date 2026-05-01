import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import SmallCarCard from "./index";

const meta: Meta<typeof SmallCarCard> = {
  title: "Components/SmallCarCard",
  component: SmallCarCard,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div style={{ padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    data: {
      control: "object",
      description:
        "Car details object containing media, title, subtitle, price, etc.",
    },
    onDelete: {
      action: "deleted",
      description: "Callback when delete button is clicked",
    },
    onClick: {
      action: "clicked",
      description: "Callback when card is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    data: {
      media: {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Hyundai Creta",
      },
      title: { text: "Hyundai Creta" },
      subTitle: { text: "SX (O) Diesel AT" },
      price: {
        current: { text: "₹12.5 Lakh" },
        original: "₹14 Lakh",
      },
    },
  },
};

export const WithCornerBadge: Story = {
  args: {
    data: {
      media: {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Hyundai Creta",
      },
      title: { text: "Hyundai Creta" },
      subTitle: { text: "SX (O) Diesel AT" },
      price: {
        current: { text: "₹12.5 Lakh" },
      },
      cornerBadge: {
        badgeUrl:
          "https://static-cdn.cars24.com/qa/cms/2026/02/10/91cb13a5-6b47-4456-999e-034b6c39e4afcorner_badge_small.png",
      },
    },
  },
};

export const WithDeleteButton: Story = {
  args: {
    data: {
      media: {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Hyundai Creta",
      },
      title: { text: "Hyundai Creta" },
      subTitle: { text: "SX (O) Diesel AT" },
      price: {
        current: { text: "₹12.5 Lakh" },
        original: "₹14 Lakh",
      },
      rightIcon: { icon: "delete" },
    },
    onDelete: (data) => console.log("Delete clicked", data),
  },
};

export const Disabled: Story = {
  args: {
    data: {
      media: {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Hyundai Creta",
      },
      title: { text: "Hyundai Creta" },
      subTitle: { text: "SX (O) Diesel AT" },
      price: {
        current: { text: "₹12.5 Lakh" },
      },
      isDisabled: true,
    },
  },
};

export const WithoutPrice: Story = {
  args: {
    data: {
      media: {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Hyundai Creta",
      },
      title: { text: "Hyundai Creta" },
      subTitle: { text: "SX (O) Diesel AT" },
    },
  },
};

export const CurrentPriceOnly: Story = {
  args: {
    data: {
      media: {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Hyundai Creta",
      },
      title: { text: "Hyundai Creta" },
      subTitle: { text: "SX (O) Diesel AT" },
      price: {
        current: { text: "₹12.5 Lakh" },
      },
    },
  },
};

export const LongText: Story = {
  args: {
    data: {
      media: {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Hyundai Creta",
      },
      title: { text: "Hyundai Grand i10 Nios Sportz" },
      subTitle: { text: "1.2 Kappa VTVT Dual Tone Petrol" },
      price: {
        current: { text: "₹12.5 Lakh" },
        original: "₹14 Lakh",
      },
    },
  },
};

export const WithoutImage: Story = {
  args: {
    data: {
      title: { text: "Hyundai Creta" },
      subTitle: { text: "SX (O) Diesel AT" },
      price: {
        current: { text: "₹12.5 Lakh" },
      },
    },
  },
};

export const MultipleCards: Story = {
  decorators: [
    (Story) => (
      <div style={{ display: "flex", gap: "12px", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <>
      <SmallCarCard
        data={{
          media: {
            url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
            alt: "Hyundai Creta",
          },
          title: { text: "Hyundai Creta" },
          subTitle: { text: "SX (O) Diesel AT" },
          price: { current: { text: "₹12.5 Lakh" } },
          cornerBadge: {
            badgeUrl:
              "https://static-cdn.cars24.com/qa/cms/2026/02/10/91cb13a5-6b47-4456-999e-034b6c39e4afcorner_badge_small.png",
          },
        }}
      />
      <SmallCarCard
        data={{
          media: {
            url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
            alt: "Maruti Swift",
          },
          title: { text: "Maruti Swift" },
          subTitle: { text: "ZXi+ Petrol" },
          price: { current: { text: "₹8.2 Lakh" }, original: "₹9 Lakh" },
        }}
      />
      <SmallCarCard
        data={{
          media: {
            url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
            alt: "Honda City",
          },
          title: { text: "Honda City" },
          subTitle: { text: "V CVT Petrol" },
          price: { current: { text: "₹14.8 Lakh" } },
          isDisabled: true,
        }}
      />
    </>
  ),
};
