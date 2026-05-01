import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import DynamicTabbedCardSlider from "./index";
import type {
  DynamicTabbedCardSliderCarItem,
  DynamicTabbedCardSliderShowroomItem,
  DynamicTabbedCardSliderVideoItem,
  DynamicTabbedCardSliderTestimonialItem,
  DynamicTabbedCardSliderBlogItem,
  DynamicTabbedCardSliderFeedbackCardItem,
  DynamicTab,
  DynamicCarSliderProps,
  DynamicShowroomSliderProps,
  DynamicVideoSliderProps,
  DynamicTestimonialSliderProps,
  DynamicBlogSliderProps,
  DynamicFeedbackCardSliderProps,
} from "./types";
import { CardTypeEnum } from "./types";

// Sample car data for stories (CarCardV4 format)
const mockCarItem: DynamicTabbedCardSliderCarItem = {
  id: "11030394796",
  appointmentId: "11030394796",
  title: "2021 Mahindra Thar",
  subtitle: "LX P 4WD AT CONVERTIBLE",
  listingPrice: {
    display: "₹15.69 lakh",
  },
  listingImage: {
    url: "https://media.cars24.com/hello-ar/dev/uploads/no_bg/5f645c6a-fe7a-11f0-bd51-02ede2007fbe/697db452cfaadfe766b3cdf1/14f4cbeb-c41e-4221-b067-925868c40852/slot/1-7-Exterior-10057569738-ed6d3f06ae95474ab0f5ec33330121e1-Exterior-7.png.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    alt: "Mahindra Thar",
  },
  businessTag: {
    key: "GS",
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
      alt: "Cars24 Owned Stock",
    },
  },
  usp: {
    text: "Top Model",
    color: "#368C61",
    icon: { name: "steering-wheel-car", color: "#368C61" },
    bgColor: ["#FFF 0%", "#F0FDF4 100%"],
  },
  discountData: {
    items: [
      { color: "#368C61", text: "Save ₹1.27 lakh", bold: true },
      { color: "grey", text: "vs new car", strikeThrough: true },
    ],
  },
  emiDetails: {
    displayText: "EMI ₹29,864/m",
  },
  carInfoBadges: [
    { text: "5.30k km", variant: "neutral", stroke: false },
    { text: "Petrol", variant: "neutral", stroke: false },
    { text: "AUTO", variant: "neutral", stroke: false },
    { text: "HR-26", variant: "neutral", stroke: false },
  ],
};

const mockCarItem2: DynamicTabbedCardSliderCarItem = {
  id: "10096092724",
  appointmentId: "10096092724",
  title: "2018 Hyundai Creta",
  subtitle: "1.6 E + VTVT",
  listingPrice: {
    display: "₹8.65 lakh",
  },
  listingImage: {
    url: "https://media.cars24.com/hello-ar/dev/uploads/no_bg/5f645c6a-fe7a-11f0-bd51-02ede2007fbe/697db452cfaadfe766b3cdf1/14f4cbeb-c41e-4221-b067-925868c40852/slot/1-7-Exterior-10057569738-ed6d3f06ae95474ab0f5ec33330121e1-Exterior-7.png.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    alt: "Hyundai Creta",
  },
  businessTag: {
    key: "GS",
    media: {
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
      alt: "Cars24 Owned Stock",
    },
  },
  discountData: {
    items: [{ color: "#2563EB", text: "₹64,000 off", bold: true }],
  },
  emiDetails: {
    displayText: "EMI ₹16,464/m",
  },
  carInfoBadges: [
    { text: "51.74k km", variant: "neutral", stroke: false },
    { text: "Petrol", variant: "neutral", stroke: false },
    { text: "MANUAL", variant: "neutral", stroke: false },
    { text: "HR-26", variant: "neutral", stroke: false },
  ],
};

const mockCarItem3: DynamicTabbedCardSliderCarItem = {
  id: "10096092725",
  appointmentId: "10096092725",
  title: "2020 Maruti Baleno",
  subtitle: "Alpha CVT",
  listingPrice: {
    display: "₹7.25 lakh",
  },
  listingImage: {
    url: "https://media.cars24.com/hello-ar/dev/uploads/no_bg/5f645c6a-fe7a-11f0-bd51-02ede2007fbe/697db452cfaadfe766b3cdf1/14f4cbeb-c41e-4221-b067-925868c40852/slot/1-7-Exterior-10057569738-ed6d3f06ae95474ab0f5ec33330121e1-Exterior-7.png.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    alt: "Maruti Baleno",
  },
  emiDetails: {
    displayText: "EMI ₹11,800/m",
  },
  carInfoBadges: [
    { text: "25.10k km", variant: "neutral", stroke: false },
    { text: "Petrol", variant: "neutral", stroke: false },
    { text: "CVT", variant: "neutral", stroke: false },
  ],
  carTag: {
    displayText: "Hot Deal",
    variant: "warning",
    icon: "fire",
  },
};

const mockCarItem4: DynamicTabbedCardSliderCarItem = {
  id: "10096092726",
  appointmentId: "10096092726",
  title: "2022 Tata Nexon",
  subtitle: "XMA ZXi Plus",
  listingPrice: {
    display: "₹9.50 lakh",
  },
  listingImage: {
    url: "https://media.cars24.com/hello-ar/dev/uploads/no_bg/5f645c6a-fe7a-11f0-bd51-02ede2007fbe/697db452cfaadfe766b3cdf1/14f4cbeb-c41e-4221-b067-925868c40852/slot/1-7-Exterior-10057569738-ed6d3f06ae95474ab0f5ec33330121e1-Exterior-7.png.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    alt: "Tata Nexon",
  },
  usp: {
    text: "Low KM",
    color: "#2563EB",
    icon: { name: "speedometer", color: "#2563EB" },
    bgColor: ["#FFF 0%", "#EFF6FF 100%"],
  },
  emiDetails: {
    displayText: "EMI ₹15,200/m",
  },
  carInfoBadges: [
    { text: "12.50k km", variant: "neutral", stroke: false },
    { text: "Petrol", variant: "neutral", stroke: false },
    { text: "AUTO", variant: "neutral", stroke: false },
  ],
};

const sampleCarData = [mockCarItem, mockCarItem2, mockCarItem3, mockCarItem4];

const luxuryCars: DynamicTabbedCardSliderCarItem[] = [
  {
    id: "luxury-1",
    appointmentId: "luxury-1",
    title: "2023 BMW 3 Series",
    subtitle: "320d M Sport",
    listingPrice: {
      display: "₹52.50 lakh",
    },
    listingImage: {
      url: "https://media.cars24.com/hello-ar/dev/uploads/no_bg/5f645c6a-fe7a-11f0-bd51-02ede2007fbe/697db452cfaadfe766b3cdf1/14f4cbeb-c41e-4221-b067-925868c40852/slot/1-7-Exterior-10057569738-ed6d3f06ae95474ab0f5ec33330121e1-Exterior-7.png.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
      alt: "BMW 3 Series",
    },
    businessTag: {
      key: "LUXURY",
      media: {
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
        alt: "Cars24 Owned Stock",
      },
    },
    discountData: {
      items: [{ color: "#7C3AED", text: "Save ₹2.5 lakh", bold: true }],
    },
    emiDetails: {
      displayText: "EMI ₹92,400/m",
    },
    carInfoBadges: [
      { text: "12k km", variant: "neutral", stroke: false },
      { text: "Diesel", variant: "neutral", stroke: false },
      { text: "AUTO", variant: "neutral", stroke: false },
    ],
    carTag: {
      displayText: "Luxury",
      variant: "default",
      icon: "diamond-shine",
    },
  },
];

