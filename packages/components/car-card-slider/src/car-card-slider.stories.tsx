import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import CarCardSlider from "./index";
import type {
  CarCardSliderProps,
  CarCardSliderItem,
  CarCardSliderTab,
} from "./types";
import type { CompactCarCardProps } from "../../compact-car-card/src/types";

// Sample car data using the new simplified structure
const createCarItem = (
  id: string,
  overrides: Partial<CompactCarCardProps> = {},
): CarCardSliderItem => ({
  id,
  appointmentId: "1234567890",
  title: "2019 Tata Nexon",
  subtitle: "XMA ZXi Plus",
  listingPrice: { display: "₹4.31 lakh" },
  listingImage: {
    url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
    alt: "Tata Nexon car image",
  },
  businessTag: {
    key: "GS",
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
      alt: "",
    },
  },
  carCategory: {
    url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
    alt: "",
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
  emiDetails: { displayText: "EMI ₹8,426/m" },
  carInfoBadges: [
    { text: "27.10k km", variant: "neutral", stroke: false },
    { text: "Petrol", variant: "neutral", stroke: false },
    { text: "AUTO", variant: "neutral", stroke: false },
    { text: "HR-26", variant: "neutral", stroke: false },
  ],
  carTag: {
    displayText: "CERTIFIED",
    variant: "success",
    icon: "sparkle-filled",
  },
  ...overrides,
});

const sampleCarData = [
  createCarItem("12345"),
  createCarItem("12346", {
    title: "2020 Hyundai Creta",
    subtitle: "SX 1.5 Diesel",
    listingPrice: { display: "₹8.65 lakh" },
  }),
  createCarItem("12347", {
    title: "2021 Maruti Swift",
    subtitle: "VXI",
    listingPrice: { display: "₹5.20 lakh" },
  }),
];

const luxuryCars: CarCardSliderItem[] = [
  createCarItem("luxury-1", {
    title: "2023 BMW 3 Series",
    subtitle: "320d M Sport",
    listingPrice: { display: "₹52.50 lakh" },
    carTag: {
      displayText: "Recommended",
      variant: "primary",
      icon: "sparkle-filled",
    },
  }),
  createCarItem("luxury-2", {
    title: "2022 Audi A4",
    subtitle: "Premium Plus",
    listingPrice: { display: "₹48.00 lakh" },
  }),
];

const suvCars: CarCardSliderItem[] = [
  createCarItem("suv-1", {
    title: "2023 Toyota Fortuner",
    subtitle: "2.8 4x4 AT",
    listingPrice: { display: "₹38.50 lakh" },
  }),
  createCarItem("suv-2", {
    title: "2022 Mahindra XUV700",
    subtitle: "AX7 Diesel AT",
    listingPrice: { display: "₹24.50 lakh" },
  }),
];

const sedanCars: CarCardSliderItem[] = [
  createCarItem("sedan-1", {
    title: "2023 Honda City",
    subtitle: "VX CVT",
    listingPrice: { display: "₹14.50 lakh" },
  }),
  createCarItem("sedan-2", {
    title: "2023 Hyundai Verna",
    subtitle: "SX(O) Turbo DCT",
    listingPrice: { display: "₹16.50 lakh" },
  }),
];

