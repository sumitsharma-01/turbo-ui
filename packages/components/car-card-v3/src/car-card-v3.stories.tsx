import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import CarCardV3 from "./index";
import type { CarCardV3Props, CTAButton, DiscountTextItem } from "./types";

const meta = {
  title: "Components/CarCardV3",
  component: CarCardV3,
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
} satisfies Meta<typeof CarCardV3>;

export default meta;
type Story = StoryObj<typeof meta>;

// Sample data matching the new generic structure
const sampleCarData: CarCardV3Props = {
  title: "2019 Tata Nexon",
  subtitle: "XMA ZXi Plus",
  listingPrice: {
    display: "₹4.31 lakh",
  },
  listingImage: {
    url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
    alt: "Tata Nexon car image",
  },
  businessTag: {
    key: "GS",
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
      alt: "Cars24 Owned Stock",
    },
  },
  carCategory: {
    url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
    alt: "Elite Car",
  },
  usp: {
    text: "Top Model",
    color: "#368C61",
    icon: { name: "steering-wheel-car", color: "#368C61" },
    bgColor: ["#FFF 0%", "#F0FDF4 100%"],
  },
  assurance: {
    bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
    image: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
      alt: "",
    },
    separatorIcon: { name: "chevron-right", color: "" },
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
  platformImage: {
    url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
    alt: "",
  },
  discountData: {
    items: [
      {
        color: "#368C61",
        text: "Save 6 lakh",
        strikeThrough: false,
        bold: true,
        underline: false,
      },
      {
        color: "grey",
        text: "vs new car",
        strikeThrough: true,
        underline: false,
      },
    ],
  },
  emiDetails: {
    displayText: "EMI ₹8,426/m",
  },
  carInfoBadges: [
    { text: "27.10k km", variant: "neutral", stroke: false },
    { text: "Petrol", variant: "neutral", stroke: false },
    { text: "AUTO", variant: "neutral", stroke: false },
    { text: "HR-26", variant: "neutral", stroke: false },
  ],
  carTag: {
    displayText: "GST Sale",
    variant: "success",
    icon: "sparkle-filled",
  },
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
        data: { url: "/view-details" },
        ga: { eventAction: "cta_click", eventCategory: "car_card" },
      },
    },
  ],
};

// Sample data for list layout
const sampleListCarData: CarCardV3Props = {
  layout: "list",
  title: "2021 Range Rover Evoque",
  subtitle: "1.2 L I-VTEC V",
  listingPrice: {
    display: "₹40.32 lakh",
  },
  listingImage: {
    url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
    alt: "Range Rover Evoque car image",
  },
  businessTag: {
    key: "GS",
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
      alt: "Cars24 Owned Stock",
    },
  },
  carCategory: {
    url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
    alt: "Elite Car",
  },
  usp: {
    text: "Top model",
    color: "#008236",
    icon: { name: "diamond-shine", color: "#008236" },
    bgColor: ["#FFF 0%", "#F0FDF4 100%"],
  },
  assurance: {
    bgColor: ["#ecf3fe", "transparent"],
    image: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/28/accaf7bc-40ec-4d0f-8b7e-415b509947dcassurance-tick.png",
      alt: "",
    },
    separatorIcon: { name: "chevron-right", color: "" },
    items: [
      { color: "#0f172b", text: "ZERO Worry", bold: true },
      { color: "#6b7280", text: "included", bold: false },
    ],
    subItems: [
      {
        icon: { name: "map-pin-filled", color: "#90a1b9" },
        text: "5.3 km away",
      },
    ],
  },
  platformImage: {
    url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
    alt: "",
  },
  discountData: {
    items: [
      {
        color: "#008236",
        text: "Save 6 lakh",
        strikeThrough: false,
        bold: true,
        underline: false,
      },
      {
        color: "#62748e",
        text: "vs New car",
        strikeThrough: false,
        underline: false,
      },
    ],
  },
  emiDetails: {
    displayText: "EMI at ₹7,218/mo*",
  },
  location: {
    displayText: "3.2km away",
    icon: { name: "map-pin-filled", color: "#90a1b9" },
  },
  carInfoBadges: [
    { text: "158,670 km", variant: "neutral", stroke: false },
    { text: "Petrol", variant: "neutral", stroke: false },
    { text: "Manual", variant: "neutral", stroke: false },
    { text: "KA-03", variant: "neutral", stroke: false },
  ],
  carTag: {
    displayText: "Top picks",
    variant: "pink",
    icon: "",
  },
};

