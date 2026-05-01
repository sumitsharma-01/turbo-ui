import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import CarCardV2 from "./index";
import type {
  AssuranceDetails,
  CarCardV2Props,
  CTAButton,
  DiscountTextItem,
} from "./types";

const meta = {
  title: "Components/CarCardV2",
  component: CarCardV2,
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
} satisfies Meta<typeof CarCardV2>;

export default meta;
type Story = StoryObj<typeof meta>;

// Sample data matching the new generic structure
const sampleCarData: CarCardV2Props = {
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
    icon: { name: "steering-wheel-car", color: "" },
    bgColor: ["#368C61"],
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

// Generate multiple car data
const generateCarData = (count: number): CarCardV2Props[] => {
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
                  CarCardV2 Listing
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
                CarCardV2 Listing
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
              <CarCardV2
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
          "A vertical scrollable list of CarCardV2 components with the generic props structure. Use the controls to adjust the number of cards, toggle wishlist functionality, and switch between light and dark themes.",
      },
    },
  },
};

// Single card story
export const SingleCard: Story = {
  args: sampleCarData,
  parameters: {
    docs: {
      description: {
        story:
          "A single CarCardV2 component showcasing the generic props structure.",
      },
    },
  },
};

// Dark theme story
export const DarkTheme: Story = {
  args: {
    ...sampleCarData,
    theme: "dark",
  },
  parameters: {
    backgrounds: {
      default: "dark",
    },
    docs: {
      description: {
        story: "CarCardV2 component in dark theme.",
      },
    },
  },
};

// Loading state story
export const LoadingState: Story = {
  args: {
    ...sampleCarData,
    isLoading: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "CarCardV2 skeleton loading state matching the Figma design. Shows placeholder content while the actual data is being loaded.",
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
              <CarCardV2 key={index} {...sampleCarData} isLoading={true} />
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
          "Multiple CarCardV2 components in loading state, simulating a list view while data is being fetched.",
      },
    },
  },
};

// SOLD car story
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
  parameters: {
    docs: {
      description: {
        story:
          "CarCardV2 with SOLD status. Shows an opacity overlay at the bottom via faded prop and hides the wishlist icon via showWishlistIcon prop.",
      },
    },
  },
};

// UPCOMING car story
export const UpcomingCar: Story = {
  args: {
    ...sampleCarData,
    faded: true,
    carTag: {
      displayText: "UPCOMING",
      variant: "warning",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "CarCardV2 with UPCOMING status. Shows an opacity overlay at the bottom via faded prop.",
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

  const mixedStatusCars: CarCardV2Props[] = [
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
              <CarCardV2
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
          "Multiple CarCardV2 components showing different car statuses: AVAILABLE (default), SOLD (faded + no wishlist), and UPCOMING (faded).",
      },
    },
  },
};

// Minimal card with only required props
export const MinimalCard: Story = {
  args: {
    title: "2019 Honda City",
    listingPrice: { display: "₹5.00 lakh" },
    listingImage: {
      url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
      alt: "Honda City",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "CarCardV2 with only the required props - title, listingPrice, and listingImage.",
      },
    },
  },
};

// Card with disabled CTA button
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
  parameters: {
    docs: {
      description: {
        story:
          "CarCardV2 with CTA buttons where one button is disabled. The disabled button has reduced opacity and is not clickable.",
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
            🎮 Interactive CarCardV2 with Console Logs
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
            <CarCardV2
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
          "🎮 Fully interactive CarCardV2 with comprehensive console logging for all event handlers. Click on different parts of the card to see detailed logs in the browser console. Features a click counter dashboard and real-time event tracking. Perfect for testing and understanding all the interactive elements and their callbacks.",
      },
    },
  },
};

// Card with underlined discount text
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
  parameters: {
    docs: {
      description: {
        story:
          "CarCardV2 with underlined (dashed) discount text. The first discount item has underline styling and the discount section is clickable.",
      },
    },
  },
};