const meta: Meta<typeof CarCardSlider> = {
  title: "Components/CarCardSlider",
  component: CarCardSlider,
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
          "A dynamic tabbed slider component that displays compact car cards with navigation tabs, built using CompactCarCard components, Chips for navigation, and Slider for horizontal scrolling.",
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
    onWishlistClick: {
      action: "wishlist-toggled",
      description: "Callback when car wishlist status changes",
    },
    onItemClick: {
      action: "item-clicked",
      description: "Callback when a car card is clicked",
    },
    onEmiClick: {
      action: "emi-clicked",
      description: "Callback when EMI details are clicked on a car card",
    },
    onAssuranceClick: {
      action: "assurance-clicked",
      description: "Callback when assurance section is clicked on a car card",
    },
    onBusinessTagClick: {
      action: "business-tag-clicked",
      description: "Callback when business tag is clicked on a car card",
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
    onDiscountDataClick: {
      action: "discount-data-clicked",
      description: "Callback when discount data item is clicked",
    },
    tabsVariant: {
      control: { type: "select" },
      options: ["default", "inverse", "translucent"],
      description: "Theme for the tab chips",
    },
    isLoading: {
      description: "Loading state for the slider",
      control: "boolean",
    },
    ImageLoader: {
      description: "Optional custom image loader component to render images",
      control: false,
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultArgs: Partial<CarCardSliderProps> = {
  widgetHeader: {
    title: "Featured Cars",
    description: "Explore our curated selection of quality vehicles",
    cta: {
      text: "View All",
    },
  },
  tabs: [
    { id: "featured", key: "featured", name: "Featured", label: "Featured" },
    { id: "luxury", key: "luxury", name: "Luxury", label: "Luxury" },
    { id: "suv", key: "suv", name: "SUV", label: "SUV" },
    { id: "sedan", key: "sedan", name: "Sedan", label: "Sedan" },
  ],
  items: {
    featured: sampleCarData,
    luxury: luxuryCars,
    suv: suvCars,
    sedan: sedanCars,
  },
  configuration: {
    theme: "light",
    gap: 16,
  },
  tabsVariant: "default",
  onPrimaryCtaClick: () => console.log("Primary button clicked"),
  onChipClick: (chipId: string, tab: CarCardSliderTab) =>
    console.log("Chip clicked:", chipId, tab),
};

export const Default: Story = {
  render: (args) => {
    const [wishlistedCars, setWishlistedCars] = React.useState<Set<string>>(
      new Set(),
    );

    return (
      <CarCardSlider
        {...args}
        isWishlistedCar={(id) => wishlistedCars.has(id)}
        onWishlistClick={(item) => {
          const newWishlisted = new Set(wishlistedCars);
          if (wishlistedCars.has(item.id)) {
            newWishlisted.delete(item.id);
          } else {
            newWishlisted.add(item.id);
          }
          setWishlistedCars(newWishlisted);
          console.log("Wishlist toggled:", item.id);
        }}
      />
    );
  },
  args: defaultArgs,
};

export const WithBottomCTA: Story = {
  render: (args) => {
    const [wishlistedCars, setWishlistedCars] = React.useState<Set<string>>(
      new Set(),
    );

    return (
      <CarCardSlider
        {...args}
        isWishlistedCar={(id) => wishlistedCars.has(id)}
        onWishlistClick={(item) => {
          const newWishlisted = new Set(wishlistedCars);
          if (wishlistedCars.has(item.id)) {
            newWishlisted.delete(item.id);
          } else {
            newWishlisted.add(item.id);
          }
          setWishlistedCars(newWishlisted);
        }}
      />
    );
  },
  args: {
    ...defaultArgs,
    cta: {
      text: "Browse All Cars",
      variant: "secondary",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default (custom) mode: CTA variant adapts to configuration.theme (primary on light, white on dark).",
      },
    },
  },
};

export const WithCTAVariants: Story = {
  render: (args) => {
    const [wishlistedCars, setWishlistedCars] = React.useState<Set<string>>(
      new Set(),
    );

    return (
      <div className="space-y-8">
        <div>
          <p className="text-sm text-gray-600 mb-2">Primary (default)</p>
          <CarCardSlider
            {...args}
            cta={{ text: "Primary CTA", variant: "primary" }}
            isWishlistedCar={(id) => wishlistedCars.has(id)}
            onWishlistClick={(item) => {
              const newWishlisted = new Set(wishlistedCars);
              if (wishlistedCars.has(item.id)) {
                newWishlisted.delete(item.id);
              } else {
                newWishlisted.add(item.id);
              }
              setWishlistedCars(newWishlisted);
            }}
          />
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-2">Secondary</p>
          <CarCardSlider
            {...args}
            cta={{ text: "Secondary CTA", variant: "secondary" }}
            isWishlistedCar={(id) => wishlistedCars.has(id)}
            onWishlistClick={(item) => {
              const newWishlisted = new Set(wishlistedCars);
              if (wishlistedCars.has(item.id)) {
                newWishlisted.delete(item.id);
              } else {
                newWishlisted.add(item.id);
              }
              setWishlistedCars(newWishlisted);
            }}
          />
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-2">Tertiary</p>
          <CarCardSlider
            {...args}
            cta={{ text: "Tertiary CTA", variant: "tertiary" }}
            isWishlistedCar={(id) => wishlistedCars.has(id)}
            onWishlistClick={(item) => {
              const newWishlisted = new Set(wishlistedCars);
              if (wishlistedCars.has(item.id)) {
                newWishlisted.delete(item.id);
              } else {
                newWishlisted.add(item.id);
              }
              setWishlistedCars(newWishlisted);
            }}
          />
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-2">With Leading Icon</p>
          <CarCardSlider
            {...args}
            cta={{
              text: "Browse All",
              variant: "primary",
              icon: { name: "arrow-left-line" },
            }}
            isWishlistedCar={(id) => wishlistedCars.has(id)}
            onWishlistClick={(item) => {
              const newWishlisted = new Set(wishlistedCars);
              if (wishlistedCars.has(item.id)) {
                newWishlisted.delete(item.id);
              } else {
                newWishlisted.add(item.id);
              }
              setWishlistedCars(newWishlisted);
            }}
          />
        </div>
      </div>
    );
  },
  args: {
    ...defaultArgs,
    widgetHeader: undefined,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates different CTA button variants: primary, secondary, tertiary, and with icon.",
      },
    },
  },
};

