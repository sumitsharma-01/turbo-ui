import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import CarCardV4 from "./index";
import type { CarCardV4Props, CTAButton, DiscountTextItem } from "./types";

const meta = {
  title: "Components/CarCardV4",
  component: CarCardV4,
  parameters: {
    layout: "fullscreen",
    docs: {
      story: {
        inline: false,
        iframeHeight: 800,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    isEMIPrimary: {
      control: "boolean",
      description: "When true, EMI is shown prominently above the price",
    },
    isLoading: {
      control: "boolean",
      description: "Shows skeleton loading state",
    },
    isWishlisted: {
      control: "boolean",
      description: "Whether the card is wishlisted (filled heart)",
    },
    showWishlistIcon: {
      control: "boolean",
      description: "Toggle wishlist heart icon visibility",
    },
    faded: {
      control: "boolean",
      description: "Adds faded overlay (used for SOLD/UPCOMING status)",
    },
    layout: {
      control: "select",
      options: ["card", "list"],
      description: "Card layout mode",
    },
    cardSize: {
      control: "select",
      options: ["small", "medium", "large"],
      description: "Card size variant",
    },
  },
} satisfies Meta<typeof CarCardV4>;

export default meta;
type Story = StoryObj<typeof meta>;

// Sample data from BE response
const sampleCarData: CarCardV4Props = {
  title: "2015 Renault Ranger",
  subtitle: "Intens X-tronic (4x4)",
  listingPrice: {
    icon: "currency-dollar",
    price: {
      displayText: "0",
    },
    strikeThrough: {
      displayText: "23,199",
    },
  },
  listingImage: {
    url: "https://media.cars24.com/hello-ar/dev/uploads/68103e997f1bd9e0d92eee8e/831b416d-649d-4229-b000-6a20e7c61ad1/slot/Right-Front-Diagonal--45--Degree--View--12-.jpg",
    alt: "Renault Ranger image",
  },
  businessTag: {
    key: "GS",
    bgColor: ["#FFFFFF", "#EDEBFF"],
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/8497e135-000c-42ab-9e31-4c8e8d011767car-listing-category.svg",
      alt: "Cars24 Select",
    },
  },
  platformImage: {
    url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
    alt: "",
  },
  emiDetails: {
    icon: "currency-dollar",
    displayText: "104",
    frequency: "/week",
    subText: "for 5 yrs, 0 downpay",
  },
  isEMIPrimary: true,
  carInfoBadges: [
    { text: "Diesel", variant: "neutral", stroke: false },
    { text: "Automatic", variant: "neutral", stroke: false },
  ],
  carTag: {
    displayText: "GST Sale",
    variant: "success",
    icon: "sparkle-filled",
  },
  location: {
    icon: { name: "map-pin-line", color: "#90A1B9" },
    text: "Sydney",
  },
  isWishlisted: false,
  faded: false,
};

// Sample data for list layout from BE response
const sampleListCarData: CarCardV4Props = {
  layout: "list",
  title: "2021 SKODA Kamiq",
  subtitle: "Rex (hybrid)",
  listingPrice: {
    icon: "currency-dollar",
    price: {
      displayText: "0",
    },
    strikeThrough: {
      displayText: "25,000",
    },
  },
  listingImage: {
    url: "https://media.cars24.com/hello-ar/dev/uploads/686707e50083e4048c1ce792/6ce9b88c-08a1-4899-8fc7-ac35e069b3f9/slot/Right-Front-Diagonal--45--Degree--View--1-.jpg",
    alt: "SKODA Kamiq image",
  },
  businessTag: {
    key: "GS",
    bgColor: ["#FFFFFF", "#EDEBFF"],
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/8497e135-000c-42ab-9e31-4c8e8d011767car-listing-category.svg",
      alt: "Cars24 Select",
    },
  },
  emiDetails: {
    icon: "currency-dollar",
    displayText: "111",
    frequency: "/week",
    subText: "for 5 yrs, 0 downpay",
  },
  isEMIPrimary: true,
  location: {
    icon: { name: "map-pin-line", color: "#90A1B9" },
    text: "Sydney",
  },
  carInfoBadges: [
    { text: "51,000 km", variant: "neutral", stroke: false },
    { text: "Petrol", variant: "neutral", stroke: false },
    { text: "Automatic", variant: "neutral", stroke: false },
  ],
  carTag: {
    displayText: "GST Sale",
    variant: "success",
    icon: "sparkle-filled",
  },
  platformImage: {
    url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
    alt: "",
  },
  isWishlisted: false,
  faded: false,
};

// BE response data for multiple cards
const beResponseCards: CarCardV4Props[] = [
  {
    title: "2015 Renault Ranger",
    subtitle: "Intens X-tronic (4x4)",
    listingPrice: {
      icon: "currency-dollar",
      price: { displayText: "0" },
      strikeThrough: { displayText: "23,199" },
    },
    listingImage: {
      url: "https://media.cars24.com/hello-ar/dev/uploads/68103e997f1bd9e0d92eee8e/831b416d-649d-4229-b000-6a20e7c61ad1/slot/Right-Front-Diagonal--45--Degree--View--12-.jpg",
      alt: "Renault Ranger image",
    },
    businessTag: {
      key: "GS",
      bgColor: ["#FFFFFF", "#EDEBFF"],
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/8497e135-000c-42ab-9e31-4c8e8d011767car-listing-category.svg",
        alt: "Cars24 Select",
      },
    },
    carInfoBadges: [
      { text: "Diesel", variant: "neutral", stroke: false },
      { text: "Automatic", variant: "neutral", stroke: false },
    ],
    carTag: {
      displayText: "GST Sale",
      icon: "sparkle-filled",
      variant: "success",
    },
    emiDetails: {
      icon: "currency-dollar",
      displayText: "104",
      frequency: "/week",
      subText: "for 5 yrs, 0 downpay",
    },
    isEMIPrimary: true,
    isWishlisted: false,
    faded: false,
    location: {
      icon: { name: "map-pin-line", color: "#90A1B9" },
      text: "Sydney",
    },
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
  },
  {
    title: "2021 SKODA Kamiq",
    subtitle: "Rex (hybrid)",
    listingPrice: {
      icon: "currency-dollar",
      price: { displayText: "0" },
      strikeThrough: { displayText: "25,000" },
    },
    listingImage: {
      url: "https://media.cars24.com/hello-ar/dev/uploads/686707e50083e4048c1ce792/6ce9b88c-08a1-4899-8fc7-ac35e069b3f9/slot/Right-Front-Diagonal--45--Degree--View--1-.jpg",
      alt: "SKODA Kamiq image",
    },
    businessTag: {
      key: "GS",
      bgColor: ["#FFFFFF", "#EDEBFF"],
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/8497e135-000c-42ab-9e31-4c8e8d011767car-listing-category.svg",
        alt: "Cars24 Select",
      },
    },
    carInfoBadges: [
      { text: "51,000 km", variant: "neutral", stroke: false },
      { text: "Petrol", variant: "neutral", stroke: false },
      { text: "Automatic", variant: "neutral", stroke: false },
    ],
    carTag: {
      displayText: "GST Sale",
      icon: "sparkle-filled",
      variant: "success",
    },
    emiDetails: {
      icon: "currency-dollar",
      displayText: "111",
      frequency: "/week",
      subText: "for 5 yrs, 0 downpay",
    },
    isEMIPrimary: true,
    isWishlisted: false,
    faded: false,
    location: {
      icon: { name: "map-pin-line", color: "#90A1B9" },
      text: "Sydney",
    },
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
  },
  {
    title: "2020 Land Rover Discovery Sport",
    subtitle: "P200 S (147kw)",
    listingPrice: {
      icon: "currency-dollar",
      price: { displayText: "0" },
      strikeThrough: { displayText: "41,000" },
    },
    listingImage: {
      url: "https://media.cars24.com/hello-ar/dev/uploads/6865d5353b1b3fc557d67b26/f0d64f0b-037c-4ff7-94db-d69240a484b2/slot/Right-Front-Diagonal--45--Degree--View--3-.jpg",
      alt: "Land Rover Discovery Sport image",
    },
    businessTag: {
      key: "GS",
      bgColor: ["#FFFFFF", "#EDEBFF"],
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/e35400a5-f0b4-445e-b400-0486e630afb5luxury.svg",
        alt: "Cars24 Luxury",
      },
    },
    carInfoBadges: [
      { text: "57,729 km", variant: "neutral", stroke: false },
      { text: "Petrol", variant: "neutral", stroke: false },
      { text: "Manual", variant: "neutral", stroke: false },
    ],
    carTag: {
      displayText: "GST Sale",
      icon: "sparkle-filled",
      variant: "success",
    },
    emiDetails: {
      icon: "currency-dollar",
      displayText: "178",
      frequency: "/week",
      subText: "for 5 yrs, 0 downpay",
    },
    isEMIPrimary: true,
    isWishlisted: false,
    faded: false,
    location: {
      icon: { name: "map-pin-line", color: "#90A1B9" },
      text: "Brisbane",
    },
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
  },
  {
    title: "2021 Mazda CX-3",
    subtitle: "Active",
    listingPrice: {
      icon: "currency-dollar",
      price: { displayText: "0" },
      strikeThrough: { displayText: "21,000" },
    },
    listingImage: {
      url: "https://media.cars24.com/hello-ar/dev/uploads/6840c33db5118f8cb1d21fdd/7648ff50-13a5-43c5-b235-4bc7a9746c76/slot/Right-Front-Diagonal--45--Degree--View--10-.jpg",
      alt: "Mazda CX-3 image",
    },
    businessTag: {
      key: "GS",
      bgColor: ["#FFFFFF", "#EDEBFF"],
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/8497e135-000c-42ab-9e31-4c8e8d011767car-listing-category.svg",
        alt: "Cars24 Select",
      },
    },
    carInfoBadges: [
      { text: "94,108 km", variant: "neutral", stroke: false },
      { text: "Petrol", variant: "neutral", stroke: false },
      { text: "Automatic", variant: "neutral", stroke: false },
    ],
    carTag: {
      displayText: "GST Sale",
      icon: "sparkle-filled",
      variant: "success",
    },
    emiDetails: {
      icon: "currency-dollar",
      displayText: "95",
      frequency: "/week",
      subText: "for 5 yrs, 0 downpay",
    },
    isEMIPrimary: true,
    isWishlisted: false,
    faded: false,
    location: {
      icon: { name: "map-pin-line", color: "#90A1B9" },
      text: "Melbourne",
    },
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
  },
  {
    title: "2022 MG HS +ev",
    subtitle: "Elite",
    listingPrice: {
      icon: "currency-dollar",
      price: { displayText: "0" },
      strikeThrough: { displayText: "26,199" },
    },
    listingImage: {
      url: "https://media.cars24.com/hello-ar/dev/uploads/68008fc6fd2cb7038fc340ce/2c758a54-50cf-4a20-a6a6-3579f5a2f733/slot/Right-Front-Diagonal--45--Degree--View--25-.jpg",
      alt: "MG HS +ev image",
    },
    businessTag: {
      key: "GS",
      bgColor: ["#FFFFFF", "#EDEBFF"],
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/8497e135-000c-42ab-9e31-4c8e8d011767car-listing-category.svg",
        alt: "Cars24 Select",
      },
    },
    carInfoBadges: [
      { text: "Petrol", variant: "neutral", stroke: false },
      { text: "Automatic", variant: "neutral", stroke: false },
    ],
    carTag: {
      displayText: "GST Sale",
      icon: "sparkle-filled",
      variant: "success",
    },
    emiDetails: {
      icon: "currency-dollar",
      displayText: "116",
      frequency: "/week",
      subText: "for 5 yrs, 0 downpay",
    },
    isEMIPrimary: true,
    isWishlisted: false,
    faded: false,
    location: {
      icon: { name: "map-pin-line", color: "#90A1B9" },
      text: "Brisbane",
    },
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
  },
];

// Generate multiple car data from BE response
const generateCarData = (count: number): CarCardV4Props[] => {
  return Array.from({ length: count }, (_, index) => ({
    ...beResponseCards[index % beResponseCards.length],
  }));
};

