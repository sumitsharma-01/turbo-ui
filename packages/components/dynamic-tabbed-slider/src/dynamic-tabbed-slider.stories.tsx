import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import DynamicTabbedSlider from "./index";
import type {
  DynamicTabbedSliderProps,
  DynamicTabbedSliderItem,
  DynamicTab,
} from "./types";

// Type for accessing car properties that we know exist
interface CarItemProps {
  appointmentId: string;
  carName: string;
  wishlisted?: boolean;
  id: string;
}

// Sample car data for stories
const mockCarItem = {
  id: "11030394796",
  appointmentId: "11030394796",
  year: "2021",
  carName: "Mahindra Thar",
  variant: "LX P 4WD AT CONVERTIBLE",
  odometer: "5.30k km",
  ownership: "1",
  fuelType: "Petrol",
  cityRto: "HR26",
  listingPrice: 1569000,
  originalPrice: 1696000,
  discountData: {
    discount: 127000,
    discountText: "7% off",
  },
  emiDetails: {
    displayText: "EMI ₹29,864/m",
    notAvailableText: "Not available on EMI",
  },
  address: {
    locality: "Gurgaon",
    icon: "india/car-catalog/icons_13122024/location.png",
  },
  businessTag: {
    label: "CARS24",
    display: "CARS24 Assured",
    icon: "india/car-catalog/icons_13122024/cars24-assured.png",
    subCategory: {
      key: "PRIME",
      color: "#216DFE",
    },
  },
  listingImage: {
    url: "https://media.cars24.com/hello-ar/dev/uploads/bc22fc31-97bf-4853-beac-24fdf1a93e57/b2e72248-fa4a-4ac6-9b8e-352b50bf6e00/42.jpg",
    alt: "Mahindra Thar",
    lazy: true,
  },
  wishlisted: false,
  onWishlist: () => {},
  onCardClick: () => {},
  cdpBaseUrl: "https://catalog-web-in.qac24svc.dev/",
  cdpRelativeUrl: "buy-used-mahindra-thar-2021-cars-gurgaon-11030394796/",
};

const mockCarItem2 = {
  id: "10096092724",
  appointmentId: "10096092724",
  year: "2018",
  carName: "Hyundai Creta",
  variant: "1.6 E + VTVT",
  odometer: "51.74k km",
  ownership: "1",
  fuelType: "Petrol",
  cityRto: "HR26",
  listingPrice: 865000,
  originalPrice: 929000,
  discountData: {
    discount: 64000,
    discountText: "6% off",
  },
  emiDetails: {
    displayText: "EMI ₹16,464/m",
    notAvailableText: "Not available on EMI",
  },
  address: {
    locality: "Gurgaon",
    icon: "india/car-catalog/icons_13122024/location.png",
  },
  businessTag: {
    label: "CARS24",
    display: "CARS24 Assured",
    icon: "india/car-catalog/icons_13122024/cars24-assured.png",
    subCategory: {
      key: "PRIME",
      color: "#216DFE",
    },
  },
  listingImage: {
    url: "https://media.cars24.com/hello-ar/dev/uploads/dbf8d2cf-4223-44a0-a23d-8eb49aeea958/596e333a-0133-4898-aa58-04fb8e6b7631/44.jpg",
    alt: "Hyundai Creta",
    lazy: true,
  },
  wishlisted: false,
  onWishlist: () => {},
  onCardClick: () => {},
  cdpBaseUrl: "https://catalog-web-in.qac24svc.dev/",
  cdpRelativeUrl: "buy-used-hyundai-creta-2018-cars-gurgaon-10096092724/",
};

const sampleCarData = [mockCarItem, mockCarItem2];

const luxuryCars = [
  {
    id: "luxury-1",
    appointmentId: "luxury-1",
    year: "2023",
    carName: "BMW 3 Series",
    variant: "320d M Sport",
    odometer: "12,000 km",
    ownership: "1",
    fuelType: "Diesel",
    cityRto: "DL",
    listingPrice: 5250000,
    originalPrice: 5500000,
    discountData: {
      discount: 250000,
      discountText: "5% off",
    },
    emiDetails: {
      displayText: "EMI ₹92,400/m",
      notAvailableText: "Not available on EMI",
    },
    address: {
      locality: "Golf Course Road, Gurgaon",
      icon: "india/car-catalog/icons_13122024/location.png",
    },
    businessTag: {
      label: "CARS24",
      display: "CARS24 Assured",
      icon: "india/car-catalog/icons_13122024/cars24-assured.png",
      subCategory: {
        key: "LUXURY",
        color: "#216DFE",
      },
    },
    listingImage: {
      url: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop",
      alt: "BMW 3 Series",
      lazy: true,
    },
    wishlisted: false,
    onWishlist: () => {},
    onCardClick: () => {},
    cdpBaseUrl: "https://catalog-web-in.qac24svc.dev/",
    cdpRelativeUrl: "buy-used-bmw-3-series-2023-cars-gurgaon-luxury-1/",
  },
];