export const DarkTheme: Story = {
  render: (args) => {
    const [wishlistedCars, setWishlistedCars] = React.useState<Set<string>>(
      new Set(),
    );

    return (
      <CarCardSlider
        {...args}
        isWishlistedCar={(id) => wishlistedCars.has(id)}
        onWishlistClick={(item) => {
          const newWishlisted = new Set(wishlistedCars);
          if (wishlistedCars.has(item.id)) {
            newWishlisted.delete(item.id);
          } else {
            newWishlisted.add(item.id);
          }
          setWishlistedCars(newWishlisted);
        }}
      />
    );
  },
  args: {
    ...defaultArgs,
    configuration: {
      ...defaultArgs.configuration,
      theme: "dark",
      backgroundColor: "#1e293b",
    },
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};

export const Interactive: Story = {
  render: (args) => {
    const [activeTabId, setActiveTabId] = React.useState<string>("featured");
    const [clickedCar, setClickedCar] = React.useState<string>("");
    const [lastAction, setLastAction] = React.useState<string>("");
    const [wishlistedCars, setWishlistedCars] = React.useState<Set<string>>(
      new Set(),
    );

    return (
      <div className="space-y-4">
        <CarCardSlider
          {...args}
          isWishlistedCar={(id) => wishlistedCars.has(id)}
          onChipClick={(chipId) => {
            setActiveTabId(chipId);
            setLastAction(`Tab clicked: ${chipId}`);
            console.log("Tab clicked:", chipId);
          }}
          onPrimaryCtaClick={() => {
            setLastAction("Bottom CTA clicked");
            console.log("Bottom CTA clicked");
          }}
          onItemClick={(e, item) => {
            const carItem = item as CompactCarCardProps & { id: string };
            setClickedCar(carItem.title);
            setLastAction(`Car clicked: ${carItem.title}`);
            console.log("Car clicked:", carItem.title);
          }}
          onWishlistClick={(item) => {
            const newWishlisted = new Set(wishlistedCars);
            if (wishlistedCars.has(item.id)) {
              newWishlisted.delete(item.id);
            } else {
              newWishlisted.add(item.id);
            }
            setWishlistedCars(newWishlisted);
            setLastAction(`Wishlist toggled: ${item.id}`);
            console.log("Wishlist toggled:", item.id);
          }}
          onEmiClick={(item) => {
            const carItem = item as CompactCarCardProps & { id: string };
            setLastAction(`EMI clicked: ${carItem.title}`);
            console.log("EMI clicked:", carItem.title);
          }}
          onAssuranceClick={(assurance, item) => {
            const carItem = item as CompactCarCardProps & { id: string };
            setLastAction(`Assurance clicked: ${carItem.title}`);
            console.log("Assurance clicked:", assurance, carItem.title);
          }}
          onBusinessTagClick={(businessTag, item) => {
            const carItem = item as CompactCarCardProps & { id: string };
            setLastAction(`Business tag clicked: ${carItem.title}`);
            console.log("Business tag clicked:", businessTag, carItem.title);
          }}
          onDiscountDataClick={(e, item) => {
            setLastAction(`Discount clicked: ${item.text}`);
            console.log("Discount data clicked:", item);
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
          <div>
            <strong>Last Action:</strong> {lastAction || "None"}
          </div>
          <div className="text-xs text-gray-600">
            <strong>Note:</strong> Interactive example demonstrating all event
            handlers including EMI, Assurance, Business Tag, and Discount Data
            clicks.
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
          "Interactive example demonstrating external state management for active tabs and all event handlers including EMI, Assurance, Business Tag, and Discount Data clicks.",
      },
    },
  },
};

export const LoadingState: Story = {
  render: (args) => {
    return <CarCardSlider {...args} />;
  },
  args: {
    ...defaultArgs,
    isLoading: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Loading state displays skeleton cards while data is being fetched.",
      },
    },
  },
};