const affordableCars: DynamicTabbedCardSliderCarItem[] = [
  {
    id: "affordable-1",
    appointmentId: "affordable-1",
    title: "2021 Maruti Alto",
    subtitle: "VXI",
    listingPrice: {
      display: "₹4.20 lakh",
    },
    listingImage: {
      url: "https://media.cars24.com/hello-ar/dev/uploads/no_bg/5f645c6a-fe7a-11f0-bd51-02ede2007fbe/697db452cfaadfe766b3cdf1/14f4cbeb-c41e-4221-b067-925868c40852/slot/1-7-Exterior-10057569738-ed6d3f06ae95474ab0f5ec33330121e1-Exterior-7.png.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
      alt: "Maruti Alto",
    },
    discountData: {
      items: [{ color: "#368C61", text: "12% off", bold: true }],
    },
    emiDetails: {
      displayText: "EMI ₹7,400/m",
    },
    carInfoBadges: [
      { text: "28k km", variant: "neutral", stroke: false },
      { text: "Petrol", variant: "neutral", stroke: false },
      { text: "MANUAL", variant: "neutral", stroke: false },
    ],
  },
];

const meta: Meta<typeof DynamicTabbedCardSlider> = {
  title: "Components/DynamicTabbedCardSlider",
  component: DynamicTabbedCardSlider,
  decorators: [
    (Story) => (
      <div style={{ width: "100%", margin: "0 auto" }}>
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
      description: "Array of tab configurations with nested items",
    },
    widgetHeader: {
      description:
        "Header configuration with title, subtitle, description, and CTA",
    },
    configuration: {
      description:
        "Slider configuration including theme, cards per view, spacing, and showControls (boolean to show/hide arrows and gradient)",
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
type CarStory = StoryObj<DynamicCarSliderProps>;
type ShowroomStory = StoryObj<DynamicShowroomSliderProps>;
type VideoStory = StoryObj<DynamicVideoSliderProps>;
type TestimonialStory = StoryObj<DynamicTestimonialSliderProps>;
type BlogStory = StoryObj<DynamicBlogSliderProps>;
type FeedbackCardStory = StoryObj<DynamicFeedbackCardSliderProps>;

const defaultArgs: DynamicCarSliderProps = {
  type: CardTypeEnum.Car,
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
      text: "Featured",
      items: sampleCarData,
    },
    {
      id: "luxury",
      key: "luxury",
      text: "Luxury",
      items: luxuryCars,
    },
    {
      id: "affordable",
      key: "affordable",
      text: "Budget-Friendly",
      items: affordableCars,
    },
  ],
  configuration: {
    theme: "light",
    cardsPerView: 1.2,
    gap: 12,
  },
  onPrimaryCtaClick: () => console.log("Primary button clicked"),
  onChipClick: (
    chipId: string,
    tab: DynamicTab<DynamicTabbedCardSliderCarItem>,
  ) => console.log("Chip clicked:", chipId, tab),
};

export const Default: CarStory = {
  args: defaultArgs,
};

export const WithBottomCTA: CarStory = {
  args: {
    ...defaultArgs,
    cta: {
      text: "Browse All Cars",
    },
  },
};

export const DarkTheme: CarStory = {
  args: {
    ...defaultArgs,
    configuration: {
      ...defaultArgs.configuration,
      theme: "dark",
      backgroundColor: "#1f2937",
    },
  },
};

export const SingleTab: CarStory = {
  args: {
    ...defaultArgs,
    tabs: [
      {
        id: "all-cars",
        key: "allCars",
        text: "All Cars",
        items: sampleCarData,
      },
    ],
  },
};

export const ViewTracking: CarStory = {
  args: {
    ...defaultArgs,
    onView: (item, index) => {
      console.log("View tracked:", {
        index,
        title: (item as DynamicTabbedCardSliderCarItem).title,
        id: (item as DynamicTabbedCardSliderCarItem).id,
      });
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the onView callback which triggers on slide change with the viewed item and index.",
      },
    },
  },
};

export const AutoTabSwitching: CarStory = {
  render: (args: DynamicCarSliderProps) => {
    const [tabs, setTabs] = React.useState(args.tabs || []);

    const clearTab = (tabKey: string) => {
      setTabs((prevTabs) =>
        prevTabs.map((tab) =>
          tab.key === tabKey ? { ...tab, items: [] } : tab,
        ),
      );
    };

    const resetTabs = () => {
      setTabs([
        {
          id: "featured",
          key: "featured",
          text: "Featured",
          items: sampleCarData,
        },
        { id: "luxury", key: "luxury", text: "Luxury", items: luxuryCars },
        {
          id: "affordable",
          key: "affordable",
          text: "Budget-Friendly",
          items: affordableCars,
        },
      ]);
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

        <DynamicTabbedCardSlider
          {...args}
          tabs={tabs}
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
          "Example showing how the component handles dynamic changes to tab items. Use buttons to clear/reset tabs.",
      },
    },
  },
};

export const OnViewDemo: CarStory = {
  args: {
    ...defaultArgs,
    widgetHeader: {
      title: "Event Tracking Demo",
      subTitle: "All handlers enabled",
      tag: "Analytics",
      description: "Interact with cars and tabs to see events",
      cta: {
        text: "View All",
      },
    },
  },
};

