import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import GarageHeader from "./index";
import type { CarData, TabData } from "./index";

const meta: Meta<typeof GarageHeader> = {
  title: "Components/GarageHeader",
  component: GarageHeader,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof GarageHeader>;

// --- Sample image URLs ---
const SAMPLE_BG_IMAGE =
  "https://static-cdn.cars24.com/qa/cms/2026/03/26/1ab163cf-9b37-4657-bf34-582de85acee0BG.png";
const SAMPLE_CAR_IMAGE =
  "https://static-cdn.cars24.com/qa/cms/2026/03/26/f3409116-c5cd-44f1-9d05-1694a7179b81Transparent%201.png";

// Reusable tab media URL (from rooftop-banner ImageVariant story)
const TAB_IMAGE_URL =
  "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png";

// --- Car tab thumbnail ---
const CarThumbnail = ({ alt }: { alt: string }) => (
  <img
    src={SAMPLE_CAR_IMAGE}
    alt={alt}
    className="w-full h-full object-contain"
  />
);

// --- Car image slot for expanded state ---
const CarImageSlot = () => (
  <img src={SAMPLE_CAR_IMAGE} alt="Car" className="h-[84px] object-contain" />
);

// --- Sample car data (using same car image) ---
const sampleCars: CarData[] = [
  {
    id: "car-1",
    regNumber: "DL 5C A 3214",
    carName: "2022 Kia Sonet",
    carImage: <CarThumbnail alt="Kia Sonet" />,
  },
  {
    id: "car-2",
    regNumber: "MH 6A H 7615",
    carName: "2021 Hyundai Creta",
    carImage: <CarThumbnail alt="Hyundai Creta" />,
    badgeCount: 2,
  },
];

// --- Sample tabs with real media URLs from app-bar/rooftop-banner stories ---
const sampleTabs: TabData[] = [
  {
    id: "alerts",
    text: "Alerts",
    icon: "alert-outline",
    selectedIcon: "alert-filled",
    color: "#4736fe",
    theme: "dark",
    media: {
      id: "alerts-media",
      alt: "Alerts",
      url: TAB_IMAGE_URL,
      type: "image",
      lazy: false,
    },
    selectedMedia: {
      id: "alerts-selected-media",
      alt: "Alerts selected",
      url: TAB_IMAGE_URL,
      type: "image",
      lazy: false,
    },
    badgeCount: 2,
  },
  {
    id: "rc-details",
    text: "RC Details",
    icon: "document-outline",
    selectedIcon: "document-filled",
    color: "#4736fe",
    theme: "dark",
    media: {
      id: "rc-media",
      alt: "RC Details",
      url: TAB_IMAGE_URL,
      type: "image",
      lazy: false,
    },
    selectedMedia: {
      id: "rc-selected-media",
      alt: "RC Details selected",
      url: TAB_IMAGE_URL,
      type: "image",
      lazy: false,
    },
  },
  {
    id: "valuation",
    text: "Valuation",
    icon: "chart-outline",
    selectedIcon: "chart-filled",
    color: "#4736fe",
    theme: "dark",
    media: {
      id: "valuation-media",
      alt: "Valuation",
      url: TAB_IMAGE_URL,
      type: "image",
      lazy: false,
    },
    selectedMedia: {
      id: "valuation-selected-media",
      alt: "Valuation selected",
      url: TAB_IMAGE_URL,
      type: "image",
      lazy: false,
    },
  },
  {
    id: "insurance",
    text: "Insurance",
    icon: "shield-outline",
    selectedIcon: "shield-filled",
    color: "#4736fe",
    theme: "dark",
    media: {
      id: "insurance-media",
      alt: "Insurance",
      url: TAB_IMAGE_URL,
      type: "image",
      lazy: false,
    },
    selectedMedia: {
      id: "insurance-selected-media",
      alt: "Insurance selected",
      url: TAB_IMAGE_URL,
      type: "image",
      lazy: false,
    },
  },
  {
    id: "loans",
    text: "Loans",
    icon: "bank-outline",
    selectedIcon: "bank-filled",
    color: "#4736fe",
    theme: "dark",
    media: {
      id: "loans-media",
      alt: "Loans",
      url: TAB_IMAGE_URL,
      type: "image",
      lazy: false,
    },
    selectedMedia: {
      id: "loans-selected-media",
      alt: "Loans selected",
      url: TAB_IMAGE_URL,
      type: "image",
      lazy: false,
    },
  },
  {
    id: "fastag",
    text: "FASTag",
    icon: "tag-outline",
    selectedIcon: "tag-filled",
    color: "#4736fe",
    theme: "dark",
    media: {
      id: "fastag-media",
      alt: "FASTag",
      url: TAB_IMAGE_URL,
      type: "image",
      lazy: false,
    },
    selectedMedia: {
      id: "fastag-selected-media",
      alt: "FASTag selected",
      url: TAB_IMAGE_URL,
      type: "image",
      lazy: false,
    },
  },
  {
    id: "pucc",
    text: "PUCC",
    icon: "certificate-outline",
    selectedIcon: "certificate-filled",
    color: "#4736fe",
    theme: "dark",
    media: {
      id: "pucc-media",
      alt: "PUCC",
      url: TAB_IMAGE_URL,
      type: "image",
      lazy: false,
    },
    selectedMedia: {
      id: "pucc-selected-media",
      alt: "PUCC selected",
      url: TAB_IMAGE_URL,
      type: "image",
      lazy: false,
    },
  },
  {
    id: "documents",
    text: "Documents",
    icon: "folder-outline",
    selectedIcon: "folder-filled",
    color: "#4736fe",
    theme: "dark",
    media: {
      id: "documents-media",
      alt: "Documents",
      url: TAB_IMAGE_URL,
      type: "image",
      lazy: false,
    },
    selectedMedia: {
      id: "documents-selected-media",
      alt: "Documents selected",
      url: TAB_IMAGE_URL,
      type: "image",
      lazy: false,
    },
  },
];

export const Default: Story = {
  render: () => {
    const [activeCarIndex, setActiveCarIndex] = React.useState(0);
    const [activeTabIndex, setActiveTabIndex] = React.useState(0);

    return (
      <div className="min-h-[200vh]">
        <GarageHeader
          titleHeaderProps={{
            title: "My garage",
            leftIcon: "arrow-left-filled",
            leftIconClick: () => alert("Back clicked"),
            cta: {
              text: "Add vehicle",
              leadingIcon: "circle-plus-add-filled",
              onClick: () => alert("Add vehicle clicked"),
              type: "pill",
            },
          }}
          cars={sampleCars}
          activeCarIndex={activeCarIndex}
          onCarChange={setActiveCarIndex}
          tabs={sampleTabs}
          activeTabIndex={activeTabIndex}
          onTabChange={(e, tab, index) => setActiveTabIndex(index)}
          carImageSlot={<CarImageSlot />}
          carInfoIcon="chakra"
          backgroundMedia={{
            url: SAMPLE_BG_IMAGE,
            alt: "Garage background",
          }}
          config={{ disableAnimation: true }}
        />
        <div className="p-4">
          <h2 className="text-lg font-semibold mb-2">Page Content</h2>
          <p className="text-gray-600 mb-4">
            At the top the full garage is open (&quot;My garage&quot;, drawer,
            image tabs, background). Scroll down to collapse: the title shows
            the car name and subtitle the registration number. Scroll back up to
            expand again.
          </p>
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={i}
              className="p-4 mb-2 bg-gray-100 rounded-lg text-gray-500"
            >
              Content block {i + 1}
            </div>
          ))}
        </div>
      </div>
    );
  },
};