const assuranceDetailsFromApiRaw = {
  dashedLine: true,
  separatorIcon: {
    name: "chevron-right-outline",
    color: "#0F172B",
    url: "https://static-cdn.cars24.com/qa/cms/2025/12/22/70e1024c-9e02-4fbc-ae83-a662a688397bchevron-right.png",
  },
  items: [
    {
      text: "Zero Worry Max",
      color: "#3C018C",
      bold: true,
    },
  ],
  subItems: [
    {
      title: "Faridabad",
      color: "#62748E",
      icon: {
        name: "map-outline",
        color: "#62748E",
        url: "https://cdn.cars24.com/prod/cms/2026/01/07/5d92ad17-3337-43db-9e77-426a075cb387locationincard%40.png",
      },
    },
  ],
  pills: [
    {
      bgColor: ["#FEFDFF", "#F6EFFF", "#F1E7FF"],
      borderColor: ["#D6DBE4", "#DACCF8", "#D2B1FF"],
      icon: {
        url: "https://static-cdn.cars24.com/prod/cms/2026/01/27/61dfc045-1d48-4ab4-a781-5c23ba305bffLTW.png",
      },
      content: {
        text: "Lifetime warranty",
        color: "#62748E",
        bold: true,
      },
    },
    {
      bgColor: ["#FEFDFF", "#F6EFFF", "#F1E7FF"],
      borderColor: ["#D6DBE4", "#DACCF8", "#D2B1FF"],
      icon: {
        url: "https://static-cdn.cars24.com/prod/cms/2026/01/27/6bf62aec-53a1-4aac-b570-76c8b2a050d7CQC.png",
      },
      content: {
        text: "30 days return",
        color: "#62748E",
        bold: true,
      },
    },
    {
      bgColor: ["#FEFDFF", "#F6EFFF", "#F1E7FF"],
      borderColor: ["#D6DBE4", "#DACCF8", "#D2B1FF"],
      icon: {
        url: "https://static-cdn.cars24.com/prod/cms/2026/01/27/6bf62aec-53a1-4aac-b570-76c8b2a050d7CQC.png",
      },
      content: {
        text: "300+ quality checks",
        color: "#62748E",
        bold: true,
      },
    },
    {
      bgColor: ["#FEFDFF", "#F6EFFF", "#F1E7FF"],
      borderColor: ["#D6DBE4", "#DACCF8", "#D2B1FF"],
      icon: {
        url: "https://static-cdn.cars24.com/prod/cms/2026/01/27/a6560a35-335c-41ae-b7d3-a7fff2ce54e4BFG.png",
      },
      content: {
        text: "Best price",
        color: "#62748E",
        bold: true,
      },
    },
    {
      bgColor: ["#FEFDFF", "#F6EFFF", "#F1E7FF"],
      borderColor: ["#D6DBE4", "#DACCF8", "#D2B1FF"],
      icon: {
        url: "https://static-cdn.cars24.com/prod/cms/2026/01/27/a4546e7f-a4f8-4978-91b1-589352431690SH.png",
      },
      content: {
        text: "Core structure intact",
        color: "#62748E",
        bold: true,
      },
    },
    {
      bgColor: ["#FEFDFF", "#F6EFFF", "#F1E7FF"],
      borderColor: ["#D6DBE4", "#DACCF8", "#D2B1FF"],
      icon: {
        url: "https://static-cdn.cars24.com/prod/cms/2026/01/27/c4dd1b34-34c3-489a-b571-767e34699c25TDR.png",
      },
      content: {
        text: "No odometer tampering",
        color: "#62748E",
        bold: true,
      },
    },
    {
      bgColor: ["#FEFDFF", "#F6EFFF", "#F1E7FF"],
      borderColor: ["#D6DBE4", "#DACCF8", "#D2B1FF"],
      icon: {
        url: "https://static-cdn.cars24.com/prod/cms/2026/01/27/61dfc045-1d48-4ab4-a781-5c23ba305bffLTW.png",
      },
      content: {
        text: "No water damages",
        color: "#62748E",
        bold: true,
      },
    },
    {
      bgColor: ["#FEFDFF", "#F6EFFF", "#F1E7FF"],
      borderColor: ["#D6DBE4", "#DACCF8", "#D2B1FF"],
      icon: {
        url: "https://static-cdn.cars24.com/prod/cms/2026/01/27/a4546e7f-a4f8-4978-91b1-589352431690SH.png",
      },
      content: {
        text: "Service history available",
        color: "#62748E",
        bold: true,
      },
    },
    {
      bgColor: ["#FEFDFF", "#F6EFFF", "#F1E7FF"],
      borderColor: ["#D6DBE4", "#DACCF8", "#D2B1FF"],
      icon: {
        url: "https://static-cdn.cars24.com/prod/cms/2026/01/27/8aa14e62-d831-4c59-9ae2-b93152aafe24RC.png",
      },
      content: {
        text: "RC transfer support",
        color: "#62748E",
        bold: true,
      },
    },
  ],
};

const assuranceDetailsFromApi: AssuranceDetails = {
  dashedLine: assuranceDetailsFromApiRaw.dashedLine,
  separatorIcon: assuranceDetailsFromApiRaw.separatorIcon,
  items: assuranceDetailsFromApiRaw.items,
  // Component expects `text`, API provides `title`
  subItems: assuranceDetailsFromApiRaw.subItems.map((item) => ({
    text: item.title,
    color: item.color,
    icon: item.icon,
  })),
  pills: assuranceDetailsFromApiRaw.pills,
};

export const WithAssuranceDetailsFromApi: Story = {
  args: {
    ...sampleCarData,
    assurance: undefined,
    assuranceDetails: assuranceDetailsFromApi,
  },
  parameters: {
    docs: {
      description: {
        story:
          "CarCardV2 using `assuranceDetails` from an API payload (mapped from `subItems[].title` → `subItems[].text`).",
      },
    },
  },
};