export const AllEventHandlers: CarStory = {
  render: (args: DynamicCarSliderProps) => (
    <div className="space-y-4">
      <div className="p-4 bg-blue-50 rounded-lg">
        <h3 className="font-semibold text-blue-900 mb-2">Event Testing</h3>
        <p className="text-blue-700 mb-2">
          Trigger events and check the browser console / Storybook Actions for
          callbacks:
        </p>
        <ul className="list-disc list-inside text-blue-700 space-y-1">
          <li>
            <strong>Widget Data:</strong> Receives complete widget configuration
            and header
          </li>
          <li>
            <strong>Slide Index:</strong> Current position (1-based) within the
            active tab
          </li>
          <li>
            <strong>Tab Context:</strong> Works independently within each tab's
            context
          </li>
        </ul>
        <p className="text-blue-700 mt-2">
          Check the browser console to see detailed onView output with widget
          data, or open Storybook's Actions panel.
        </p>
      </div>
      <DynamicTabbedCardSlider
        {...args}
        onItemClick={(e, item) => {
          e.preventDefault();
          const carItem = item as DynamicTabbedCardSliderCarItem;
          console.log("Car clicked:", {
            title: carItem.title,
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
          const carItem = item as DynamicTabbedCardSliderCarItem;
          console.log("Wishlist toggled:", carItem.title);
        }}
      />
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

// Sample data for other card types
const mockShowroomItems: DynamicTabbedCardSliderShowroomItem[] = [
  {
    id: "362",
    location: {
      leftText: "4.5km away",
      rightIcon: "arrow-lbow-up-right",
      rightText: "Get directions",
    },
    locationRedirection: {
      action: "DEEP_LINK",
      data: { url: "https://maps.app.goo.gl/QkCKS6aKBTDUDCCv6" },
      ga: {
        eventAction: "action_clicked",
        eventCategory: "showroom_location_click",
        eventLabel: "showroom_location_click",
      },
    },
    media: {
      alt: "CARS24 Plus Showroom",
      fallbackUrl:
        "https://fastly-production.24c.in/india/homepage/3x-Photos/Group%20638908.png",
      type: "image",
    },
    numberOfCars: "7+ cars",
    primaryCta: {
      redirection: {
        action: "DEEP_LINK",
        data: { code: "LC_345", url: "https://example.com/hub" },
        ga: {
          eventAction: "action_clicked",
          eventCategory: "view_all_click",
          eventLabel: "view_all_click",
        },
      },
      text: "View showroom",
    },
    secondaryCta: {
      leftIcon: "call-outline",
      redirection: {
        action: "DEEP_LINK",
        data: { url: "+919876543210" },
        ga: {
          eventAction: "action_clicked",
          eventCategory: "call_click",
          eventLabel: "call_click",
        },
      },
      text: "Call us now",
    },
    showroomStatus: {
      leftText: "Open",
      rightText: "Closes at 08:00 PM",
      statusColor: "#008236",
    },
    viewGa: {
      eventAction: "user_car",
      eventCategory: "super_app_sdk_home_page",
      eventLabel: "all",
    },
    title: "CARS24 Plus - Piyush Mahendra Mall",
    subTitle: "Sector 56, Gurgaon",
  },
  {
    id: "363",
    location: {
      leftText: "2.1km away",
      rightIcon: "arrow-lbow-up-right",
      rightText: "Get directions",
    },
    locationRedirection: {
      action: "DEEP_LINK",
      data: { url: "https://maps.app.goo.gl/example" },
      ga: {
        eventAction: "action_clicked",
        eventCategory: "showroom_location_click",
        eventLabel: "showroom_location_click",
      },
    },
    media: {
      alt: "CARS24 Plus DLF Mall",
      fallbackUrl:
        "https://fastly-production.24c.in/india/homepage/3x-Photos/Group%20638908.png",
      type: "image",
    },
    numberOfCars: "85+ cars",
    primaryCta: {
      redirection: {
        action: "DEEP_LINK",
        data: { code: "LC_346", url: "https://example.com/hub" },
        ga: {
          eventAction: "action_clicked",
          eventCategory: "view_all_click",
          eventLabel: "view_all_click",
        },
      },
      text: "View showroom",
    },
    secondaryCta: {
      leftIcon: "call-outline",
      redirection: {
        action: "DEEP_LINK",
        data: { url: "+919876543211" },
        ga: {
          eventAction: "action_clicked",
          eventCategory: "call_click",
          eventLabel: "call_click",
        },
      },
      text: "Call us now",
    },
    showroomStatus: {
      leftText: "Open",
      rightText: "Closes at 10:00 PM",
      statusColor: "#008236",
    },
    viewGa: {
      eventAction: "user_car",
      eventCategory: "super_app_sdk_home_page",
      eventLabel: "all",
    },
    title: "CARS24 Plus - DLF Mall of India",
    subTitle: "Sector 18, Noida",
  },
];

const mockVideoItems: DynamicTabbedCardSliderVideoItem[] = [
  {
    title: "2019 Tata Nexon Review",
    description: "XMA ZXi Plus - Full Review",
    videoProps: {
      src: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      light:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
    },
  },
  {
    title: "2023 BMW M2 Sport",
    description: "Performance Review",
    value: "100",
    videoProps: {
      src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      light:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
    },
  },
  {
    title: "2023 BMW M2 Sport",
    description: "Performance Review",
    videoProps: {
      src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      light:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
    },
  },
  {
    title: "2023 BMW M2 Sport",
    description: "Performance Review",
    videoProps: {
      src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      light:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
    },
  },
  {
    title: "2023 BMW M2 Sport",
    description: "Performance Review",
    videoProps: {
      src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      light:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
    },
  },
  {
    title: "2023 BMW M2 Sport",
    description: "Performance Review",
    videoProps: {
      src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      light:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
    },
  },
  {
    title: "2023 BMW M2 Sport",
    description: "Performance Review",
    videoProps: {
      src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      light:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
    },
  },
  {
    title: "2023 BMW M2 Sport",
    description: "Performance Review",
    videoProps: {
      src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      light:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
    },
  },
];

const mockTestimonialItems: DynamicTabbedCardSliderTestimonialItem[] = [
  {
    id: "testimonial-1",
    text: "The car appeared to be in pristine condition. The report revealed detailed information that helped me make an informed decision.",
    title: "Mr. Pushkar Mehta",
    subTitle: {
      leftText: "bought vehicle history report",
      rightText: "12 Aug, 2025",
    },
    via: "Product Review",
    rating: { value: 4.5, totalCount: 5 },
    media: {
      url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      type: "image",
      alt: "Customer photo",
    },
  },
  {
    id: "testimonial-2",
    text: "Outstanding service! The team went above and beyond to ensure everything was perfect. I couldn't be happier with the results.",
    title: "Ms. Priya Sharma",
    subTitle: {
      leftText: "purchased premium package",
      rightText: "10 Aug, 2025",
    },
    rating: { value: 4.5, totalCount: 5 },
    media: {
      url: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      type: "image",
      alt: "Customer photo",
    },
  },
  {
    id: "testimonial-3",
    text: "Bought my first car through CARS24 and the experience was seamless. The documentation process was hassle-free and transparent.",
    title: "Mr. Rajesh Kumar",
    subTitle: {
      leftText: "bought Hyundai Creta",
      rightText: "08 Aug, 2025",
    },
    via: "Google Review",
    rating: { value: 5, totalCount: 5 },
    media: {
      url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      type: "image",
      alt: "Customer photo",
    },
  },
  {
    id: "testimonial-4",
    text: "The financing options were flexible and the interest rates were competitive. The loan approval took just 2 hours!",
    title: "Ms. Anita Desai",
    subTitle: {
      leftText: "financed through CARS24",
      rightText: "05 Aug, 2025",
    },
    rating: { value: 4, totalCount: 5 },
    media: {
      url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      type: "image",
      alt: "Customer photo",
    },
  },
  {
    id: "testimonial-5",
    text: "Sold my old car within 30 minutes at a great price. The entire process from inspection to payment was incredibly smooth.",
    title: "Mr. Vikram Singh",
    subTitle: {
      leftText: "sold car to CARS24",
      rightText: "02 Aug, 2025",
    },
    via: "App Review",
    rating: { value: 5, totalCount: 5 },
    media: {
      url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      type: "image",
      alt: "Customer photo",
    },
  },
  {
    id: "testimonial-6",
    text: "The 7-day return policy gave me confidence to buy online. The car was exactly as described and in excellent condition.",
    title: "Ms. Neha Agarwal",
    subTitle: {
      leftText: "bought Maruti Swift",
      rightText: "28 Jul, 2025",
    },
    rating: { value: 4.5, totalCount: 5 },
    media: {
      url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      type: "image",
      alt: "Customer photo",
    },
  },
  {
    id: "testimonial-7",
    text: "Great customer support throughout the buying journey. They answered all my queries patiently and helped me choose the right car.",
    title: "Mr. Arun Patel",
    subTitle: {
      leftText: "bought Tata Nexon",
      rightText: "25 Jul, 2025",
    },
    via: "Website Review",
    rating: { value: 4.5, totalCount: 5 },
    media: {
      url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face",
      type: "image",
      alt: "Customer photo",
    },
  },
  {
    id: "testimonial-8",
    text: "The free RC transfer and insurance assistance saved me so much time and money. Highly recommend CARS24 to everyone!",
    title: "Ms. Kavitha Rao",
    subTitle: {
      leftText: "bought Honda City",
      rightText: "20 Jul, 2025",
    },
    rating: { value: 5, totalCount: 5 },
    media: {
      url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&crop=face",
      type: "image",
      alt: "Customer photo",
    },
  },
];

const mockFeedbackCardItems: DynamicTabbedCardSliderFeedbackCardItem[] = [
  {
    id: "feedback-1",
    cardType: CardTypeEnum.FeedbackCard,
    properties: {
      user: {
        title: "Rahul Sharma",
        description: "Verified Buyer",
        media: {
          url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
          type: "image",
          alt: "Rahul Sharma",
        },
      },
      rating: {
        star: 5,
        description: "Excellent Experience",
      },
      body: {
        header: "Best car buying experience ever!",
        description:
          "I bought a 2022 Honda City from CARS24 and the entire process was seamless. The car was in excellent condition, exactly as described. The documentation was hassle-free and the team was very helpful throughout.",
        collapse: {
          moreCtaText: "View more",
          lessCtaText: "View less",
        },
      },
    },
  },
  {
    id: "feedback-2",
    cardType: CardTypeEnum.FeedbackCard,
    properties: {
      user: {
        title: "Priya Patel",
        description: "First-time Buyer",
        media: {
          url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
          type: "image",
          alt: "Priya Patel",
        },
      },
      rating: {
        star: 4.5,
        description: "Great Service",
      },
      body: {
        header: "Transparent pricing and quality cars",
        description:
          "As a first-time buyer, I was nervous about purchasing a used car. CARS24 made it easy with their detailed inspection reports and transparent pricing. The 7-day return policy gave me peace of mind.",
        collapse: {
          moreCtaText: "Read more",
          lessCtaText: "Show less",
        },
      },
    },
  },
  {
    id: "feedback-3",
    cardType: CardTypeEnum.FeedbackCard,
    properties: {
      user: {
        title: "Amit Kumar",
        description: "Repeat Customer",
        media: {
          url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
          type: "image",
          alt: "Amit Kumar",
        },
      },
      rating: {
        star: 5,
        description: "Outstanding",
      },
      body: {
        header: "Third car from CARS24!",
        description:
          "This is my third purchase from CARS24 and they never disappoint. The financing options are competitive, the cars are well-maintained, and the customer service is top-notch. Highly recommend to everyone!",
        collapse: {
          moreCtaText: "Read more",
          lessCtaText: "Show less",
        },
      },
    },
  },
  {
    id: "feedback-4",
    cardType: CardTypeEnum.FeedbackCard,
    properties: {
      user: {
        title: "Sneha Reddy",
        description: "Business Owner",
        media: {
          url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
          type: "image",
          alt: "Sneha Reddy",
        },
      },
      rating: {
        star: 4,
        description: "Very Good",
      },
      body: {
        header: "Quick and efficient process",
        description:
          "Needed a car urgently for my business and CARS24 delivered within 3 days. The online booking process was smooth and the delivery was on time. The car is running great!",
        collapse: {
          moreCtaText: "Read more",
          lessCtaText: "Show less",
        },
      },
    },
  },
  {
    id: "feedback-5",
    cardType: CardTypeEnum.FeedbackCard,
    properties: {
      user: {
        title: "Vikram Singh",
        description: "IT Professional",
        media: {
          url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
          type: "image",
          alt: "Vikram Singh",
        },
      },
      rating: {
        star: 5,
        description: "Perfect",
      },
      body: {
        header: "Sold my old car and bought a new one",
        description:
          "I sold my 2018 Maruti Swift to CARS24 and got a great price. Then bought a 2021 Hyundai Creta from them. Both transactions were smooth and the staff was very professional.",
        collapse: {
          moreCtaText: "Read more",
          lessCtaText: "Show less",
        },
      },
    },
  },
  {
    id: "feedback-6",
    cardType: CardTypeEnum.FeedbackCard,
    properties: {
      user: {
        title: "Meera Joshi",
        description: "Teacher",
        media: {
          url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
          type: "image",
          alt: "Meera Joshi",
        },
      },
      rating: {
        star: 4.5,
        description: "Highly Satisfied",
      },
      body: {
        header: "Great value for money",
        description:
          "Found my dream car at a much lower price than the showroom. The car had only 15,000 km on it and was like new. The free RC transfer was a nice bonus!",
        collapse: {
          moreCtaText: "Read more",
          lessCtaText: "Show less",
        },
      },
    },
  },
];

const mockBlogItems: DynamicTabbedCardSliderBlogItem[] = [
  {
    id: "blog-1",
    cardType: CardTypeEnum.Blog,
    title: "The Future of Electric Vehicles: A Comprehensive Guide",
    summary:
      "Explore the latest trends in electric vehicle technology and how they are shaping the automotive industry.",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop",
      alternativeText: "Electric car",
    },
    video: {
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    authors: [
      {
        name: "John Doe",
        image: {
          url: "https://i.pravatar.cc/150?img=12",
          alternativeText: "John Doe",
        },
      },
    ],
    publishedAt: "2025-01-20 10:30:00",
    readTime: "5 min read",
    badge: {
      text: "Blog",
      variant: "feature",
    },
  },
  {
    id: "blog-2",
    cardType: CardTypeEnum.Blog,
    title: "Top 10 Luxury Cars to Buy in 2024",
    summary:
      "Discover the most luxurious and feature-rich cars available in the market today.",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop",
      alternativeText: "Luxury car",
    },
    video: {
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    },
    authors: [
      {
        name: "Jane Smith",
        image: {
          url: "https://i.pravatar.cc/150?img=15",
          alternativeText: "Jane Smith",
        },
      },
    ],
    publishedAt: "2025-01-15 14:00:00",
    readTime: "8 min read",
    badge: {
      text: "Blog",
      variant: "feature",
    },
  },
  {
    id: "blog-3",
    cardType: CardTypeEnum.Blog,
    title: "Complete Guide to Car Maintenance in 2025",
    summary:
      "Learn essential tips and tricks to keep your car running smoothly and avoid costly repairs.",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
      alternativeText: "Car maintenance",
    },
    authors: [
      {
        name: "Mike Johnson",
        image: {
          url: "https://i.pravatar.cc/150?img=8",
          alternativeText: "Mike Johnson",
        },
      },
    ],
    publishedAt: "2025-01-18 09:15:00",
    readTime: "6 min read",
    badge: {
      text: "Blog",
      variant: "feature",
    },
  },
  {
    id: "blog-4",
    cardType: CardTypeEnum.Blog,
    title: "Best Budget Cars Under 10 Lakhs",
    summary:
      "Explore the top budget-friendly cars that offer great value for money without compromising on features.",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop",
      alternativeText: "Budget car",
    },
    authors: [
      {
        name: "Priya Sharma",
        image: {
          url: "https://i.pravatar.cc/150?img=25",
          alternativeText: "Priya Sharma",
        },
      },
    ],
    publishedAt: "2025-01-22 16:45:00",
    readTime: "4 min read",
    badge: {
      text: "Blog",
      variant: "feature",
    },
  },
  {
    id: "blog-5",
    cardType: CardTypeEnum.Blog,
    title: "How to Check Used Car History Before Buying",
    summary:
      "A comprehensive guide to verifying a used car's history and avoiding common pitfalls when purchasing.",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&h=300&fit=crop",
      alternativeText: "Used car inspection",
    },
    video: {
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    },
    authors: [
      {
        name: "Rahul Verma",
        image: {
          url: "https://i.pravatar.cc/150?img=33",
          alternativeText: "Rahul Verma",
        },
      },
    ],
    publishedAt: "2025-01-10 11:00:00",
    readTime: "7 min read",
    badge: {
      text: "Blog",
      variant: "feature",
    },
  },
];