// Generate multiple car data
const generateCarData = (count: number): CarCardV3Props[] => {
  const cars = [
    { title: "2019 Tata Nexon", subtitle: "XMA ZXi Plus", price: "₹4.31 lakh" },
    {
      title: "2020 Hyundai Creta",
      subtitle: "SX Executive",
      price: "₹5.50 lakh",
    },
    { title: "2021 Maruti Swift", subtitle: "VXi AMT", price: "₹3.80 lakh" },
    { title: "2018 Honda City", subtitle: "V MT Petrol", price: "₹4.20 lakh" },
    { title: "2022 Mahindra XUV500", subtitle: "W8 2WD", price: "₹7.50 lakh" },
    { title: "2019 Kia Seltos", subtitle: "HTX Plus", price: "₹6.80 lakh" },
    { title: "2017 Toyota Fortuner", subtitle: "4x2 MT", price: "₹12.00 lakh" },
    {
      title: "2020 Volkswagen Polo",
      subtitle: "Highline Plus",
      price: "₹3.50 lakh",
    },
  ];

  return Array.from({ length: count }, (_, index) => ({
    ...sampleCarData,
    title: cars[index % cars.length].title,
    subtitle: cars[index % cars.length].subtitle,
    listingPrice: { display: cars[index % cars.length].price },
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
                  CarCardV3 Listing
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
                CarCardV3 Listing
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
              <CarCardV3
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
          "A vertical scrollable list of CarCardV3 components with the generic props structure. Use the controls to adjust the number of cards, toggle wishlist functionality, and switch between light and dark themes.",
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
          CarCardV3 Default Layout
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {carData.map((car, index) => (
            <CarCardV3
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
          "CarCardV3 components showcasing the generic props structure with 3 cards in a row.",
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
          CarCardV3 Dark Theme
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {carData.map((car, index) => (
            <CarCardV3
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
        story: "CarCardV3 components in dark theme with 3 cards in a row.",
      },
    },
  },
};

// Loading state story - 3 cards in grid
const LoadingStateStory = () => {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          CarCardV3 Loading State
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {Array.from({ length: 3 }, (_, index) => (
            <CarCardV3 key={index} {...sampleCarData} isLoading={true} />
          ))}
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
          "CarCardV3 skeleton loading state with 3 cards in a row. Shows placeholder content while the actual data is being loaded.",
      },
    },
  },
};

// Multiple loading cards
const LoadingCardsStory = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex justify-center py-6">
        <div
          className="w-full max-w-[360px] p-3 rounded-lg shadow-inner bg-slate-200 overflow-y-auto"
          style={{ maxHeight: "calc(100vh - 100px)" }}
        >
          <div className="flex flex-col gap-3">
            {Array.from({ length: 5 }, (_, index) => (
              <CarCardV3 key={index} {...sampleCarData} isLoading={true} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const MultipleLoadingCards: Story = {
  args: {
    ...sampleCarData,
    isLoading: true,
  },
  render: () => <LoadingCardsStory />,
  parameters: {
    docs: {
      description: {
        story:
          "Multiple CarCardV3 components in loading state, simulating a list view while data is being fetched.",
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
          CarCardV3 SOLD Status
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {carData.map((car, index) => (
            <CarCardV3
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
          "CarCardV3 with SOLD status showing 3 cards in a row. Shows an opacity overlay at the bottom via faded prop and hides the wishlist icon via showWishlistIcon prop.",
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
          CarCardV3 UPCOMING Status
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {carData.map((car, index) => (
            <CarCardV3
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
          "CarCardV3 with UPCOMING status showing 3 cards in a row. Shows an opacity overlay at the bottom via faded prop.",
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

  const mixedStatusCars: CarCardV3Props[] = [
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
              <CarCardV3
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
          "Multiple CarCardV3 components showing different car statuses: AVAILABLE (default), SOLD (faded + no wishlist), and UPCOMING (faded).",
      },
    },
  },
};

// Minimal card with only required props - 3 cards in grid
const MinimalCardStory = () => {
  const minimalCards = [
    {
      title: "2019 Honda City",
      listingPrice: { display: "₹5.00 lakh" },
      listingImage: {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Honda City",
      },
    },
    {
      title: "2020 Maruti Swift",
      listingPrice: { display: "₹4.20 lakh" },
      listingImage: {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Maruti Swift",
      },
    },
    {
      title: "2021 Hyundai i20",
      listingPrice: { display: "₹6.50 lakh" },
      listingImage: {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Hyundai i20",
      },
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          CarCardV3 Minimal Props
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {minimalCards.map((car, index) => (
            <CarCardV3 key={index} {...car} />
          ))}
        </div>
      </div>
    </div>
  );
};

export const MinimalCard: Story = {
  args: {
    title: "2019 Honda City",
    listingPrice: { display: "₹5.00 lakh" },
    listingImage: {
      url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
      alt: "Honda City",
    },
  },
  render: () => <MinimalCardStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "CarCardV3 with only the required props - title, listingPrice, and listingImage. Shows 3 cards in a row.",
      },
    },
  },
};

// Card with disabled CTA button - 3 cards in grid
const WithDisabledCTAStory = () => {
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

  const ctaWithDisabled = [
    {
      text: "Free Test Drive",
      size: "medium" as const,
      variant: "primary" as const,
      disabled: false,
      redirection: {
        action: "DEEP_LINK",
        data: { url: "/test-drive" },
        ga: { eventAction: "cta_click", eventCategory: "car_card" },
      },
    },
    {
      text: "View Details",
      size: "medium" as const,
      variant: "primary" as const,
      disabled: true,
      redirection: {
        action: "DEEP_LINK",
        data: { url: "/view-details" },
        ga: { eventAction: "cta_click", eventCategory: "car_card" },
      },
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          CarCardV3 with Disabled CTA
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {carData.map((car, index) => (
            <CarCardV3
              key={index}
              {...car}
              cta={ctaWithDisabled}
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

export const WithDisabledCTA: Story = {
  args: {
    ...sampleCarData,
    cta: [
      {
        text: "Free Test Drive",
        size: "medium",
        variant: "primary",
        disabled: false,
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
        disabled: true,
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/view-details" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
      },
    ],
  },
  render: () => <WithDisabledCTAStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "CarCardV3 with CTA buttons where one button is disabled showing 3 cards in a row. The disabled button has reduced opacity and is not clickable.",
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
            🎮 Interactive CarCardV3 with Console Logs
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
            <CarCardV3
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
          "🎮 Fully interactive CarCardV3 with comprehensive console logging for all event handlers. Click on different parts of the card to see detailed logs in the browser console. Features a click counter dashboard and real-time event tracking. Perfect for testing and understanding all the interactive elements and their callbacks.",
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
          CarCardV3 with Underlined Discount
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {carData.map((car, index) => (
            <CarCardV3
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
          "CarCardV3 with underlined (dashed) discount text showing 3 cards in a row. The first discount item has underline styling and the discount section is clickable.",
      },
    },
  },
};

// ===============================
// LIST LAYOUT STORIES
// ===============================

// List layout cards - 3 cards
const ListLayoutSingleCardStory = () => {
  const [wishlisted, setWishlisted] = useState<Record<number, boolean>>({});
  const carData = generateListCarData(3);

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
      <div className="mx-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          CarCardV3 List Layout
        </h2>
        <div className="flex flex-col gap-3 w-1/2">
          {carData.map((car, index) => (
            <CarCardV3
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

export const ListLayoutSingleCard: Story = {
  args: sampleListCarData,
  render: () => <ListLayoutSingleCardStory />,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "CarCardV3 components in list layout mode showing 3 cards. This horizontal layout is designed for listing pages with thumbnail on the left and details on the right.",
      },
    },
  },
};

// Generate multiple car data for list layout
const generateListCarData = (count: number): CarCardV3Props[] => {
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
    listingPrice: { display: cars[index % cars.length].price },
    carInfoBadges: [
      { text: cars[index % cars.length].km, variant: "neutral", stroke: false },
      { text: "Petrol", variant: "neutral", stroke: false },
      { text: "Manual", variant: "neutral", stroke: false },
      { text: "KA-03", variant: "neutral", stroke: false },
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
                CarCardV3 List Layout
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
              <CarCardV3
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
          "A vertical scrollable list of CarCardV3 components using the list layout variant. This is the typical view for car listing pages.",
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
          CarCardV3 List Layout - SOLD
        </h2>
        <div className="flex flex-col gap-3 w-1/2">
          {carData.map((car, index) => (
            <CarCardV3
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
          "CarCardV3 list layout with SOLD status showing 3 cards. Shows an opacity overlay and hides the wishlist icon.",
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
          CarCardV3 List Layout - UPCOMING
        </h2>
        <div className="flex flex-col gap-3 w-1/2">
          {carData.map((car, index) => (
            <CarCardV3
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
          "CarCardV3 list layout with UPCOMING status showing 3 cards. Shows an opacity overlay.",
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
      listingPrice: { display: "₹5.00 lakh" },
      listingImage: {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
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
      listingPrice: { display: "₹4.20 lakh" },
      listingImage: {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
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
      listingPrice: { display: "₹6.50 lakh" },
      listingImage: {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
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
          CarCardV3 List Layout - Minimal
        </h2>
        <div className="flex flex-col gap-3 w-1/2">
          {minimalListCards.map((car, index) => (
            <CarCardV3 key={index} {...car} />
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
    listingPrice: { display: "₹5.00 lakh" },
    listingImage: {
      url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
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
          "CarCardV3 list layout with minimal props showing 3 cards - only essential information displayed.",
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
                  CarCardV3 Grid Layout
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
            <CarCardV3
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
          "Multiple CarCardV3 components displayed in a responsive grid layout with configurable columns, rows, and gap spacing. This layout is ideal for desktop views where multiple cards should be shown side by side in the same row.",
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
            <CarCardV3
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
          "CarCardV3 components displayed in a 2-column grid layout. Shows 4 cards with 2 cards per row.",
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
            <CarCardV3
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
          "CarCardV3 components displayed in a 3-column grid layout. Shows 6 cards with 3 cards per row.",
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
            <CarCardV3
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
          "CarCardV3 components in a fully responsive grid that adapts to screen size: 1 column on mobile, 2 on tablet (sm), 3 on desktop (lg), and 4 on large screens (xl).",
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
    label: "Cars24 Owned Stock",
    value: {
      key: "GS",
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
        alt: "Cars24 Owned Stock",
      },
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
      icon: { name: "map-pin-line", color: "#90a1b9" },
    },
  },
  {
    label: "Sydney Harbour View | 5.5km",
    value: {
      hubName: "Sydney Harbour View",
      distance: "5.5Km away",
      icon: { name: "map-pin-line", color: "#90a1b9" },
    },
  },
  {
    label: "Melbourne CBD | 1.8km",
    value: {
      hubName: "Melbourne CBD",
      distance: "1.8Km away",
      icon: { name: "map-pin-line", color: "#90a1b9" },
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
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Car image 1",
      },
      {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Car image 2",
      },
      {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Car image 3",
      },
    ],
  },
  {
    label: "5 Images",
    value: [
      {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Car image 1",
      },
      {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Car image 2",
      },
      {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Car image 3",
      },
      {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Car image 4",
      },
      {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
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

  const cardData: CarCardV3Props = {
    title: "2021 Range Rover Evoque",
    subtitle: "FLUIDIC 1.6 VTVT EX • Fully Loaded",
    listingPrice: { display: "₹4.03 lakh" },
    listingImage: {
      url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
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
    emiDetails: { displayText: "EMI ₹7,879/mo" },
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
              <CarCardV3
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

  const cardData: CarCardV3Props = {
    layout: "list",
    title: "2021 Range Rover Evoque",
    subtitle: "FLUIDIC 1.6 VTVT EX • Fully Loaded",
    listingPrice: { display: "₹4.03 lakh" },
    listingImage: {
      url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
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
    emiDetails: { displayText: "EMI ₹7,879/mo" },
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
              <CarCardV3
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

  const generateCardData = (index: number): CarCardV3Props => ({
    title: carVariants[index % carVariants.length].title,
    subtitle: carVariants[index % carVariants.length].subtitle,
    listingPrice: { display: carVariants[index % carVariants.length].price },
    listingImage: {
      url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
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
    emiDetails: { displayText: "EMI ₹7,879/mo" },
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
            <CarCardV3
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
  const figmaCardData: CarCardV3Props = {
    title: "2021 Range Rover Evoque",
    subtitle: "FLUIDIC 1.6 VTVT EX • Fully Loaded",
    listingPrice: { display: "₹4.03 lakh" },
    listingImage: {
      url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
      alt: "Range Rover",
    },
    carouselImages: [
      {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Image 1",
      },
      {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Image 2",
      },
      {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Image 3",
      },
      {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: "Image 4",
      },
      {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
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
    emiDetails: { displayText: "EMI ₹7,879/mo" },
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
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
        alt: "Cars24 Owned Stock",
      },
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
      icon: { name: "map-pin-line", color: "#90a1b9" },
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
            <CarCardV3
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
            <CarCardV3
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
            <CarCardV3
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
    priceFormat: (price: number) => `₹${(price / 100000).toFixed(2)} lakh`,
    emiFormat: (emi: number) => `EMI ₹${emi.toLocaleString("en-IN")}/mo`,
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
        label: "Cars24 Owned Stock",
        value: {
          key: "GS",
          media: {
            url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
            alt: "Cars24 Owned Stock",
          },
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
          icon: { name: "map-pin-line", color: "#90a1b9" },
        },
      },
      {
        label: "CARS24 Hub | 5.5km",
        value: {
          hubName: "CARS24 Hub",
          distance: "5.5Km away",
          icon: { name: "map-pin-line", color: "#90a1b9" },
        },
      },
    ],
    sampleCars: [
      {
        title: "2021 Tata Nexon",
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
    currency: "A$",
    priceFormat: (price: number) => `A$${price.toLocaleString("en-AU")}`,
    emiFormat: (emi: number) => `$${emi.toLocaleString("en-AU")}/wk`,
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
        label: "Cars24 Certified",
        value: {
          key: "C24",
          media: {
            url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
            alt: "Cars24 Certified",
          },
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
          icon: { name: "map-pin-line", color: "#90a1b9" },
        },
      },
      {
        label: "Melbourne CBD | 8km",
        value: {
          hubName: "Melbourne CBD",
          distance: "8km away",
          icon: { name: "map-pin-line", color: "#90a1b9" },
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
    priceFormat: (price: number) => `AED ${price.toLocaleString("en-AE")}`,
    emiFormat: (emi: number) => `AED ${emi.toLocaleString("en-AE")}/mo`,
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
        label: "Cars24 Verified",
        value: {
          key: "VF",
          media: {
            url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
            alt: "Cars24 Verified",
          },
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
          icon: { name: "map-pin-line", color: "#90a1b9" },
        },
      },
      {
        label: "Abu Dhabi Hub | 6km",
        value: {
          hubName: "Abu Dhabi Hub",
          distance: "6km away",
          icon: { name: "map-pin-line", color: "#90a1b9" },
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
  ): CarCardV3Props => {
    const car = config.sampleCars[carIndex % config.sampleCars.length];
    return {
      title: car.title,
      subtitle: car.subtitle,
      listingPrice: { display: config.priceFormat(car.price) },
      listingImage: {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: car.title,
      },
      carouselImages: showCarouselDots
        ? [
            {
              url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
              alt: "Image 1",
            },
            {
              url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
              alt: "Image 2",
            },
            {
              url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
              alt: "Image 3",
            },
            {
              url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
              alt: "Image 4",
            },
            {
              url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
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
        ? { displayText: config.emiFormat(Math.round(car.price / 60)) }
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
      isEmiPrimary: geo === "australia",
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
            <CarCardV3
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
            <CarCardV3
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
        display: config.priceFormat(car.price),
      },
      listingImage: {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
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
        ? { displayText: config.emiFormat(Math.round(car.price / 60)) }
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
            icon: { name: "map-pin-line", color: "#90a1b9" },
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
      isEmiPrimary: true,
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
            <CarCardV3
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
  ): Omit<CarCardV3Props, "cardSize"> => {
    const config = geoConfigs[geo];
    const car = config.sampleCars[index % config.sampleCars.length];

    return {
      title: car.title,
      subtitle: car.subtitle,
      listingPrice: { display: config.priceFormat(car.price) },
      listingImage: {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: car.title,
      },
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
      emiDetails: { displayText: config.emiFormat(Math.round(car.price / 60)) },
      carTag: config.carTags[1]?.value || undefined,
      usp: uspOptions[1]?.value || undefined,
      carCategory: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
        alt: "Elite",
      },
      businessTag: config.businessTags[1]?.value || undefined,
      assurance: config.assuranceOptions[1]?.value || undefined,
      location:
        geo === "india"
          ? { distance: "5.2 km", icon: { name: "map-pin-line", color: "" } }
          : geo === "australia"
            ? { hubName: "Sydney", icon: { name: "map-pin-line", color: "" } }
            : undefined,
      discountData: {
        items: [
          {
            color: "#64748b",
            text: config.priceFormat(car.price * 1.2),
            strikeThrough: true,
          },
        ],
      },
      cta: ctaOptions[2]?.value || undefined,
      showWishlistIcon: true,
      isWishlisted: false,
      isEmiPrimary: geo === "australia",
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
                        <CarCardV3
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
                        <CarCardV3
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
