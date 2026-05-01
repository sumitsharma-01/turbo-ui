import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import Pagination from "./index";
import CarCardV2 from "@cspl/car-card-v2";
import type { CarCardV2Props } from "@cspl/car-card-v2";
import FullBleedBanner from "@cspl/full-bleed-banner";
import type { FullBleedBannerProps } from "@cspl/full-bleed-banner";
import RotatingCarousel from "@cspl/rotating-carousel";
import type { RotatingCarouselProps, MediaItem } from "@cspl/rotating-carousel";
import FooterV2 from "@cspl/footer-v2";

// Mock footer data from footer story
const mockFooterData = [
  {
    displayOrder: 1,
    pageSection: {
      id: 2245,
      name: "SUPER_APP_GLOBAL_FOOTER_MENU",
      title: "Better drives, better lives",
      subtitle: "Made with ❤️ in Gurugram",
      description: "© 2025 CARS24, All rights reserved",
      sectionType: "Content" as const,
      subSections: [
        {
          id: 2246,
          name: "COMPANY_FOOTER_MENU",
          title: "Company",
          sectionType: "WebLink" as const,
          sectionData: [
            {
              name: "About Us",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/about-us/",
            },
            {
              name: "Careers",
              ctaType: "REDIRECT" as const,
              relativeUrl: "https://www.cars24.com/careers/",
            },
            {
              name: "Privacy Policy",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/privacy-policy/",
            },
          ],
          subsectionOrder: null,
          buNames: [],
          statsig: false,
        },
        {
          id: 2247,
          name: "DISCOVER_FOOTER_MENU",
          title: "Discover",
          sectionType: "WebLink" as const,
          sectionData: [
            {
              name: "Buy used car",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/buy-used-cars/",
            },
            {
              name: "Sell used car",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/sell-used-cars/",
            },
          ],
          subsectionOrder: null,
          buNames: [],
          statsig: false,
        },
        {
          id: 2249,
          name: "SOCIAL_LINK_FOOTER_MENU",
          title: "Social Links",
          sectionType: "Grid" as const,
          sectionData: [
            {
              image: {
                id: 2044,
                url: "https://cdn.cars24.com/qa/cms/2025/01/28/20bc036d-1141-4ebd-8d20-7b1375870066facebook.png",
                caption: "Facebook",
                alternativeText: "Facebook",
              },
              title: "Facebook",
              primaryCtaUrl: "https://www.facebook.com/cars24india/",
              primaryCtaText: "",
              primaryCtaType: "REDIRECT" as const,
            },
            {
              image: {
                id: 2050,
                url: "https://cdn.cars24.com/qa/cms/2025/01/28/710ea14d-190f-4955-bb11-0743e5a3627ex.png",
                caption: "x",
                alternativeText: "x",
              },
              title: "X",
              primaryCtaUrl: "https://x.com/cars24india/",
              primaryCtaText: "",
              primaryCtaType: "REDIRECT" as const,
            },
          ],
          subsectionOrder: null,
          buNames: [],
          statsig: false,
        },
      ],
      subsectionOrder: null,
      image: {
        caption: "CARS24",
        alternativeText: "CARS24 Logo",
        url: "https://www.cars24.com/assets/images/cars24-logo.svg",
        mediaType: null,
      },
      buNames: [],
      statsig: false,
    },
  },
];

// Sample base car data
const sampleCarData: Omit<
  CarCardV2Props,
  "title" | "subtitle" | "listingPrice" | "listingImage"
> = {
  businessTag: {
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
    icon: {
      name: "steering-wheel-car",
    },
  },
  assurance: {
    bgColor: ["#EFF6FF", "#FFFFFF", "#FBFBFF"],
    subItems: [
      {
        icon: {
          name: "circle-check-line",
        },
        text: "30 days return",
      },
      {
        icon: {
          name: "circle-check-line",
        },
        text: "300+ Quality checks",
      },
    ],
  },
  discountData: {
    items: [
      {
        color: "#368C61",
        text: "Save 6 lakh",
        strikeThrough: false,
      },
      {
        color: "grey",
        text: "vs new car",
        strikeThrough: true,
      },
    ],
  },
  emiDetails: {
    displayText: "EMI ₹8,426/m",
  },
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
        data: {
          url: "/test-drive",
        },
        ga: {
          eventAction: "cta_click",
          eventCategory: "car_card",
        },
      },
    },
    {
      text: "View Details",
      size: "medium",
      variant: "primary",
      redirection: {
        action: "DEEP_LINK",
        data: {
          url: "/view-details",
        },
        ga: {
          eventAction: "cta_click",
          eventCategory: "car_card",
        },
      },
    },
  ],
};