export const ShowroomCardSlider: ShowroomStory = {
  args: {
    type: CardTypeEnum.Showroom,
    widgetHeader: {
      title: "Nearby Showrooms",
      description: "Visit our showrooms near you",
      cta: { text: "View All" },
    },
    tabs: [
      {
        id: "showrooms",
        key: "showrooms",
        text: "Showrooms",
        items: mockShowroomItems,
      },
      {
        id: "top",
        key: "top",
        text: "Top",
        items: mockShowroomItems,
      },
      {
        id: "nearby",
        key: "nearby",
        text: "Nearby",
        items: mockShowroomItems,
      },
      {
        id: "popular",
        key: "popular",
        text: "Popular",
        items: mockShowroomItems,
      },
    ],
    configuration: {
      theme: "light",
      cardsPerView: 3,
      gap: 12,
    },
    cta: { text: "Find More Showrooms" },
  },
  parameters: {
    docs: {
      description: {
        story:
          "DynamicTabbedCardSlider rendering ShowroomCard components with nested items structure.",
      },
    },
  },
};

export const VideoCardSlider: VideoStory = {
  args: {
    type: CardTypeEnum.Video,
    widgetHeader: {
      title: "Car Reviews",
      description: "Watch our expert reviews",
      cta: { text: "View All" },
    },
    tabs: [
      {
        id: "videos",
        key: "videos",
        text: "Videos",
        items: mockVideoItems,
      },
      {
        id: "featured",
        key: "featured",
        text: "Featured",
        items: mockVideoItems,
      },
      {
        id: "latest",
        key: "latest",
        text: "Latest",
        items: mockVideoItems,
      },
      {
        id: "trending",
        key: "trending",
        text: "Trending",
        items: mockVideoItems,
      },
    ],
    configuration: {
      theme: "light",
      cardsPerView: 6,
      gap: 24,
      aspectRatioValue: "3/4",
    },
    thumbnailIcon: (
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 24,
          backgroundColor: "rgba(0,0,0,0.6)",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 16,
        }}
      >
        ▶
      </div>
    ),
    cta: { text: "Watch More Videos" },
  },
  parameters: {
    docs: {
      description: {
        story:
          "DynamicTabbedCardSlider rendering VideoCard components. Click on a video to open fullscreen player.",
      },
    },
  },
};