export const SingleCar: Story = {
  render: () => {
    const [activeTabIndex, setActiveTabIndex] = React.useState(0);

    return (
      <div className="min-h-[200vh]">
        <GarageHeader
          titleHeaderProps={{
            title: "My garage",
            leftIcon: "arrow-left-filled",
          }}
          cars={[sampleCars[0]]}
          tabs={sampleTabs}
          activeTabIndex={activeTabIndex}
          onTabChange={(e, tab, index) => setActiveTabIndex(index)}
          carImageSlot={<CarImageSlot />}
          backgroundMedia={{
            url: SAMPLE_BG_IMAGE,
            alt: "Garage background",
          }}
          config={{ disableAnimation: true }}
        />
        <div className="p-4">
          <p className="text-gray-600">Single car — no car tab row is shown.</p>
          {Array.from({ length: 15 }, (_, i) => (
            <div
              key={i}
              className="p-4 mb-2 bg-gray-100 rounded-lg text-gray-500"
            >
              Content block {i + 1}
            </div>
          ))}
        </div>
      </div>
    );
  },
};

export const WithBadges: Story = {
  render: () => {
    const [activeCarIndex, setActiveCarIndex] = React.useState(0);
    const [activeTabIndex, setActiveTabIndex] = React.useState(0);

    const carsWithBadges: CarData[] = [
      ...sampleCars,
      {
        id: "car-3",
        regNumber: "KA 01 AB 1234",
        carName: "2023 Maruti Swift",
        carImage: <CarThumbnail alt="Maruti Swift" />,
        badgeCount: 5,
      },
    ];

    const tabsWithBadges: TabData[] = sampleTabs.map((tab, i) => ({
      ...tab,
      badgeCount: i === 0 ? 3 : i === 2 ? 1 : undefined,
    }));

    return (
      <GarageHeader
        titleHeaderProps={{
          title: "My garage",
          leftIcon: "arrow-left-filled",
          cta: {
            text: "Add vehicle",
            leadingIcon: "circle-plus-add-filled",
            type: "pill",
          },
        }}
        cars={carsWithBadges}
        activeCarIndex={activeCarIndex}
        onCarChange={setActiveCarIndex}
        tabs={tabsWithBadges}
        activeTabIndex={activeTabIndex}
        onTabChange={(e, tab, index) => setActiveTabIndex(index)}
        backgroundMedia={{
          url: SAMPLE_BG_IMAGE,
          alt: "Garage background",
        }}
        aspectRatio="360/380"
        config={{ disableAnimation: true }}
      />
    );
  },
};

export const WithoutBackgroundImage: Story = {
  render: () => {
    const [activeTabIndex, setActiveTabIndex] = React.useState(0);

    return (
      <GarageHeader
        titleHeaderProps={{
          title: "My garage",
          leftIcon: "arrow-left-filled",
        }}
        cars={sampleCars}
        tabs={sampleTabs}
        activeTabIndex={activeTabIndex}
        onTabChange={(e, tab, index) => setActiveTabIndex(index)}
        bgColor="#002B88"
        config={{ disableAnimation: true }}
      />
    );
  },
};
