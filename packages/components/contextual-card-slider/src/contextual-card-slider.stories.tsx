import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import ContextualCardSlider from "./index";

const meta: Meta<typeof ContextualCardSlider> = {
  title: "Components/ContextualCardSlider",
  component: ContextualCardSlider,
  decorators: [
    (Story) => (
      <div style={{ width: "360px" }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    configuration: {
      control: { type: "object" },
      description: "Slider configuration including backgroundColor",
    },
    items: {
      control: { type: "object" },
      description: "Array of contextual card items to display",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Mock data matching your contract
const mockSliderData = {
  configuration: {
    backgroundColor: "rgba(58, 44, 203, 1)",
  },
  items: [
    {
      id: "1",
      media: {
        url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
      },
      leftBadge: {
        iconBackgroundColor: "rgba(42, 107, 74, 1)",
        icon: "currency-rupee",
        text: "KA 25 MD7509",
      },
      buName: "BUY USED CAR",
      buColor: "rgba(78, 24, 141, 1)",
      title: "Test drive is scheduled: 15 Aug at 6PM",
      subTitle: "2022 Skoda Kodiak",
      badges: [
        {
          id: "1",
          title: "2022 Skoda Kodiak",
        },
      ],
      cta: {
        text: "Test drive details",
        redirection: {},
      },
    },
    {
      id: "2",
      media: {
        url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
      },
      leftBadge: {
        iconBackgroundColor: "rgba(220, 38, 127, 1)",
        icon: "currency-rupee",
        text: "12.5 Lakh",
      },
      buName: "SELL YOUR CAR",
      buColor: "rgba(220, 38, 127, 1)",
      title: "Car inspection completed successfully",
      subTitle: "2021 Honda City",
      badges: [
        {
          id: "1",
          title: "Premium Condition",
        },
      ],
      cta: {
        text: "Get Best Price",
        redirection: {},
      },
    },
  ],
};

export const Default: Story = {
  args: mockSliderData,
  parameters: {
    docs: {
      description: {
        story:
          "Default contextual card slider with multiple cards showcasing different business units.",
      },
    },
  },
};

export const SingleCard: Story = {
  args: {
    configuration: {
      backgroundColor: "rgba(25, 118, 210, 1)",
    },
    items: [mockSliderData.items[0]],
  },
  parameters: {
    docs: {
      description: {
        story: "Slider with a single contextual card.",
      },
    },
  },
};

export const DifferentBusinessUnits: Story = {
  args: {
    configuration: {
      backgroundColor: "rgba(46, 125, 50, 1)",
    },
    items: [
      ...mockSliderData.items,
      {
        id: "3",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(25, 118, 210, 1)",
          icon: "currency-rupee",
          text: "8.2 Lakh",
        },
        buName: "FINANCE",
        buColor: "rgba(25, 118, 210, 1)",
        title: "Loan approved at competitive rates",
        subTitle: "Quick loan process",
        badges: [
          {
            id: "1",
            title: "Low Interest",
          },
        ],
        cta: {
          text: "Apply Now",
          redirection: {},
        },
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Slider showcasing different business units: BUY, SELL, and FINANCE.",
      },
    },
  },
};

export const CustomBackgroundColor: Story = {
  args: {
    ...mockSliderData,
    configuration: {
      backgroundColor: "rgba(156, 39, 176, 1)", // Purple background
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Slider with custom background color configuration.",
      },
    },
  },
};

export const EmptyItems: Story = {
  args: {
    configuration: {
      backgroundColor: "rgba(58, 44, 203, 1)",
    },
    items: [
      {
        badges: [
          {
            id: "1",
            title: "2010 Scorpio",
          },
          {
            id: "2",
            title: "₹5.6 Lakh",
          },
        ],
        buName: "Buy Used Car",
        cta: {
          leftIcon: "Appstore-filled",
          redirection: {
            action: "DEEP_LINK/BOTTOM_SHEET/FULL_PAGE_MODAL",
            data: {},
            ga: {
              eventAction: "user_car",
              eventCategory: "super_app_sdk_home_page",
              eventLabel: "all",
            },
          },
          rightIcon: "Appstore-filled",
          text: "View all",
        },
        id: "1",
        subTitle: "Pick a time that works better for you",
        subTitleLeftIcon: "Appstore-filled",
        tag: {
          color: "red",
          disabled: false,
          size: "medium",
          text: "New",
        },
        title: "Test drive tomorrow at 2 PM in Gurgaon",
      },
      {
        badges: [
          {
            id: "1",
            title: "2010 Scorpio",
          },
          {
            id: "2",
            title: "₹5.6 Lakh",
          },
        ],
        buName: "Buy Used Car",
        cta: {
          leftIcon: "Appstore-filled",
          redirection: {
            action: "DEEP_LINK/BOTTOM_SHEET/FULL_PAGE_MODAL",
            data: {},
            ga: {
              eventAction: "user_car",
              eventCategory: "super_app_sdk_home_page",
              eventLabel: "all",
            },
          },
          rightIcon: "Appstore-filled",
          text: "View all",
        },
        id: "2",
        subTitle: "Pick a time that works better for you",
        subTitleLeftIcon: "Appstore-filled",
        tag: {
          color: "red",
          disabled: false,
          size: "medium",
          text: "New",
        },
        title: "Test drive tomorrow at 2 PM in Gurgaon",
      },
    ],
  },
};

// 10 cards to test maxDots limit (should show only 5 dots)
export const TenCardsMaxDotsTest: Story = {
  args: {
    configuration: {
      backgroundColor: "rgba(58, 44, 203, 1)",
    },
    items: [
      {
        id: "1",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(42, 107, 74, 1)",
          icon: "currency-rupee",
          text: "Card 1",
        },
        buName: "BUY USED CAR",
        buColor: "rgba(78, 24, 141, 1)",
        title: "Card 1 - Test maxDots feature",
        subTitle: "2022 Skoda Kodiak",
        badges: [{ id: "1", title: "Card 1" }],
        cta: { text: "View Details", redirection: {} },
      },
      {
        id: "2",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(220, 38, 127, 1)",
          icon: "currency-rupee",
          text: "Card 2",
        },
        buName: "SELL YOUR CAR",
        buColor: "rgba(220, 38, 127, 1)",
        title: "Card 2 - Test maxDots feature",
        subTitle: "2021 Honda City",
        badges: [{ id: "1", title: "Card 2" }],
        cta: { text: "View Details", redirection: {} },
      },
      {
        id: "3",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(25, 118, 210, 1)",
          icon: "currency-rupee",
          text: "Card 3",
        },
        buName: "FINANCE",
        buColor: "rgba(25, 118, 210, 1)",
        title: "Card 3 - Test maxDots feature",
        subTitle: "Quick loan process",
        badges: [{ id: "1", title: "Card 3" }],
        cta: { text: "View Details", redirection: {} },
      },
      {
        id: "4",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(42, 107, 74, 1)",
          icon: "currency-rupee",
          text: "Card 4",
        },
        buName: "BUY USED CAR",
        buColor: "rgba(78, 24, 141, 1)",
        title: "Card 4 - Test maxDots feature",
        subTitle: "2020 Hyundai Creta",
        badges: [{ id: "1", title: "Card 4" }],
        cta: { text: "View Details", redirection: {} },
      },
      {
        id: "5",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(220, 38, 127, 1)",
          icon: "currency-rupee",
          text: "Card 5",
        },
        buName: "SELL YOUR CAR",
        buColor: "rgba(220, 38, 127, 1)",
        title: "Card 5 - Test maxDots feature",
        subTitle: "2019 Maruti Swift",
        badges: [{ id: "1", title: "Card 5" }],
        cta: { text: "View Details", redirection: {} },
      },
      {
        id: "6",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(25, 118, 210, 1)",
          icon: "currency-rupee",
          text: "Card 6",
        },
        buName: "FINANCE",
        buColor: "rgba(25, 118, 210, 1)",
        title: "Card 6 - Test maxDots feature",
        subTitle: "Easy EMI options",
        badges: [{ id: "1", title: "Card 6" }],
        cta: { text: "View Details", redirection: {} },
      },
      {
        id: "7",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(42, 107, 74, 1)",
          icon: "currency-rupee",
          text: "Card 7",
        },
        buName: "BUY USED CAR",
        buColor: "rgba(78, 24, 141, 1)",
        title: "Card 7 - Test maxDots feature",
        subTitle: "2021 Tata Nexon",
        badges: [{ id: "1", title: "Card 7" }],
        cta: { text: "View Details", redirection: {} },
      },
      {
        id: "8",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(220, 38, 127, 1)",
          icon: "currency-rupee",
          text: "Card 8",
        },
        buName: "SELL YOUR CAR",
        buColor: "rgba(220, 38, 127, 1)",
        title: "Card 8 - Test maxDots feature",
        subTitle: "2020 Kia Seltos",
        badges: [{ id: "1", title: "Card 8" }],
        cta: { text: "View Details", redirection: {} },
      },
      {
        id: "9",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(25, 118, 210, 1)",
          icon: "currency-rupee",
          text: "Card 9",
        },
        buName: "FINANCE",
        buColor: "rgba(25, 118, 210, 1)",
        title: "Card 9 - Test maxDots feature",
        subTitle: "Low interest rates",
        badges: [{ id: "1", title: "Card 9" }],
        cta: { text: "View Details", redirection: {} },
      },
      {
        id: "10",
        media: {
          url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
        },
        leftBadge: {
          iconBackgroundColor: "rgba(42, 107, 74, 1)",
          icon: "currency-rupee",
          text: "Card 10",
        },
        buName: "BUY USED CAR",
        buColor: "rgba(78, 24, 141, 1)",
        title: "Card 10 - Test maxDots feature",
        subTitle: "2022 MG Hector",
        badges: [{ id: "1", title: "Card 10" }],
        cta: { text: "View Details", redirection: {} },
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story: `
**10 Cards with maxDots Test**

This story tests the maxDots feature:
- Contains 10 contextual cards
- Should only display **5 navigation dots** (maxDots default is 5)
- Each dot represents a group of 2 slides
- Swiping through cards updates the active dot accordingly
        `,
      },
    },
  },
};