export const TestimonialSlider: TestimonialStory = {
  args: {
    type: CardTypeEnum.Testimonial,
    widgetHeader: {
      title: "Customer Reviews",
      description: "What our customers say",
      cta: { text: "View All" },
    },
    tabs: [
      {
        id: "testimonials",
        key: "testimonials",
        text: "Testimonials",
        items: mockTestimonialItems,
      },
      {
        id: "top",
        key: "top",
        text: "Top",
        items: mockTestimonialItems,
      },
      {
        id: "recent",
        key: "recent",
        text: "Recent",
        items: mockTestimonialItems,
      },
      {
        id: "featured",
        key: "featured",
        text: "Featured",
        items: mockTestimonialItems,
      },
    ],
    configuration: {
      theme: "light",
      cardsPerView: 4,
      gap: 24,
    },
    showInitials: true,
    cta: { text: "Read More Reviews" },
  },
  parameters: {
    docs: {
      description: {
        story: "DynamicTabbedCardSlider rendering Testimonial cards.",
      },
    },
  },
};

export const BlogCardSlider: BlogStory = {
  args: {
    type: CardTypeEnum.Blog,
    widgetHeader: {
      title: "Latest Articles",
      description: "Stay updated with car news",
      cta: { text: "View All" },
    },
    tabs: [
      {
        id: "blogs",
        key: "blogs",
        text: "Blogs",
        items: mockBlogItems,
      },
      {
        id: "guides",
        key: "guides",
        text: "Guides",
        items: mockBlogItems,
      },
      {
        id: "news",
        key: "news",
        text: "News",
        items: mockBlogItems,
      },
      {
        id: "tips",
        key: "tips",
        text: "Tips",
        items: mockBlogItems,
      },
    ],
    configuration: {
      theme: "light",
      cardsPerView: 4,
      gap: 12,
    },
    cta: { text: "Read More Articles" },
  },
  parameters: {
    docs: {
      description: {
        story:
          "DynamicTabbedCardSlider rendering BlogCard components with nested items structure.",
      },
    },
  },
};