// Generate car card data with card numbers
const generateCarCardData = (
  startIndex: number,
  count: number,
): CarCardV2Props[] => {
  const carNames = [
    "Tata Nexon",
    "Hyundai Creta",
    "Maruti Swift",
    "Honda City",
    "Mahindra XUV500",
    "Kia Seltos",
    "Toyota Fortuner",
    "Volkswagen Polo",
  ];

  const variants = [
    "XMA ZXi Plus",
    "SX Executive",
    "VXi AMT",
    "V MT Petrol",
    "W8 2WD",
    "HTX Plus",
    "4x2 MT",
    "Highline Plus",
  ];

  return Array.from({ length: count }, (_, i) => {
    const index = startIndex + i;
    const odometerValue = (20 + index * 5).toFixed(1);
    const fuelTypes = ["Petrol", "Diesel", "CNG"];
    const fuelType = fuelTypes[index % fuelTypes.length];
    const transmissions = ["AUTO", "Manual"];
    const transmission = transmissions[index % transmissions.length];
    const year = 2018 + (index % 6);
    const price = 300000 + index * 50000;

    return {
      ...sampleCarData,
      title: `${carNames[index % carNames.length]} #${index + 1}`,
      subtitle: `${variants[index % variants.length]} • ${year}`,
      listingPrice: {
        display: `₹${(price / 100000).toFixed(2)} Lakh`,
      },
      listingImage: {
        url: "https://c.animaapp.com/Jb8gZRlS/img/image-84139572@2x.png",
        alt: `${carNames[index % carNames.length]} image`,
      },
      carInfoBadges: [
        {
          text: `${odometerValue}k km`,
          variant: "neutral",
          stroke: false,
        },
        {
          text: fuelType,
          variant: "neutral",
          stroke: false,
        },
        {
          text: transmission,
          variant: "neutral",
          stroke: false,
        },
        {
          text: "HR-26",
          variant: "neutral",
          stroke: false,
        },
      ],
    };
  });
};

// Generate banner data
const generateBannerData = (index: number): FullBleedBannerProps => {
  const bannerImages = [
    "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=400&fit=crop",
    "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=400&fit=crop",
    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=400&fit=crop",
  ];

  return {
    media: {
      url: bannerImages[index % bannerImages.length],
      type: "image",
      alt: `Banner ${index + 1}`,
      fallbackUrl: bannerImages[0],
      id: `banner-${index + 1}`,
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/special-offer" },
      ga: { eventAction: "banner_click", eventCategory: "engagement" },
    },
    configuration: {
      aspectRatio: 2,
      aspectRatioValue: "2/1",
    },
  };
};

// Generate rotating carousel data
const generateCarouselData = (index: number): RotatingCarouselProps => {
  const carouselImages = [
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1542362567-b07e54358753?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&h=400&fit=crop",
  ];

  const mediaList: MediaItem[] = carouselImages.map((url, i) => ({
    id: `carousel-${index}-item-${i}`,
    media: {
      url,
      type: "image" as const,
      alt: `Carousel ${index + 1} Image ${i + 1}`,
      fallbackUrl: carouselImages[0],
      id: `media-${index}-${i}`,
    },
    redirection: {
      action: "DEEP_LINK" as const,
      data: { url: "/car-details" },
      ga: { eventAction: "carousel_click" },
    },
  }));

  return {
    mediaList,
    configuration: {
      aspectRatioValue: "16/9",
      aspectRatio: 16 / 9,
      theme: "light",
      backgroundColor: "#f1f5f9",
      autoPlay: true,
      autoPlayInterval: 3000,
      addExtraPadding: false,
    },
    widgetHeader: {
      title: `Featured Cars Collection #${index + 1}`,
      subTitle: "Explore our curated selection",
    },
  };
};