const affordableCars = [
  {
    id: "affordable-1",
    appointmentId: "affordable-1",
    year: "2021",
    carName: "Maruti Alto",
    variant: "VXI",
    odometer: "28,000 km",
    ownership: "1",
    fuelType: "Petrol",
    cityRto: "UP",
    listingPrice: 420000,
    originalPrice: 480000,
    discountData: {
      discount: 60000,
      discountText: "12% off",
    },
    emiDetails: {
      displayText: "EMI ₹7,400/m",
      notAvailableText: "Not available on EMI",
    },
    address: {
      locality: "Noida Sector 62",
      icon: "india/car-catalog/icons_13122024/location.png",
    },
    businessTag: {
      label: "CARS24",
      display: "CARS24 Assured",
      icon: "india/car-catalog/icons_13122024/cars24-assured.png",
      subCategory: {
        key: "ECONOMY",
        color: "#216DFE",
      },
    },
    listingImage: {
      url: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop",
      alt: "Maruti Alto",
      lazy: true,
    },
    wishlisted: false,
    onWishlist: () => {},
    onCardClick: () => {},
    cdpBaseUrl: "https://catalog-web-in.qac24svc.dev/",
    cdpRelativeUrl: "buy-used-maruti-alto-2021-cars-noida-affordable-1/",
  },
];