export const FeedbackCardSlider: FeedbackCardStory = {
  args: {
    type: CardTypeEnum.FeedbackCard,
    widgetHeader: {
      title: "Customer Feedback",
      description: "See what our customers have to say",
      cta: { text: "View All Reviews" },
    },
    tabs: [
      {
        id: "all-reviews",
        key: "allReviews",
        text: "All Reviews",
        items: mockFeedbackCardItems,
      },
      {
        id: "5-star",
        key: "fiveStar",
        text: "5 Star",
        items: mockFeedbackCardItems.filter(
          (item) => item.properties?.rating?.star === 5,
        ),
      },
      {
        id: "recent",
        key: "recent",
        text: "Recent",
        items: mockFeedbackCardItems.slice(0, 3),
      },
    ],
    configuration: {
      theme: "light",
      cardsPerView: 3,
      gap: 16,
    },
    showDivider: true,
    cardClassName:
      "h-[280px] md:h-[320px] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
    cta: { text: "Read All Reviews" },
    onBodyToggle: (isExpanded, item) => {
      console.log("Body toggled:", { isExpanded, itemId: item.id });
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "DynamicTabbedCardSlider rendering FeedbackCard components with fixed height and scrollable content.",
      },
    },
  },
};

export const FeedbackCardSliderDark: FeedbackCardStory = {
  args: {
    type: CardTypeEnum.FeedbackCard,
    widgetHeader: {
      title: "Customer Feedback",
      description: "See what our customers have to say",
      cta: { text: "View All Reviews" },
    },
    tabs: [
      {
        id: "all-reviews",
        key: "allReviews",
        text: "All Reviews",
        items: mockFeedbackCardItems,
      },
    ],
    configuration: {
      theme: "dark",
      backgroundColor: "#1f2937",
      cardsPerView: 3,
      gap: 16,
    },
    showDivider: true,
    cardClassName:
      "h-[280px] md:h-[320px] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
    cta: { text: "Read All Reviews" },
  },
  parameters: {
    docs: {
      description: {
        story:
          "FeedbackCard slider with dark theme and fixed height scrollable cards.",
      },
    },
  },
};

export const FeedbackCardSliderMobile: FeedbackCardStory = {
  args: {
    type: CardTypeEnum.FeedbackCard,
    widgetHeader: {
      title: "Customer Feedback",
      description: "See what our customers have to say",
    },
    tabs: [
      {
        id: "all-reviews",
        key: "allReviews",
        text: "All Reviews",
        items: mockFeedbackCardItems,
      },
    ],
    configuration: {
      theme: "light",
      cardsPerView: 1.2,
      gap: 12,
      showControls: false,
    },
    showDivider: false,
    cardClassName:
      "h-[240px] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
    cta: { text: "View All" },
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
    docs: {
      description: {
        story:
          "Mobile-optimized FeedbackCard slider with fixed height scrollable cards.",
      },
    },
  },
};