// Generate mixed widgets (car cards, banners, carousels)
const generateMixedWidgets = (
  startIndex: number,
  count: number,
  isLoading = false,
) => {
  const widgets: React.ReactElement[] = [];

  for (let i = 0; i < count; i++) {
    const index = startIndex + i;
    const widgetType = index % 7; // Every 7th item is special

    if (widgetType === 3) {
      // Every 4th item (index 3, 10, 17...) is a banner
      const bannerData = generateBannerData(Math.floor(index / 7));
      widgets.push(<FullBleedBanner key={`banner-${index}`} {...bannerData} />);
    } else if (widgetType === 6) {
      // Every 7th item (index 6, 13, 20...) is a carousel
      const carouselData = generateCarouselData(Math.floor(index / 7));
      widgets.push(
        <RotatingCarousel key={`carousel-${index}`} {...carouselData} />,
      );
    } else {
      // All other items are car cards
      const carData = generateCarCardData(index, 1)[0];
      widgets.push(
        <CarCardV2 key={`car-${index}`} {...carData} isLoading={isLoading} />,
      );
    }
  }

  return widgets;
};

const meta: Meta<typeof Pagination> = {
  title: "Components/Pagination",
  component: Pagination,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    items: {
      control: { type: "object" },
      description: "Array of React elements (widgets) to render.",
    },
    nextItems: {
      control: { type: "object" },
      description:
        "Array of next page widget elements (placeholders with isLoading={true}).",
    },
    config: {
      control: { type: "object" },
      description: "Configuration for pagination behavior.",
    },
    onLoadMore: {
      action: "loadMore",
      description: "Callback fired when more items should be loaded.",
    },
    gap: {
      control: { type: "text" },
      description: "Gap between items (CSS value).",
    },
    hasMore: {
      control: { type: "boolean" },
      description: "Whether there are more items to load.",
    },
    isLoading: {
      control: { type: "boolean" },
      description: "Whether items are currently being loaded.",
    },
    rootMargin: {
      control: { type: "text" },
      description: "Root margin for the IntersectionObserver.",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Pagination>;

// Event logger component
const EventLogger: React.FC<{ events: string[] }> = ({ events }) => (
  <div className="mt-4 p-4 bg-slate-100 rounded-lg max-h-48 overflow-y-auto">
    <h3 className="font-bold text-sm mb-2">Event Log:</h3>
    <div className="space-y-1">
      {events.length === 0 ? (
        <p className="text-slate-500 text-xs">No events yet...</p>
      ) : (
        events.map((event, index) => (
          <div key={index} className="text-xs font-mono text-slate-700">
            {event}
          </div>
        ))
      )}
    </div>
  </div>
);

export const InfiniteScrollWithMixedWidgets: Story = {
  args: {
    config: {
      itemsPerPage: 20,
      triggerOffset: 5,
    },
    gap: "1rem",
  },
  render: (args) => {
    const itemsPerPage = args.config.itemsPerPage || 20;
    const maxPages = 5; // Limit to 5 pages for demo

    // Initial state: Page 1 loaded + Page 2 as placeholders
    const [items, setItems] = React.useState<React.ReactElement[]>(
      () => generateMixedWidgets(0, itemsPerPage, false), // Page 1 with real data
    );
    const [nextItems, setNextItems] = React.useState<React.ReactElement[]>(
      () => generateMixedWidgets(itemsPerPage, itemsPerPage, true), // Page 2 as skeletons
    );
    const [events, setEvents] = React.useState<string[]>([]);
    const [currentPage, setCurrentPage] = React.useState(1);
    const [isLoading, setIsLoading] = React.useState(false);

    const logEvent = (message: string) => {
      const timestamp = new Date().toLocaleTimeString();
      setEvents((prev) => [`[${timestamp}] ${message}`, ...prev].slice(0, 25));
    };

    React.useEffect(() => {
      logEvent(`✨ Initial render - Page 1 loaded`);
      logEvent(
        `📊 Showing: ${itemsPerPage} widgets (cars, banners, carousels) + ${itemsPerPage} skeletons`,
      );
      logEvent(`🎨 Zero CLS: Space already reserved for next page!`);
      logEvent(
        `⚙️ Trigger will fire at item #${itemsPerPage - args.config.triggerOffset!}`,
      );
      logEvent(`📄 Max pages limit: ${maxPages} pages`);
    }, [args.config.triggerOffset, itemsPerPage, maxPages]);

    const handleLoadMore = React.useCallback(() => {
      logEvent(
        `🎯 handleLoadMore called! isLoading: ${isLoading}, currentPage: ${currentPage}`,
      );

      // Check if we've reached the max pages limit
      if (currentPage >= maxPages) {
        logEvent(`🛑 Reached max pages (${maxPages}), stopping pagination`);
        setNextItems([]); // Clear skeleton items to stop further loading
        return;
      }

      const nextPage = currentPage + 1;
      setIsLoading(true);

      logEvent(
        `🔄 onLoadMore() fired! Trigger at item #${items.length - args.config.triggerOffset! + nextItems.length}`,
      );
      logEvent(`📦 Loading page ${nextPage} data...`);

      // Simulate API call
      setTimeout(() => {
        const nextPageStartIndex = currentPage * itemsPerPage;
        const futurePageStartIndex = (currentPage + 1) * itemsPerPage;

        // Convert current nextItems (skeletons) to real data
        const loadedNextPageWidgets = generateMixedWidgets(
          nextPageStartIndex,
          itemsPerPage,
          false,
        );

        // Generate new skeleton placeholders for the page after next
        // But only if we haven't reached the max pages
        const newSkeletonWidgets =
          nextPage < maxPages
            ? generateMixedWidgets(futurePageStartIndex, itemsPerPage, true)
            : [];

        logEvent(`✅ Page ${nextPage} data received!`);
        logEvent(`📝 Converting ${itemsPerPage} skeletons → real widgets`);

        if (newSkeletonWidgets.length > 0) {
          logEvent(
            `🔮 Preparing ${itemsPerPage} new skeleton placeholders for page ${nextPage + 1}`,
          );
        } else {
          logEvent(
            `🏁 No more pages to load - reached limit of ${maxPages} pages`,
          );
        }

        // Update items: spread all previous items + newly loaded items
        setItems((prev) => [...prev, ...loadedNextPageWidgets]);

        // Update nextItems: new skeleton placeholders for future page (or empty if done)
        setNextItems(newSkeletonWidgets);

        setCurrentPage(nextPage);
        setIsLoading(false);

        logEvent(
          `📊 Total loaded: ${nextPageStartIndex + itemsPerPage} widgets (${nextPage} pages)`,
        );

        if (newSkeletonWidgets.length > 0) {
          logEvent(`👀 Scroll down to load page ${nextPage + 1}...`);
        } else {
          logEvent(`✨ All content loaded! You can now scroll to the footer.`);
        }
      }, 1500);
    }, [
      currentPage,
      itemsPerPage,
      args.config.triggerOffset,
      isLoading,
      items.length,
      nextItems.length,
      maxPages,
    ]);

    const realWidgetsCount = items.length;
    const skeletonCount = nextItems.length;
    const totalDisplayed = realWidgetsCount + skeletonCount;

    return (
      <div className="w-full max-w-[400px]">
        {/* Stats bar */}
        <div
          className={`mb-4 p-3 rounded-lg border transition-all ${isLoading ? "bg-orange-50 border-orange-300 animate-pulse" : "bg-blue-50 border-blue-200"}`}
        >
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="font-semibold">Current Page:</span> {currentPage}
            </div>
            <div>
              <span className="font-semibold">Total Displayed:</span>{" "}
              {totalDisplayed}
            </div>
            <div>
              <span className="font-semibold text-green-600">
                ✓ Real Widgets:
              </span>{" "}
              {realWidgetsCount}
            </div>
            <div>
              <span
                className={`font-semibold ${skeletonCount > 0 ? "text-orange-600" : "text-slate-400"}`}
              >
                ⏳ Skeletons: {skeletonCount}
              </span>
            </div>
          </div>
          <div className="mt-2 pt-2 border-t border-blue-200 text-xs text-slate-600">
            <strong>Mixed Widgets:</strong> Car Cards + Banners (every 4th) +
            Carousels (every 7th)
            {isLoading && (
              <span className="ml-2 text-orange-600 font-semibold">
                🔄 LOADING PAGE {currentPage + 1}...
              </span>
            )}
          </div>
        </div>

        {/* Pagination component with footer below */}
        <div className="border border-slate-200 rounded-lg max-h-[600px] overflow-y-auto">
          <div className="p-4">
            <Pagination
              items={items}
              nextItems={nextItems}
              config={args.config}
              gap={args.gap}
              onLoadMore={handleLoadMore}
              hasMore={currentPage < maxPages}
              isLoading={isLoading}
            />
          </div>

          {/* Footer below pagination */}
          <FooterV2 pageSections={mockFooterData} theme="light" />

          {/* Additional footer content for testing scroll behavior */}
          <div className="bg-slate-100 p-8 space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-bold mb-2">Why Choose CARS24?</h3>
              <p className="text-sm text-slate-600">
                India's most trusted platform for buying and selling used cars
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-sm mb-1">
                  🚗 Quality Assured
                </div>
                <p className="text-xs text-slate-600">
                  Every car goes through 300+ quality checks
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-sm mb-1">💰 Best Price</div>
                <p className="text-xs text-slate-600">
                  Get the best value for your money
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-sm mb-1">
                  📄 Free RC Transfer
                </div>
                <p className="text-xs text-slate-600">
                  We handle all paperwork for you
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-sm mb-1">
                  🛡️ 7-Day Return
                </div>
                <p className="text-xs text-slate-600">
                  Money-back guarantee if not satisfied
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h4 className="font-bold text-sm mb-3">Popular Searches</h4>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Maruti Swift
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Hyundai Creta
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Honda City
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Tata Nexon
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Mahindra XUV500
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Toyota Fortuner
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Kia Seltos
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Volkswagen Polo
                </span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h4 className="font-bold text-sm mb-3">Browse by City</h4>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>Delhi</div>
                <div>Mumbai</div>
                <div>Bangalore</div>
                <div>Hyderabad</div>
                <div>Chennai</div>
                <div>Pune</div>
                <div>Kolkata</div>
                <div>Ahmedabad</div>
                <div>Jaipur</div>
              </div>
            </div>

            <div className="text-center text-xs text-slate-500 pt-4 border-t">
              <p>© 2025 CARS24 Services Pvt Ltd. All Rights Reserved.</p>
              <p className="mt-2">Made with ❤️ in India</p>
            </div>
          </div>
        </div>

        {/* Event logger */}
        <EventLogger events={events} />
      </div>
    );
  },
};

export const CustomTriggerOffset: Story = {
  args: {
    config: {
      itemsPerPage: 20,
      triggerOffset: 10, // Trigger at the last item
    },
    gap: "1rem",
  },
  render: (args) => {
    const itemsPerPage = args.config.itemsPerPage || 20;
    const maxPages = 5; // Limit to 5 pages for demo

    const [items, setItems] = React.useState<React.ReactElement[]>(() =>
      generateMixedWidgets(0, itemsPerPage, false),
    );
    const [nextItems, setNextItems] = React.useState<React.ReactElement[]>(() =>
      generateMixedWidgets(itemsPerPage, itemsPerPage, true),
    );
    const [events, setEvents] = React.useState<string[]>([]);
    const [currentPage, setCurrentPage] = React.useState(1);
    const [isLoading, setIsLoading] = React.useState(false);

    const logEvent = (message: string) => {
      const timestamp = new Date().toLocaleTimeString();
      setEvents((prev) => [`[${timestamp}] ${message}`, ...prev].slice(0, 25));
    };

    React.useEffect(() => {
      logEvent(`✨ Custom trigger offset: ${args.config.triggerOffset}`);
      logEvent(
        `📍 Will trigger at item #${itemsPerPage - args.config.triggerOffset!} (near the end)`,
      );
      logEvent(`📄 Max pages limit: ${maxPages} pages`);
    }, [args.config.triggerOffset, itemsPerPage, maxPages]);

    const handleLoadMore = React.useCallback(() => {
      // Check if we've reached the max pages limit
      if (currentPage >= maxPages) {
        logEvent(`🛑 Reached max pages (${maxPages}), stopping pagination`);
        setNextItems([]); // Clear skeleton items to stop further loading
        return;
      }

      const nextPage = currentPage + 1;
      setIsLoading(true);

      logEvent(
        `🔄 Trigger! Item #${itemsPerPage - args.config.triggerOffset!} in view`,
      );

      setTimeout(() => {
        const nextPageStartIndex = currentPage * itemsPerPage;
        const futurePageStartIndex = (currentPage + 1) * itemsPerPage;

        const loadedWidgets = generateMixedWidgets(
          nextPageStartIndex,
          itemsPerPage,
          false,
        );
        const newSkeletons =
          nextPage < maxPages
            ? generateMixedWidgets(futurePageStartIndex, itemsPerPage, true)
            : [];

        setItems((prev) => [...prev, ...loadedWidgets]);
        setNextItems(newSkeletons);
        setCurrentPage(nextPage);
        setIsLoading(false);

        logEvent(
          `✅ Page ${nextPage} loaded! Total: ${nextPageStartIndex + itemsPerPage} widgets`,
        );

        if (newSkeletons.length === 0) {
          logEvent(`🏁 All content loaded! Scroll to footer.`);
        }
      }, 1500);
    }, [currentPage, itemsPerPage, args.config.triggerOffset, maxPages]);

    return (
      <div className="w-full max-w-[400px]">
        <div className="mb-4 p-3 bg-purple-50 rounded-lg border border-purple-200">
          <div className="text-sm">
            <div className="font-semibold mb-1">
              ⚡ Trigger Offset: {args.config.triggerOffset}
            </div>
            <div className="text-xs text-slate-600 mb-2">
              Triggers at item{" "}
              <strong>#{itemsPerPage - args.config.triggerOffset!}</strong>
            </div>
            <div className="text-xs">
              <span className="font-semibold text-green-600">
                Real: {items.length}
              </span>
              {" | "}
              <span className="font-semibold text-orange-600">
                Skeletons: {nextItems.length}
              </span>
            </div>
          </div>
        </div>

        <div className="border border-slate-200 rounded-lg max-h-[600px] overflow-y-auto">
          <div className="p-4">
            <Pagination
              items={items}
              nextItems={nextItems}
              config={args.config}
              gap={args.gap}
              onLoadMore={handleLoadMore}
              hasMore={currentPage < maxPages}
              isLoading={isLoading}
            />
          </div>

          {/* Footer below pagination */}
          <FooterV2 pageSections={mockFooterData} theme="light" />

          {/* Additional footer content for testing scroll behavior */}
          <div className="bg-slate-100 p-8 space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-bold mb-2">Why Choose CARS24?</h3>
              <p className="text-sm text-slate-600">
                India's most trusted platform for buying and selling used cars
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-sm mb-1">
                  🚗 Quality Assured
                </div>
                <p className="text-xs text-slate-600">
                  Every car goes through 300+ quality checks
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-sm mb-1">💰 Best Price</div>
                <p className="text-xs text-slate-600">
                  Get the best value for your money
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-sm mb-1">
                  📄 Free RC Transfer
                </div>
                <p className="text-xs text-slate-600">
                  We handle all paperwork for you
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-sm mb-1">
                  🛡️ 7-Day Return
                </div>
                <p className="text-xs text-slate-600">
                  Money-back guarantee if not satisfied
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h4 className="font-bold text-sm mb-3">Popular Searches</h4>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Maruti Swift
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Hyundai Creta
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Honda City
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Tata Nexon
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Mahindra XUV500
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Toyota Fortuner
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Kia Seltos
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Volkswagen Polo
                </span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h4 className="font-bold text-sm mb-3">Browse by City</h4>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>Delhi</div>
                <div>Mumbai</div>
                <div>Bangalore</div>
                <div>Hyderabad</div>
                <div>Chennai</div>
                <div>Pune</div>
                <div>Kolkata</div>
                <div>Ahmedabad</div>
                <div>Jaipur</div>
              </div>
            </div>

            <div className="text-center text-xs text-slate-500 pt-4 border-t">
              <p>© 2025 CARS24 Services Pvt Ltd. All Rights Reserved.</p>
              <p className="mt-2">Made with ❤️ in India</p>
            </div>
          </div>
        </div>

        <EventLogger events={events} />
      </div>
    );
  },
};

export const CustomGap: Story = {
  args: {
    config: {
      itemsPerPage: 20,
      triggerOffset: 5,
    },
    gap: "2rem",
  },
  render: (args) => {
    const itemsPerPage = args.config.itemsPerPage || 20;
    const maxPages = 5; // Limit to 5 pages for demo

    const [items, setItems] = React.useState<React.ReactElement[]>(() =>
      generateMixedWidgets(0, itemsPerPage, false),
    );
    const [nextItems, setNextItems] = React.useState<React.ReactElement[]>(() =>
      generateMixedWidgets(itemsPerPage, itemsPerPage, true),
    );
    const [events, setEvents] = React.useState<string[]>([]);
    const [currentPage, setCurrentPage] = React.useState(1);
    const [isLoading, setIsLoading] = React.useState(false);

    const logEvent = (message: string) => {
      const timestamp = new Date().toLocaleTimeString();
      setEvents((prev) => [`[${timestamp}] ${message}`, ...prev].slice(0, 25));
    };

    React.useEffect(() => {
      logEvent(`✨ Custom gap: ${args.gap}`);
      logEvent(`📏 Increased spacing for better readability`);
      logEvent(`📄 Max pages limit: ${maxPages} pages`);
    }, [args.gap, maxPages]);

    const handleLoadMore = React.useCallback(() => {
      // Check if we've reached the max pages limit
      if (currentPage >= maxPages) {
        logEvent(`🛑 Reached max pages (${maxPages}), stopping pagination`);
        setNextItems([]); // Clear skeleton items to stop further loading
        return;
      }

      const nextPage = currentPage + 1;
      setIsLoading(true);

      logEvent(`🔄 Loading page ${nextPage}...`);

      setTimeout(() => {
        const nextPageStartIndex = currentPage * itemsPerPage;
        const futurePageStartIndex = (currentPage + 1) * itemsPerPage;

        const loadedWidgets = generateMixedWidgets(
          nextPageStartIndex,
          itemsPerPage,
          false,
        );
        const newSkeletons =
          nextPage < maxPages
            ? generateMixedWidgets(futurePageStartIndex, itemsPerPage, true)
            : [];

        setItems((prev) => [...prev, ...loadedWidgets]);
        setNextItems(newSkeletons);
        setCurrentPage(nextPage);
        setIsLoading(false);

        logEvent(`✅ Page ${nextPage} loaded with ${args.gap} spacing!`);

        if (newSkeletons.length === 0) {
          logEvent(`🏁 All content loaded! Scroll to footer.`);
        }
      }, 1500);
    }, [currentPage, itemsPerPage, args.gap, maxPages]);

    return (
      <div className="w-full max-w-[400px]">
        <div className="mb-4 p-3 bg-green-50 rounded-lg border border-green-200">
          <div className="text-sm">
            <div className="font-semibold mb-1">📏 Gap: {args.gap}</div>
            <div className="text-xs">
              <span className="font-semibold text-green-600">
                Real: {items.length}
              </span>
              {" | "}
              <span className="font-semibold text-orange-600">
                Skeletons: {nextItems.length}
              </span>
            </div>
          </div>
        </div>

        <div className="border border-slate-200 rounded-lg max-h-[600px] overflow-y-auto">
          <div className="p-4">
            <Pagination
              items={items}
              nextItems={nextItems}
              config={args.config}
              gap={args.gap}
              onLoadMore={handleLoadMore}
              hasMore={currentPage < maxPages}
              isLoading={isLoading}
            />
          </div>

          {/* Footer below pagination */}
          <FooterV2 pageSections={mockFooterData} theme="light" />

          {/* Additional footer content for testing scroll behavior */}
          <div className="bg-slate-100 p-8 space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-bold mb-2">Why Choose CARS24?</h3>
              <p className="text-sm text-slate-600">
                India's most trusted platform for buying and selling used cars
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-sm mb-1">
                  🚗 Quality Assured
                </div>
                <p className="text-xs text-slate-600">
                  Every car goes through 300+ quality checks
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-sm mb-1">💰 Best Price</div>
                <p className="text-xs text-slate-600">
                  Get the best value for your money
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-sm mb-1">
                  📄 Free RC Transfer
                </div>
                <p className="text-xs text-slate-600">
                  We handle all paperwork for you
                </p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="font-semibold text-sm mb-1">
                  🛡️ 7-Day Return
                </div>
                <p className="text-xs text-slate-600">
                  Money-back guarantee if not satisfied
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h4 className="font-bold text-sm mb-3">Popular Searches</h4>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Maruti Swift
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Hyundai Creta
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Honda City
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Tata Nexon
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Mahindra XUV500
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Toyota Fortuner
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Kia Seltos
                </span>
                <span className="px-3 py-1 bg-slate-100 rounded-full">
                  Volkswagen Polo
                </span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h4 className="font-bold text-sm mb-3">Browse by City</h4>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>Delhi</div>
                <div>Mumbai</div>
                <div>Bangalore</div>
                <div>Hyderabad</div>
                <div>Chennai</div>
                <div>Pune</div>
                <div>Kolkata</div>
                <div>Ahmedabad</div>
                <div>Jaipur</div>
              </div>
            </div>

            <div className="text-center text-xs text-slate-500 pt-4 border-t">
              <p>© 2025 CARS24 Services Pvt Ltd. All Rights Reserved.</p>
              <p className="mt-2">Made with ❤️ in India</p>
            </div>
          </div>
        </div>

        <EventLogger events={events} />
      </div>
    );
  },
};