const meta: Meta<typeof DynamicTabbedSlider> = {
  title: "Components/DynamicTabbedSlider",
  component: DynamicTabbedSlider,
  decorators: [
    (Story) => (
      <div style={{ width: "360px", margin: "0 auto" }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A dynamic tabbed slider component that displays car cards with navigation tabs, built using CarCard components, Chips for navigation, and Slider for horizontal scrolling.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    tabs: {
      description: "Array of tab configurations",
    },
    items: {
      description:
        "Object with keys matching tab keys and values as arrays of car cards",
    },
    widgetHeader: {
      description:
        "Header configuration with title, subtitle, description, and CTA",
    },
    configuration: {
      description:
        "Slider configuration including theme, cards per view, and spacing",
    },
    cta: {
      description: "Bottom call-to-action button configuration",
    },
    onWishlist: {
      action: "wishlist-toggled",
      description: "Callback when car wishlist status changes",
    },
    onItemClick: {
      action: "item-clicked",
      description: "Callback when a car card is clicked",
    },
    onView: {
      action: "item-viewed",
      description: "Callback when slide changes with widget data",
    },
    onChipClick: {
      action: "tab-changed",
      description: "Callback when a tab is clicked",
    },
    onPrimaryCtaClick: {
      action: "primary-cta-clicked",
      description: "Callback when primary CTA button is clicked",
    },
    ImageLoader: {
      description: "Optional custom image loader component to render images",
      control: false,
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultArgs: Partial<DynamicTabbedSliderProps> = {
  widgetHeader: {
    title: "Featured Cars",
    description: "Explore our curated selection of quality vehicles",
    cta: {
      text: "View All",
    },
  },
  tabs: [
    {
      id: "featured",
      key: "featured",
      name: "Featured",
      label: "Featured",
    },
    {
      id: "luxury",
      key: "luxury",
      name: "Luxury",
      label: "Luxury",
    },
    {
      id: "affordable",
      key: "affordable",
      name: "Budget-Friendly",
      label: "Budget-Friendly",
    },
  ],
  items: {
    featured: sampleCarData,
    luxury: luxuryCars,
    affordable: affordableCars,
  },
  configuration: {
    theme: "light",
    cardsPerView: 1.2,
    gap: 12,
  },
  onPrimaryCtaClick: () => console.log("Primary button clicked"),
  onChipClick: (chipId: string, tab: DynamicTab) =>
    console.log("Chip clicked:", chipId, tab),
};

export const Default: Story = {
  args: defaultArgs,
};

export const WithBottomCTA: Story = {
  args: {
    ...defaultArgs,
    cta: {
      text: "Browse All Cars",
    },
  },
};

export const DarkTheme: Story = {
  args: {
    ...defaultArgs,
    configuration: {
      ...defaultArgs.configuration,
      theme: "dark",
      backgroundColor: "#1e293b",
    },
    cta: {
      text: "View All Cars",
    },
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};

export const SingleTab: Story = {
  args: {
    ...defaultArgs,
    tabs: [
      {
        id: "all-cars",
        key: "allCars",
        name: "All Cars",
        label: "All Cars",
      },
    ],
    items: {
      allCars: sampleCarData,
    },
  },
};

export const WithCTADefaultThemeType: Story = {
  args: {
    ...defaultArgs,
    configuration: {
      ...defaultArgs.configuration,
      theme: "light",
      backgroundColor: "#ffffff",
    },
    cta: {
      text: "Browse More Cars",
      variant: "secondary",
    },
    themeType: "default",
  },
  parameters: {
    docs: {
      description: {
        story:
          "When themeType is 'default', the CTA will use the provided cta.variant (secondary here).",
      },
    },
  },
};

export const EmptyState: Story = {
  args: {
    ...defaultArgs,
    tabs: [
      {
        id: "empty",
        key: "empty",
        name: "No Cars",
        label: "No Cars",
      },
    ],
    items: {
      empty: [],
    },
  },
};

export const WithCustomImageLoader: Story = {
  args: {
    ...defaultArgs,
    ImageLoader: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
      <img
        {...props}
        style={{
          ...props.style,
          objectFit: "cover",
          filter: "saturate(1.05)",
        }}
      />
    ),
  },
};

export const WithHeaderTag: Story = {
  args: {
    ...defaultArgs,
    widgetHeader: {
      ...defaultArgs.widgetHeader,
      title: "Premium Collection",
      tag: "NEW",
      subTitle: "Luxury & Sports Cars",
    },
  },
};

export const SingleCarCard: Story = {
  args: {
    ...defaultArgs,
    tabs: [
      {
        id: "single-car",
        key: "singleCar",
        name: "Featured Car",
        label: "Featured Car",
      },
    ],
    items: {
      singleCar: [sampleCarData[0]],
    },
    configuration: {
      ...defaultArgs.configuration,
      cardsPerView: 1.2,
      gap: 16,
    },
  },
};

export const Interactive: Story = {
  render: (args) => {
    const [activeTabId, setActiveTabId] = React.useState<string>("featured");
    const [clickedCar] = React.useState<string>("");
    const [wishlistedCars, setWishlistedCars] = React.useState<Set<string>>(
      new Set(),
    );

    return (
      <div className="space-y-4">
        <DynamicTabbedSlider
          {...args}
          onChipClick={(chipId) => {
            setActiveTabId(chipId);
            console.log("Tab clicked:", chipId);
          }}
          onPrimaryCtaClick={() => console.log("Bottom CTA clicked")}
          onWishlist={(item) => {
            const carItem = item as CarItemProps;
            const newWishlisted = new Set(wishlistedCars);
            if (carItem.wishlisted) {
              newWishlisted.add(carItem.appointmentId);
            } else {
              newWishlisted.delete(carItem.appointmentId);
            }
            setWishlistedCars(newWishlisted);
            console.log(
              "Wishlist toggled:",
              carItem.appointmentId,
              carItem.wishlisted,
            );
          }}
        />

        <div className="p-4 bg-gray-100 rounded-lg text-sm space-y-2">
          <div>
            <strong>Active Tab:</strong> {activeTabId}
          </div>
          <div>
            <strong>Last Clicked Car:</strong> {clickedCar || "None"}
          </div>
          <div>
            <strong>Wishlisted Cars:</strong> {wishlistedCars.size}
          </div>
          <div className="text-xs text-gray-600">
            <strong>Note:</strong> Interactive example demonstrating external
            state management for active tabs and all event handlers.
          </div>
        </div>
      </div>
    );
  },
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example demonstrating external state management for active tabs and all event handlers.",
      },
    },
  },
};

export const AutoTabSwitching: Story = {
  render: (args) => {
    const [tabItems, setTabItems] = React.useState({
      featured: sampleCarData,
      luxury: luxuryCars,
      affordable: affordableCars,
    });

    const clearTab = (tabKey: string) => {
      setTabItems((prev) => ({
        ...prev,
        [tabKey]: [],
      }));
    };

    const resetTabs = () => {
      setTabItems({
        featured: sampleCarData,
        luxury: luxuryCars,
        affordable: affordableCars,
      });
    };

    return (
      <div className="space-y-4">
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => clearTab("featured")}
            className="px-3 py-1 bg-red-500 text-white rounded text-sm"
          >
            Clear Featured
          </button>
          <button
            onClick={() => clearTab("luxury")}
            className="px-3 py-1 bg-red-500 text-white rounded text-sm"
          >
            Clear Luxury
          </button>
          <button
            onClick={() => clearTab("affordable")}
            className="px-3 py-1 bg-red-500 text-white rounded text-sm"
          >
            Clear Affordable
          </button>
          <button
            onClick={resetTabs}
            className="px-3 py-1 bg-green-500 text-white rounded text-sm"
          >
            Reset All
          </button>
        </div>

        <DynamicTabbedSlider
          {...args}
          items={tabItems}
          onChipClick={(chipId) => {
            console.log("Tab switched to:", chipId);
          }}
        />

        <div className="p-4 bg-gray-100 rounded-lg text-sm space-y-2">
          <div className="text-xs text-gray-600">
            <strong>Test:</strong> Click "Clear Featured" while on Featured tab
            - should auto-switch to next available tab.
          </div>
        </div>
      </div>
    );
  },
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates auto tab switching when current tab becomes empty. Clear items from active tab to see automatic switching.",
      },
    },
  },
};