export const SkeletonWithHeader: Story = {
  render: (args) => <CarCardSlider {...args} />,
  args: {
    ...defaultArgs,
    isLoading: true,
    widgetHeader: {
      title: "Featured Cars",
      description: "Explore our curated selection of quality vehicles",
      cta: { text: "View All" },
    },
    cta: {
      text: "Browse All Cars",
      variant: "primary",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Full skeleton state with header, shimmer tab pills, skeleton car cards, and CTA button — represents the complete loading layout before data arrives.",
      },
    },
  },
};

export const SkeletonDarkTheme: Story = {
  render: (args) => <CarCardSlider {...args} />,
  args: {
    ...defaultArgs,
    isLoading: true,
    configuration: {
      theme: "dark",
      backgroundColor: "#1e293b",
      gap: 16,
    },
    widgetHeader: {
      title: "Recommended for You",
      description: "Cars tailored to your preferences",
    },
  },
  parameters: {
    backgrounds: { default: "dark" },
    docs: {
      description: {
        story: "Skeleton loading state on a dark theme background.",
      },
    },
  },
};

export const SkeletonToLoaded: Story = {
  render: (args) => {
    const [loading, setLoading] = React.useState(true);
    const [wishlistedCars, setWishlistedCars] = React.useState<Set<string>>(
      new Set(),
    );

    React.useEffect(() => {
      const timer = setTimeout(() => setLoading(false), 2000);
      return () => clearTimeout(timer);
    }, []);

    return (
      <div className="space-y-4">
        <CarCardSlider
          {...args}
          isLoading={loading}
          isWishlistedCar={(id) => wishlistedCars.has(id)}
          onWishlistClick={(item) => {
            const next = new Set(wishlistedCars);
            if (next.has(item.id)) next.delete(item.id);
            else next.add(item.id);
            setWishlistedCars(next);
          }}
        />
        <div className="px-3">
          <button
            onClick={() => setLoading((v) => !v)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm"
          >
            {loading ? "Show Loaded" : "Show Skeleton"}
          </button>
        </div>
      </div>
    );
  },
  args: {
    ...defaultArgs,
    cta: { text: "View All Cars" },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the transition from skeleton loading state to fully loaded cards. Auto-transitions after 2 seconds, or toggle manually.",
      },
    },
  },
};