// Dubai Cars API Response Data
const dubaiCarsApiItems: DynamicTabbedCardSliderCarItem[] = [
  {
    id: "dubai-car-1",
    appointmentId: "dubai-car-1",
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
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
      },
    },
    carInfoBadges: [
      { stroke: false, text: "97,039 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    cta: [
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "Free Test Drive",
        variant: "primary",
      },
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/view-details" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "View Details",
        variant: "primary",
      },
    ],
    emiDetails: { displayText: "EMI 912/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "TOYOTA COROLLA image",
      url: "https://media.cars24.com/hello-ar/dev/uploads/no_bg/5f645c6a-fe7a-11f0-bd51-02ede2007fbe/697db452cfaadfe766b3cdf1/14f4cbeb-c41e-4221-b067-925868c40852/slot/1-7-Exterior-10057569738-ed6d3f06ae95474ab0f5ec33330121e1-Exterior-7.png.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    },
    listingPrice: { display: "58,199" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      alt: "",
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
    },
    subtitle: "XLI·Basic",
    title: "2021 TOYOTA COROLLA",
  },
  {
    id: "dubai-car-2",
    appointmentId: "dubai-car-2",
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
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
      },
    },
    carInfoBadges: [
      { stroke: false, text: "49,508 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    cta: [
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "Free Test Drive",
        variant: "primary",
      },
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/view-details" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "View Details",
        variant: "primary",
      },
    ],
    emiDetails: { displayText: "EMI 919/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "MITSUBISHI ASX image",
      url: "https://media.cars24.com/hello-ar/dev/uploads/no_bg/5f645c6a-fe7a-11f0-bd51-02ede2007fbe/697db452cfaadfe766b3cdf1/14f4cbeb-c41e-4221-b067-925868c40852/slot/1-7-Exterior-10057569738-ed6d3f06ae95474ab0f5ec33330121e1-Exterior-7.png.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    },
    listingPrice: { display: "58,599" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      alt: "",
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
    },
    subtitle: "GLX MIDLINE·Semi Loaded",
    title: "2020 MITSUBISHI ASX",
  },
  {
    id: "dubai-car-3",
    appointmentId: "dubai-car-3",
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
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
      },
    },
    carInfoBadges: [
      { stroke: false, text: "94,633 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    cta: [
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "Free Test Drive",
        variant: "primary",
      },
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/view-details" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "View Details",
        variant: "primary",
      },
    ],
    emiDetails: { displayText: "EMI 1,118/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "DODGE CHARGER image",
      url: "https://media.cars24.com/hello-ar/dev/uploads/no_bg/5f645c6a-fe7a-11f0-bd51-02ede2007fbe/697db452cfaadfe766b3cdf1/14f4cbeb-c41e-4221-b067-925868c40852/slot/1-7-Exterior-10057569738-ed6d3f06ae95474ab0f5ec33330121e1-Exterior-7.png.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    },
    listingPrice: { display: "71,299" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      alt: "",
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
    },
    subtitle: "SXT·Semi Loaded",
    title: "2018 DODGE CHARGER",
  },
  {
    id: "dubai-car-4",
    appointmentId: "dubai-car-4",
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
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
      },
    },
    carInfoBadges: [
      { stroke: false, text: "50,068 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    cta: [
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "Free Test Drive",
        variant: "primary",
      },
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/view-details" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "View Details",
        variant: "primary",
      },
    ],
    emiDetails: { displayText: "EMI 940/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "PEUGEOT 2008 image",
      url: "https://media.cars24.com/hello-ar/dev/uploads/no_bg/5f645c6a-fe7a-11f0-bd51-02ede2007fbe/697db452cfaadfe766b3cdf1/14f4cbeb-c41e-4221-b067-925868c40852/slot/1-7-Exterior-10057569738-ed6d3f06ae95474ab0f5ec33330121e1-Exterior-7.png.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    },
    listingPrice: { display: "59,999" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      alt: "",
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
    },
    subtitle: "ACTIVE·Basic",
    title: "2023 PEUGEOT 2008",
  },
  {
    id: "dubai-car-5",
    appointmentId: "dubai-car-5",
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
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
      },
    },
    carInfoBadges: [
      { stroke: false, text: "91,507 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    cta: [
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "Free Test Drive",
        variant: "primary",
      },
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/view-details" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "View Details",
        variant: "primary",
      },
    ],
    emiDetails: { displayText: "EMI 1,115/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "TOYOTA COROLLA image",
      url: "https://media.cars24.com/hello-ar/dev/uploads/no_bg/5f645c6a-fe7a-11f0-bd51-02ede2007fbe/697db452cfaadfe766b3cdf1/14f4cbeb-c41e-4221-b067-925868c40852/slot/1-7-Exterior-10057569738-ed6d3f06ae95474ab0f5ec33330121e1-Exterior-7.png.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    },
    listingPrice: { display: "71,111" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      alt: "",
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
    },
    subtitle: "XLI·Basic",
    title: "2021 TOYOTA COROLLA",
  },
  {
    id: "dubai-car-6",
    appointmentId: "dubai-car-6",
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
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
      },
    },
    carCategory: {
      alt: "Elite Car",
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
    },
    carInfoBadges: [
      { stroke: false, text: "102,838 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    cta: [
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "Free Test Drive",
        variant: "primary",
      },
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/view-details" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "View Details",
        variant: "primary",
      },
    ],
    emiDetails: { displayText: "EMI 2,187/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "CHEVROLET SPARK image",
      url: "https://media.cars24.com/hello-ar/dev/uploads/no_bg/5f645c6a-fe7a-11f0-bd51-02ede2007fbe/697db452cfaadfe766b3cdf1/14f4cbeb-c41e-4221-b067-925868c40852/slot/1-7-Exterior-10057569738-ed6d3f06ae95474ab0f5ec33330121e1-Exterior-7.png.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    },
    listingPrice: { display: "143,899" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      alt: "",
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
    },
    subtitle: "LS·Basic",
    title: "2019 CHEVROLET SPARK",
  },
  {
    id: "dubai-car-7",
    appointmentId: "dubai-car-7",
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
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
      },
    },
    carInfoBadges: [
      { stroke: false, text: "97,474 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    cta: [
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "Free Test Drive",
        variant: "primary",
      },
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/view-details" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "View Details",
        variant: "primary",
      },
    ],
    emiDetails: { displayText: "EMI 439/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "NISSAN MICRA image",
      url: "https://media.cars24.com/hello-ar/dev/uploads/no_bg/5f645c6a-fe7a-11f0-bd51-02ede2007fbe/697db452cfaadfe766b3cdf1/14f4cbeb-c41e-4221-b067-925868c40852/slot/1-7-Exterior-10057569738-ed6d3f06ae95474ab0f5ec33330121e1-Exterior-7.png.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    },
    listingPrice: { display: "27,999" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      alt: "",
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
    },
    subtitle: "SV·Semi Loaded",
    title: "2020 NISSAN MICRA",
  },
  {
    id: "dubai-car-8",
    appointmentId: "dubai-car-8",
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
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
      },
    },
    carInfoBadges: [
      { stroke: false, text: "81,437 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    cta: [
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "Free Test Drive",
        variant: "primary",
      },
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/view-details" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "View Details",
        variant: "primary",
      },
    ],
    emiDetails: { displayText: "EMI 1,100/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "MITSUBISHI OUTLANDER image",
      url: "https://media.cars24.com/hello-ar/dev/uploads/no_bg/5f645c6a-fe7a-11f0-bd51-02ede2007fbe/697db452cfaadfe766b3cdf1/14f4cbeb-c41e-4221-b067-925868c40852/slot/1-7-Exterior-10057569738-ed6d3f06ae95474ab0f5ec33330121e1-Exterior-7.png.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    },
    listingPrice: { display: "70,199" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      alt: "",
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
    },
    subtitle: "GLX MIDLINE·Semi Loaded",
    title: "2021 MITSUBISHI OUTLANDER",
  },
  {
    id: "dubai-car-9",
    appointmentId: "dubai-car-9",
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
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
      },
    },
    carInfoBadges: [
      { stroke: false, text: "58,539 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    cta: [
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "Free Test Drive",
        variant: "primary",
      },
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/view-details" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "View Details",
        variant: "primary",
      },
    ],
    emiDetails: { displayText: "EMI 1,050/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "VOLKSWAGEN T ROC image",
      url: "https://media.cars24.com/hello-ar/dev/uploads/no_bg/5f645c6a-fe7a-11f0-bd51-02ede2007fbe/697db452cfaadfe766b3cdf1/14f4cbeb-c41e-4221-b067-925868c40852/slot/1-7-Exterior-10057569738-ed6d3f06ae95474ab0f5ec33330121e1-Exterior-7.png.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    },
    listingPrice: { display: "66,999" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      alt: "",
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
    },
    subtitle: "TRENDLINE·Semi Loaded",
    title: "2021 VOLKSWAGEN T ROC",
  },
  {
    id: "dubai-car-10",
    appointmentId: "dubai-car-10",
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
        url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/ec1b0fba-ea72-4530-8acf-eff66a87326aSeller%3DCars24-owned-stock.png",
      },
    },
    carCategory: {
      alt: "Elite Car",
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/14/01e03d81-6061-4901-a817-757c947b1db6Type%3DElite.png",
    },
    carInfoBadges: [
      { stroke: false, text: "22,407 km", variant: "neutral" },
      { stroke: false, text: "Petrol", variant: "neutral" },
      { stroke: false, text: "AUTOMATIC", variant: "neutral" },
    ],
    cta: [
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/test-drive" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "Free Test Drive",
        variant: "primary",
      },
      {
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/view-details" },
          ga: { eventAction: "cta_click", eventCategory: "car_card" },
        },
        size: "medium",
        text: "View Details",
        variant: "primary",
      },
    ],
    discountData: {
      bold: true,
      color: "#368C61",
      strikeThrough: false,
      underline: false,
      text: "3000 OFF",
    },
    emiDetails: { displayText: "EMI 669/m" },
    faded: false,
    isEMIPrimary: false,
    isWishlisted: true,
    listingImage: {
      alt: "GEELY EMGRAND image",
      url: "https://media.cars24.com/hello-ar/dev/uploads/no_bg/5f645c6a-fe7a-11f0-bd51-02ede2007fbe/697db452cfaadfe766b3cdf1/14f4cbeb-c41e-4221-b067-925868c40852/slot/1-7-Exterior-10057569738-ed6d3f06ae95474ab0f5ec33330121e1-Exterior-7.png.png?w=200&format=auto&dpr=2&pad=48,0,0,0&trim-color=auto",
    },
    listingPrice: { display: "43,999" },
    location: {
      distance: "10 km",
      hubName: "Dubai",
      icon: { color: "#90A1B9", name: "map-pin-line" },
    },
    platformImage: {
      alt: "",
      url: "https://static-cdn.cars24.com/qa/cms/2025/11/20/becabd18-6161-4d7d-b5d5-fe8f1fcca2a0platform.png",
    },
    subtitle: "GS·Basic",
    title: "2024 GEELY EMGRAND",
  },
];