// Main story with controls
const VerticalListWithControls = () => {
  const [numberOfCards, setNumberOfCards] = useState(10);
  const [showWishlist, setShowWishlist] = useState(true);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [wishlisted, setWishlisted] = useState<Record<number, boolean>>({});

  const carData = generateCarData(numberOfCards);

  const handleWishlistClick = (index: number) => () => {
    setWishlisted((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
    console.log(`Wishlist toggled for card ${index}`);
  };

  const handleCardClick =
    (index: number) => (e?: React.MouseEvent<HTMLElement>) => {
      console.log(`Card clicked: ${index}`, e);
    };

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: theme === "dark" ? "#1f2937" : "#f9fafb",
      }}
    >
      {/* Top Controls Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-3 py-3 sm:px-6 sm:py-4">
          {/* Mobile Layout */}
          <div className="sm:hidden space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-gray-900">
                  CarCardV4 Listing
                </h2>
                <p className="text-xs text-gray-500">{numberOfCards} cards</p>
              </div>
              <div className="flex items-center gap-2">
                <label className="flex items-center cursor-pointer">
                  <span className="text-xs font-medium text-gray-700 mr-2">
                    Wishlist
                  </span>
                  <input
                    type="checkbox"
                    checked={showWishlist}
                    onChange={(e) => setShowWishlist(e.target.checked)}
                    className="w-4 h-4"
                  />
                </label>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-xs font-medium text-gray-700 w-16">
                Cards:{" "}
                <span className="font-bold text-blue-600">{numberOfCards}</span>
              </label>
              <input
                type="range"
                min="1"
                max="50"
                value={numberOfCards}
                onChange={(e) => setNumberOfCards(Number(e.target.value))}
                className="flex-1 h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <div className="flex items-center gap-2">
              <label className="text-xs font-medium text-gray-700 mr-2">
                Theme:
              </label>
              <button
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                className="px-3 py-1 text-xs font-medium text-white bg-blue-600 rounded-md"
              >
                {theme === "light" ? "🌙 Dark" : "☀️ Light"}
              </button>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden sm:flex items-center justify-between gap-8">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                CarCardV4 Listing
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                {numberOfCards} cards with generic props structure
              </p>
            </div>
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-gray-700 whitespace-nowrap">
                  Cards:{" "}
                  <span className="font-bold text-blue-600">
                    {numberOfCards}
                  </span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={numberOfCards}
                  onChange={(e) => setNumberOfCards(Number(e.target.value))}
                  className="w-32 h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
              <label className="flex items-center cursor-pointer">
                <span className="text-sm font-medium text-gray-700 mr-3">
                  Show Wishlist
                </span>
                <input
                  type="checkbox"
                  checked={showWishlist}
                  onChange={(e) => setShowWishlist(e.target.checked)}
                  className="w-4 h-4"
                />
              </label>
              <button
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
              >
                {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Card List */}
      <div className="flex justify-center sm:py-6">
        <div
          className="w-full sm:max-w-[360px] p-3 sm:rounded-lg shadow-inner overflow-y-auto"
          style={{
            maxHeight: "calc(100vh - 150px)",
            backgroundColor: theme === "dark" ? "#374151" : "#e5e7eb",
          }}
        >
          <div className="flex flex-col gap-3">
            {carData.map((car, index) => (
              <CarCardV4
                key={index}
                {...car}
                theme={theme}
                isWishlisted={wishlisted[index] || false}
                onWishlistClick={
                  showWishlist ? handleWishlistClick(index) : undefined
                }
                onCardClick={handleCardClick(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const VerticalList: Story = {
  args: sampleCarData,
  render: () => <VerticalListWithControls />,
  parameters: {
    docs: {
      description: {
        story:
          "A vertical scrollable list of CarCardV4 components with the generic props structure. Use the controls to adjust the number of cards, toggle wishlist functionality, and switch between light and dark themes.",
      },
    },
  },
};

// Interactive playground - toggle boolean props via Storybook Controls panel
export const Playground: Story = {
  args: {
    ...sampleCarData,
    isEMIPrimary: true,
    isWishlisted: false,
    showWishlistIcon: true,
    faded: false,
    isLoading: false,
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        story:
          "Interactive playground — use the Controls panel to toggle boolean props like isEMIPrimary, faded, showWishlistIcon, isWishlisted, and isLoading.",
      },
    },
  },
};

export const ListPlayground: Story = {
  args: {
    ...sampleListCarData,
    isWishlisted: false,
    showWishlistIcon: true,
    faded: false,
    isLoading: false,
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        story:
          "Interactive playground for list layout — toggle boolean props via the Controls panel.",
      },
    },
  },
};

// Single card story - 3 cards in grid
const SingleCardStory = () => {
  const [wishlisted, setWishlisted] = useState<Record<number, boolean>>({});
  const carData = generateCarData(3);

  const handleWishlistClick = (index: number) => () => {
    setWishlisted((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
    console.log("=>wishlistToggled", index);
  };

  const handleCardClick =
    (index: number) => (e?: React.MouseEvent<HTMLElement>) => {
      console.log("=>cardClicked", { index, event: e });
    };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          CarCardV4 Default Layout
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {carData.map((car, index) => (
            <CarCardV4
              key={index}
              {...car}
              isWishlisted={wishlisted[index] || false}
              onWishlistClick={handleWishlistClick(index)}
              onCardClick={handleCardClick(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const SingleCard: Story = {
  args: sampleCarData,
  render: () => <SingleCardStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "CarCardV4 components showcasing the generic props structure with 3 cards in a row.",
      },
    },
  },
};

// Dark theme story - 3 cards in grid
const DarkThemeStory = () => {
  const [wishlisted, setWishlisted] = useState<Record<number, boolean>>({});
  const carData = generateCarData(3);

  const handleWishlistClick = (index: number) => () => {
    setWishlisted((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
    console.log("=>wishlistToggled", index);
  };

  const handleCardClick =
    (index: number) => (e?: React.MouseEvent<HTMLElement>) => {
      console.log("=>cardClicked", { index, event: e });
    };

  return (
    <div className="min-h-screen bg-gray-800 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-white mb-4">
          CarCardV4 Dark Theme
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {carData.map((car, index) => (
            <CarCardV4
              key={index}
              {...car}
              theme="dark"
              isWishlisted={wishlisted[index] || false}
              onWishlistClick={handleWishlistClick(index)}
              onCardClick={handleCardClick(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const DarkTheme: Story = {
  args: {
    ...sampleCarData,
    theme: "dark",
  },
  render: () => <DarkThemeStory />,
  parameters: {
    layout: "fullscreen",
    backgrounds: {
      default: "dark",
    },
    docs: {
      description: {
        story: "CarCardV4 components in dark theme with 3 cards in a row.",
      },
    },
  },
};

// Loading state story - all skeleton variants
const LoadingStateStory = () => {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        {/* Small card skeletons */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Small Card Loading State
          </h2>
          <div className="flex gap-4">
            {Array.from({ length: 4 }, (_, index) => (
              <CarCardV4
                key={index}
                {...sampleCarData}
                isLoading={true}
                cardSize="small"
              />
            ))}
          </div>
        </div>

        {/* Medium card skeletons */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Medium Card Loading State
          </h2>
          <div className="grid grid-cols-3 gap-6">
            {Array.from({ length: 3 }, (_, index) => (
              <CarCardV4
                key={index}
                {...sampleCarData}
                isLoading={true}
                cardSize="medium"
              />
            ))}
          </div>
        </div>

        {/* Large card skeletons */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Large Card Loading State
          </h2>
          <div className="grid grid-cols-3 gap-6">
            {Array.from({ length: 3 }, (_, index) => (
              <CarCardV4
                key={index}
                {...sampleCarData}
                isLoading={true}
                cardSize="large"
              />
            ))}
          </div>
        </div>

        {/* List layout skeletons */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            List Layout Loading State
          </h2>
          <div className="flex flex-col gap-3 max-w-md">
            {Array.from({ length: 3 }, (_, index) => (
              <CarCardV4
                key={index}
                {...sampleCarData}
                isLoading={true}
                layout="list"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const LoadingState: Story = {
  args: {
    ...sampleCarData,
    isLoading: true,
  },
  render: () => <LoadingStateStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "CarCardV4 skeleton loading states for all size variants (small, medium, large) and list layout.",
      },
    },
  },
};

// SOLD car story - 3 cards in grid
const SoldCarStory = () => {
  const carData = generateCarData(3);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          CarCardV4 SOLD Status
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {carData.map((car, index) => (
            <CarCardV4
              key={index}
              {...car}
              showWishlistIcon={false}
              faded={true}
              carTag={{
                displayText: "SOLD",
                variant: "success",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const SoldCar: Story = {
  args: {
    ...sampleCarData,
    showWishlistIcon: false,
    faded: true,
    carTag: {
      displayText: "SOLD",
      variant: "success",
    },
  },
  render: () => <SoldCarStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "CarCardV4 with SOLD status showing 3 cards in a row. Shows an opacity overlay at the bottom via faded prop and hides the wishlist icon via showWishlistIcon prop.",
      },
    },
  },
};

// UPCOMING car story - 3 cards in grid
const UpcomingCarStory = () => {
  const [wishlisted, setWishlisted] = useState<Record<number, boolean>>({});
  const carData = generateCarData(3);

  const handleWishlistClick = (index: number) => () => {
    setWishlisted((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
    console.log("=>wishlistToggled", index);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          CarCardV4 UPCOMING Status
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {carData.map((car, index) => (
            <CarCardV4
              key={index}
              {...car}
              faded={true}
              carTag={{
                displayText: "UPCOMING",
                variant: "warning",
              }}
              isWishlisted={wishlisted[index] || false}
              onWishlistClick={handleWishlistClick(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const UpcomingCar: Story = {
  args: {
    ...sampleCarData,
    faded: true,
    carTag: {
      displayText: "UPCOMING",
      variant: "warning",
    },
  },
  render: () => <UpcomingCarStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "CarCardV4 with UPCOMING status showing 3 cards in a row. Shows an opacity overlay at the bottom via faded prop.",
      },
    },
  },
};

// Multiple cars with different statuses
const MixedStatusCardsStory = () => {
  const [wishlisted, setWishlisted] = useState<Record<number, boolean>>({});

  const handleWishlistClick = (index: number) => () => {
    setWishlisted((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
    console.log(`Wishlist toggled for card ${index}`);
  };

  const handleCardClick =
    (index: number) => (e?: React.MouseEvent<HTMLElement>) => {
      console.log(`Card clicked: ${index}`, e);
    };

  const mixedStatusCars: CarCardV4Props[] = [
    { ...sampleCarData },
    {
      ...sampleCarData,
      title: "2020 Hyundai Creta",
      showWishlistIcon: false,
      faded: true,
      carTag: {
        displayText: "SOLD",
        variant: "success",
      },
    },
    {
      ...sampleCarData,
      title: "2021 Maruti Swift",
      faded: true,
      carTag: {
        displayText: "UPCOMING",
        variant: "warning",
      },
    },
    { ...sampleCarData, title: "2018 Honda City" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex justify-center py-6">
        <div
          className="w-full max-w-[360px] p-3 rounded-lg shadow-inner bg-slate-200 overflow-y-auto"
          style={{ maxHeight: "calc(100vh - 100px)" }}
        >
          <div className="flex flex-col gap-3">
            {mixedStatusCars.map((car, index) => (
              <CarCardV4
                key={index}
                {...car}
                isWishlisted={wishlisted[index] || false}
                onWishlistClick={handleWishlistClick(index)}
                onCardClick={handleCardClick(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const MixedStatusCards: Story = {
  args: sampleCarData,
  render: () => <MixedStatusCardsStory />,
  parameters: {
    docs: {
      description: {
        story:
          "Multiple CarCardV4 components showing different car statuses: AVAILABLE (default), SOLD (faded + no wishlist), and UPCOMING (faded).",
      },
    },
  },
};

// Minimal card with only required props - 3 cards in grid
const MinimalCardStory = () => {
  const minimalCards = [
    {
      title: "2019 Honda City",
      listingPrice: { price: { displayText: "₹5.00 lakh" } },
      listingImage: {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Honda City",
      },
    },
    {
      title: "2020 Maruti Swift",
      listingPrice: { price: { displayText: "₹4.20 lakh" } },
      listingImage: {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Maruti Swift",
      },
    },
    {
      title: "2021 Hyundai i20",
      listingPrice: { price: { displayText: "₹6.50 lakh" } },
      listingImage: {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Hyundai i20",
      },
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          CarCardV4 Minimal Props
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {minimalCards.map((car, index) => (
            <CarCardV4 key={index} {...car} />
          ))}
        </div>
      </div>
    </div>
  );
};

export const MinimalCard: Story = {
  args: {
    title: "2019 Honda City",
    listingPrice: { price: { displayText: "₹5.00 lakh" } },
    listingImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
      alt: "Honda City",
    },
  },
  render: () => <MinimalCardStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "CarCardV4 with only the required props - title, listingPrice, and listingImage. Shows 3 cards in a row.",
      },
    },
  },
};

// Interactive story with all event handlers and console logs
const InteractiveCardStory = () => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [clickCounts, setClickCounts] = useState({
    card: 0,
    wishlist: 0,
    emi: 0,
    assurance: 0,
    businessTag: 0,
    cta: 0,
    discount: 0,
  });

  const handleCardClick = (e: React.MouseEvent<HTMLElement>) => {
    console.group("🚗 Card Click Event");
    console.log("Event:", e);
    console.log("Target:", e.target);
    console.log("Current Target:", e.currentTarget);
    console.log("Timestamp:", new Date().toISOString());
    console.groupEnd();

    setClickCounts((prev) => ({ ...prev, card: prev.card + 1 }));
  };

  const handleWishlistClick = () => {
    const newState = !isWishlisted;
    console.group("❤️ Wishlist Click Event");
    console.log("Previous State:", isWishlisted);
    console.log("New State:", newState);
    console.log(
      "Action:",
      newState ? "Added to wishlist" : "Removed from wishlist",
    );
    console.log("Timestamp:", new Date().toISOString());
    console.groupEnd();

    setIsWishlisted(newState);
    setClickCounts((prev) => ({ ...prev, wishlist: prev.wishlist + 1 }));
  };

  const handleEmiClick = () => {
    console.group("💰 EMI Click Event");
    console.log("EMI Details:", sampleCarData.emiDetails);
    console.log("Display Text:", sampleCarData.emiDetails?.displayText);
    console.log("Timestamp:", new Date().toISOString());
    console.log("Action:", "User wants to see EMI details");
    console.groupEnd();

    setClickCounts((prev) => ({ ...prev, emi: prev.emi + 1 }));
  };

  const handleAssuranceClick = (assurance: typeof sampleCarData.assurance) => {
    console.group("✅ Assurance Click Event");
    console.log("Assurance Data:", assurance);
    console.log("Items:", assurance?.items);
    console.log("Sub Items:", assurance?.subItems);
    console.log("Timestamp:", new Date().toISOString());
    console.log("Action:", "User wants to see assurance details");
    console.groupEnd();

    setClickCounts((prev) => ({ ...prev, assurance: prev.assurance + 1 }));
  };

  const handleBusinessTagClick = (
    businessTag: typeof sampleCarData.businessTag,
  ) => {
    console.group("🏢 Business Tag Click Event");
    console.log("Business Tag Data:", businessTag);
    console.log("Key:", businessTag?.key);
    console.log("Media URL:", businessTag?.media?.url);
    console.log("Timestamp:", new Date().toISOString());
    console.log("Action:", "User wants to know about business tag");
    console.groupEnd();

    setClickCounts((prev) => ({ ...prev, businessTag: prev.businessTag + 1 }));
  };

  const handleCtaClick = (cta: CTAButton, index: number) => {
    console.group(`🎯 CTA Button Click Event - Button ${index + 1}`);
    console.log("CTA Data:", cta);
    console.log("Button Text:", cta.text);
    console.log("Button Index:", index);
    console.log("Redirection:", cta.redirection);
    console.log("GA Tracking:", cta.redirection?.ga);
    console.log("Timestamp:", new Date().toISOString());
    console.log("Action:", `User clicked "${cta.text}" button`);
    console.groupEnd();

    setClickCounts((prev) => ({ ...prev, cta: prev.cta + 1 }));
  };

  const handleDiscountDataClick = (
    e: React.MouseEvent<HTMLSpanElement>,
    item: DiscountTextItem,
  ) => {
    console.group("💰 Discount Data Click Event");
    console.log("Event:", e);
    console.log("Discount Text Item:", item);
    console.log("Text:", item?.text);
    console.log("Timestamp:", new Date().toISOString());
    console.log("Action:", "User wants to see discount details");
    console.groupEnd();

    setClickCounts((prev) => ({ ...prev, discount: prev.discount + 1 }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6 bg-white rounded-xl shadow-lg p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            🎮 Interactive CarCardV4 with Console Logs
          </h1>
          <p className="text-gray-600 mb-4">
            Click on different parts of the card to see detailed console logs.
            Open your browser's developer console (F12) to see the logs.
          </p>

          {/* Click Counter Dashboard */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-3 mt-4">
            <div className="bg-blue-50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-blue-600">
                {clickCounts.card}
              </div>
              <div className="text-xs text-blue-800 font-medium">
                Card Clicks
              </div>
            </div>
            <div className="bg-pink-50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-pink-600">
                {clickCounts.wishlist}
              </div>
              <div className="text-xs text-pink-800 font-medium">Wishlist</div>
            </div>
            <div className="bg-green-50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-green-600">
                {clickCounts.emi}
              </div>
              <div className="text-xs text-green-800 font-medium">EMI</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-purple-600">
                {clickCounts.assurance}
              </div>
              <div className="text-xs text-purple-800 font-medium">
                Assurance
              </div>
            </div>
            <div className="bg-orange-50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-orange-600">
                {clickCounts.businessTag}
              </div>
              <div className="text-xs text-orange-800 font-medium">
                Business Tag
              </div>
            </div>
            <div className="bg-indigo-50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-indigo-600">
                {clickCounts.cta}
              </div>
              <div className="text-xs text-indigo-800 font-medium">
                CTA Buttons
              </div>
            </div>
            <div className="bg-teal-50 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-teal-600">
                {clickCounts.discount}
              </div>
              <div className="text-xs text-teal-800 font-medium">Discount</div>
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <h3 className="font-semibold text-amber-900 mb-2">
              📝 Interactive Elements:
            </h3>
            <ul className="text-sm text-amber-800 space-y-1">
              <li>
                • <strong>Card Body:</strong> Click anywhere on the card
                background
              </li>
              <li>
                • <strong>Wishlist Icon:</strong> Heart icon in top-right corner
              </li>
              <li>
                • <strong>Business Tag:</strong> "Cars24 Owned Stock" badge at
                top
              </li>
              <li>
                • <strong>Discount Data:</strong> "Save 6 lakh vs new car"
                section
              </li>
              <li>
                • <strong>EMI Details:</strong> "EMI ₹8,426/m" with chevron
              </li>
              <li>
                • <strong>Assurance Strip:</strong> "ZERO Worry included"
                section
              </li>
              <li>
                • <strong>CTA Buttons:</strong> "Free Test Drive" and "View
                Details"
              </li>
            </ul>
          </div>

          {/* Reset Button */}
          <button
            onClick={() => {
              setClickCounts({
                card: 0,
                wishlist: 0,
                emi: 0,
                assurance: 0,
                businessTag: 0,
                cta: 0,
                discount: 0,
              });
              console.clear();
              console.log("🔄 Click counters reset and console cleared");
            }}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
          >
            🔄 Reset Counters & Clear Console
          </button>
        </div>

        {/* Card Display */}
        <div className="flex justify-center">
          <div className="w-full max-w-[360px]">
            <CarCardV4
              {...sampleCarData}
              isWishlisted={isWishlisted}
              onCardClick={(e?: React.MouseEvent<HTMLElement>) =>
                handleCardClick(e!)
              }
              onWishlistClick={handleWishlistClick}
              onEmiClick={handleEmiClick}
              onAssuranceClick={handleAssuranceClick}
              onBusinessTagClick={handleBusinessTagClick}
              onCtaClick={handleCtaClick}
              onDiscountDataClick={handleDiscountDataClick}
            />
          </div>
        </div>

        {/* Event Log Summary */}
        <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-3">
            📊 Event Log Summary
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
              <span className="text-gray-700">Total Interactions:</span>
              <span className="font-bold text-gray-900">
                {Object.values(clickCounts).reduce((a, b) => a + b, 0)}
              </span>
            </div>
            <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
              <span className="text-gray-700">Wishlist Status:</span>
              <span
                className={`font-bold ${isWishlisted ? "text-pink-600" : "text-gray-400"}`}
              >
                {isWishlisted ? "❤️ Wishlisted" : "🤍 Not Wishlisted"}
              </span>
            </div>
            <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
              <span className="text-gray-700">Most Clicked Element:</span>
              <span className="font-bold text-blue-600">
                {Object.entries(clickCounts)
                  .reduce((a, b) =>
                    clickCounts[a[0] as keyof typeof clickCounts] >
                    clickCounts[b[0] as keyof typeof clickCounts]
                      ? a
                      : b,
                  )[0]
                  .toUpperCase()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const InteractiveWithConsoleLogs: Story = {
  args: sampleCarData,
  render: () => <InteractiveCardStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "🎮 Fully interactive CarCardV4 with comprehensive console logging for all event handlers. Click on different parts of the card to see detailed logs in the browser console. Features a click counter dashboard and real-time event tracking. Perfect for testing and understanding all the interactive elements and their callbacks.",
      },
    },
  },
};

// Card with underlined discount text - 3 cards in grid
const WithUnderlinedDiscountStory = () => {
  const [wishlisted, setWishlisted] = useState<Record<number, boolean>>({});
  const carData = generateCarData(3);

  const handleWishlistClick = (index: number) => () => {
    setWishlisted((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
    console.log("=>wishlistToggled", index);
  };

  const handleCardClick =
    (index: number) => (e?: React.MouseEvent<HTMLElement>) => {
      console.log("=>cardClicked", { index, event: e });
    };

  const handleDiscountDataClick = (
    e: React.MouseEvent<HTMLSpanElement>,
    item: DiscountTextItem,
  ) => {
    console.log("=>discountDataClicked", { event: e, item });
  };

  const underlinedDiscountData = {
    items: [
      {
        color: "#368C61",
        text: "Save 6 lakh",
        strikeThrough: false,
        bold: true,
        underline: true,
      },
      {
        color: "grey",
        text: "vs new car",
        strikeThrough: true,
        underline: false,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          CarCardV4 with Underlined Discount
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {carData.map((car, index) => (
            <CarCardV4
              key={index}
              {...car}
              discountData={underlinedDiscountData}
              isWishlisted={wishlisted[index] || false}
              onWishlistClick={handleWishlistClick(index)}
              onCardClick={handleCardClick(index)}
              onDiscountDataClick={handleDiscountDataClick}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const WithUnderlinedDiscount: Story = {
  args: {
    ...sampleCarData,
    discountData: {
      items: [
        {
          color: "#368C61",
          text: "Save 6 lakh",
          strikeThrough: false,
          bold: true,
          underline: true,
        },
        {
          color: "grey",
          text: "vs new car",
          strikeThrough: true,
          underline: false,
        },
      ],
    },
    onDiscountDataClick: (e, item) => {
      console.log("Discount data clicked:", e, item);
    },
  },
  render: () => <WithUnderlinedDiscountStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "CarCardV4 with underlined (dashed) discount text showing 3 cards in a row. The first discount item has underline styling and the discount section is clickable.",
      },
    },
  },
};

// ===============================
// LIST LAYOUT STORIES
// ===============================

// List layout cards - 3 cards
export const ListLayoutSingleCard: Story = {
  args: {
    ...sampleListCarData,
    layout: "list",
  },
  render: (args) => {
    const [wishlisted, setWishlisted] = useState(args.isWishlisted ?? false);
    return (
      <div
        style={{ padding: "20px", background: "#F3F4F6", maxWidth: "500px" }}
      >
        <CarCardV4
          {...args}
          layout="list"
          isWishlisted={wishlisted}
          onWishlistClick={() => setWishlisted((prev) => !prev)}
          onCardClick={() => console.log("Card clicked:", args.title)}
          onEmiClick={() => console.log("EMI clicked")}
          onBusinessTagClick={(tag) =>
            console.log("Business tag clicked:", tag)
          }
        />
      </div>
    );
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story: "Single CarCardV4 in list layout with Storybook controls.",
      },
    },
  },
};

// Generate multiple car data for list layout
const generateListCarData = (count: number): CarCardV4Props[] => {
  const cars = [
    {
      title: "2021 Range Rover Evoque",
      subtitle: "1.2 L I-VTEC V",
      price: "₹40.32 lakh",
      km: "158,670 km",
    },
    {
      title: "2020 BMW X3",
      subtitle: "xDrive30i M Sport",
      price: "₹35.50 lakh",
      km: "45,230 km",
    },
    {
      title: "2022 Mercedes GLC",
      subtitle: "300 4MATIC",
      price: "₹52.80 lakh",
      km: "22,100 km",
    },
    {
      title: "2019 Audi Q5",
      subtitle: "45 TFSI Premium",
      price: "₹38.20 lakh",
      km: "67,890 km",
    },
    {
      title: "2021 Volvo XC60",
      subtitle: "T5 Inscription",
      price: "₹44.50 lakh",
      km: "31,450 km",
    },
    {
      title: "2020 Jaguar F-Pace",
      subtitle: "S AWD",
      price: "₹48.00 lakh",
      km: "52,300 km",
    },
    {
      title: "2022 Land Rover Discovery",
      subtitle: "HSE Luxury",
      price: "₹65.00 lakh",
      km: "18,500 km",
    },
    {
      title: "2019 Porsche Cayenne",
      subtitle: "S Coupe",
      price: "₹78.00 lakh",
      km: "42,100 km",
    },
  ];

  return Array.from({ length: count }, (_, index) => ({
    ...sampleListCarData,
    title: cars[index % cars.length].title,
    subtitle: cars[index % cars.length].subtitle,
    listingPrice: {
      price: { displayText: cars[index % cars.length].price },
      icon: sampleListCarData.listingPrice.icon,
    },
    carInfoBadges: [
      { text: cars[index % cars.length].km, variant: "neutral", stroke: true },
      { text: "Petrol", variant: "neutral", stroke: true },
      { text: "Manual", variant: "neutral", stroke: true },
      { text: "30 Day Return", variant: "information", stroke: false },
    ],
  }));
};

// Vertical list of list-layout cards
const ListLayoutVerticalListWithControls = () => {
  const [numberOfCards, setNumberOfCards] = useState(10);
  const [showWishlist, setShowWishlist] = useState(true);
  const [wishlisted, setWishlisted] = useState<Record<number, boolean>>({});

  const carData = generateListCarData(numberOfCards);

  const handleWishlistClick = (index: number) => () => {
    setWishlisted((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
    console.log(`Wishlist toggled for card ${index}`);
  };

  const handleCardClick =
    (index: number) => (e?: React.MouseEvent<HTMLElement>) => {
      console.log(`Card clicked: ${index}`, e);
    };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Controls Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-3 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center justify-between gap-8">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                CarCardV4 List Layout
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                {numberOfCards} cards in horizontal list view
              </p>
            </div>
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-gray-700 whitespace-nowrap">
                  Cards:{" "}
                  <span className="font-bold text-blue-600">
                    {numberOfCards}
                  </span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={numberOfCards}
                  onChange={(e) => setNumberOfCards(Number(e.target.value))}
                  className="w-32 h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
              <label className="flex items-center cursor-pointer">
                <span className="text-sm font-medium text-gray-700 mr-3">
                  Show Wishlist
                </span>
                <input
                  type="checkbox"
                  checked={showWishlist}
                  onChange={(e) => setShowWishlist(e.target.checked)}
                  className="w-4 h-4"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Card List */}
      <div className="flex justify-center py-6">
        <div
          className="w-1/2 p-3 rounded-lg shadow-inner bg-slate-200 overflow-y-auto"
          style={{ maxHeight: "calc(100vh - 150px)" }}
        >
          <div className="flex flex-col gap-3">
            {carData.map((car, index) => (
              <CarCardV4
                key={index}
                {...car}
                showWishlistIcon={showWishlist}
                isWishlisted={wishlisted[index] || false}
                onWishlistClick={handleWishlistClick(index)}
                onCardClick={handleCardClick(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const ListLayoutVerticalList: Story = {
  args: sampleListCarData,
  render: () => <ListLayoutVerticalListWithControls />,
  parameters: {
    docs: {
      description: {
        story:
          "A vertical scrollable list of CarCardV4 components using the list layout variant. This is the typical view for car listing pages.",
      },
    },
  },
};

// List layout with SOLD status - 3 cards
const ListLayoutSoldCarStory = () => {
  const carData = generateListCarData(3);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          CarCardV4 List Layout - SOLD
        </h2>
        <div className="flex flex-col gap-3 w-1/2">
          {carData.map((car, index) => (
            <CarCardV4
              key={index}
              {...car}
              showWishlistIcon={false}
              faded={true}
              carTag={{
                displayText: "SOLD",
                variant: "success",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const ListLayoutSoldCar: Story = {
  args: {
    ...sampleListCarData,
    showWishlistIcon: false,
    faded: true,
    carTag: {
      displayText: "SOLD",
      variant: "success",
    },
  },
  render: () => <ListLayoutSoldCarStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "CarCardV4 list layout with SOLD status showing 3 cards. Shows an opacity overlay and hides the wishlist icon.",
      },
    },
  },
};

// List layout with UPCOMING status - 3 cards
const ListLayoutUpcomingCarStory = () => {
  const [wishlisted, setWishlisted] = useState<Record<number, boolean>>({});
  const carData = generateListCarData(3);

  const handleWishlistClick = (index: number) => () => {
    setWishlisted((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
    console.log("=>wishlistToggled", index);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          CarCardV4 List Layout - UPCOMING
        </h2>
        <div className="flex flex-col gap-3 w-1/2">
          {carData.map((car, index) => (
            <CarCardV4
              key={index}
              {...car}
              faded={true}
              carTag={{
                displayText: "UPCOMING",
                variant: "warning",
              }}
              isWishlisted={wishlisted[index] || false}
              onWishlistClick={handleWishlistClick(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const ListLayoutUpcomingCar: Story = {
  args: {
    ...sampleListCarData,
    faded: true,
    carTag: {
      displayText: "UPCOMING",
      variant: "warning",
    },
  },
  render: () => <ListLayoutUpcomingCarStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "CarCardV4 list layout with UPCOMING status showing 3 cards. Shows an opacity overlay.",
      },
    },
  },
};

// List layout without optional elements - 3 cards
const ListLayoutMinimalCardStory = () => {
  const minimalListCards = [
    {
      layout: "list" as const,
      title: "2019 Honda City",
      subtitle: "V MT Petrol",
      listingPrice: { price: { displayText: "₹5.00 lakh" } },
      listingImage: {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Honda City",
      },
      carInfoBadges: [
        { text: "45,000 km", variant: "neutral" as const, stroke: false },
        { text: "Petrol", variant: "neutral" as const, stroke: false },
        { text: "Manual", variant: "neutral" as const, stroke: false },
        { text: "MH-12", variant: "neutral" as const, stroke: false },
      ],
    },
    {
      layout: "list" as const,
      title: "2020 Maruti Swift",
      subtitle: "VXi AMT",
      listingPrice: { price: { displayText: "₹4.20 lakh" } },
      listingImage: {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Maruti Swift",
      },
      carInfoBadges: [
        { text: "32,000 km", variant: "neutral" as const, stroke: false },
        { text: "Petrol", variant: "neutral" as const, stroke: false },
        { text: "Auto", variant: "neutral" as const, stroke: false },
        { text: "DL-04", variant: "neutral" as const, stroke: false },
      ],
    },
    {
      layout: "list" as const,
      title: "2021 Hyundai i20",
      subtitle: "Asta Option",
      listingPrice: { price: { displayText: "₹6.50 lakh" } },
      listingImage: {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Hyundai i20",
      },
      carInfoBadges: [
        { text: "18,500 km", variant: "neutral" as const, stroke: false },
        { text: "Petrol", variant: "neutral" as const, stroke: false },
        { text: "Manual", variant: "neutral" as const, stroke: false },
        { text: "KA-05", variant: "neutral" as const, stroke: false },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          CarCardV4 List Layout - Minimal
        </h2>
        <div className="flex flex-col gap-3 w-1/2">
          {minimalListCards.map((car, index) => (
            <CarCardV4 key={index} {...car} />
          ))}
        </div>
      </div>
    </div>
  );
};

export const ListLayoutMinimalCard: Story = {
  args: {
    layout: "list",
    title: "2019 Honda City",
    subtitle: "V MT Petrol",
    listingPrice: { price: { displayText: "₹5.00 lakh" } },
    listingImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
      alt: "Honda City",
    },
    carInfoBadges: [
      { text: "45,000 km", variant: "neutral", stroke: false },
      { text: "Petrol", variant: "neutral", stroke: false },
      { text: "Manual", variant: "neutral", stroke: false },
      { text: "MH-12", variant: "neutral", stroke: false },
    ],
  },
  render: () => <ListLayoutMinimalCardStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "CarCardV4 list layout with minimal props showing 3 cards - only essential information displayed.",
      },
    },
  },
};

// ===============================
// GRID LAYOUT STORIES (Multiple Cards in Row)
// ===============================

// Multiple cards in a row/grid layout
const MultipleCardsRowStory = () => {
  const [numberOfColumns, setNumberOfColumns] = useState(3);
  const [numberOfRows, setNumberOfRows] = useState(2);
  const [gap, setGap] = useState(16);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [wishlisted, setWishlisted] = useState<Record<number, boolean>>({});

  const totalCards = numberOfColumns * numberOfRows;
  const carData = generateCarData(totalCards);

  const handleWishlistClick = (index: number) => () => {
    setWishlisted((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
    console.log("=>wishlistToggled", index);
  };

  const handleCardClick =
    (index: number) => (e?: React.MouseEvent<HTMLElement>) => {
      console.log("=>cardClicked", { index, event: e });
    };

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: theme === "dark" ? "#1f2937" : "#f9fafb",
      }}
    >
      {/* Top Controls Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-4 py-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  CarCardV4 Grid Layout
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  {totalCards} cards ({numberOfColumns} columns × {numberOfRows}{" "}
                  rows)
                </p>
              </div>
              <button
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
              >
                {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-gray-700 whitespace-nowrap">
                  Columns:{" "}
                  <span className="font-bold text-blue-600">
                    {numberOfColumns}
                  </span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={numberOfColumns}
                  onChange={(e) => setNumberOfColumns(Number(e.target.value))}
                  className="w-24 h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-gray-700 whitespace-nowrap">
                  Rows:{" "}
                  <span className="font-bold text-green-600">
                    {numberOfRows}
                  </span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={numberOfRows}
                  onChange={(e) => setNumberOfRows(Number(e.target.value))}
                  className="w-24 h-2 bg-green-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-gray-700 whitespace-nowrap">
                  Gap:{" "}
                  <span className="font-bold text-purple-600">{gap}px</span>
                </label>
                <input
                  type="range"
                  min="8"
                  max="32"
                  step="4"
                  value={gap}
                  onChange={(e) => setGap(Number(e.target.value))}
                  className="w-24 h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card Grid */}
      <div className="p-6">
        <div
          className="grid"
          style={{
            gridTemplateColumns: `repeat(${numberOfColumns}, minmax(280px, 1fr))`,
            gap: `${gap}px`,
          }}
        >
          {carData.map((car, index) => (
            <CarCardV4
              key={index}
              {...car}
              theme={theme}
              isWishlisted={wishlisted[index] || false}
              onWishlistClick={handleWishlistClick(index)}
              onCardClick={handleCardClick(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const MultipleCardsRow: Story = {
  args: sampleCarData,
  render: () => <MultipleCardsRowStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Multiple CarCardV4 components displayed in a responsive grid layout with configurable columns, rows, and gap spacing. This layout is ideal for desktop views where multiple cards should be shown side by side in the same row.",
      },
    },
  },
};

// Fixed 2 cards per row
const TwoCardsRowStory = () => {
  const [wishlisted, setWishlisted] = useState<Record<number, boolean>>({});

  const carData = generateCarData(4);

  const handleWishlistClick = (index: number) => () => {
    setWishlisted((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
    console.log("=>wishlistToggled", index);
  };

  const handleCardClick =
    (index: number) => (e?: React.MouseEvent<HTMLElement>) => {
      console.log("=>cardClicked", { index, event: e });
    };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Two Cards Per Row
        </h2>
        <div className="grid grid-cols-2 gap-6">
          {carData.map((car, index) => (
            <CarCardV4
              key={index}
              {...car}
              isWishlisted={wishlisted[index] || false}
              onWishlistClick={handleWishlistClick(index)}
              onCardClick={handleCardClick(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const TwoCardsPerRow: Story = {
  args: sampleCarData,
  render: () => <TwoCardsRowStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "CarCardV4 components displayed in a 2-column grid layout. Shows 4 cards with 2 cards per row.",
      },
    },
  },
};

// Fixed 3 cards per row
const ThreeCardsRowStory = () => {
  const [wishlisted, setWishlisted] = useState<Record<number, boolean>>({});

  const carData = generateCarData(6);

  const handleWishlistClick = (index: number) => () => {
    setWishlisted((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
    console.log("=>wishlistToggled", index);
  };

  const handleCardClick =
    (index: number) => (e?: React.MouseEvent<HTMLElement>) => {
      console.log("=>cardClicked", { index, event: e });
    };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Three Cards Per Row
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {carData.map((car, index) => (
            <CarCardV4
              key={index}
              {...car}
              isWishlisted={wishlisted[index] || false}
              onWishlistClick={handleWishlistClick(index)}
              onCardClick={handleCardClick(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const ThreeCardsPerRow: Story = {
  args: sampleCarData,
  render: () => <ThreeCardsRowStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "CarCardV4 components displayed in a 3-column grid layout. Shows 6 cards with 3 cards per row.",
      },
    },
  },
};

// Responsive grid that adapts to screen size
const ResponsiveGridStory = () => {
  const [wishlisted, setWishlisted] = useState<Record<number, boolean>>({});

  const carData = generateCarData(8);

  const handleWishlistClick = (index: number) => () => {
    setWishlisted((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
    console.log("=>wishlistToggled", index);
  };

  const handleCardClick =
    (index: number) => (e?: React.MouseEvent<HTMLElement>) => {
      console.log("=>cardClicked", { index, event: e });
    };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900">Responsive Grid</h2>
          <p className="text-sm text-gray-500 mt-1">
            1 column on mobile, 2 on tablet, 3 on desktop, 4 on large screens
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {carData.map((car, index) => (
            <CarCardV4
              key={index}
              {...car}
              isWishlisted={wishlisted[index] || false}
              onWishlistClick={handleWishlistClick(index)}
              onCardClick={handleCardClick(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const ResponsiveGrid: Story = {
  args: sampleCarData,
  render: () => <ResponsiveGridStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "CarCardV4 components in a fully responsive grid that adapts to screen size: 1 column on mobile, 2 on tablet (sm), 3 on desktop (lg), and 4 on large screens (xl).",
      },
    },
  },
};

// ===============================
// COMPREHENSIVE CONFIGURATION STORIES
// ===============================

// All configuration options for dropdowns
const carTagOptions = [
  { label: "None", value: null },
  {
    label: "GST Sale",
    value: {
      displayText: "GST Sale",
      variant: "success",
      icon: "sparkle-filled",
    },
  },
  {
    label: "Top Picks",
    value: { displayText: "Top picks", variant: "pink", icon: "star-filled" },
  },
  {
    label: "SOLD",
    value: { displayText: "SOLD", variant: "success", icon: "" },
  },
  {
    label: "UPCOMING",
    value: { displayText: "UPCOMING", variant: "warning", icon: "" },
  },
  {
    label: "New Arrival",
    value: {
      displayText: "New Arrival",
      variant: "primary",
      icon: "sparkle-filled",
    },
  },
  {
    label: "Hot Deal",
    value: { displayText: "Hot Deal", variant: "error", icon: "fire-filled" },
  },
  {
    label: "Featured",
    value: { displayText: "Featured", variant: "info", icon: "star-filled" },
  },
];

const uspOptions = [
  { label: "None", value: null },
  {
    label: "Top Model",
    value: {
      text: "Top Model",
      color: "#368C61",
      icon: { name: "steering-wheel-car", color: "#368C61" },
      bgColor: ["#FFF 0%", "#F0FDF4 100%"],
    },
  },
  {
    label: "Good as new",
    value: {
      text: "Good as new",
      color: "#008236",
      icon: { name: "star-filled", color: "#008236" },
      bgColor: ["#FFF 0%", "#F0FDF4 100%"],
    },
  },
  {
    label: "Fully Loaded",
    value: {
      text: "Fully Loaded",
      color: "#6366F1",
      icon: { name: "diamond-shine", color: "#6366F1" },
      bgColor: ["#FFF 0%", "#EEF2FF 100%"],
    },
  },
  {
    label: "Premium",
    value: {
      text: "Premium",
      color: "#9333EA",
      icon: { name: "crown-filled", color: "#9333EA" },
      bgColor: ["#FFF 0%", "#FAF5FF 100%"],
    },
  },
  {
    label: "Best Value",
    value: {
      text: "Best Value",
      color: "#EA580C",
      icon: { name: "tag-filled", color: "#EA580C" },
      bgColor: ["#FFF 0%", "#FFF7ED 100%"],
    },
  },
  {
    label: "Text Only (No Icon)",
    value: {
      text: "Special Offer",
      color: "#008236",
      icon: { name: "", color: "" },
      bgColor: ["#FFF 0%", "#F0FDF4 100%"],
    },
  },
];

const carCategoryOptions = [
  { label: "None", value: null },
  {
    label: "Elite",
    value: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
      alt: "Elite Car",
    },
  },
];

const businessTagOptions = [
  { label: "None", value: null },
  {
    label: "Cars24 Prime",
    value: {
      key: "GS",
      bgColor: ["#FFFFFF", "#EDEBFF"],
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/79784e77-9079-4ab7-9fb7-37821913e929Seller%20Type%20-%20small-prime.svg",
        alt: "Cars24 Prime",
      },
      label: "Prime",
      labelBgColor: "linear-gradient(180deg, #a39aff, #4736fe)",
      labelTextColor: "#ffffff",
    },
  },
];

const assuranceOptions = [
  { label: "None", value: null },
  {
    label: "ZERO Worry (with sub-items)",
    value: {
      bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
      image: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
        alt: "",
      },
      items: [
        { color: "#1f2937", text: "ZERO Worry", bold: true },
        { color: "#6b7280", text: "included" },
      ],
      subItems: [
        {
          icon: { name: "circle-check-line", color: "" },
          text: "30 days return",
        },
        {
          icon: { name: "circle-check-line", color: "" },
          text: "300+ Quality checks",
        },
      ],
    },
  },
  {
    label: "ZERO Worry Promise (simple)",
    value: {
      bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
      image: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
        alt: "",
      },
      items: [
        { color: "#1f2937", text: "ZERO Worry", bold: true },
        { color: "#6b7280", text: "promise" },
      ],
    },
  },
];

const locationOptions = [
  { label: "None", value: null },
  {
    label: "CARS24 Hub | 3.2km",
    value: {
      hubName: "CARS24 Hub",
      distance: "3.2Km away",
      icon: { name: "map-filled", color: "#90a1b9" },
    },
  },
  {
    label: "Sydney Harbour View | 5.5km",
    value: {
      hubName: "Sydney Harbour View",
      distance: "5.5Km away",
      icon: { name: "map-filled", color: "#90a1b9" },
    },
  },
  {
    label: "Melbourne CBD | 1.8km",
    value: {
      hubName: "Melbourne CBD",
      distance: "1.8Km away",
      icon: { name: "map-filled", color: "#90a1b9" },
    },
  },
];

const discountDataOptions = [
  { label: "None", value: null },
  {
    label: "Save vs new car",
    value: {
      items: [
        { color: "#368C61", text: "Save 6 lakh", bold: true },
        { color: "grey", text: "vs new car" },
      ],
    },
  },
  {
    label: "Strikethrough price",
    value: {
      items: [{ color: "#64748b", text: "50.56 lakh", strikeThrough: true }],
    },
  },
  {
    label: "Both price and savings",
    value: {
      items: [
        { color: "#64748b", text: "50.56 lakh", strikeThrough: true },
        { color: "#368C61", text: "Save 6 lakh", bold: true },
      ],
    },
  },
];

const ctaOptions = [
  { label: "None", value: [] },
  {
    label: "Text Only",
    value: [
      { text: "Free Test Drive", size: "medium", variant: "primary" },
      { text: "View Details", size: "medium", variant: "primary" },
    ],
  },
  {
    label: "With Icons",
    value: [
      {
        text: "Free Test Drive",
        size: "medium",
        variant: "primary",
        icon: { name: "calendar-line", color: "" },
      },
      {
        text: "View Details",
        size: "medium",
        variant: "primary",
        icon: { name: "info-circle-line", color: "" },
      },
    ],
  },
  {
    label: "With Icons (disabled)",
    value: [
      {
        text: "Free Test Drive",
        size: "medium",
        variant: "primary",
        icon: { name: "calendar-line", color: "" },
      },
      {
        text: "View Details",
        size: "medium",
        variant: "primary",
        icon: { name: "info-circle-line", color: "" },
        disabled: true,
      },
    ],
  },
];

const carouselImagesOptions = [
  { label: "Single Image", value: null },
  {
    label: "3 Images",
    value: [
      {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Car image 1",
      },
      {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Car image 2",
      },
      {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Car image 3",
      },
    ],
  },
  {
    label: "5 Images",
    value: [
      {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Car image 1",
      },
      {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Car image 2",
      },
      {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Car image 3",
      },
      {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Car image 4",
      },
      {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Car image 5",
      },
    ],
  },
];

// Comprehensive Card Layout Story with all dropdowns
const ComprehensiveCardLayoutStory = () => {
  const [wishlisted, setWishlisted] = useState(false);
  const [showWishlist, setShowWishlist] = useState(true);
  const [faded, setFaded] = useState(false);
  const [selectedCarTag, setSelectedCarTag] = useState(0);
  const [selectedUsp, setSelectedUsp] = useState(1);
  const [selectedCarCategory, setSelectedCarCategory] = useState(1);
  const [selectedBusinessTag, setSelectedBusinessTag] = useState(1);
  const [selectedAssurance, setSelectedAssurance] = useState(1);
  const [selectedLocation, setSelectedLocation] = useState(1);
  const [selectedDiscountData, setSelectedDiscountData] = useState(1);
  const [selectedCta, setSelectedCta] = useState(2);
  const [selectedCarouselImages, setSelectedCarouselImages] = useState(2);

  const cardData: CarCardV4Props = {
    title: "2021 Range Rover Evoque",
    subtitle: "FLUIDIC 1.6 VTVT EX • Fully Loaded",
    listingPrice: { price: { displayText: "₹4.03 lakh" } },
    listingImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
      alt: "Car image",
    },
    carouselImages:
      carouselImagesOptions[selectedCarouselImages].value || undefined,
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
    carInfoBadges: [
      { text: "158,670 km", variant: "neutral" },
      { text: "Petrol", variant: "neutral" },
      { text: "Manual", variant: "neutral" },
      { text: "KA-03", variant: "neutral" },
    ],
    emiDetails: {
      displayText: "₹7,879",
      frequency: "m*",
      subText: "for 5 yrs, 0 downpay",
    },
    carTag: carTagOptions[selectedCarTag].value || undefined,
    usp: uspOptions[selectedUsp].value || undefined,
    carCategory: carCategoryOptions[selectedCarCategory].value || undefined,
    businessTag: businessTagOptions[selectedBusinessTag].value || undefined,
    assurance: assuranceOptions[selectedAssurance].value || undefined,
    location: locationOptions[selectedLocation].value || undefined,
    discountData: discountDataOptions[selectedDiscountData].value || undefined,
    cta: ctaOptions[selectedCta].value || undefined,
    isWishlisted: wishlisted,
    showWishlistIcon: showWishlist,
    faded: faded,
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            🎨 Comprehensive Card Layout Configuration
          </h1>
          <p className="text-gray-600 mb-4">
            Use the dropdowns below to configure all card options and see the
            result in real-time.
          </p>
        </div>

        <div className="flex gap-6">
          {/* Controls Panel */}
          <div className="w-max shrink-0">
            <div className="bg-white rounded-xl shadow-lg p-4 sticky top-6 space-y-4 max-h-[calc(100vh-3rem)] overflow-y-auto">
              <h3 className="font-bold text-gray-900 border-b pb-2">
                Configuration Options
              </h3>

              {/* Boolean Options */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showWishlist}
                    onChange={(e) => setShowWishlist(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Show Wishlist
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={wishlisted}
                    onChange={(e) => setWishlisted(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Is Wishlisted
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={faded}
                    onChange={(e) => setFaded(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Faded (Sold/Upcoming)
                  </span>
                </label>
              </div>

              {/* Dropdown Options */}
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Corner Tag
                  </label>
                  <select
                    value={selectedCarTag}
                    onChange={(e) => setSelectedCarTag(Number(e.target.value))}
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    {carTagOptions.map((opt, i) => (
                      <option key={i} value={i}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    USP Badge
                  </label>
                  <select
                    value={selectedUsp}
                    onChange={(e) => setSelectedUsp(Number(e.target.value))}
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    {uspOptions.map((opt, i) => (
                      <option key={i} value={i}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Car Category
                  </label>
                  <select
                    value={selectedCarCategory}
                    onChange={(e) =>
                      setSelectedCarCategory(Number(e.target.value))
                    }
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    {carCategoryOptions.map((opt, i) => (
                      <option key={i} value={i}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Business Tag
                  </label>
                  <select
                    value={selectedBusinessTag}
                    onChange={(e) =>
                      setSelectedBusinessTag(Number(e.target.value))
                    }
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    {businessTagOptions.map((opt, i) => (
                      <option key={i} value={i}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Assurance Strip
                  </label>
                  <select
                    value={selectedAssurance}
                    onChange={(e) =>
                      setSelectedAssurance(Number(e.target.value))
                    }
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    {assuranceOptions.map((opt, i) => (
                      <option key={i} value={i}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location
                  </label>
                  <select
                    value={selectedLocation}
                    onChange={(e) =>
                      setSelectedLocation(Number(e.target.value))
                    }
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    {locationOptions.map((opt, i) => (
                      <option key={i} value={i}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Discount Data
                  </label>
                  <select
                    value={selectedDiscountData}
                    onChange={(e) =>
                      setSelectedDiscountData(Number(e.target.value))
                    }
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    {discountDataOptions.map((opt, i) => (
                      <option key={i} value={i}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CTA Buttons
                  </label>
                  <select
                    value={selectedCta}
                    onChange={(e) => setSelectedCta(Number(e.target.value))}
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    {ctaOptions.map((opt, i) => (
                      <option key={i} value={i}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Carousel Images
                  </label>
                  <select
                    value={selectedCarouselImages}
                    onChange={(e) =>
                      setSelectedCarouselImages(Number(e.target.value))
                    }
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    {carouselImagesOptions.map((opt, i) => (
                      <option key={i} value={i}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Card Preview */}
          <div className="flex-1 flex items-start justify-center">
            <div className="w-full max-w-[360px]">
              <CarCardV4
                {...cardData}
                onWishlistClick={() => setWishlisted(!wishlisted)}
                onCardClick={() => console.log("=>cardClicked")}
                onEmiClick={() => console.log("=>emiClicked")}
                onCtaClick={(cta, index) =>
                  console.log("=>ctaClicked", { cta, index })
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ComprehensiveCardLayout: Story = {
  args: sampleCarData,
  render: () => <ComprehensiveCardLayoutStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "🎨 Comprehensive card layout configuration with all dropdown options. Configure corner tags, USP badges, car category, business tags, assurance strips, location, discount data, CTA buttons, and carousel images to see all possible combinations.",
      },
    },
  },
};

// Comprehensive List Layout Story with all dropdowns
const ComprehensiveListLayoutStory = () => {
  const [wishlisted, setWishlisted] = useState(false);
  const [showWishlist, setShowWishlist] = useState(true);
  const [faded, setFaded] = useState(false);
  const [selectedCarTag, setSelectedCarTag] = useState(1);
  const [selectedUsp, setSelectedUsp] = useState(2);
  const [selectedCarCategory, setSelectedCarCategory] = useState(1);
  const [selectedBusinessTag, setSelectedBusinessTag] = useState(1);
  const [selectedAssurance, setSelectedAssurance] = useState(2);
  const [selectedLocation, setSelectedLocation] = useState(1);
  const [selectedDiscountData, setSelectedDiscountData] = useState(2);
  const [selectedCta, setSelectedCta] = useState(2);

  const cardData: CarCardV4Props = {
    layout: "list",
    title: "2021 Range Rover Evoque",
    subtitle: "FLUIDIC 1.6 VTVT EX • Fully Loaded",
    listingPrice: { price: { displayText: "₹4.03 lakh" } },
    listingImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
      alt: "Car image",
    },
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
    carInfoBadges: [
      { text: "158,670 km", variant: "neutral" },
      { text: "Petrol", variant: "neutral" },
      { text: "Manual", variant: "neutral" },
      { text: "KA-03", variant: "neutral" },
    ],
    emiDetails: {
      displayText: "₹7,879",
      frequency: "m*",
      subText: "for 5 yrs, 0 downpay",
    },
    carTag: carTagOptions[selectedCarTag].value || undefined,
    usp: uspOptions[selectedUsp].value || undefined,
    carCategory: carCategoryOptions[selectedCarCategory].value || undefined,
    businessTag: businessTagOptions[selectedBusinessTag].value || undefined,
    assurance: assuranceOptions[selectedAssurance].value || undefined,
    location: locationOptions[selectedLocation].value || undefined,
    discountData: discountDataOptions[selectedDiscountData].value || undefined,
    cta: ctaOptions[selectedCta].value || undefined,
    isWishlisted: wishlisted,
    showWishlistIcon: showWishlist,
    faded: faded,
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            📋 Comprehensive List Layout Configuration
          </h1>
          <p className="text-gray-600 mb-4">
            Configure all list layout options using the dropdowns below.
          </p>
        </div>

        <div className="flex gap-6">
          {/* Controls Panel */}
          <div className="w-max shrink-0">
            <div className="bg-white rounded-xl shadow-lg p-4 sticky top-6 space-y-4 max-h-[calc(100vh-3rem)] overflow-y-auto">
              <h3 className="font-bold text-gray-900 border-b pb-2">
                Configuration Options
              </h3>

              {/* Boolean Options */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showWishlist}
                    onChange={(e) => setShowWishlist(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Show Wishlist
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={wishlisted}
                    onChange={(e) => setWishlisted(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Is Wishlisted
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={faded}
                    onChange={(e) => setFaded(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Faded (Sold/Upcoming)
                  </span>
                </label>
              </div>

              {/* Dropdown Options */}
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Corner Tag
                  </label>
                  <select
                    value={selectedCarTag}
                    onChange={(e) => setSelectedCarTag(Number(e.target.value))}
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    {carTagOptions.map((opt, i) => (
                      <option key={i} value={i}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    USP Badge
                  </label>
                  <select
                    value={selectedUsp}
                    onChange={(e) => setSelectedUsp(Number(e.target.value))}
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    {uspOptions.map((opt, i) => (
                      <option key={i} value={i}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Car Category
                  </label>
                  <select
                    value={selectedCarCategory}
                    onChange={(e) =>
                      setSelectedCarCategory(Number(e.target.value))
                    }
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    {carCategoryOptions.map((opt, i) => (
                      <option key={i} value={i}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Business Tag
                  </label>
                  <select
                    value={selectedBusinessTag}
                    onChange={(e) =>
                      setSelectedBusinessTag(Number(e.target.value))
                    }
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    {businessTagOptions.map((opt, i) => (
                      <option key={i} value={i}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Assurance Strip
                  </label>
                  <select
                    value={selectedAssurance}
                    onChange={(e) =>
                      setSelectedAssurance(Number(e.target.value))
                    }
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    {assuranceOptions.map((opt, i) => (
                      <option key={i} value={i}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location
                  </label>
                  <select
                    value={selectedLocation}
                    onChange={(e) =>
                      setSelectedLocation(Number(e.target.value))
                    }
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    {locationOptions.map((opt, i) => (
                      <option key={i} value={i}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Discount Data
                  </label>
                  <select
                    value={selectedDiscountData}
                    onChange={(e) =>
                      setSelectedDiscountData(Number(e.target.value))
                    }
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    {discountDataOptions.map((opt, i) => (
                      <option key={i} value={i}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CTA Buttons
                  </label>
                  <select
                    value={selectedCta}
                    onChange={(e) => setSelectedCta(Number(e.target.value))}
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    {ctaOptions.map((opt, i) => (
                      <option key={i} value={i}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Card Preview */}
          <div className="flex-1">
            <div className="w-full max-w-[500px]">
              <CarCardV4
                {...cardData}
                onWishlistClick={() => setWishlisted(!wishlisted)}
                onCardClick={() => console.log("=>cardClicked")}
                onEmiClick={() => console.log("=>emiClicked")}
                onCtaClick={(cta, index) =>
                  console.log("=>ctaClicked", { cta, index })
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ComprehensiveListLayout: Story = {
  args: sampleListCarData,
  render: () => <ComprehensiveListLayoutStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "📋 Comprehensive list layout configuration with all dropdown options. Configure all aspects of the list card layout to see all possible combinations.",
      },
    },
  },
};

// 3 vs 4 Column Grid Comparison Story
const GridComparisonStory = () => {
  const [gridType, setGridType] = useState<"3-column" | "4-column">("3-column");
  const [wishlisted, setWishlisted] = useState<Record<number, boolean>>({});
  const [selectedCarTag, setSelectedCarTag] = useState(1);
  const [selectedUsp, setSelectedUsp] = useState(1);
  const [selectedCta, setSelectedCta] = useState(2);
  const [selectedCarouselImages, setSelectedCarouselImages] = useState(2);

  const numberOfCards = gridType === "3-column" ? 6 : 8;

  const handleWishlistClick = (index: number) => () => {
    setWishlisted((prev) => ({ ...prev, [index]: !prev[index] }));
    console.log("=>wishlistToggled", index);
  };

  const carVariants = [
    {
      title: "2021 Range Rover Evoque",
      subtitle: "FLUIDIC 1.6 VTVT EX",
      price: "₹40.32 lakh",
    },
    {
      title: "2020 BMW X3",
      subtitle: "xDrive30i M Sport",
      price: "₹35.50 lakh",
    },
    {
      title: "2022 Mercedes GLC",
      subtitle: "300 4MATIC",
      price: "₹52.80 lakh",
    },
    {
      title: "2019 Audi Q5",
      subtitle: "45 TFSI Premium",
      price: "₹38.20 lakh",
    },
    {
      title: "2021 Volvo XC60",
      subtitle: "T5 Inscription",
      price: "₹44.50 lakh",
    },
    { title: "2020 Jaguar F-Pace", subtitle: "S AWD", price: "₹48.00 lakh" },
    {
      title: "2022 Land Rover Discovery",
      subtitle: "HSE Luxury",
      price: "₹65.00 lakh",
    },
    {
      title: "2019 Porsche Cayenne",
      subtitle: "S Coupe",
      price: "₹78.00 lakh",
    },
  ];

  const generateCardData = (index: number): CarCardV4Props => ({
    title: carVariants[index % carVariants.length].title,
    subtitle: carVariants[index % carVariants.length].subtitle,
    listingPrice: {
      price: { displayText: carVariants[index % carVariants.length].price },
    },
    listingImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
      alt: "Car image",
    },
    carouselImages:
      carouselImagesOptions[selectedCarouselImages].value || undefined,
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
    carInfoBadges: [
      { text: "158,670 km", variant: "neutral" },
      { text: "Petrol", variant: "neutral" },
      { text: "Manual", variant: "neutral" },
      { text: "KA-03", variant: "neutral" },
    ],
    emiDetails: {
      displayText: "₹7,879",
      frequency: "m*",
      subText: "for 5 yrs, 0 downpay",
    },
    carTag: carTagOptions[selectedCarTag].value || undefined,
    usp: uspOptions[selectedUsp].value || undefined,
    carCategory: carCategoryOptions[1].value || undefined,
    businessTag: businessTagOptions[1].value || undefined,
    assurance: assuranceOptions[2].value || undefined,
    location: locationOptions[1].value || undefined,
    discountData: discountDataOptions[2].value || undefined,
    cta: ctaOptions[selectedCta].value || undefined,
    isWishlisted: wishlisted[index] || false,
    showWishlistIcon: true,
  });

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            📊 3-Column vs 4-Column Grid Comparison
          </h1>
          <p className="text-gray-600 mb-4">
            Compare how the card layout looks in 3-column and 4-column grids.
            Configure common options for all cards.
          </p>

          {/* Grid Type Toggle */}
          <div className="flex items-center gap-4 mb-4">
            <span className="text-sm font-medium text-gray-700">
              Grid Layout:
            </span>
            <div className="flex bg-slate-200 rounded-lg p-1">
              <button
                onClick={() => setGridType("3-column")}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  gridType === "3-column"
                    ? "bg-white text-blue-600 shadow"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                3 Columns
              </button>
              <button
                onClick={() => setGridType("4-column")}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  gridType === "4-column"
                    ? "bg-white text-blue-600 shadow"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                4 Columns
              </button>
            </div>
          </div>

          {/* Common Configuration */}
          <div className="flex flex-wrap gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Corner Tag
              </label>
              <select
                value={selectedCarTag}
                onChange={(e) => setSelectedCarTag(Number(e.target.value))}
                className="px-3 py-2 border rounded-lg text-sm"
              >
                {carTagOptions.map((opt, i) => (
                  <option key={i} value={i}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                USP Badge
              </label>
              <select
                value={selectedUsp}
                onChange={(e) => setSelectedUsp(Number(e.target.value))}
                className="px-3 py-2 border rounded-lg text-sm"
              >
                {uspOptions.map((opt, i) => (
                  <option key={i} value={i}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CTA Buttons
              </label>
              <select
                value={selectedCta}
                onChange={(e) => setSelectedCta(Number(e.target.value))}
                className="px-3 py-2 border rounded-lg text-sm"
              >
                {ctaOptions.map((opt, i) => (
                  <option key={i} value={i}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Carousel
              </label>
              <select
                value={selectedCarouselImages}
                onChange={(e) =>
                  setSelectedCarouselImages(Number(e.target.value))
                }
                className="px-3 py-2 border rounded-lg text-sm"
              >
                {carouselImagesOptions.map((opt, i) => (
                  <option key={i} value={i}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Grid Display */}
        <div
          className={`grid gap-6 ${
            gridType === "3-column" ? "grid-cols-3" : "grid-cols-4"
          }`}
        >
          {Array.from({ length: numberOfCards }, (_, index) => (
            <CarCardV4
              key={index}
              {...generateCardData(index)}
              cardSize={gridType === "4-column" ? "medium" : "large"}
              onWishlistClick={handleWishlistClick(index)}
              onCardClick={() => console.log("=>cardClicked", index)}
              onCtaClick={(cta, ctaIndex) =>
                console.log("=>ctaClicked", { cta, ctaIndex, cardIndex: index })
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const GridComparison: Story = {
  args: sampleCarData,
  render: () => <GridComparisonStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "📊 Compare 3-column and 4-column grid layouts side by side. Configure common options like corner tags, USP badges, CTA buttons, and carousel images to see how cards look in different grid configurations.",
      },
    },
  },
};

// Figma Design Match Story - matches the exact Figma design
const FigmaDesignMatchStory = () => {
  const [wishlisted, setWishlisted] = useState<Record<number, boolean>>({});

  const handleWishlistClick = (index: number) => () => {
    setWishlisted((prev) => ({ ...prev, [index]: !prev[index] }));
    console.log("=>wishlistToggled", index);
  };

  // Card matching Figma design exactly
  const figmaCardData: CarCardV4Props = {
    title: "2021 Range Rover Evoque",
    subtitle: "FLUIDIC 1.6 VTVT EX • Fully Loaded",
    listingPrice: { price: { displayText: "₹4.03 lakh" } },
    listingImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
      alt: "Range Rover",
    },
    carouselImages: [
      {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Image 1",
      },
      {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Image 2",
      },
      {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Image 3",
      },
      {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Image 4",
      },
      {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: "Image 5",
      },
    ],
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
    carInfoBadges: [
      { text: "158,670 km", variant: "neutral" },
      { text: "Petrol", variant: "neutral" },
      { text: "Manual", variant: "neutral" },
      { text: "KA-03", variant: "neutral" },
    ],
    emiDetails: {
      displayText: "₹7,879",
      frequency: "m*",
      subText: "for 5 yrs, 0 downpay",
    },
    carTag: { displayText: "Top picks", variant: "pink", icon: "star-filled" },
    usp: {
      text: "Good as new",
      color: "#008236",
      icon: { name: "star-filled", color: "#008236" },
      bgColor: ["#FFF 0%", "#F0FDF4 100%"],
    },
    carCategory: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
      alt: "Elite",
    },
    businessTag: {
      key: "GS",
      bgColor: ["#FFFFFF", "#EDEBFF"],
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/79784e77-9079-4ab7-9fb7-37821913e929Seller%20Type%20-%20small-prime.svg",
        alt: "Cars24 Prime",
      },
      label: "Prime",
      labelBgColor: "linear-gradient(180deg, #a39aff, #4736fe)",
      labelTextColor: "#ffffff",
    },
    assurance: {
      bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
      image: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
        alt: "",
      },
      items: [
        { color: "#1f2937", text: "ZERO Worry", bold: true },
        { color: "#6b7280", text: "promise" },
      ],
    },
    location: {
      hubName: "CARS24 Hub",
      distance: "3.2Km away",
      icon: { name: "map-filled", color: "#90a1b9" },
    },
    discountData: {
      items: [{ color: "#64748b", text: "50.56 lakh", strikeThrough: true }],
    },
    cta: [
      {
        text: "Free Test Drive",
        size: "medium",
        variant: "primary",
        icon: { name: "calendar-line", color: "" },
      },
      {
        text: "View Details",
        size: "medium",
        variant: "primary",
        icon: { name: "info-circle-line", color: "" },
      },
    ],
    showWishlistIcon: true,
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            🎯 Figma Design Match
          </h1>
          <p className="text-gray-600 mb-4">
            This story matches the exact Figma design specifications. All
            features from the design are implemented:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="bg-green-50 p-3 rounded-lg">
              <span className="font-semibold text-green-800">
                ✓ Carousel Dots
              </span>
              <p className="text-green-600 text-xs">5 images with pagination</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <span className="font-semibold text-green-800">✓ CTA Icons</span>
              <p className="text-green-600 text-xs">Calendar & Info icons</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <span className="font-semibold text-green-800">
                ✓ Location Info
              </span>
              <p className="text-green-600 text-xs">CARS24 Hub distance</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <span className="font-semibold text-green-800">
                ✓ Centered Badge
              </span>
              <p className="text-green-600 text-xs">CARS24 Owned stock</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <span className="font-semibold text-green-800">
                ✓ ELITE Badge
              </span>
              <p className="text-green-600 text-xs">Car category shown</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <span className="font-semibold text-green-800">
                ✓ Good as new
              </span>
              <p className="text-green-600 text-xs">USP badge with star</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <span className="font-semibold text-green-800">
                ✓ Strikethrough Price
              </span>
              <p className="text-green-600 text-xs">Original price shown</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <span className="font-semibold text-green-800">
                ✓ Simple Assurance
              </span>
              <p className="text-green-600 text-xs">ZERO Worry promise</p>
            </div>
          </div>
        </div>

        {/* 3-Column Grid */}
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          3-Column Grid Layout
        </h2>
        <div className="grid grid-cols-3 gap-6 mb-8">
          {[0, 1, 2].map((index) => (
            <CarCardV4
              key={index}
              {...figmaCardData}
              isWishlisted={wishlisted[index] || false}
              onWishlistClick={handleWishlistClick(index)}
              onCardClick={() => console.log("=>cardClicked", index)}
              onCtaClick={(cta, ctaIndex) =>
                console.log("=>ctaClicked", { cta, ctaIndex })
              }
            />
          ))}
        </div>

        {/* 4-Column Grid */}
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          4-Column Grid Layout
        </h2>
        <div className="grid grid-cols-4 gap-6 mb-8">
          {[3, 4, 5, 6].map((index) => (
            <CarCardV4
              key={index}
              {...figmaCardData}
              cardSize="small"
              isWishlisted={wishlisted[index] || false}
              onWishlistClick={handleWishlistClick(index)}
              onCardClick={() => console.log("=>cardClicked", index)}
              onCtaClick={(cta, ctaIndex) =>
                console.log("=>ctaClicked", { cta, ctaIndex })
              }
            />
          ))}
        </div>

        {/* List Layout */}
        <h2 className="text-xl font-bold text-gray-900 mb-4">List Layout</h2>
        <div className="flex flex-col gap-4 w-full md:w-1/3">
          {[7, 8].map((index) => (
            <CarCardV4
              key={index}
              {...figmaCardData}
              layout="list"
              isWishlisted={wishlisted[index] || false}
              onWishlistClick={handleWishlistClick(index)}
              onCardClick={() => console.log("=>cardClicked", index)}
              onCtaClick={(cta, ctaIndex) =>
                console.log("=>ctaClicked", { cta, ctaIndex })
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const FigmaDesignMatch: Story = {
  args: sampleCarData,
  render: () => <FigmaDesignMatchStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "🎯 This story matches the exact Figma design (Desktop Widget Library node-id=2955-57456). Shows all implemented features: carousel pagination dots, CTA button icons, location info, centered business badge, ELITE category badge, 'Good as new' USP, strikethrough original price, and simplified ZERO Worry promise assurance strip. Displayed in 3-column grid, 4-column grid, and list layouts.",
      },
    },
  },
};

// ===============================
// GEO-BASED STORIES
// ===============================

// Geo-specific configuration options
const geoConfigs = {
  india: {
    name: "India",
    flag: "🇮🇳",
    currency: "₹",
    currencyIcon: "currency-rupees-outline",
    priceFormat: (price: number) => `${(price / 100000).toFixed(2)} lakh`,
    emiFormat: (emi: number) => `${emi.toLocaleString("en-IN")}`,
    emiFrequency: "m*",
    distanceUnit: "km",
    carTags: [
      { label: "None", value: null },
      {
        label: "GST Sale",
        value: {
          displayText: "GST Sale",
          variant: "success",
          icon: "sparkle-filled",
        },
      },
      {
        label: "Top Picks",
        value: {
          displayText: "Top picks",
          variant: "pink",
          icon: "star-filled",
        },
      },
      {
        label: "Diwali Offer",
        value: {
          displayText: "Diwali Offer",
          variant: "warning",
          icon: "sparkle-filled",
        },
      },
      {
        label: "SOLD",
        value: { displayText: "SOLD", variant: "success", icon: "" },
      },
      {
        label: "UPCOMING",
        value: { displayText: "UPCOMING", variant: "warning", icon: "" },
      },
    ],
    businessTags: [
      { label: "None", value: null },
      {
        label: "Cars24 Prime",
        value: {
          key: "GS",
          bgColor: ["#FFFFFF", "#EDEBFF"],
          media: {
            url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/79784e77-9079-4ab7-9fb7-37821913e929Seller%20Type%20-%20small-prime.svg",
            alt: "Cars24 Prime",
          },
          label: "Prime",
          labelBgColor: "linear-gradient(180deg, #a39aff, #4736fe)",
          labelTextColor: "#ffffff",
        },
      },
    ],
    assuranceOptions: [
      { label: "None", value: null },
      {
        label: "ZERO Worry (Full)",
        value: {
          bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
          image: {
            url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
            alt: "",
          },
          items: [
            { color: "#1f2937", text: "ZERO Worry", bold: true },
            { color: "#6b7280", text: "included" },
          ],
          subItems: [
            {
              icon: { name: "circle-check-line", color: "" },
              text: "30 days return",
            },
            {
              icon: { name: "circle-check-line", color: "" },
              text: "300+ Quality checks",
            },
          ],
        },
      },
      {
        label: "ZERO Worry Promise",
        value: {
          bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
          image: {
            url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
            alt: "",
          },
          items: [
            { color: "#1f2937", text: "ZERO Worry", bold: true },
            { color: "#6b7280", text: "promise" },
          ],
        },
      },
    ],
    locationOptions: [
      { label: "None", value: null },
      {
        label: "CARS24 Hub | 3.2km",
        value: {
          hubName: "CARS24 Hub",
          distance: "3.2Km away",
          icon: { name: "map-filled", color: "#90a1b9" },
        },
      },
      {
        label: "CARS24 Hub | 5.5km",
        value: {
          hubName: "CARS24 Hub",
          distance: "5.5Km away",
          icon: { name: "map-filled", color: "#90a1b9" },
        },
      },
    ],
    sampleCars: [
      {
        title: "2024 Toyota Urban Cruiser",
        subtitle: "XMA ZXi Plus",
        price: 431000,
        km: 27100,
      },
      {
        title: "2020 Hyundai Creta",
        subtitle: "SX Executive",
        price: 550000,
        km: 35200,
      },
      {
        title: "2022 Maruti Swift",
        subtitle: "VXi AMT",
        price: 380000,
        km: 18500,
      },
    ],
  },
  australia: {
    name: "Australia",
    flag: "🇦🇺",
    currency: "$",
    currencyIcon: "currency-dollar-money-outline",
    priceFormat: (price: number) => `$${price.toLocaleString("en-AU")}`,
    emiFormat: (emi: number) => `$${emi.toLocaleString("en-AU")}`,
    emiFrequency: "wk",
    distanceUnit: "km",
    carTags: [
      { label: "None", value: null },
      {
        label: "Top Picks",
        value: {
          displayText: "Top picks",
          variant: "pink",
          icon: "star-filled",
        },
      },
      {
        label: "Hot Deal",
        value: {
          displayText: "Hot Deal",
          variant: "error",
          icon: "fire-filled",
        },
      },
      {
        label: "Price Drop",
        value: {
          displayText: "Price Drop",
          variant: "success",
          icon: "arrow-down-filled",
        },
      },
      {
        label: "SOLD",
        value: { displayText: "SOLD", variant: "success", icon: "" },
      },
      {
        label: "COMING SOON",
        value: { displayText: "COMING SOON", variant: "warning", icon: "" },
      },
    ],
    businessTags: [
      { label: "None", value: null },
      {
        label: "Cars24 Select",
        value: {
          key: "C24",
          bgColor: ["#FFFFFF", "#EDEBFF"],
          media: {
            url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/8497e135-000c-42ab-9e31-4c8e8d011767car-listing-category.svg",
            alt: "Cars24 Select",
          },
          label: "Select",
          labelBgColor: "#16a34a",
          labelTextColor: "#ffffff",
        },
      },
      {
        label: "Dealer Listing",
        value: {
          key: "DEALER",
          bgColor: ["#FFFFFF", "#EDEBFF"],
          media: {
            url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5310e3a7-505d-414f-8d39-ccb4e81d4175dealer-listing.svg",
            alt: "Dealer Listing",
          },
          label: "Dealer",
          labelBgColor: "#0284c7",
          labelTextColor: "#ffffff",
        },
      },
      {
        label: "Luxury",
        value: {
          key: "LUXURY",
          bgColor: ["#FFFFFF", "#EDEBFF"],
          media: {
            url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/e35400a5-f0b4-445e-b400-0486e630afb5luxury.svg",
            alt: "Luxury",
          },
          label: "Luxury",
          labelBgColor: "#1e293b",
          labelTextColor: "#ffffff",
        },
      },
    ],
    assuranceOptions: [
      { label: "None", value: null },
      {
        label: "7-Day Return",
        value: {
          bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
          image: {
            url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
            alt: "",
          },
          items: [
            { color: "#1f2937", text: "7-Day", bold: true },
            { color: "#6b7280", text: "Money Back" },
          ],
          subItems: [
            {
              icon: { name: "circle-check-line", color: "" },
              text: "200+ Point Check",
            },
          ],
        },
      },
      {
        label: "Warranty Included",
        value: {
          bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
          image: {
            url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
            alt: "",
          },
          items: [
            { color: "#1f2937", text: "Warranty", bold: true },
            { color: "#6b7280", text: "included" },
          ],
        },
      },
    ],
    locationOptions: [
      { label: "None", value: null },
      {
        label: "Sydney Harbour View | 5km",
        value: {
          hubName: "Sydney Harbour View",
          distance: "5km away",
          icon: { name: "map-filled", color: "#90a1b9" },
        },
      },
      {
        label: "Melbourne CBD | 8km",
        value: {
          hubName: "Melbourne CBD",
          distance: "8km away",
          icon: { name: "map-filled", color: "#90a1b9" },
        },
      },
    ],
    sampleCars: [
      {
        title: "2021 Toyota Camry",
        subtitle: "Ascent Sport Hybrid",
        price: 32990,
        km: 45200,
      },
      {
        title: "2020 Mazda CX-5",
        subtitle: "Maxx Sport AWD",
        price: 38500,
        km: 32100,
      },
      {
        title: "2022 Hyundai Tucson",
        subtitle: "Elite 2.0",
        price: 41200,
        km: 18500,
      },
    ],
  },
  uae: {
    name: "UAE",
    flag: "🇦🇪",
    currency: "AED",
    currencyIcon: "currency-dirham-money-outline",
    priceFormat: (price: number) => `AED ${price.toLocaleString("en-AE")}`,
    emiFormat: (emi: number) => `AED ${emi.toLocaleString("en-AE")}`,
    emiFrequency: "m*",
    distanceUnit: "km",
    carTags: [
      { label: "None", value: null },
      {
        label: "Top Picks",
        value: {
          displayText: "Top picks",
          variant: "pink",
          icon: "star-filled",
        },
      },
      {
        label: "Ramadan Offer",
        value: {
          displayText: "Ramadan Offer",
          variant: "success",
          icon: "sparkle-filled",
        },
      },
      {
        label: "Exclusive",
        value: {
          displayText: "Exclusive",
          variant: "primary",
          icon: "diamond-shine",
        },
      },
      {
        label: "SOLD",
        value: { displayText: "SOLD", variant: "success", icon: "" },
      },
      {
        label: "RESERVED",
        value: { displayText: "RESERVED", variant: "warning", icon: "" },
      },
    ],
    businessTags: [
      { label: "None", value: null },
      {
        label: "Cars24 Prime",
        value: {
          key: "VF",
          bgColor: ["#FFFFFF", "#EDEBFF"],
          media: {
            url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/79784e77-9079-4ab7-9fb7-37821913e929Seller%20Type%20-%20small-prime.svg",
            alt: "Cars24 Prime",
          },
          label: "Prime",
          labelBgColor: "linear-gradient(180deg, #a39aff, #4736fe)",
          labelTextColor: "#ffffff",
        },
      },
      {
        label: "Cars24 Dealer",
        value: {
          key: "DEALER",
          bgColor: ["#FFFFFF", "#EDEBFF"],
          media: {
            url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/1ff2e90f-4bda-4e2f-9c5e-962312f6117cSeller%20Type%20-%20small-dealer.svg",
            alt: "Cars24 Dealer",
          },
          label: "Dealer",
          labelBgColor: "#0284c7",
          labelTextColor: "#ffffff",
        },
      },
      {
        label: "Cars24 Lite",
        value: {
          key: "LITE",
          bgColor: ["#FFFFFF", "#EDEBFF"],
          media: {
            url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/26fef506-53e5-4114-8835-612415c9d40aSeller%20Type%20-%20small-lite.svg",
            alt: "Cars24 Lite",
          },
          label: "Lite",
          labelBgColor: "#f59e0b",
          labelTextColor: "#ffffff",
        },
      },
      {
        label: "Cars24 Luxe",
        value: {
          key: "LUXE",
          bgColor: ["#FFFFFF", "#EDEBFF"],
          media: {
            url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/8d046d6b-00e3-40e6-8f9e-b9e49e090f01Seller%20Type%20-%20small-luxe.svg",
            alt: "Cars24 Luxe",
          },
          label: "Luxe",
          labelBgColor: "#1e293b",
          labelTextColor: "#ffffff",
        },
      },
      {
        label: "Private Seller",
        value: {
          key: "PRIVATE",
          bgColor: ["#FFFFFF", "#EDEBFF"],
          media: {
            url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/7ed122ce-3afa-4796-92fb-de461bdb7ea8Seller%20Type%20-%20small-private.svg",
            alt: "Private Seller",
          },
          label: "Private",
          labelBgColor: "#64748b",
          labelTextColor: "#ffffff",
        },
      },
    ],
    assuranceOptions: [
      { label: "None", value: null },
      {
        label: "10-Day Return",
        value: {
          bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
          image: {
            url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
            alt: "",
          },
          items: [
            { color: "#1f2937", text: "10-Day", bold: true },
            { color: "#6b7280", text: "Return Policy" },
          ],
          subItems: [
            {
              icon: { name: "circle-check-line", color: "" },
              text: "Free Service",
            },
            {
              icon: { name: "circle-check-line", color: "" },
              text: "150+ Checks",
            },
          ],
        },
      },
      {
        label: "Full Warranty",
        value: {
          bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
          image: {
            url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
            alt: "",
          },
          items: [
            { color: "#1f2937", text: "Full", bold: true },
            { color: "#6b7280", text: "Warranty" },
          ],
        },
      },
    ],
    locationOptions: [
      { label: "None", value: null },
      {
        label: "Dubai Marina | 4km",
        value: {
          hubName: "Dubai Marina",
          distance: "4km away",
          icon: { name: "map-filled", color: "#90a1b9" },
        },
      },
      {
        label: "Abu Dhabi Hub | 6km",
        value: {
          hubName: "Abu Dhabi Hub",
          distance: "6km away",
          icon: { name: "map-filled", color: "#90a1b9" },
        },
      },
    ],
    sampleCars: [
      {
        title: "2021 Nissan Patrol",
        subtitle: "V8 Platinum",
        price: 185000,
        km: 35200,
      },
      {
        title: "2020 Toyota Land Cruiser",
        subtitle: "GXR V6",
        price: 165000,
        km: 42100,
      },
      {
        title: "2022 Lexus LX 570",
        subtitle: "S Black Edition",
        price: 295000,
        km: 18500,
      },
    ],
  },
};

// Reusable Geo Story Component
const GeoStoryComponent: React.FC<{ geo: "india" | "australia" | "uae" }> = ({
  geo,
}) => {
  const config = geoConfigs[geo];
  const [wishlisted, setWishlisted] = useState<Record<number, boolean>>({});
  const [gridColumns, setGridColumns] = useState<3 | 4>(3);

  // Dropdown states
  const [selectedCarTag, setSelectedCarTag] = useState(1);
  const [selectedBusinessTag, setSelectedBusinessTag] = useState(1);
  const [selectedAssurance, setSelectedAssurance] = useState(1);
  const [selectedLocation, setSelectedLocation] = useState(1);
  const [selectedUsp, setSelectedUsp] = useState(1);
  const [selectedCta, setSelectedCta] = useState(2);
  const [showWishlist, setShowWishlist] = useState(true);
  const [showCarCategory, setShowCarCategory] = useState(true);
  const [showCarouselDots, setShowCarouselDots] = useState(true);
  const [showEmi, setShowEmi] = useState(true);
  const [showDiscountData, setShowDiscountData] = useState(true);

  const handleWishlistClick = (index: number) => () => {
    setWishlisted((prev) => ({ ...prev, [index]: !prev[index] }));
    console.log("=>wishlistToggled", index);
  };

  // Get location data based on geo and layout type
  // India: shows distance only
  // Australia: shows city/hubName only
  // UAE: shows nothing
  // List layout: no location for any geo
  const getLocationData = (isListLayout: boolean) => {
    if (isListLayout) return undefined; // List layout shows no location

    const baseLocation = config.locationOptions[selectedLocation]?.value;
    if (!baseLocation) return undefined;

    if (geo === "india") {
      // India shows only distance
      return {
        distance: baseLocation.distance,
        icon: baseLocation.icon,
      };
    } else if (geo === "australia") {
      // Australia shows only city/hubName
      return {
        hubName: baseLocation.hubName,
        icon: baseLocation.icon,
      };
    } else {
      // UAE shows nothing
      return undefined;
    }
  };

  const generateCardData = (
    carIndex: number,
    isListLayout = false,
  ): CarCardV4Props => {
    const car = config.sampleCars[carIndex % config.sampleCars.length];
    return {
      title: car.title,
      subtitle: car.subtitle,
      listingPrice: {
        icon: config.currencyIcon,
        price: { displayText: config.priceFormat(car.price) },
        ...(geo !== "uae"
          ? {
              strikeThrough: {
                displayText: config.priceFormat(car.price * 1.1),
              },
            }
          : {}),
      },
      listingImage: {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: car.title,
      },
      carouselImages: showCarouselDots
        ? [
            {
              url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
              alt: "Image 1",
            },
            {
              url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
              alt: "Image 2",
            },
            {
              url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
              alt: "Image 3",
            },
            {
              url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
              alt: "Image 4",
            },
            {
              url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
              alt: "Image 5",
            },
          ]
        : undefined,
      platformImage: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
        alt: "",
      },
      carInfoBadges: [
        {
          text: `${(car.km / 1000).toFixed(1)}k ${config.distanceUnit}`,
          variant: "neutral",
        },
        { text: "Petrol", variant: "neutral" },
        { text: "Auto", variant: "neutral" },
        {
          text:
            geo === "india" ? "KA-03" : geo === "australia" ? "NSW" : "Dubai",
          variant: "neutral",
        },
      ],
      emiDetails: showEmi
        ? {
            icon: config.currencyIcon,
            displayText: config.emiFormat(Math.round(car.price / 60)),
            ...(geo === "uae" ? { subText: "for 5 yrs, 0 downpay" } : {}),
            frequency: config.emiFrequency,
          }
        : undefined,
      carTag: config.carTags[selectedCarTag]?.value || undefined,
      usp: uspOptions[selectedUsp]?.value || undefined,
      carCategory: showCarCategory
        ? {
            url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
            alt: "Elite",
          }
        : undefined,
      businessTag: config.businessTags[selectedBusinessTag]?.value || undefined,
      assurance: config.assuranceOptions[selectedAssurance]?.value || undefined,
      location: getLocationData(isListLayout),
      discountData: showDiscountData
        ? {
            items: [
              {
                color: "#64748b",
                text: config.priceFormat(car.price * 1.2),
                strikeThrough: true,
              },
            ],
          }
        : undefined,
      cta: ctaOptions[selectedCta]?.value || undefined,
      showWishlistIcon: showWishlist,
      isWishlisted: wishlisted[carIndex] || false,
      // Australia uses EMI as primary display
      isEMIPrimary: geo === "australia",
    };
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {config.flag} {config.name} - Car Card Configuration
          </h1>
          <p className="text-gray-600 mb-4">
            Configure car cards for {config.name} market with geo-specific
            options. Currency: {config.currency}
          </p>

          {/* Grid Toggle */}
          <div className="flex items-center gap-4 mb-4">
            <span className="text-sm font-medium text-gray-700">
              Grid Layout:
            </span>
            <div className="flex bg-slate-200 rounded-lg p-1">
              <button
                onClick={() => setGridColumns(3)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  gridColumns === 3
                    ? "bg-white text-blue-600 shadow"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                3 Columns
              </button>
              <button
                onClick={() => setGridColumns(4)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  gridColumns === 4
                    ? "bg-white text-blue-600 shadow"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                4 Columns
              </button>
            </div>
          </div>

          {/* Configuration Options */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Corner Tag
              </label>
              <select
                value={selectedCarTag}
                onChange={(e) => setSelectedCarTag(Number(e.target.value))}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              >
                {config.carTags.map((opt, i) => (
                  <option key={i} value={i}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Business Tag
              </label>
              <select
                value={selectedBusinessTag}
                onChange={(e) => setSelectedBusinessTag(Number(e.target.value))}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              >
                {config.businessTags.map((opt, i) => (
                  <option key={i} value={i}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Assurance
              </label>
              <select
                value={selectedAssurance}
                onChange={(e) => setSelectedAssurance(Number(e.target.value))}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              >
                {config.assuranceOptions.map((opt, i) => (
                  <option key={i} value={i}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(Number(e.target.value))}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              >
                {config.locationOptions.map((opt, i) => (
                  <option key={i} value={i}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                USP Badge
              </label>
              <select
                value={selectedUsp}
                onChange={(e) => setSelectedUsp(Number(e.target.value))}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              >
                {uspOptions.map((opt, i) => (
                  <option key={i} value={i}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CTA Buttons
              </label>
              <select
                value={selectedCta}
                onChange={(e) => setSelectedCta(Number(e.target.value))}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              >
                {ctaOptions.map((opt, i) => (
                  <option key={i} value={i}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Toggle Options */}
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showWishlist}
                onChange={(e) => setShowWishlist(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">Wishlist</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showCarCategory}
                onChange={(e) => setShowCarCategory(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">Car Category</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showCarouselDots}
                onChange={(e) => setShowCarouselDots(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">Carousel Dots</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showEmi}
                onChange={(e) => setShowEmi(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">EMI Details</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showDiscountData}
                onChange={(e) => setShowDiscountData(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">Strikethrough Price</span>
            </label>
          </div>
        </div>

        {/* Grid Layout Cards */}
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Grid Layout ({gridColumns} Columns)
        </h2>
        <div
          className={`grid gap-6 mb-8 ${gridColumns === 3 ? "grid-cols-3" : "grid-cols-4"}`}
        >
          {Array.from({ length: gridColumns }, (_, index) => (
            <CarCardV4
              key={`grid-${index}`}
              {...generateCardData(index, false)}
              cardSize={gridColumns === 4 ? "medium" : "large"}
              onWishlistClick={handleWishlistClick(index)}
              onCardClick={() => console.log("=>cardClicked", index)}
              onCtaClick={(cta, ctaIndex) =>
                console.log("=>ctaClicked", { cta, ctaIndex })
              }
            />
          ))}
        </div>

        {/* List Layout Cards */}
        <h2 className="text-xl font-bold text-gray-900 mb-4">List Layout</h2>
        <div className="flex flex-col gap-4 w-full md:w-1/3">
          {Array.from({ length: 2 }, (_, index) => (
            <CarCardV4
              key={`list-${index}`}
              {...generateCardData(index, true)}
              layout="list"
              onWishlistClick={handleWishlistClick(index + 10)}
              onCardClick={() => console.log("=>cardClicked", index)}
              onCtaClick={(cta, ctaIndex) =>
                console.log("=>ctaClicked", { cta, ctaIndex })
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// India Geo Story
const IndiaGeoStory = () => <GeoStoryComponent geo="india" />;

export const GeoIndia: Story = {
  args: sampleCarData,
  render: () => <IndiaGeoStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "🇮🇳 India-specific car card configuration. Features include GST Sale tags, ZERO Worry assurance, CARS24 Hub locations, and INR pricing with lakh format. Configure all options using dropdowns to see different combinations in both grid and list layouts.",
      },
    },
  },
};

// Australia Geo Story
const AustraliaGeoStory = () => <GeoStoryComponent geo="australia" />;

export const GeoAustralia: Story = {
  args: sampleCarData,
  render: () => <AustraliaGeoStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "🇦🇺 Australia-specific car card configuration. Features include 7-Day Return policy, Sydney/Melbourne hub locations, and AUD pricing with weekly EMI format. Configure all options using dropdowns to see different combinations in both grid and list layouts.",
      },
    },
  },
};

// Australia List Layout Story with all toggles
const AustraliaListStory = () => {
  const [wishlisted, setWishlisted] = useState<Record<number, boolean>>({});

  // Toggle states
  const [showLocation, setShowLocation] = useState(true);
  const [showKilometer, setShowKilometer] = useState(true);
  const [showEliteTag, setShowEliteTag] = useState(true);
  const [showUsp, setShowUsp] = useState(true);
  const [showBusinessTag, setShowBusinessTag] = useState(true);
  const [showAssurance, setShowAssurance] = useState(true);
  const [showCornerTag, setShowCornerTag] = useState(true);
  const [showWishlist, setShowWishlist] = useState(true);
  const [showEmi, setShowEmi] = useState(true);
  const [showDiscountData, setShowDiscountData] = useState(true);
  const [showCta, setShowCta] = useState(true);
  const [showSubtitle, setShowSubtitle] = useState(true);

  const config = geoConfigs.australia;

  const handleWishlistClick = (index: number) => () => {
    setWishlisted((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const cars = config.sampleCars || [];

  const generateListCardData = (carIndex: number) => {
    const car = cars[carIndex % cars.length];
    return {
      title: car.title,
      subtitle: showSubtitle ? car.subtitle : undefined,
      listingPrice: {
        icon: config.currencyIcon,
        price: { displayText: config.priceFormat(car.price) },
      },
      listingImage: {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: car.title,
      },
      carInfoBadges: showKilometer
        ? [
            { text: `${(car.km / 1000).toFixed(1)}k km`, variant: "neutral" },
            { text: "Petrol", variant: "neutral" },
            { text: "Auto", variant: "neutral" },
            { text: "NSW", variant: "neutral" },
          ]
        : [
            { text: "Petrol", variant: "neutral" },
            { text: "Auto", variant: "neutral" },
            { text: "NSW", variant: "neutral" },
          ],
      emiDetails: showEmi
        ? {
            icon: config.currencyIcon,
            displayText: config.emiFormat(Math.round(car.price / 60)),
            frequency: config.emiFrequency,
            subText: "for 5 yrs, 0 downpay",
          }
        : undefined,
      carTag: showCornerTag
        ? { displayText: "Top Picks", variant: "primary", icon: "" }
        : undefined,
      usp: showUsp
        ? {
            text: "Top model",
            color: "#008236",
            icon: { name: "diamond-shine-line", color: "#008236" },
            bgColor: ["rgba(240,253,244,0)", "#F0FDF4"],
          }
        : undefined,
      carCategory: showEliteTag
        ? {
            url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
            alt: "Elite",
          }
        : undefined,
      businessTag: showBusinessTag
        ? config.businessTags[1]?.value || undefined
        : undefined,
      assurance: showAssurance
        ? {
            bgColor: ["#ecf3fe", "rgba(237, 243, 251, 0)"],
            image: {
              url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/5fe95b25-8fce-4b02-8b5d-b8bb8b2b7c4cblue_shield.png",
              alt: "Shield",
            },
            items: [
              { color: "#1f2937", text: "7-Day Return", bold: true },
              { color: "#6b7280", text: "policy", bold: false },
            ],
            isClickable: true,
          }
        : undefined,
      location: showLocation
        ? {
            hubName: "Sydney CBD",
            distance: "3.2km away",
            icon: { name: "map-filled", color: "#90a1b9" },
          }
        : undefined,
      discountData: showDiscountData
        ? {
            items: [
              {
                color: "#64748b",
                text: config.priceFormat(car.price * 1.2),
                strikeThrough: true,
              },
            ],
          }
        : undefined,
      cta: showCta
        ? [
            {
              text: "Free Test Drive",
              size: "medium",
              variant: "primary",
              icon: { name: "calendar-line", color: "" },
            },
            {
              text: "View Details",
              size: "medium",
              variant: "secondary",
            },
          ]
        : undefined,
      showWishlistIcon: showWishlist,
      isWishlisted: wishlisted[carIndex] || false,
      isEMIPrimary: true,
    };
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            🇦🇺 Australia - List Layout Configuration
          </h1>
          <p className="text-gray-600 mb-4">
            Toggle individual elements to see how the list card adjusts when
            elements are not available.
          </p>

          {/* Toggle Options */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showLocation}
                onChange={(e) => setShowLocation(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">Location</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showKilometer}
                onChange={(e) => setShowKilometer(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">Kilometer Badge</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showEliteTag}
                onChange={(e) => setShowEliteTag(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">Elite Tag</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showUsp}
                onChange={(e) => setShowUsp(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">USP Badge</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showBusinessTag}
                onChange={(e) => setShowBusinessTag(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">Business Tag</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showAssurance}
                onChange={(e) => setShowAssurance(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">Assurance</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showCornerTag}
                onChange={(e) => setShowCornerTag(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">Corner Tag</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showWishlist}
                onChange={(e) => setShowWishlist(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">Wishlist</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showEmi}
                onChange={(e) => setShowEmi(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">EMI Details</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showDiscountData}
                onChange={(e) => setShowDiscountData(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">Strikethrough Price</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showCta}
                onChange={(e) => setShowCta(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">CTA Buttons</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showSubtitle}
                onChange={(e) => setShowSubtitle(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">Subtitle/Variant</span>
            </label>
          </div>
        </div>

        {/* List Layout Cards */}
        <h2 className="text-xl font-bold text-gray-900 mb-4">List Layout</h2>
        <div className="flex flex-col gap-4">
          {Array.from({ length: 3 }, (_, index) => (
            <CarCardV4
              key={`list-${index}`}
              {...generateListCardData(index)}
              layout="list"
              onWishlistClick={handleWishlistClick(index)}
              onCardClick={() => console.log("=>cardClicked", index)}
              onEmiClick={() => console.log("=>emiClicked", index)}
              onAssuranceClick={(assurance) =>
                console.log("=>assuranceClicked", assurance)
              }
              onCtaClick={(cta, ctaIndex) =>
                console.log("=>ctaClicked", { cta, ctaIndex })
              }
              onDiscountDataClick={(e, item) =>
                console.log("=>discountDataClicked", { e, item })
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const GeoAustraliaList: Story = {
  args: sampleCarData,
  render: () => <AustraliaListStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "🇦🇺 Australia List Layout with all toggle options. Toggle individual elements to see how the card layout adjusts dynamically when elements are not available.",
      },
    },
  },
};

// UAE Geo Story
const UAEGeoStory = () => <GeoStoryComponent geo="uae" />;

export const GeoUAE: Story = {
  args: sampleCarData,
  render: () => <UAEGeoStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "🇦🇪 UAE-specific car card configuration. Features include Ramadan Offer tags, 10-Day Return policy, Dubai/Abu Dhabi hub locations, and AED pricing. Configure all options using dropdowns to see different combinations in both grid and list layouts.",
      },
    },
  },
};

// All Geos - All Sizes Story
// Shows small, medium, and large cards for all 3 geos (India, Australia, UAE)
// 5 cards each for both mobile and desktop platforms
const AllGeosAllSizesStory = () => {
  const cardSizes = ["small", "medium", "large"] as const;
  const geos = ["india", "australia", "uae"] as const;

  const generateCardData = (
    geo: "india" | "australia" | "uae",
    index: number,
  ): Omit<CarCardV4Props, "cardSize"> => {
    const config = geoConfigs[geo];
    const car = config.sampleCars[index % config.sampleCars.length];

    const discountAmount = Math.round(car.price * 0.1);
    const discountDisplay =
      geo === "india"
        ? `${(discountAmount / 1000).toFixed(0)}k off`
        : geo === "australia"
          ? `$${discountAmount.toLocaleString("en-AU")} off`
          : `AED ${discountAmount.toLocaleString("en-AE")} off`;

    const emiAmount = Math.round(car.price / 60);
    const emiSubText =
      geo === "india"
        ? "for 5 yrs, 0 downpay"
        : geo === "australia"
          ? "for 5 yrs, 0 downpay"
          : "for 5 yrs, 0 downpay";

    const locationData =
      geo === "india"
        ? {
            displayText: "CARS24 Hub, Bangalore",
            icon: { name: "map-filled", color: "#90a1b9" },
          }
        : geo === "australia"
          ? {
              hubName: "Melbourne",
              distance: "4 kms away",
              icon: { name: "map-filled", color: "#90a1b9" },
            }
          : {
              displayText: "Barsha heights, Dubai",
              icon: { name: "map-filled", color: "#90a1b9" },
            };

    return {
      title: car.title,
      subtitle: car.subtitle,
      listingPrice: {
        icon: config.currencyIcon,
        price: { displayText: config.priceFormat(car.price) },
        ...(geo !== "uae"
          ? {
              strikeThrough: {
                displayText: config.priceFormat(car.price * 1.1),
              },
            }
          : {}),
      },
      listingImage: {
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5aaca837-9c3a-4e70-a56a-dd2bba2c6178image%201.png",
        alt: car.title,
      },
      carInfoBadges: [
        {
          text: `${(car.km / 1000).toFixed(1)}k ${config.distanceUnit}`,
          variant: "neutral",
          stroke: true,
        },
        {
          text:
            geo === "india"
              ? "Petrol"
              : geo === "australia"
                ? "Automatic"
                : "GCC",
          variant: "neutral",
          stroke: true,
        },
        {
          text:
            geo === "india"
              ? "Auto"
              : geo === "australia"
                ? "Patrol"
                : "OEM Warranty",
          variant: "neutral",
          stroke: true,
        },
        {
          text:
            geo === "india"
              ? "30 Day Return"
              : geo === "australia"
                ? "Video Tour"
                : "30 Day Return",
          variant: geo === "india" ? "information" : "information",
        },
      ],
      emiDetails: {
        displayText: config.emiFormat(emiAmount),
        frequency: config.emiFrequency,
        icon: config.currencyIcon,
        ...(geo === "uae" ? { subText: emiSubText } : {}),
      },
      carTag: config.carTags[1]?.value || undefined,
      businessTag: config.businessTags[1]?.value || undefined,
      location: locationData,
      discountData: {
        items: [
          {
            color: "#008236",
            text: discountDisplay,
            bgColor: ["#f0fdf4", "rgba(240,253,244,0)"],
          },
        ],
      },
      showWishlistIcon: true,
      isWishlisted: false,
      isEMIPrimary: geo === "australia",
    };
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            🌍 All Geos - All Card Sizes
          </h1>
          <p className="text-gray-600 mb-2">
            Card sizes: <strong>small</strong> (164px mobile / 404px desktop),{" "}
            <strong>medium</strong> (245px), <strong>large</strong> (336px
            mobile / 302px desktop)
          </p>
          <p className="text-gray-600">
            5 cards per size, for both mobile and desktop viewports across India
            🇮🇳, Australia 🇦🇺, and UAE 🇦🇪
          </p>
        </div>

        {/* Loop through each geo */}
        {geos.map((geo) => {
          const config = geoConfigs[geo];
          return (
            <div key={geo} className="mb-12">
              {/* Geo Header */}
              <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  {config.flag} {config.name}
                </h2>
                <p className="text-gray-600 text-sm">
                  Currency: {config.currency} | Distance: {config.distanceUnit}
                </p>
              </div>

              {/* Mobile Section */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 px-2">
                  📱 Mobile View
                </h3>

                {/* Loop through each card size */}
                {cardSizes.map((size) => (
                  <div key={`${geo}-mobile-${size}`} className="mb-6">
                    <h4 className="text-md font-medium text-gray-700 mb-3 px-2 capitalize">
                      {size} Cards (
                      {size === "small"
                        ? "164px"
                        : size === "medium"
                          ? "245px"
                          : "336px"}
                      )
                    </h4>
                    <div className="flex gap-4 overflow-x-auto pb-4 px-2">
                      {Array.from({ length: 5 }, (_, index) => (
                        <CarCardV4
                          key={`${geo}-mobile-${size}-${index}`}
                          {...generateCardData(geo, index)}
                          cardSize={size}
                          onCardClick={() =>
                            console.log(
                              "=>cardClicked",
                              geo,
                              size,
                              "mobile",
                              index,
                            )
                          }
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Section */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 px-2">
                  🖥️ Desktop View (md: breakpoint applied)
                </h3>
                <p className="text-sm text-gray-500 mb-4 px-2">
                  Small cards scale to 404px, Large cards scale to 302px on
                  desktop
                </p>

                {/* Loop through each card size */}
                {cardSizes.map((size) => (
                  <div key={`${geo}-desktop-${size}`} className="mb-6">
                    <h4 className="text-md font-medium text-gray-700 mb-3 px-2 capitalize">
                      {size} Cards (
                      {size === "small"
                        ? "404px on desktop"
                        : size === "medium"
                          ? "245px"
                          : "302px on desktop"}
                      )
                    </h4>
                    <div className="hidden md:flex gap-4 overflow-x-auto pb-4 px-2">
                      {Array.from({ length: 5 }, (_, index) => (
                        <CarCardV4
                          key={`${geo}-desktop-${size}-${index}`}
                          {...generateCardData(geo, index)}
                          cardSize={size}
                          onCardClick={() =>
                            console.log(
                              "=>cardClicked",
                              geo,
                              size,
                              "desktop",
                              index,
                            )
                          }
                        />
                      ))}
                    </div>
                    <p className="md:hidden text-center text-gray-500 py-4 bg-gray-50 rounded-lg mx-2">
                      Resize to desktop (md: breakpoint) to see desktop cards
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const AllGeosAllSizes: Story = {
  args: sampleCarData,
  render: () => <AllGeosAllSizesStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "🌍 Complete overview of all card sizes (small, medium, large) across all geos (India 🇮🇳, Australia 🇦🇺, UAE 🇦🇪). Shows 5 cards each for both mobile and desktop viewports. Small cards: 164px mobile → 404px desktop. Medium cards: 245px (same on both). Large cards: 336px mobile → 302px desktop.",
      },
    },
  },
};

// ─── UAE BE Mock Data ───────────────────────────────────────────────────────
// Raw mock data from UAE backend response for testing
const uaeBEMockData = [
  {
    assurance: {
      bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
      image: {
        alt: "",
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
      },
      items: [
        { bold: true, color: "#1F2937", text: "ZERO Worry" },
        { bold: false, color: "#6B7280", text: "included" },
      ],
      separatorIcon: { color: "", name: "chevron-right" },
      subItems: [
        {
          icon: { color: "", name: "circle-check-line" },
          text: "30 days return",
        },
        {
          icon: { color: "", name: "circle-check-line" },
          text: "300+ Quality checks",
        },
      ],
    },
    businessTag: {
      key: "GS",
      media: {
        alt: "Cars24 Owned Stock",
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/79784e77-9079-4ab7-9fb7-37821913e929Seller%20Type%20-%20small-prime.svg",
      },
    },
    carCategory: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
      alt: "Elite Car",
    },
    carInfoBadges: [
      { stroke: false, text: "50,000 km", variant: "neutral" },
      { stroke: false, text: "Electric", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    carTag: null,
    cta: [
      {
        text: "Free Test Drive",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
      {
        text: "View Details",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.cars24.ae/buy-used" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
    ],
    discountData: {
      color: "#368C61",
      strikeThrough: false,
      bold: true,
      underline: false,
      text: "4000 OFF",
    },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "TOYOTA RAV4 image",
      url: "https://media-ae.cars24.com/hello-ar/uploads/67bd5ebb9c97d751f98256b9/adcca639-76f5-476d-962d-8cd5e04ee4fc/exterior/1.jpg",
    },
    listingPrice: { display: "" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
    subtitle: "VXR·Basic",
    title: "2022 TOYOTA RAV4",
    usp: null,
  },
  {
    assurance: {
      bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
      image: {
        alt: "",
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
      },
      items: [
        { bold: true, color: "#1F2937", text: "ZERO Worry" },
        { bold: false, color: "#6B7280", text: "included" },
      ],
      separatorIcon: { color: "", name: "chevron-right" },
      subItems: [
        {
          icon: { color: "", name: "circle-check-line" },
          text: "30 days return",
        },
        {
          icon: { color: "", name: "circle-check-line" },
          text: "300+ Quality checks",
        },
      ],
    },
    businessTag: {
      key: "GS",
      media: {
        alt: "Cars24 Owned Stock",
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/79784e77-9079-4ab7-9fb7-37821913e929Seller%20Type%20-%20small-prime.svg",
      },
    },
    carCategory: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
      alt: "Elite Car",
    },
    carInfoBadges: [
      { stroke: false, text: "65,879 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
    ],
    carTag: null,
    cta: [
      {
        text: "Free Test Drive",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
      {
        text: "View Details",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.cars24.ae/buy-used" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
    ],
    emiDetails: { displayText: "EMI 2,746/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "NISSAN MURANO image",
      url: "https://media-ae.cars24.com/ae/content/non_sedan_coming_soon.png",
    },
    listingPrice: { display: "113,999" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
    subtitle: "SL",
    title: "2016 NISSAN MURANO",
    usp: null,
  },
  {
    assurance: {
      bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
      image: {
        alt: "",
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
      },
      items: [
        { bold: true, color: "#1F2937", text: "ZERO Worry" },
        { bold: false, color: "#6B7280", text: "included" },
      ],
      separatorIcon: { color: "", name: "chevron-right" },
      subItems: [
        {
          icon: { color: "", name: "circle-check-line" },
          text: "30 days return",
        },
        {
          icon: { color: "", name: "circle-check-line" },
          text: "300+ Quality checks",
        },
      ],
    },
    businessTag: {
      key: "GS",
      media: {
        alt: "Cars24 Owned Stock",
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/79784e77-9079-4ab7-9fb7-37821913e929Seller%20Type%20-%20small-prime.svg",
      },
    },
    carCategory: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
      alt: "Elite Car",
    },
    carInfoBadges: [
      { stroke: false, text: "35,465 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    carTag: null,
    cta: [
      {
        text: "Free Test Drive",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
      {
        text: "View Details",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.cars24.ae/buy-used" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
    ],
    emiDetails: { displayText: "EMI 1,000/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "HONDA ACCORD image",
      url: "https://media-ae.cars24.com/ae/content/sedan_coming_soon.png",
    },
    listingPrice: { display: "65,799" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
    subtitle: ["SPORT", "Semi Loaded"],
    title: "2021 HONDA ACCORD",
    usp: null,
  },
  {
    assurance: {
      bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
      image: {
        alt: "",
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
      },
      items: [
        { bold: true, color: "#1F2937", text: "ZERO Worry" },
        { bold: false, color: "#6B7280", text: "included" },
      ],
      separatorIcon: { color: "", name: "chevron-right" },
      subItems: [
        {
          icon: { color: "", name: "circle-check-line" },
          text: "30 days return",
        },
        {
          icon: { color: "", name: "circle-check-line" },
          text: "300+ Quality checks",
        },
      ],
    },
    businessTag: {
      key: "GS",
      media: {
        alt: "Cars24 Owned Stock",
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/79784e77-9079-4ab7-9fb7-37821913e929Seller%20Type%20-%20small-prime.svg",
      },
    },
    carCategory: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
      alt: "Elite Car",
    },
    carInfoBadges: [
      { stroke: false, text: "19,658 km", variant: "neutral" },
      { stroke: false, text: "Diesel", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    carTag: null,
    cta: [
      {
        text: "Free Test Drive",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
      {
        text: "View Details",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.cars24.ae/buy-used" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
    ],
    emiDetails: { displayText: "EMI 2,925/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "KIA SELTOS image",
      url: "https://media-ae.cars24.com/ae/content/non_sedan_coming_soon.png",
    },
    listingPrice: { display: "192,499" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
    subtitle: "GT LINE·Fully Loaded",
    title: "2022 KIA SELTOS",
    usp: null,
  },
  {
    assurance: {
      bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
      image: {
        alt: "",
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
      },
      items: [
        { bold: true, color: "#1F2937", text: "ZERO Worry" },
        { bold: false, color: "#6B7280", text: "included" },
      ],
      separatorIcon: { color: "", name: "chevron-right" },
      subItems: [
        {
          icon: { color: "", name: "circle-check-line" },
          text: "30 days return",
        },
        {
          icon: { color: "", name: "circle-check-line" },
          text: "300+ Quality checks",
        },
      ],
    },
    businessTag: {
      key: "GS",
      media: {
        alt: "Cars24 Owned Stock",
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/79784e77-9079-4ab7-9fb7-37821913e929Seller%20Type%20-%20small-prime.svg",
      },
    },
    carCategory: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
      alt: "Elite Car",
    },
    carInfoBadges: [
      { stroke: false, text: "55,412 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    carTag: null,
    cta: [
      {
        text: "Free Test Drive",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
      {
        text: "View Details",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.cars24.ae/buy-used" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
    ],
    emiDetails: { displayText: "EMI 821/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "NISSAN KICKS image",
      url: "https://media-ae.cars24.com/hello-ar/uploads/6697e65cf8274f8e4499f4f0/0af6a730-f27d-4a5f-8a2f-ec53a2a51da3/46.jpg",
    },
    listingPrice: { display: "53,999" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
    subtitle: "SV·Semi Loaded",
    title: "2020 NISSAN KICKS",
    usp: null,
  },
  {
    assurance: {
      bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
      image: {
        alt: "",
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
      },
      items: [
        { bold: true, color: "#1F2937", text: "ZERO Worry" },
        { bold: false, color: "#6B7280", text: "included" },
      ],
      separatorIcon: { color: "", name: "chevron-right" },
      subItems: [
        {
          icon: { color: "", name: "circle-check-line" },
          text: "30 days return",
        },
        {
          icon: { color: "", name: "circle-check-line" },
          text: "300+ Quality checks",
        },
      ],
    },
    businessTag: {
      key: "GS",
      media: {
        alt: "Cars24 Owned Stock",
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/79784e77-9079-4ab7-9fb7-37821913e929Seller%20Type%20-%20small-prime.svg",
      },
    },
    carCategory: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
      alt: "Elite Car",
    },
    carInfoBadges: [
      { stroke: false, text: "41,488 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    carTag: null,
    cta: [
      {
        text: "Free Test Drive",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
      {
        text: "View Details",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.cars24.ae/buy-used" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
    ],
    emiDetails: { displayText: "EMI 2,948/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "VOLVO XC60 image",
      url: "https://media-ae.cars24.com/hello-ar/uploads/6480c78f07512444a2fedb6a/4ca492d4-4886-41b9-9c4d-03fe802ac4db/45.jpg",
    },
    listingPrice: { display: "193,999" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
    subtitle: "T5 AWD R DESIGN·Fully Loaded",
    title: "2021 VOLVO XC60",
    usp: null,
  },
  {
    assurance: {
      bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
      image: {
        alt: "",
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
      },
      items: [
        { bold: true, color: "#1F2937", text: "ZERO Worry" },
        { bold: false, color: "#6B7280", text: "included" },
      ],
      separatorIcon: { color: "", name: "chevron-right" },
      subItems: [
        {
          icon: { color: "", name: "circle-check-line" },
          text: "30 days return",
        },
        {
          icon: { color: "", name: "circle-check-line" },
          text: "300+ Quality checks",
        },
      ],
    },
    businessTag: {
      key: "GS",
      media: {
        alt: "Cars24 Owned Stock",
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/79784e77-9079-4ab7-9fb7-37821913e929Seller%20Type%20-%20small-prime.svg",
      },
    },
    carCategory: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
      alt: "Elite Car",
    },
    carInfoBadges: [
      { stroke: false, text: "61,009 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    carTag: null,
    cta: [
      {
        text: "Free Test Drive",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
      {
        text: "View Details",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.cars24.ae/buy-used" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
    ],
    emiDetails: { displayText: "EMI 2,948/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "TOYOTA FORTUNER image",
      url: "https://media-ae.cars24.com/hello-ar/uploads/6658e056f78f643ac974720a/b621a7eb-9dcc-4c59-8156-98e14368efa6/44.jpg",
    },
    listingPrice: { display: "193,999" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
    subtitle: "EXR·Basic",
    title: "2021 TOYOTA FORTUNER",
    usp: null,
  },
  {
    assurance: {
      bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
      image: {
        alt: "",
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
      },
      items: [
        { bold: true, color: "#1F2937", text: "ZERO Worry" },
        { bold: false, color: "#6B7280", text: "included" },
      ],
      separatorIcon: { color: "", name: "chevron-right" },
      subItems: [
        {
          icon: { color: "", name: "circle-check-line" },
          text: "30 days return",
        },
        {
          icon: { color: "", name: "circle-check-line" },
          text: "300+ Quality checks",
        },
      ],
    },
    businessTag: {
      key: "GS",
      media: {
        alt: "Cars24 Owned Stock",
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/79784e77-9079-4ab7-9fb7-37821913e929Seller%20Type%20-%20small-prime.svg",
      },
    },
    carCategory: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
      alt: "Elite Car",
    },
    carInfoBadges: [
      { stroke: false, text: "70,102 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    carTag: null,
    cta: [
      {
        text: "Free Test Drive",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
      {
        text: "View Details",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.cars24.ae/buy-used" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
    ],
    emiDetails: { displayText: "EMI 2,340/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "MERCEDES BENZ C 200 image",
      url: "https://media-ae.cars24.com/hello-ar/uploads/666c86b942f24afd0e99bf04/36fb937d-6ccd-4e7a-b9b1-b58018c8f72a/45.jpg",
    },
    listingPrice: { display: "153,999" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
    subtitle: "AMG·Semi Loaded",
    title: "2021 MERCEDES BENZ C 200",
    usp: null,
  },
  {
    assurance: {
      bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
      image: {
        alt: "",
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
      },
      items: [
        { bold: true, color: "#1F2937", text: "ZERO Worry" },
        { bold: false, color: "#6B7280", text: "included" },
      ],
      separatorIcon: { color: "", name: "chevron-right" },
      subItems: [
        {
          icon: { color: "", name: "circle-check-line" },
          text: "30 days return",
        },
        {
          icon: { color: "", name: "circle-check-line" },
          text: "300+ Quality checks",
        },
      ],
    },
    businessTag: {
      key: "GS",
      media: {
        alt: "Cars24 Owned Stock",
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/79784e77-9079-4ab7-9fb7-37821913e929Seller%20Type%20-%20small-prime.svg",
      },
    },
    carCategory: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
      alt: "Elite Car",
    },
    carInfoBadges: [
      { stroke: false, text: "53,163 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    carTag: null,
    cta: [
      {
        text: "Free Test Drive",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
      {
        text: "View Details",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.cars24.ae/buy-used" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
    ],
    emiDetails: { displayText: "EMI 2,902/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "TOYOTA FORTUNER image",
      url: "https://media-ae.cars24.com/hello-ar/uploads/6668acadc0a3ad1f6da67e31/362dc654-b382-4002-9098-d5c8a337adf4/45.jpg",
    },
    listingPrice: { display: "190,999" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
    subtitle: "EXR·Basic",
    title: "2022 TOYOTA FORTUNER",
    usp: null,
  },
  {
    assurance: {
      bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
      image: {
        alt: "",
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
      },
      items: [
        { bold: true, color: "#1F2937", text: "ZERO Worry" },
        { bold: false, color: "#6B7280", text: "included" },
      ],
      separatorIcon: { color: "", name: "chevron-right" },
      subItems: [
        {
          icon: { color: "", name: "circle-check-line" },
          text: "30 days return",
        },
        {
          icon: { color: "", name: "circle-check-line" },
          text: "300+ Quality checks",
        },
      ],
    },
    businessTag: {
      key: "GS",
      media: {
        alt: "Cars24 Owned Stock",
        url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/79784e77-9079-4ab7-9fb7-37821913e929Seller%20Type%20-%20small-prime.svg",
      },
    },
    carCategory: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
      alt: "Elite Car",
    },
    carInfoBadges: [
      { stroke: false, text: "22,407 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    carTag: null,
    cta: [
      {
        text: "Free Test Drive",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
      {
        text: "View Details",
        size: "medium",
        variant: "primary",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.cars24.ae/buy-used" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
    ],
    discountData: {
      color: "#368C61",
      strikeThrough: false,
      bold: true,
      underline: false,
      text: "3000 OFF",
    },
    emiDetails: { displayText: "EMI 669/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "GEELY EMGRAND image",
      url: "https://media-ae.cars24.com/hello-ar/uploads/667314296214e788176e55b2/55e62e8b-2ab7-4000-b358-a2cddedebf00/46.jpg",
    },
    listingPrice: { display: "43,999" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
      alt: "",
    },
    subtitle: "GS·Basic",
    title: "2024 GEELY EMGRAND",
    usp: null,
  },
];

const mapUAEBEDataToProps = (
  item: (typeof uaeBEMockData)[number],
): CarCardV4Props => ({
  ...item,
  emiDetails: item.emiDetails
    ? {
        ...item.emiDetails,
        icon: "currency-dirham-money-outline",
        subText: "for 5 yrs, 0 downpay",
      }
    : undefined,
  listingPrice: {
    price: { displayText: item.listingPrice.display },
    icon: "currency-dirham-money-outline",
  },
  carTag: item.carTag ?? undefined,
  usp: item.usp ?? undefined,
  discountData: (item as unknown as Record<string, unknown>).discountData
    ? {
        items: [
          (item as unknown as Record<string, unknown>)
            .discountData as CarCardV4Props["discountData"] extends {
            items: (infer U)[];
          }
            ? U
            : never,
        ],
      }
    : undefined,
});

const uaeCarCards: CarCardV4Props[] = uaeBEMockData.map(mapUAEBEDataToProps);

// ─── UAE BE Mock Data Stories ───────────────────────────────────────────────

const UAEBEMockGridStory = () => {
  const [wishlistState, setWishlistState] = useState<Record<number, boolean>>(
    {},
  );
  return (
    <div style={{ padding: "20px", background: "#F3F4F6" }}>
      <h2 style={{ marginBottom: "16px", fontFamily: "sans-serif" }}>
        UAE BE Mock Data - Small Cards
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(164px, 1fr))",
          gap: "12px",
          marginBottom: "40px",
        }}
      >
        {uaeCarCards.map((card, i) => (
          <CarCardV4
            key={`small-${i}`}
            {...card}
            cardSize="small"
            isWishlisted={wishlistState[i] ?? card.isWishlisted}
            onWishlistClick={() =>
              setWishlistState((prev) => ({
                ...prev,
                [i]: !(prev[i] ?? card.isWishlisted),
              }))
            }
            onCardClick={() => console.log("Card clicked:", card.title)}
            onCtaClick={(cta) =>
              console.log("CTA clicked:", cta.text, card.title)
            }
            onAssuranceClick={() =>
              console.log("Assurance clicked:", card.title)
            }
          />
        ))}
      </div>

      <h2 style={{ marginBottom: "16px", fontFamily: "sans-serif" }}>
        UAE BE Mock Data - Medium Cards
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(245px, 1fr))",
          gap: "12px",
          marginBottom: "40px",
        }}
      >
        {uaeCarCards.map((card, i) => (
          <CarCardV4
            key={`medium-${i}`}
            {...card}
            cardSize="medium"
            isWishlisted={wishlistState[100 + i] ?? card.isWishlisted}
            onWishlistClick={() =>
              setWishlistState((prev) => ({
                ...prev,
                [100 + i]: !(prev[100 + i] ?? card.isWishlisted),
              }))
            }
            onCardClick={() => console.log("Card clicked:", card.title)}
            onCtaClick={(cta) =>
              console.log("CTA clicked:", cta.text, card.title)
            }
            onAssuranceClick={() =>
              console.log("Assurance clicked:", card.title)
            }
          />
        ))}
      </div>

      <h2 style={{ marginBottom: "16px", fontFamily: "sans-serif" }}>
        UAE BE Mock Data - Large Cards
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(302px, 1fr))",
          gap: "12px",
        }}
      >
        {uaeCarCards.map((card, i) => (
          <CarCardV4
            key={`large-${i}`}
            {...card}
            cardSize="large"
            isWishlisted={wishlistState[200 + i] ?? card.isWishlisted}
            onWishlistClick={() =>
              setWishlistState((prev) => ({
                ...prev,
                [200 + i]: !(prev[200 + i] ?? card.isWishlisted),
              }))
            }
            onCardClick={() => console.log("Card clicked:", card.title)}
            onCtaClick={(cta) =>
              console.log("CTA clicked:", cta.text, card.title)
            }
            onAssuranceClick={() =>
              console.log("Assurance clicked:", card.title)
            }
          />
        ))}
      </div>
    </div>
  );
};

export const UAEBEMockGrid: Story = {
  args: uaeCarCards[0],
  render: () => <UAEBEMockGridStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Grid of car cards using raw UAE backend mock data (10 cards). Tests assurance, EMI, discount badges, CTAs, location, and business tags.",
      },
    },
  },
};

const UAEBEMockListStory = () => {
  const [wishlistState, setWishlistState] = useState<Record<number, boolean>>(
    {},
  );
  return (
    <div style={{ padding: "20px", background: "#F3F4F6", maxWidth: "500px" }}>
      <h2 style={{ marginBottom: "16px", fontFamily: "sans-serif" }}>
        UAE BE Mock Data - List Layout
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {uaeCarCards.map((card, i) => (
          <CarCardV4
            key={i}
            {...card}
            layout="list"
            isWishlisted={wishlistState[i] ?? card.isWishlisted}
            onWishlistClick={() =>
              setWishlistState((prev) => ({
                ...prev,
                [i]: !(prev[i] ?? card.isWishlisted),
              }))
            }
            onCardClick={() => console.log("Card clicked:", card.title)}
            onCtaClick={(cta) =>
              console.log("CTA clicked:", cta.text, card.title)
            }
          />
        ))}
      </div>
    </div>
  );
};

export const UAEBEMockList: Story = {
  args: uaeCarCards[0],
  render: () => <UAEBEMockListStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story: "List layout view using raw UAE backend mock data (10 cards).",
      },
    },
  },
};

// ===============================
// PRICING COMBINATIONS STORY
// ===============================

const PRICING_SCENARIOS = {
  onlyPrice: {
    label: "1. Only Price",
    props: {
      listingPrice: { price: { displayText: "$18,990" } },
      emiDetails: undefined,
      isEMIPrimary: false,
      discountData: undefined,
    },
  },
  onlyEmi: {
    label: "2. Only EMI",
    props: {
      listingPrice: { price: { displayText: "" } },
      emiDetails: {
        displayText: "$104",
        frequency: "/week",
        subText: "for 5 yrs, 0 downpay",
      },
      isEMIPrimary: true,
      discountData: undefined,
    },
  },
  priceAndEmiSecondary: {
    label: "3. Price + EMI (secondary)",
    props: {
      listingPrice: { price: { displayText: "$18,990" } },
      emiDetails: {
        displayText: "$104",
        frequency: "/week",
        subText: "for 5 yrs, 0 downpay",
      },
      isEMIPrimary: false,
      discountData: undefined,
    },
  },
  priceAndEmiPrimary: {
    label: "4. Price + EMI (primary)",
    props: {
      listingPrice: { price: { displayText: "$18,990" } },
      emiDetails: {
        displayText: "$104",
        frequency: "/week",
        subText: "for 5 yrs, 0 downpay",
      },
      isEMIPrimary: true,
      discountData: undefined,
    },
  },
  priceAndStrikethrough: {
    label: "5. Price + Strikethrough",
    props: {
      listingPrice: {
        price: { displayText: "$18,990" },
        strikeThrough: { displayText: "$23,199" },
      },
      emiDetails: undefined,
      isEMIPrimary: false,
      discountData: undefined,
    },
  },
  priceEmiAndDiscount: {
    label: "6. Price + EMI + Discount",
    props: {
      listingPrice: {
        price: { displayText: "$18,990" },
        strikeThrough: { displayText: "$23,199" },
      },
      emiDetails: {
        displayText: "$104",
        frequency: "/week",
        subText: "for 5 yrs, 0 downpay",
      },
      isEMIPrimary: true,
      discountData: {
        items: [{ color: "#368C61", text: "Save $4,209", bold: true }],
      },
    },
  },
  noPricing: {
    label: "7. No Pricing",
    props: {
      listingPrice: { price: { displayText: "" } },
      emiDetails: undefined,
      isEMIPrimary: false,
      discountData: undefined,
    },
  },
} as const;

type PricingScenarioKey = keyof typeof PRICING_SCENARIOS;

const PricingCombinationsWithSelect = () => {
  const [scenario, setScenario] = useState<PricingScenarioKey>("onlyPrice");
  const scenarioData = PRICING_SCENARIOS[scenario];

  const baseProps: CarCardV4Props = {
    ...sampleCarData,
    ...scenarioData.props,
  };

  const variants = [
    {
      label: "Small Card",
      props: { cardSize: "small" as const, layout: "card" as const },
    },
    {
      label: "Medium Card",
      props: { cardSize: "medium" as const, layout: "card" as const },
    },
    {
      label: "Large Card",
      props: { cardSize: "large" as const, layout: "card" as const },
    },
    { label: "List Layout", props: { layout: "list" as const } },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", padding: 24 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a" }}>
            Pricing Combinations
          </h2>
          <div style={{ marginTop: 12 }}>
            <label
              htmlFor="pricing-scenario"
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: "#334155",
                marginRight: 8,
              }}
            >
              Scenario:
            </label>
            <select
              id="pricing-scenario"
              value={scenario}
              onChange={(e) =>
                setScenario(e.target.value as PricingScenarioKey)
              }
              style={{
                padding: "6px 12px",
                borderRadius: 6,
                border: "1px solid #cbd5e1",
                fontSize: 14,
              }}
            >
              {(Object.keys(PRICING_SCENARIOS) as PricingScenarioKey[]).map(
                (key) => (
                  <option key={key} value={key}>
                    {PRICING_SCENARIOS[key].label}
                  </option>
                ),
              )}
            </select>
          </div>
          <pre
            style={{
              marginTop: 12,
              padding: 12,
              background: "#f1f5f9",
              borderRadius: 6,
              fontSize: 12,
              overflow: "auto",
            }}
          >
            {JSON.stringify(scenarioData.props, null, 2)}
          </pre>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 24,
            alignItems: "start",
          }}
        >
          {variants.map((variant) => (
            <div
              key={variant.label}
              style={{ display: "flex", flexDirection: "column", gap: 8 }}
            >
              <h3 style={{ fontSize: 14, fontWeight: 600, color: "#475569" }}>
                {variant.label}
              </h3>
              <CarCardV4
                {...baseProps}
                {...variant.props}
                onCardClick={() => console.log("Card clicked")}
                onWishlistClick={() => console.log("Wishlist clicked")}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const PricingCombinations: Story = {
  args: sampleCarData,
  render: () => <PricingCombinationsWithSelect />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "All 7 pricing combinations across all 4 card variants (small, medium, large, list). Use the dropdown to switch scenarios.",
      },
    },
  },
};

// ===============================
// MIXED PRICING GRID STORY
// ===============================

const mixedPricingCards: Array<{
  label: string;
  props: Partial<CarCardV4Props>;
}> = [
  {
    label: "Full (Price + EMI + Strikethrough + Discount)",
    props: {
      listingPrice: {
        price: { displayText: "193,999" },
        strikeThrough: { displayText: "210,000" },
        icon: "currency-dollar",
      },
      emiDetails: {
        displayText: "104",
        frequency: "/week",
        icon: "currency-dollar",
        subText: "for 5 yrs, 0 downpay",
      },
      isEMIPrimary: true,
      discountData: {
        items: [{ color: "#368C61", text: "Save 16,001", bold: true }],
      },
    },
  },
  {
    label: "Only Price",
    props: {
      listingPrice: {
        price: { displayText: "113,999" },
        icon: "currency-dollar",
      },
      emiDetails: undefined,
      isEMIPrimary: false,
      discountData: undefined,
    },
  },
  {
    label: "Price + EMI (primary)",
    props: {
      listingPrice: {
        price: { displayText: "65,799" },
        icon: "currency-dollar",
      },
      emiDetails: {
        displayText: "87",
        frequency: "/week",
        icon: "currency-dollar",
        subText: "for 5 yrs, 0 downpay",
      },
      isEMIPrimary: true,
      discountData: undefined,
    },
  },
  {
    label: "Price + Strikethrough",
    props: {
      listingPrice: {
        price: { displayText: "192,499" },
        strikeThrough: { displayText: "205,000" },
        icon: "currency-dollar",
      },
      emiDetails: undefined,
      isEMIPrimary: false,
      discountData: undefined,
    },
  },
  {
    label: "No Pricing",
    props: {
      listingPrice: { price: { displayText: "" } },
      emiDetails: undefined,
      isEMIPrimary: false,
      discountData: undefined,
    },
  },
];

export const MixedPricingGrid: Story = {
  args: sampleCarData,
  render: () => (
    <div style={{ minHeight: "100vh", background: "#f8fafc", padding: 24 }}>
      <div style={{ maxWidth: 1600, margin: "0 auto" }}>
        <h2
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: "#0f172a",
            marginBottom: 8,
          }}
        >
          Mixed Pricing Grid — Large Cards
        </h2>
        <p style={{ fontSize: 14, color: "#64748b", marginBottom: 24 }}>
          Each card has a different pricing combination. Check if all cards
          maintain the same height.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
            gap: 16,
            alignItems: "start",
          }}
        >
          {mixedPricingCards.map((card, i) => (
            <div
              key={i}
              style={{ display: "flex", flexDirection: "column", gap: 6 }}
            >
              <span style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8" }}>
                {card.label}
              </span>
              <CarCardV4
                {...sampleCarData}
                {...card.props}
                cardSize="large"
                layout="card"
                onCardClick={() => console.log("Card clicked:", card.label)}
                onWishlistClick={() => console.log("Wishlist:", card.label)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Grid of 5 large cards with mixed pricing combinations to verify consistent card heights. Uses `align-items: start` so height differences are visible.",
      },
    },
  },
};

// ===============================
// MIXED PRICING LIST LAYOUT STORY
// ===============================

export const MixedPricingList: Story = {
  args: sampleListCarData,
  render: () => (
    <div style={{ minHeight: "100vh", background: "#f8fafc", padding: 24 }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <h2
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: "#0f172a",
            marginBottom: 8,
          }}
        >
          Mixed Pricing List — List Layout
        </h2>
        <p style={{ fontSize: 14, color: "#64748b", marginBottom: 24 }}>
          Each card has a different pricing combination in list layout. Check if
          all cards render correctly.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {mixedPricingCards.map((card, i) => (
            <div
              key={i}
              style={{ display: "flex", flexDirection: "column", gap: 6 }}
            >
              <span style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8" }}>
                {card.label}
              </span>
              <CarCardV4
                {...sampleListCarData}
                {...card.props}
                layout="list"
                onCardClick={() => console.log("Card clicked:", card.label)}
                onWishlistClick={() => console.log("Wishlist:", card.label)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "List of 5 cards in list layout with mixed pricing combinations to verify consistent rendering across different pricing scenarios.",
      },
    },
  },
};

// UAE Large Card — real BE data (Honda Accord)
const uaeLargeCardData: CarCardV4Props = {
  title: "2021 HONDA ACCORD",
  subtitle: ["SPORT", "Semi Loaded"],
  cardSize: "large",
  listingPrice: {
    icon: "currency-dirham-money-outline",
    price: {
      displayText: "65,799",
    },
  },
  listingImage: {
    url: "https://media-ae.cars24.com/ae/content/sedan_coming_soon.png",
    alt: "HONDA ACCORD image",
  },
  carCategory: {
    url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
    alt: "Elite Car",
  },
  carInfoBadges: [
    { stroke: false, text: "35,465 km", variant: "neutral" },
    { stroke: false, text: "GCC", variant: "neutral" },
    { stroke: false, text: "Manufacturer warranty", variant: "neutral" },
  ],
  emiDetails: {
    icon: "currency-dirham-money-outline",
    displayText: "1,000/mo",
    subText: "for 5yrs, 0% downpay",
  },
  isEMIPrimary: false,
  location: {
    icon: { name: "map-pin-line", color: "#90A1B9" },
    hubName: "Jebel Ali, Dubai",
  },
  discountData: {
    items: [
      {
        color: "#008236",
        text: "13,788 off",
        bgColor: ["#f0fdf4", "rgba(240,253,244,0)"],
      },
    ],
  },
  isWishlisted: false,
  faded: false,
};

const UAELargeCardStory = () => {
  const [wishlisted, setWishlisted] = useState(false);
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">UAE Large Card</h2>
        <CarCardV4
          {...uaeLargeCardData}
          isWishlisted={wishlisted}
          onWishlistClick={() => setWishlisted((p) => !p)}
          onCardClick={() => console.log("card clicked")}
          onEmiClick={() => console.log("emi clicked")}
        />
      </div>
    </div>
  );
};

export const UAELargeCard: Story = {
  args: uaeLargeCardData,
  render: () => <UAELargeCardStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "UAE Large card with real BE data — Honda Accord, EMI as secondary, Elite category, Jebel Ali location.",
      },
    },
  },
};

// AU Large Card — real BE data (Toyota Vellfire, Classifieds/Dealer listing)
const auLargeCardData: CarCardV4Props = {
  title: "2015 Toyota Vellfire",
  subtitle: ["Vellfire"],
  cardSize: "large",
  listingPrice: {
    icon: "currency-dollar-money-outline",
    price: {
      displayText: "55,990",
    },
  },
  listingImage: {
    url: "https://media.cars24.com/au/stage/dealer/CDLR-11459a167270/car/3414105586360832/car-images/43c46cf51091e9646c95d890dbce61041b190e3e_1761737168286.jpg",
    alt: "Toyota Vellfire image",
  },
  carouselImages: [
    {
      alt: "Toyota Vellfire image",
      url: "https://media.cars24.com/au/stage/dealer/CDLR-11459a167270/car/3414105586360832/car-images/43c46cf51091e9646c95d890dbce61041b190e3e_1761737168286.jpg",
    },
    {
      alt: "Toyota Vellfire image",
      url: "https://media.cars24.com/au/stage/dealer/CDLR-11459a167270/car/3414105586360832/car-images/2e51938471e62d8dc076fd4696bc3b2ad7854605_1761737169056.jpg",
    },
    {
      alt: "Toyota Vellfire image",
      url: "https://media.cars24.com/au/stage/dealer/CDLR-11459a167270/car/3414105586360832/car-images/c8c33c7f38031db2ad76ba00ae94b49370262d83_1761737169903.jpg",
    },
    {
      alt: "Toyota Vellfire image",
      url: "https://media.cars24.com/au/stage/dealer/CDLR-11459a167270/car/3414105586360832/car-images/9b212aa6393e229bd52d258513012778de2037b9_1761737170708.jpg",
    },
    {
      alt: "Toyota Vellfire image",
      url: "https://media.cars24.com/au/stage/dealer/CDLR-11459a167270/car/3414105586360832/car-images/99befa4aaa650e2dc944a5b7348719523c97f1a1_1761737170025.jpg",
    },
  ],
  carInfoBadges: [
    { stroke: false, text: "60,522 km", variant: "neutral" },
    { stroke: false, text: "Unknown", variant: "neutral" },
    { stroke: false, text: "Unknown", variant: "neutral" },
  ],
  carTag: {
    displayText: "Verified Dealer",
    variant: "success",
    icon: "sparkle-filled",
  },
  businessTag: {
    key: "GS",
    bgColor: ["#FFFFFF", "#F0FDF4"],
    media: {
      alt: "Dealer Listing",
      url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/5310e3a7-505d-414f-8d39-ccb4e81d4175dealer-listing.svg",
    },
  },
  emiDetails: {
    icon: "currency-dollar-money-outline",
    displayText: "240",
    frequency: "/week",
  },
  isEMIPrimary: true,
  location: {
    icon: { name: "map-pin-line", color: "#90A1B9" },
    text: "Ringwood",
  },
  isWishlisted: false,
  faded: false,
};

const AULargeCardStory = () => {
  const [wishlisted, setWishlisted] = useState(false);
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          AU Large Card — Classifieds Dealer (Toyota Vellfire)
        </h2>
        <CarCardV4
          {...auLargeCardData}
          isWishlisted={wishlisted}
          onWishlistClick={() => setWishlisted((p) => !p)}
          onCardClick={() => console.log("card clicked")}
          onEmiClick={() => console.log("emi clicked")}
        />
      </div>
    </div>
  );
};

export const AULargeCard: Story = {
  args: auLargeCardData,
  render: () => <AULargeCardStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "AU Large card with real BE data — 2015 Toyota Vellfire, Classifieds dealer listing from Ringwood/Melbourne. EMI as primary ($240/week), Verified Dealer tag, GS business tag. Note: BE data has discrepancies — fuelType, transmissionType and driveType are all 'Unknown' despite dealerComment describing Hybrid 4WD Automatic.",
      },
    },
  },
};

// AU Large Card 2 — real BE data (Renault Koleos, Cars24 Select listing)
const auLargeCardData2: CarCardV4Props = {
  title: "2023 Renault Koleos",
  subtitle: ["Zen (4x2)"],
  cardSize: "large",
  listingPrice: {
    icon: "currency-dollar-money-outline",
    price: {
      displayText: "22,300",
    },
    strikeThrough: {
      displayText: "22,490",
    },
  },
  listingImage: {
    url: "https://media.cars24.com/hello-ar/dev/uploads/6865b559c877bf9a34e3acae/886ba000-d7e4-450a-87d9-034c0c358ddb/slot/Right-Front-Diagonal--45--Degree--View--13-.jpg",
    alt: "Renault Koleos image",
  },
  carouselImages: [
    {
      alt: "Renault Koleos image",
      url: "https://media.cars24.com/hello-ar/dev/uploads/c61c97aa-e862-4682-a387-b5f9280838d4/0b26224e-cf44-484e-9c36-54171ce0a2ac/32.jpg",
    },
    {
      alt: "Renault Koleos image",
      url: "https://media.cars24.com/hello-ar/dev/uploads/c61c97aa-e862-4682-a387-b5f9280838d4/d1cbb948-f787-41dd-928a-91e221514244/slot/camera-Dashboard-View.jpg",
    },
    {
      alt: "Renault Koleos image",
      url: "https://media.cars24.com/hello-ar/dev/uploads/c61c97aa-e862-4682-a387-b5f9280838d4/0b26224e-cf44-484e-9c36-54171ce0a2ac/55.jpg",
    },
    {
      alt: "Renault Koleos image",
      url: "https://media.cars24.com/hello-ar/dev/uploads/c61c97aa-e862-4682-a387-b5f9280838d4/0b26224e-cf44-484e-9c36-54171ce0a2ac/2.jpg",
    },
  ],
  carInfoBadges: [
    { stroke: false, text: "39,996 km", variant: "neutral" },
    { stroke: false, text: "Petrol", variant: "neutral" },
    { stroke: false, text: "Automatic", variant: "neutral" },
    {
      text: "Video Tour",
      variant: "neutral",
      stroke: false,
      redirection: {
        action: "DEEP_LINK",
        data: {
          url: "undefined&appointmentId=18190328441728",
        },
      },
    },
  ],
  carTag: {
    displayText: "View count",
    variant: "success",
    icon: "sparkle-filled",
  },
  businessTag: {
    key: "GS",
    bgColor: ["#FFFFFF", "#ECF3FF"],
    media: {
      alt: "Cars24 Select",
      url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/8497e135-000c-42ab-9e31-4c8e8d011767car-listing-category.svg",
    },
  },
  emiDetails: {
    icon: "currency-dollar-money-outline",
    displayText: "100",
    frequency: "/week",
  },
  isEMIPrimary: true,
  location: {
    icon: { name: "map-pin-line", color: "#90A1B9" },
    text: "Morningside",
  },
  isWishlisted: false,
  faded: false,
};

const AULargeCardStory2 = () => {
  const [wishlisted, setWishlisted] = useState(false);
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          AU Large Card — Cars24 Select (Renault Koleos)
        </h2>
        <CarCardV4
          {...auLargeCardData2}
          isWishlisted={wishlisted}
          onWishlistClick={() => setWishlisted((p) => !p)}
          onCardClick={() => console.log("card clicked")}
          onEmiClick={() => console.log("emi clicked")}
        />
      </div>
    </div>
  );
};

export const AULargeCard2: Story = {
  args: auLargeCardData2,
  render: () => <AULargeCardStory2 />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "AU Large card with real BE data — 2023 Renault Koleos Zen (4x2), Cars24 Select listing from Morningside/Brisbane. EMI as primary ($100/week), View count tag, GS business tag, Video Tour badge, strike-through pricing ($22,490 → $22,300).",
      },
    },
  },
};

// UAE Large Card — real BE data (Mitsubishi Pajero, Coming Soon)
const uaeLargeCardPajeroData: CarCardV4Props = {
  title: "2020 MITSUBISHI PAJERO",
  subtitle: ["SIGNATURE EDITION", "Fully Loaded"],
  cardSize: "large",
  listingPrice: {
    icon: "currency-dirham-money-outline",
    price: {
      displayText: "109,999",
    },
  },
  listingImage: {
    url: "https://media-ae.cars24.com/hello-ar/uploads/665650aac4146cdfbe251e3a/75dfd095-9610-4f9e-bed0-7a94ef740a8d/45.jpg",
    alt: "MITSUBISHI PAJERO image",
  },
  carCategory: {
    url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
    alt: "Elite Car",
  },
  carInfoBadges: [
    { stroke: false, text: "47,378 km", variant: "neutral" },
    { stroke: false, text: "GCC", variant: "neutral" },
    { stroke: false, text: "Manufacturer warranty", variant: "neutral" },
  ],
  carTag: {
    displayText: "COMING SOON",
    variant: "warning",
  },
  emiDetails: {
    icon: "currency-dirham-money-outline",
    displayText: "1,672",
    frequency: "/mo*",
    subText: "for 5yrs, 0% downpay",
  },
  isEMIPrimary: false,
  location: {
    icon: { name: "map-pin-line", color: "#90A1B9" },
    hubName: "Jebel Ali, Dubai",
  },
  isWishlisted: false,
  faded: false,
};

const UAELargeCardPajeroStory = () => {
  const [wishlisted, setWishlisted] = useState(false);
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          UAE Large Card — Mitsubishi Pajero (Coming Soon)
        </h2>
        <CarCardV4
          {...uaeLargeCardPajeroData}
          isWishlisted={wishlisted}
          onWishlistClick={() => setWishlisted((p) => !p)}
          onCardClick={() => console.log("card clicked")}
          onEmiClick={() => console.log("emi clicked")}
        />
      </div>
    </div>
  );
};

export const UAELargeCardPajero: Story = {
  args: uaeLargeCardPajeroData,
  render: () => <UAELargeCardPajeroStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "UAE Large card with real BE data — 2020 Mitsubishi Pajero Signature Edition, Coming Soon tag, EMI as secondary (1,672/mo*), Elite category, Jebel Ali location, Fully Loaded options.",
      },
    },
  },
};

// AU Large Card — Volkswagen Golf (New Stock, Cars24 Select)
const auLargeCardGolfData: CarCardV4Props = {
  title: "2014 Volkswagen Golf",
  subtitle: ["90 Tsi Comfortline"],
  cardSize: "large",
  listingPrice: {
    icon: "currency-dollar-money-outline",
    price: {
      displayText: "94,885",
    },
    strikeThrough: {
      displayText: "101,000",
    },
  },
  listingImage: {
    url: "https://media.cars24.com/au/stage/dealer/CDLR-11459a167270/car/3414105586360832/car-images/43c46cf51091e9646c95d890dbce61041b190e3e_1761737168286.jpg",
    alt: "Volkswagen Golf image",
  },
  carouselImages: [
    {
      alt: "Volkswagen Golf image",
      url: "https://media.cars24.com/au/stage/dealer/CDLR-11459a167270/car/3414105586360832/car-images/43c46cf51091e9646c95d890dbce61041b190e3e_1761737168286.jpg",
    },
    {
      alt: "Volkswagen Golf image",
      url: "https://media.cars24.com/au/stage/dealer/CDLR-11459a167270/car/3414105586360832/car-images/2e51938471e62d8dc076fd4696bc3b2ad7854605_1761737169056.jpg",
    },
    {
      alt: "Volkswagen Golf image",
      url: "https://media.cars24.com/au/stage/dealer/CDLR-11459a167270/car/3414105586360832/car-images/c8c33c7f38031db2ad76ba00ae94b49370262d83_1761737169903.jpg",
    },
    {
      alt: "Volkswagen Golf image",
      url: "https://media.cars24.com/au/stage/dealer/CDLR-11459a167270/car/3414105586360832/car-images/9b212aa6393e229bd52d258513012778de2037b9_1761737170708.jpg",
    },
    {
      alt: "Volkswagen Golf image",
      url: "https://media.cars24.com/au/stage/dealer/CDLR-11459a167270/car/3414105586360832/car-images/99befa4aaa650e2dc944a5b7348719523c97f1a1_1761737170025.jpg",
    },
  ],
  carInfoBadges: [
    { stroke: false, text: "90k Km", variant: "neutral" },
    { stroke: false, text: "Automatic", variant: "neutral" },
    { stroke: false, text: "Patrol", variant: "neutral" },
    {
      text: "Video Tour",
      variant: "neutral",
      stroke: true,
      redirection: {
        action: "DEEP_LINK",
        data: {
          url: "undefined&appointmentId=video-tour",
        },
      },
    },
  ],
  carTag: {
    displayText: "New Stock",
    variant: "success",
  },
  businessTag: {
    key: "GS",
    bgColor: ["#FFFFFF", "#ECF3FF"],
    media: {
      alt: "Cars24 Select",
      url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/8497e135-000c-42ab-9e31-4c8e8d011767car-listing-category.svg",
    },
  },
  emiDetails: {
    icon: "currency-dollar-money-outline",
    displayText: "896",
    frequency: "/week",
  },
  isEMIPrimary: true,
  location: {
    icon: { name: "map-pin-line", color: "#90A1B9" },
    text: "Melbourne",
    distance: "4 kms away",
  },
  isWishlisted: false,
  faded: false,
};

const AULargeCardGolfStory = () => {
  const [wishlisted, setWishlisted] = useState(false);
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          AU Large Card — Volkswagen Golf (New Stock, Cars24 Select)
        </h2>
        <CarCardV4
          {...auLargeCardGolfData}
          isWishlisted={wishlisted}
          onWishlistClick={() => setWishlisted((p) => !p)}
          onCardClick={() => console.log("card clicked")}
          onEmiClick={() => console.log("emi clicked")}
        />
      </div>
    </div>
  );
};

export const AULargeCardGolf: Story = {
  args: auLargeCardGolfData,
  render: () => <AULargeCardGolfStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "AU Large card — 2014 Volkswagen Golf 90 Tsi Comfortline, New Stock tag, EMI as primary ($896/week), strike-through pricing ($94,885 → $101,000), Cars24 Select business tag, Melbourne location with distance, Video Tour badge with stroke, 5-image carousel.",
      },
    },
  },
};

// UAE Large Card — real BE data (Volvo XC60, Coming Soon, Cars24 Luxe)
const uaeLargeCardVolvoData: CarCardV4Props = {
  title: "2021 VOLVO XC60",
  subtitle: ["T5 AWD R DESIGN", "Fully Loaded"],
  cardSize: "large",
  listingPrice: {
    icon: "currency-dirham-money-outline",
    price: {
      displayText: "193,999",
    },
  },
  listingImage: {
    url: "https://media-ae.cars24.com/hello-ar/uploads/6480c78f07512444a2fedb6a/4ca492d4-4886-41b9-9c4d-03fe802ac4db/45.jpg",
    alt: "VOLVO XC60 image",
  },
  carCategory: {
    url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
    alt: "Luxury Car",
  },
  carInfoBadges: [
    { stroke: false, text: "41,488 km", variant: "neutral" },
    { stroke: false, text: "GCC", variant: "neutral" },
    { stroke: false, text: "Panoramic Roof", variant: "neutral" },
  ],
  carTag: {
    displayText: "COMING SOON",
    variant: "success",
    icon: "sparkle-filled",
  },
  businessTag: {
    key: "GS",
    bgColor: ["#FFFFFF", "#FEFAF1"],
    media: {
      alt: "Cars24 Luxe",
      url: "https://static-cdn.cars24.com/qa/cms/2026/02/06/8d046d6b-00e3-40e6-8f9e-b9e49e090f01Seller%20Type%20-%20small-luxe.svg",
    },
  },
  emiDetails: {
    icon: "currency-dirham-money-outline",
    displayText: "2,948",
    frequency: "/mo*",
    subText: "for 5yrs, 0% downpay",
  },
  isEMIPrimary: false,
  location: {
    icon: { name: "map-filled", color: "#90A1B9" },
    hubName: "Jebel Ali, Dubai",
  },
  isWishlisted: false,
  faded: false,
};

const UAELargeCardVolvoStory = () => {
  const [wishlisted, setWishlisted] = useState(false);
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          UAE Large Card — Volvo XC60 (Coming Soon, Cars24 Luxe)
        </h2>
        <CarCardV4
          {...uaeLargeCardVolvoData}
          isWishlisted={wishlisted}
          onWishlistClick={() => setWishlisted((p) => !p)}
          onCardClick={() => console.log("card clicked")}
          onEmiClick={() => console.log("emi clicked")}
        />
      </div>
    </div>
  );
};

export const UAELargeCardVolvo: Story = {
  args: uaeLargeCardVolvoData,
  render: () => <UAELargeCardVolvoStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "UAE Large card with real BE data — 2021 Volvo XC60 T5 AWD R Design, Coming Soon tag with sparkle icon, Cars24 Luxe business tag, EMI as secondary (2,948/mo*), Elite category, Panoramic Roof badge, Jebel Ali location, Fully Loaded options.",
      },
    },
  },
};

// AU Small Card — reuses Volkswagen Golf data at small size
const auSmallCardGolfData: CarCardV4Props = {
  ...auLargeCardGolfData,
  cardSize: "small",
};

const AUSmallCardGolfStory = () => {
  const [wishlisted, setWishlisted] = useState(false);
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          AU Small Card — Volkswagen Golf
        </h2>
        <CarCardV4
          {...auSmallCardGolfData}
          isWishlisted={wishlisted}
          onWishlistClick={() => setWishlisted((p) => !p)}
          onCardClick={() => console.log("card clicked")}
          onEmiClick={() => console.log("emi clicked")}
        />
      </div>
    </div>
  );
};

export const AUSmallCardGolf: Story = {
  args: auSmallCardGolfData,
  render: () => <AUSmallCardGolfStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "AU Small card — same Volkswagen Golf config as the large card but rendered at small size.",
      },
    },
  },
};

// UAE Small Card — reuses Volvo XC60 data at small size
const uaeSmallCardVolvoData: CarCardV4Props = {
  ...uaeLargeCardVolvoData,
  cardSize: "small",
};

const UAESmallCardVolvoStory = () => {
  const [wishlisted, setWishlisted] = useState(false);
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          UAE Small Card — Volvo XC60
        </h2>
        <CarCardV4
          {...uaeSmallCardVolvoData}
          isWishlisted={wishlisted}
          onWishlistClick={() => setWishlisted((p) => !p)}
          onCardClick={() => console.log("card clicked")}
          onEmiClick={() => console.log("emi clicked")}
        />
      </div>
    </div>
  );
};

export const UAESmallCardVolvo: Story = {
  args: uaeSmallCardVolvoData,
  render: () => <UAESmallCardVolvoStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "UAE Small card — same Volvo XC60 config as the large card but rendered at small size.",
      },
    },
  },
};