// OnView functionality demonstration
export const OnViewDemo: Story = {
  args: {
    widgetHeader: {
      title: "OnView Functionality Demo",
      subTitle: "Interactive View Detection",
      description: "Swipe through cars to see onView callback with widget data",
      cta: {
        text: "Learn more",
      },
    },
    tabs: [
      {
        id: "demo-cars",
        key: "demoCars",
        name: "Demo Cars",
        label: "Demo Cars",
      },
      {
        id: "test-cars",
        key: "testCars",
        name: "Test Cars",
        label: "Test Cars",
      },
    ],
    items: {
      demoCars: [
        {
          ...mockCarItem,
          id: "demo-1",
          appointmentId: "demo-1",
          carName: "Demo Car 1",
          year: "2023",
        } as DynamicTabbedSliderItem,
        {
          ...mockCarItem2,
          id: "demo-2",
          appointmentId: "demo-2",
          carName: "Demo Car 2",
          year: "2022",
        } as DynamicTabbedSliderItem,
        {
          ...mockCarItem,
          id: "demo-3",
          appointmentId: "demo-3",
          carName: "Demo Car 3",
          year: "2021",
        } as DynamicTabbedSliderItem,
        {
          ...mockCarItem2,
          id: "demo-4",
          appointmentId: "demo-4",
          carName: "Demo Car 4",
          year: "2020",
        } as DynamicTabbedSliderItem,
      ],
      testCars: [
        {
          ...luxuryCars[0],
          id: "test-1",
          appointmentId: "test-1",
          carName: "Test Luxury Car",
        } as DynamicTabbedSliderItem,
        {
          ...affordableCars[0],
          id: "test-2",
          appointmentId: "test-2",
          carName: "Test Budget Car",
        } as DynamicTabbedSliderItem,
      ],
    },
    configuration: {
      theme: "light",
      backgroundColor: "#f0f9ff",
      cardsPerView: 1.5,
      gap: 16,
    },
    cta: {
      text: "Explore View Functionality",
    },
  },
  render: (args) => (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto">
        <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            OnView Demo Instructions
          </h3>
          <p className="text-blue-700 mb-2">
            Swipe left/right through cars and switch tabs to see onView
            callbacks:
          </p>
          <ul className="list-disc list-inside text-blue-700 space-y-1">
            <li>
              <strong>Widget Data:</strong> Receives complete widget
              configuration and header
            </li>
            <li>
              <strong>Slide Index:</strong> Current position (1-based) within
              the active tab
            </li>
            <li>
              <strong>Tab Context:</strong> Works independently within each
              tab's context
            </li>
          </ul>
          <p className="text-blue-700 mt-2">
            Check the browser console to see detailed onView output with widget
            data, or open Storybook's Actions panel.
          </p>
        </div>
        <DynamicTabbedSlider
          {...args}
          onItemClick={(e, item) => {
            e.preventDefault();
            const carItem = item as CarItemProps;
            console.log("Car clicked:", {
              carName: carItem.carName,
              id: carItem.id,
            });
          }}
          onView={(item) => {
            console.log(`👁️ View callback triggered:`, {
              item,
            });
          }}
          onChipClick={(tabId) => {
            console.log("Tab switched:", tabId);
          }}
          onPrimaryCtaClick={() => {
            console.log("Primary CTA clicked");
          }}
          onWishlist={(item) => {
            const carItem = item as CarItemProps;
            console.log("Wishlist toggled:", carItem.carName);
          }}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: `
This story demonstrates the onView functionality for the Dynamic Tabbed Slider:

**How it works:**
- When you swipe to a new slide, onView is called with widget-level data
- Receives widgetHeader, configuration, cta, and current slide index (1-based)
- Simple and clean API focused on widget-level analytics
- Works independently within each tab's context
- Memoized for optimal performance

**Try it:**
1. Swipe left/right through cars in the current tab
2. Switch tabs and swipe through different car collections  
3. Open browser console or use Storybook's Actions panel to see outputs
4. Notice how onView provides complete widget context with each slide change

**Use cases:**
- Widget-level analytics tracking for tabbed sliders
- Understanding user engagement across different car categories
- Slide position tracking within each tab
- Tab-specific widget configuration analysis
        `,
      },
    },
  },
};