// Mobile Layout Story - Single card per view, no arrows
export const DubaiCarsMobile: CarStory = {
  args: {
    type: CardTypeEnum.Car,
    widgetHeader: {
      title: "Cars in Dubai",
      description: "Browse our collection of quality cars",
      cta: { text: "View All Cars" },
    },
    tabs: [
      {
        id: "all-cars",
        key: "allCars",
        text: "All Cars",
        items: dubaiCarsApiItems,
      },
    ],
    configuration: {
      theme: "light",
      cardsPerView: 1.2,
      gap: 12,
      showControls: false,
    },
    cta: { text: "Explore More Cars" },
    onItemClick: (e, item) => {
      const carItem = item as DynamicTabbedCardSliderCarItem;
      console.log("=>carItem", carItem);
    },
    onWishlist: (item) => {
      console.log("=>wishlist", item);
    },
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
    docs: {
      description: {
        story:
          "Mobile layout with 1.2 cards per view and arrows/gradient hidden. Optimized for touch scrolling.",
      },
    },
  },
};

// Desktop Layout Story - Multiple cards per view, with arrows
export const DubaiCarsDesktop: CarStory = {
  args: {
    type: CardTypeEnum.Car,
    widgetHeader: {
      title: "Cars in Dubai",
      description: "Browse our collection of quality cars",
      cta: { text: "View All Cars" },
    },
    tabs: [
      {
        id: "all-cars",
        key: "allCars",
        text: "All Cars",
        items: dubaiCarsApiItems,
      },
    ],
    configuration: {
      theme: "light",
      cardsPerView: 4,
      gap: 16,
      showControls: true,
    },
    cta: { text: "Explore More Cars" },
    onItemClick: (e, item) => {
      const carItem = item as DynamicTabbedCardSliderCarItem;
      console.log("=>carItem", carItem);
    },
    onWishlist: (item) => {
      console.log("=>wishlist", item);
    },
  },
  parameters: {
    viewport: {
      defaultViewport: "desktop",
    },
    docs: {
      description: {
        story:
          "Desktop layout with 4 cards per view and arrows/gradient visible for navigation.",
      },
    },
  },
};

// Interactive Controls Demo - Toggle showControls
export const ControlsToggleDemo: CarStory = {
  render: (args: DynamicCarSliderProps) => {
    const [showControls, setShowControls] = React.useState(true);

    return (
      <div className="space-y-4">
        <div className="p-4 bg-gray-100 rounded-lg flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showControls}
              onChange={(e) => setShowControls(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm font-medium">Show Arrows & Gradient</span>
          </label>
          <span className="text-xs text-gray-500">
            {showControls
              ? "Arrows and gradient are visible"
              : "Arrows and gradient are hidden"}
          </span>
        </div>

        <DynamicTabbedCardSlider
          {...args}
          configuration={{
            ...args.configuration,
            showControls,
          }}
        />
      </div>
    );
  },
  args: {
    type: CardTypeEnum.Car,
    widgetHeader: {
      title: "Cars in Dubai",
      description: "Toggle the checkbox above to show/hide arrows and gradient",
      cta: { text: "View All Cars" },
    },
    tabs: [
      {
        id: "all-cars",
        key: "allCars",
        text: "All Cars",
        items: dubaiCarsApiItems,
      },
    ],
    configuration: {
      theme: "light",
      cardsPerView: 3,
      gap: 12,
      showControls: true,
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive demo showing how to toggle the showControls configuration option. When disabled, both arrows and gradient are hidden.",
      },
    },
  },
};

// Card Size Demo Story - Shows all card sizes (small, medium, large)
export const CardSizesDemo: CarStory = {
  render: (args: DynamicCarSliderProps) => {
    const [cardSize, setCardSize] = React.useState<
      "small" | "medium" | "large"
    >("large");

    // Adjust cardsPerView based on card size for optimal display
    const getCardsPerView = () => {
      switch (cardSize) {
        case "small":
          return 4.2;
        case "medium":
          return 3.2;
        case "large":
        default:
          return 2.4;
      }
    };

    return (
      <div className="space-y-4">
        <div className="p-4 bg-gray-100 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-3">
            Card Size Selector
          </h3>
          <p className="text-gray-600 mb-4 text-sm">
            Select a card size to see how cards render at different dimensions:
          </p>
          <div className="flex gap-4">
            {(["small", "medium", "large"] as const).map((size) => (
              <button
                key={size}
                onClick={() => setCardSize(size)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                  cardSize === size
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-300"
                }`}
              >
                {size}
                <span className="ml-2 text-xs opacity-75">
                  (
                  {size === "small"
                    ? "164px"
                    : size === "medium"
                      ? "245px"
                      : "336px"}
                  )
                </span>
              </button>
            ))}
          </div>
          <p className="text-gray-500 mt-3 text-xs">
            Note: On desktop (md: breakpoint), small cards scale to 404px and
            large cards to 302px.
          </p>
        </div>
        <DynamicTabbedCardSlider
          {...args}
          configuration={{
            ...args.configuration,
            cardSize,
            cardsPerView: getCardsPerView(),
          }}
        />
      </div>
    );
  },
  args: {
    type: CardTypeEnum.Car,
    widgetHeader: {
      title: "Card Sizes Demo",
      description: "Toggle between small, medium, and large card sizes",
      cta: { text: "View All Cars" },
    },
    tabs: [
      {
        id: "all-cars",
        key: "allCars",
        text: "All Cars",
        items: sampleCarData,
      },
    ],
    configuration: {
      theme: "light",
      cardsPerView: 2.4,
      gap: 12,
      showControls: true,
      cardSize: "large",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the cardSize configuration option for CarCardV4. Available sizes: small (164px mobile / 404px desktop), medium (245px), large (336px mobile / 302px desktop).",
      },
    },
  },
};

// All Card Sizes Side by Side
export const AllCardSizes: CarStory = {
  render: () => {
    const cardSizes = ["small", "medium", "large"] as const;

    return (
      <div className="space-y-8 bg-slate-100 p-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            All Card Sizes Comparison
          </h1>
          <p className="text-gray-600">
            Compare small (164px), medium (245px), and large (336px) card sizes
            side by side.
          </p>
        </div>

        {cardSizes.map((size) => (
          <div key={size} className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800 capitalize px-2">
              {size} Cards (
              {size === "small"
                ? "164px"
                : size === "medium"
                  ? "245px"
                  : "336px"}
              )
            </h2>
            <DynamicTabbedCardSlider
              type={CardTypeEnum.Car}
              tabs={[
                {
                  id: `${size}-cars`,
                  key: `${size}Cars`,
                  text: "Cars",
                  items: sampleCarData,
                },
              ]}
              configuration={{
                theme: "light",
                cardsPerView:
                  size === "small" ? 4.2 : size === "medium" ? 3.2 : 2.4,
                gap: 12,
                showControls: true,
                cardSize: size,
              }}
              onItemClick={(e, item) =>
                console.log(
                  "=>cardClicked",
                  size,
                  (item as DynamicTabbedCardSliderCarItem).title,
                )
              }
            />
          </div>
        ))}
      </div>
    );
  },
  args: {
    type: CardTypeEnum.Car,
    tabs: [],
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Shows all three card sizes (small, medium, large) stacked vertically for easy comparison. Each size uses an appropriate cardsPerView value for optimal display.",
      },
    },
  },
};
