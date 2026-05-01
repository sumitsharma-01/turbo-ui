import type { Meta, StoryObj } from "@storybook/react-vite";
import RooftopBannerDesktop, { LocationPopupContentHeight } from "./index";
import React, { useState } from "react";
import Button from "@cspl/button";

const bannerUrl =
  "https://media.cars24.com/india/cms/prod/banners/root/2025/07/03/47a35bf4-18e7-49e4-9bea-b2dfc57c64e1-hero-image-desktop.webp";
const logoUrl =
  "https://media.cars24.com/cars24/seo/static/1_20230830_1693395013.png";

// Default banner widget structure
const defaultBannerWidget = {
  media: {
    url: bannerUrl,
    type: "image",
    alt: "Hero banner background",
    fallbackUrl: "",
    id: "banner-1",
  },
  title: {
    logo: {
      url: logoUrl,
      type: "image",
      alt: "Brand logo",
    },
    title: "Banner Title",
    description: "Banner description copy goes here.",
  },
};

const notchData = [
  {
    id: "home",
    key: "home",
    text: "Home",
    media: {
      url: "https://static-cdn.cars24.com/prod/super-app/root/2025/01/29/b8310482-0479-4c41-a7c1-f29b2db60244-buy_used_car_new2.png",
      type: "image",
      alt: "Home icon",
    },
  },
  {
    id: "buy-used-car",
    key: "buy-used-car",
    text: "Buy used car",
    media: {
      url: "https://static-cdn.cars24.com/prod/super-app/root/2025/01/29/b8310482-0479-4c41-a7c1-f29b2db60244-buy_used_car_new2.png",
      type: "image",
      alt: "Buy used car icon",
    },
  },
  {
    id: "sell-car",
    key: "sell-car",
    text: "Sell car",
    media: {
      url: "https://static-cdn.cars24.com/prod/super-app/root/2025/01/29/613fb2cf-8a58-406c-b9da-fb60f387ad0c-Get_car_loan_new2.png",
      type: "image",
      alt: "Sell car icon",
    },
  },
  {
    id: "car-valuation",
    key: "car-valuation",
    text: "Car valuation",
    media: {
      url: "https://static-cdn.cars24.com/prod/super-app/root/2025/06/02/558214ac-51d1-47f3-ba73-9ab02af654a4-new-web-min.png",
      type: "image",
      alt: "Car valuation icon",
    },
  },
  {
    id: "loan",
    key: "loan",
    text: "Loan",
    media: {
      url: "https://static-cdn.cars24.com/prod/super-app/root/2025/01/29/b8310482-0479-4c41-a7c1-f29b2db60244-buy_used_car_new2.png",
      type: "image",
      alt: "Loan icon",
    },
  },
];

const notchDataWithRedirection = [
  {
    id: "home",
    key: "home",
    text: "Home",
    media: {
      url: "Appstore-filled",
      type: "icon",
      alt: "Home",
    },
    redirection: {
      action: "DEEP_LINK" as const,
      data: {
        url: "/render_engine_page?pageId=all&webPath=/all",
        target: "_blank",
      },
      ga: {},
    },
  },
  {
    id: "buy-used-cars",
    key: "buy-used-cars",
    text: "Buy used cars",
    media: {
      url: "https://static-cdn.cars24.com/prod/super-app/root/2025/01/29/b8310482-0479-4c41-a7c1-f29b2db60244-buy_used_car_new2.png",
      type: "image",
      alt: "Buy used cars",
    },
    redirection: {
      action: "DEEP_LINK" as const,
      data: { url: "https://www.cars24.com/buy", target: "_blank" },
      ga: { eventAction: "click", eventCategory: "notch_tab" },
    },
  },
  {
    id: "sell-car",
    key: "sell-car",
    text: "Sell car",
    media: {
      url: "https://static-cdn.cars24.com/prod/super-app/root/2025/01/29/613fb2cf-8a58-406c-b9da-fb60f387ad0c-Get_car_loan_new2.png",
      type: "image",
      alt: "Sell car",
    },
    redirection: {
      action: "BOTTOM_SHEET" as const,
      data: { sheetId: "sell-car" },
      ga: { eventAction: "click", eventCategory: "notch_tab" },
    },
  },
  {
    id: "car-valuation",
    key: "car-valuation",
    text: "Car valuation",
    media: {
      url: "https://static-cdn.cars24.com/prod/super-app/root/2025/06/02/558214ac-51d1-47f3-ba73-9ab02af654a4-new-web-min.png",
      type: "image",
      alt: "Car valuation",
    },
    redirection: {
      action: "FULL_PAGE_MODAL" as const,
      data: { modalId: "valuation-modal" },
      ga: { eventAction: "click", eventCategory: "notch_tab" },
    },
  },
  {
    id: "loan",
    key: "loan",
    text: "Loan",
    media: {
      url: "https://static-cdn.cars24.com/prod/super-app/root/2025/01/29/b8310482-0479-4c41-a7c1-f29b2db60244-buy_used_car_new2.png",
      type: "image",
      alt: "Loan",
    },
    redirection: {
      action: "DEEP_LINK" as const,
      data: { url: "https://www.cars24.com/finance", target: "_blank" },
      ga: { eventAction: "click", eventCategory: "notch_tab" },
    },
  },
];

const brandLogos = [
  {
    id: "nissan",
    title: { text: "Nissan" },
    media: {
      url: "https://media-ae.cars24.com/cars24/ae/NISSAN.png?width=60&format=png&auto=webp",
      alt: "Nissan",
    },
    redirection: {
      action: "DEEP_LINK" as const,
      data: {
        url: "/brands/hyundai",
      },
      ga: {
        eventCategory: "megaMenu",
        eventAction: "click",
        eventLabel: "hyundai",
      },
    },
  },
  {
    id: "hyundai",
    title: { text: "Hyundai" },
    media: {
      url: "https://media-ae.cars24.com/cars24/ae/HYUNDAI.png?width=60&format=png&auto=webp",
      alt: "Hyundai",
    },
  },
  {
    id: "toyota",
    title: { text: "Toyota" },
    media: {
      url: "https://media-ae.cars24.com/cars24/ae/TOYOTA.png?width=60&format=png&auto=webp",
      alt: "Toyota",
    },
  },
  {
    id: "mg",
    title: { text: "MG" },
    media: {
      url: "https://media-ae.cars24.com/cars24/ae/MG.png?width=60&format=png&auto=webp",
      alt: "MG",
    },
  },
  {
    id: "mercedes",
    title: { text: "Mercedes" },
    media: {
      url: "https://media-ae.cars24.com/cars24/ae/MERCEDES-BENZ.webp?width=60&format=png&auto=webp",
      alt: "Mercedes",
    },
  },
  {
    id: "mazda",
    title: { text: "Mazda" },
    media: {
      url: "https://media-ae.cars24.com/cars24/ae/MAZDA.png?width=60&format=png&auto=webp",
      alt: "Mazda",
    },
  },
  {
    id: "BMW",
    title: { text: "BMW" },
    media: {
      url: "https://media-ae.cars24.com/cars24/ae/BMW.png?width=60&format=png&auto=webp",
      alt: "BMW",
    },
  },
  {
    id: "kia",
    title: { text: "Kia" },
    media: {
      url: "https://media-ae.cars24.com/cars24/ae/KIA.png?width=60&format=png&auto=webp",
      alt: "Kia",
    },
  },
  {
    id: "audi",
    title: { text: "Audi" },
    media: {
      url: "https://media-ae.cars24.com/cars24/ae/AUDI.png?width=60&format=png&auto=webp",
      alt: "Audi",
    },
  },
  {
    id: "ford",
    title: { text: "Ford" },
    media: {
      url: "https://media-ae.cars24.com/cars24/ae/FORD.png?width=60&format=png&auto=webp",
      alt: "Ford",
    },
  },
  {
    id: "mazda",
    title: { text: "Mazda" },
    media: {
      url: "https://media-ae.cars24.com/cars24/ae/MAZDA.png?width=60&format=png&auto=webp",
      alt: "Mazda",
    },
  },
  {
    id: "BMW",
    title: { text: "BMW" },
    media: {
      url: "https://media-ae.cars24.com/cars24/ae/BMW.png?width=60&format=png&auto=webp",
      alt: "BMW",
    },
  },
  {
    id: "kia",
    title: { text: "Kia" },
    media: {
      url: "https://media-ae.cars24.com/cars24/ae/KIA.png?width=60&format=png&auto=webp",
      alt: "Kia",
    },
  },
  {
    id: "audi",
    title: { text: "Audi" },
    media: {
      url: "https://media-ae.cars24.com/cars24/ae/AUDI.png?width=60&format=png&auto=webp",
      alt: "Audi",
    },
  },
  {
    id: "ford",
    title: { text: "Ford" },
    media: {
      url: "https://media-ae.cars24.com/cars24/ae/FORD.png?width=60&format=png&auto=webp",
      alt: "Ford",
    },
  },
];

// Helper to create a simple link with redirection
const createLink = (title: string, url: string) => ({
  title,
  redirection: { action: "DEEP_LINK" as const, data: { url }, ga: {} },
});

const hotLinkBarWithMegaMenu = {
  links: [
    { label: "Home", url: "/", showAfterScroll: true },
    {
      label: "Buy Used Car",
      url: "/buy",
      megaMenu: [
        {
          type: "slider" as const,
          title: "Buy Used Cars",
          viewAllLink: {
            title: "View all makes",
            redirection: {
              action: "DEEP_LINK" as const,
              data: { url: "/all-makes" },
              ga: {},
            },
          },
          sliderGridConfig: {
            items: brandLogos,
            cardsPerView: 12,
            gap: 24,
            aspectRatio: "1/1",
            textPlacement: "outside" as const,
          },
        },
        {
          type: "links" as const,
          title: "Top categories",
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "/categories" },
            ga: {},
          },
          linkGroups: [
            // Column 1: Browse by city (single section)
            {
              title: "Browse by city",
              links: [
                createLink("Dubai", "/dubai"),
                createLink("Abu Dhabi", "/abu-dhabi"),
                createLink("Sharjah", "/sharjah"),
                createLink("Ajman", "/ajman"),
                createLink("Al Ain", "/al-ain"),
                createLink("Ras-al-Khaimah", "/ras-al-khaimah"),
                createLink("Umm Al-Quawain", "/umm-al-quawain"),
              ],
            },
            // Column 2: Browse by model (single section with many items)
            {
              title: "Browse by model",
              links: [
                createLink("Toyota Yaris cars in Dubai", "/toyota-yaris"),
                createLink("Nissan Sunny cars in Dubai", "/nissan-sunny"),
                createLink("Nissan Kicks cars in Dubai", "/nissan-kicks"),
                createLink(
                  "Mitsubishi Attrage cars in Dubai",
                  "/mitsubishi-attrage",
                ),
                createLink("Nissan X-Trail cars in Dubai", "/nissan-x-trail"),
                createLink(
                  "Mitsubishi Pajero cars in Dubai",
                  "/mitsubishi-pajero",
                ),
                createLink(
                  "Chevrolet Captiva cars in Dubai",
                  "/chevrolet-captiva",
                ),
                createLink("Nissan Patrol cars in Dubai", "/nissan-patrol"),
                createLink("Mazda 6 cars in Dubai", "/mazda-6"),
                createLink("MG Zs cars in Dubai", "/mg-zs"),
              ],
            },
            // Column 3: Two stacked sections - Browse by price + Browse by transmission
            {
              sections: [
                {
                  title: "Browse by price",
                  links: [
                    createLink("Cars under D50,000", "/under-50000"),
                    createLink(
                      "Cars between D50,000 - D100,000",
                      "/50000-100000",
                    ),
                    createLink(
                      "Cars between D100,000 - D200,000",
                      "/100000-200000",
                    ),
                    createLink("Cars above D200,000", "/above-200000"),
                  ],
                },
                {
                  title: "Browse by transmission",
                  links: [
                    createLink("Automatic", "/automatic"),
                    createLink("Manual", "/manual"),
                  ],
                },
              ],
            },
            // Column 4: Two stacked sections - Browse by body type + Browse by fuel type
            {
              sections: [
                {
                  title: "Browse by body type",
                  redirection: {
                    action: "DEEP_LINK" as const,
                    data: { url: "/body-type" },
                    ga: {},
                  },
                  // links: [
                  //   createLink("SUV", "/suv"),
                  //   createLink("Sedan", "/sedan"),
                  //   createLink("Pickup Truck", "/pickup-truck"),
                  //   createLink("Van", "/van"),
                  //   createLink("Hatchback", "/hatchback"),
                  //   createLink("Coupe", "/coupe"),
                  // ],
                },
                {
                  title: "Browse by fuel type",
                  // links: [
                  //   createLink("Petrol", "/petrol"),
                  //   createLink("Electric", "/electric"),
                  //   createLink("Hybrid", "/hybrid"),
                  //   createLink("Diesel", "/diesel"),
                  //   createLink("CNG", "/cng"),
                  // ],
                },
              ],
            },
          ],
        },
        {
          type: "image" as const,
          title: "Featured offers",
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "/offers" },
            ga: {},
          },
          images: [
            {
              iid: "promo-hero",
              redirection: {
                action: "DEEP_LINK" as const,
                data: { url: "/promo/hero" },
                ga: {},
              },
              media: {
                id: "promo-image-hero",
                lazy: true,
                type: "image",
                url: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=279&h=279&fit=crop&auto=format",
                alt: "Featured offer",
              },
            },
          ],
        },
      ],
    },
    {
      label: "Sell car",
      url: "/sell",
      megaMenu: [
        {
          type: "links" as const,
          linkGroups: [
            {
              title: "Sell your car",
              links: [
                createLink("Get instant valuation", "/sell/valuation"),
                createLink("Book free inspection", "/sell/inspection"),
              ],
            },
            {
              title: "Popular cities",
              links: [
                createLink("Sell car in Delhi", "/sell/delhi"),
                createLink("Sell car in Mumbai", "/sell/mumbai"),
              ],
            },
          ],
        },
        {
          type: "image" as const,
          images: [
            {
              iid: "promo-1",
              redirection: {
                action: "DEEP_LINK" as const,
                data: { url: "/sell/promo" },
                ga: {},
              },
              media: {
                id: "promo-img",
                lazy: true,
                type: "image",
                url: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=279&h=279&fit=crop&auto=format",
                alt: "Sell your car",
              },
            },
          ],
        },
      ],
    },
    {
      label: "Car Finance",
      url: "/finance",
      megaMenu: [
        {
          type: "links" as const,
          linkGroups: [
            {
              title: "Loan options",
              titleRedirection: {
                action: "DEEP_LINK" as const,
                data: { url: "/finance/all-loans" },
                ga: {},
              },
              links: [
                createLink("New car loan", "/finance/new-car"),
                createLink("Used car loan", "/finance/used-car"),
              ],
            },
            {
              title: "Calculate EMI",
              links: [
                createLink("EMI calculator", "/finance/emi-calculator"),
                createLink("Loan eligibility", "/finance/eligibility"),
              ],
            },
          ],
        },
      ],
    },
    { label: "Car Services", url: "/services" },
  ],
};
// Activity Panel mock data
const activityPanelData = {
  title: "My Activity",
  viewAllCta: {
    text: "View all activity",
  },
  emptyStateText: "No recent activity",
  items: [
    {
      id: "1",
      media: {
        url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
        alt: "2022 Skoda Kodiak",
      },
      leftBadge: {
        iconBackgroundColor: "rgba(42, 107, 74, 1)",
        icon: "currency-rupee",
        text: "5.5 Lakh",
      },
      buName: "BUY USED CAR",
      buColor: "rgba(78, 24, 141, 1)",
      title: "Test drive is scheduled: 15 Aug at 6PM",
      subTitle: "2022 Skoda Kodiak",
      badges: [
        { id: "1", title: "Verified" },
        { id: "2", title: "Best Deal" },
      ],
      cta: {
        text: "Test drive details",
        redirection: {
          action: "DEEP_LINK" as const,
          data: { url: "/test-drive/1" },
          ga: {},
        },
      },
    },
    {
      id: "2",
      media: {
        url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
        alt: "Honda City",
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
      badges: [{ id: "1", title: "Premium Condition" }],
      cta: {
        text: "Get Best Price",
        redirection: {
          action: "DEEP_LINK" as const,
          data: { url: "/sell/2" },
          ga: {},
        },
      },
    },
    {
      id: "3",
      media: {
        url: "https://static-cdn.cars24.com/prod/cms/2025/02/26/106a22c8-b9bc-46bc-be9e-c9f9b2531602Group%2031%281%29%281%29%281%29%281%29%281%29.png",
        alt: "Maruti Swift",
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
      badges: [],
      cta: {
        text: "Apply Now",
        redirection: {
          action: "DEEP_LINK" as const,
          data: { url: "/finance/3" },
          ga: {},
        },
      },
    },
  ],
};

const mainNavigationData = {
  logo: {
    url: "https://media-ae.cars24.com/blog/cms/cms/2025/03/10/7787f62d-d47d-436f-9802-e4124d82fb39Group%20632017.png",
    type: "image",
    alt: "Cars24 logo",
  },
  logoRedirection: {
    action: "DEEP_LINK" as const,
    data: { url: "https://www.cars24.com" },
    ga: { eventAction: "click", eventCategory: "logo" },
  },
  searchPlaceholder: "Search",
  activity: {
    icon: "file-text-outline",
  },
  isLoggedIn: false,
  loginRedirection: {
    action: "FULL_PAGE_MODAL" as const,
    data: { modalId: "login-modal" },
    ga: { eventAction: "click", eventCategory: "login" },
  },
  userName: "Guest",
  accountRedirection: {
    action: "DEEP_LINK" as const,
    data: { url: "https://www.cars24.com/account" },
    ga: { eventAction: "click", eventCategory: "account" },
  },
  actions: {
    onAccountClick: () => {
      alert("Account button clicked!");
    },
    onEnterClick: (value: string) => {
      console.log("onEnterClick triggered with value:", value);
    },
  },
  activityPanel: {
    ...activityPanelData,
    items: [],
  },
  searchSections: [
    {
      title: "Search suggestions",
      leftIcon: "magnifying-glass-outline",
      renderType: "list" as const,
      items: [
        {
          label: "Maruti Swift Dzire",
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "https://www.cars24.com/search?q=Maruti+Swift+Dzire" },
            ga: { eventAction: "click", eventCategory: "search_suggestion" },
          },
        },
        {
          label: "Maruti Swift VXI",
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "https://www.cars24.com/search?q=Maruti+Swift+VXI" },
            ga: { eventAction: "click", eventCategory: "search_suggestion" },
          },
        },
        {
          label: "Maruti Suzuki Swift",
          redirection: {
            action: "DEEP_LINK" as const,
            data: {
              url: "https://www.cars24.com/search?q=Maruti+Suzuki+Swift",
            },
            ga: { eventAction: "click", eventCategory: "search_suggestion" },
          },
        },
      ],
    },
    {
      title: "Previously searches",
      primaryCta: {
        text: "Clear all",
      },
      leftIcon: "clock-timer-outline",
      renderType: "list" as const,
      ctaClick: () => {
        console.log("Clear all clicked");
      },
      items: [
        {
          label: "Old cars",
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "https://www.cars24.com/search?q=Old+cars" },
            ga: { eventAction: "click", eventCategory: "previous_search" },
          },
        },
        {
          label: "Audi A3",
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "https://www.cars24.com/search?q=Audi+A3" },
            ga: { eventAction: "click", eventCategory: "previous_search" },
          },
        },
      ],
    },
    {
      title: "Trending searches",
      leftIcon: "high-demand-filled",
      renderType: "chip" as const,
      items: [
        {
          label: "Maruti Wagon R",
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "https://www.cars24.com/search?q=Maruti+Wagon+R" },
            ga: { eventAction: "click", eventCategory: "trending_search" },
          },
        },
        {
          label: "Hyundai i10",
          redirection: {
            action: "DEEP_LINK" as const,
            data: { url: "https://www.cars24.com/search?q=Hyundai+i10" },
            ga: { eventAction: "click", eventCategory: "trending_search" },
          },
        },
        {
          label: "Maruti Swift",
          redirection: {
            action: "BOTTOM_SHEET" as const,
            data: { sheetId: "search-sheet" },
            ga: { eventAction: "click", eventCategory: "trending_search" },
          },
        },
        {
          label: "Maruti Baleno",
        },
      ],
    },
  ],
};

const meta: Meta<typeof RooftopBannerDesktop> = {
  title: "Components/RooftopBannerDesktop",
  component: RooftopBannerDesktop,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    bannerWidget: {
      control: "object",
      description:
        "Banner widget containing media, title (logo, text, description), and cta",
    },
    showNotch: {
      control: "boolean",
      description: "Toggle bottom notch visibility",
    },
    showWidget: {
      control: "boolean",
      description: "Toggle widget visibility",
    },
    widgetUrl: {
      control: "text",
      description: "URL for the widget iframe",
    },
    widget: {
      control: "object",
      description: "Widget configuration - supports image or form types",
    },
    widgetChildren: {
      control: false,
      description:
        "Custom React tree for the right widget slot when widgetUrl is unset and widget has no type",
    },
    actions: {
      control: "object",
      description:
        "Actions object containing onPrimaryCtaClick and onTabClick handlers",
    },
    configuration: {
      control: "object",
      description: "Configuration for theme",
    },
  },
};
export default meta;

type Story = StoryObj<typeof RooftopBannerDesktop>;

const defaultLocationHeader = {
  location: {
    flag: {
      url: "https://flagcdn.com/w20/in.png",
      type: "image",
      alt: "India flag",
    },
    cityId: "in-mel",
    cityName: "Melbourne",
    areaName: "Granville NSW 2142",
    onLocationSelect: (val: string) => console.log(val),
    popupContentHeight: LocationPopupContentHeight.Small,
    cities: [
      {
        cityId: "in-del",
        cityName: "Delhi",
        cityImageUrl:
          "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=200&h=120&auto=format&fit=crop",
        description: "",
      },
      {
        cityId: "in-mum",
        cityName: "Mumbai",
        cityImageUrl:
          "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=200&h=120&auto=format&fit=crop",
        description: "",
      },
      {
        cityId: "in-del",
        cityName: "Delhi",
        cityImageUrl:
          "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=200&h=120&auto=format&fit=crop",
        description: "Delhiiii",
      },
      {
        cityId: "in-mum",
        cityName: "Mumbai",
        cityImageUrl:
          "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=200&h=120&auto=format&fit=crop",
        description: "",
      },
      {
        cityId: "in-del",
        cityName: "Delhi",
        cityImageUrl:
          "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=200&h=120&auto=format&fit=crop",
        description: "",
      },
      {
        cityId: "in-mum",
        cityName: "Mumbai",
        cityImageUrl:
          "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=200&h=120&auto=format&fit=crop",
        description: "",
      },
    ],
  },
  call: {
    label: "call us @",
    number: "610987654321",
    leftIcon: "call-filled",
  },
};

export const Default: Story = {
  args: {
    bannerWidget: defaultBannerWidget,
    showNotch: true,
    notch: notchData,
    mainNavigation: mainNavigationData,
    hotLinkBar: hotLinkBarWithMegaMenu,
    locationHeader: defaultLocationHeader,
  },
};

export const WithButtonCTA: Story = {
  args: {
    ...Default.args!,
    bannerWidget: {
      ...defaultBannerWidget,
      cta: { text: "Explore Cars" },
    },
  },
};

export const WithTitleSubTitleAndDescription: Story = {
  args: {
    ...Default.args!,
    bannerWidget: {
      ...defaultBannerWidget,
      title: {
        ...defaultBannerWidget.title,
        title: "Find Your Perfect Car",
        subTitle: "Browse thousands of verified vehicles",
        description: "Get the best deals on quality used cars with warranty",
      },
      cta: { text: "Start Browsing" },
    },
  },
};

export const WithoutNotchAndWithoutWidget: Story = {
  args: {
    ...Default.args!,
    showNotch: false,
  },
};

export const WithAlternateCity: Story = {
  render: () => {
    const [isCallPopupOpen, setIsCallPopupOpen] = useState(false);

    return (
      <RooftopBannerDesktop
        {...Default.args!}
        locationHeader={{
          location: {
            flag: {
              url: "https://flagcdn.com/w20/au.png",
              type: "image",
              alt: "Australia flag",
            },
            cityId: "au-syd",
            cityName: "Sydney",
            areaName: "Parramatta Rd, Granville NSW",
            cities: [
              {
                cityId: "au-bris",
                cityName: "Brisbane",
                cityImageUrl:
                  "https://images.unsplash.com/photo-1521292270410-a8c06be108bc?w=200&h=120&auto=format&fit=crop",
                description: "",
              },
            ],
          },
          call: {
            label: "Call us",
            leftIcon: "call-filled",
            onPhoneCallClick: (_number, e) => {
              e?.preventDefault();
              setIsCallPopupOpen(!isCallPopupOpen);
            },
            popup: {
              open: isCallPopupOpen,
              onClose: () => setIsCallPopupOpen(false),
              header: {
                title: "Need help with your next step?",
                subtitle: "This location-header Call us CTA opens a popover.",
                actionType: "close",
              },
              footer: {
                primaryButton: {
                  text: "Ask Question",
                  onClick: () => setIsCallPopupOpen(false),
                },
                secondaryButton: {
                  text: "Close",
                  onClick: () => setIsCallPopupOpen(false),
                },
                buttonStack: "horizontal",
              },
              children: (
                <div className="space-y-120">
                  <p className="text-fs-130 text-slate-700">
                    This story validates the location header text-only call CTA.
                    There is no phone number here.
                  </p>
                  <Button
                    cta={{ text: "Close from content", variant: "secondary" }}
                    onClick={() => setIsCallPopupOpen(false)}
                  />
                </div>
              ),
            },
          },
        }}
      />
    );
  },
};

export const WithLoggedInUser: Story = {
  args: {
    ...Default.args!,
    mainNavigation: {
      ...mainNavigationData,
      isLoggedIn: true,
    },
  },
};

/**
 * Logged-in user with account popover (no accountRedirection URL).
 * Clicking the account button opens a popover with user menu items.
 */
export const WithAccountPopover: Story = {
  args: {
    ...Default.args!,
    mainNavigation: {
      ...mainNavigationData,
      isLoggedIn: true,
      userName: "John Doe",
      accountRedirection: undefined, // No redirection - popover will open
      accountPopoverData: {
        userEmail: "john.doe@example.com",
        header: {
          linkText: "Edit Profile",
          linkRedirection: {
            action: "DEEP_LINK" as const,
            data: { url: "/profile/edit" },
            ga: {},
          },
          onLinkClick: () => console.log("Edit Profile clicked"),
        },
        children: (
          <div className="p-4">
            <ul className="space-y-1">
              <li>
                <button
                  className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded-lg"
                  onClick={() => alert("My Orders clicked")}
                >
                  My Orders
                </button>
              </li>
              <li>
                <button
                  className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded-lg"
                  onClick={() => alert("My Bookings clicked")}
                >
                  My Bookings
                </button>
              </li>
              <li>
                <button
                  className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded-lg"
                  onClick={() => alert("Settings clicked")}
                >
                  Settings
                </button>
              </li>
            </ul>
          </div>
        ),
        footer: {
          logoutText: "Logout",
          logoutRedirection: {
            action: "DEEP_LINK" as const,
            data: { url: "/logout" },
            ga: {},
          },
          onLogoutClick: () => console.log("Logout clicked"),
        },
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Logged-in user with account popover. Header shows userName and userEmail with an 'Edit Profile' link. Footer has a 'Logout' button. Content slot can contain custom menu items.",
      },
    },
  },
};

export const WithActivityPanel: Story = {
  args: {
    ...Default.args!,
    mainNavigation: {
      ...mainNavigationData,
      activity: {
        icon: "file-text-outline",
        // No redirection - clicking will open the activity panel
      },
      activityPanel: {
        ...activityPanelData,
        popoverButtons: {
          primary: {
            text: "View all",
            onClick: () => {
              console.log("Popover primary button clicked");
            },
          },
          secondary: {
            text: "Close",
            onClick: () => {
              console.log("Popover secondary button clicked");
            },
          },
        },
      },
      actions: {
        // Note: onActivityClick is NOT provided here so the popover will open
        // If you provide onActivityClick, the popover will NOT open (external handling)
        onActivityPanelItemClick: (item, index) => {
          alert(`Activity item clicked: ${item.title} (index: ${index})`);
        },
        onActivityPanelViewAllClick: () => {
          alert("View all clicked!");
        },
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Activity panel opens when clicking the activity icon. Shows contextual cards with user activity like viewed cars, test drives, etc. Click the activity icon to see the panel.",
      },
    },
  },
};

export const WithExternalActivityClick: Story = {
  args: {
    ...Default.args!,
    mainNavigation: {
      ...mainNavigationData,
      activity: {
        icon: "file-text-outline",
      },
      activityPanel: activityPanelData,
      actions: {
        onActivityClick: () => {
          alert("External activity click handler! Popover will NOT open.");
        },
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates external activity click handling. When onActivityClick is provided, the popover does NOT open - allowing the consumer to handle the click externally (e.g., navigate to a different page).",
      },
    },
  },
};

export const LightTheme: Story = {
  args: {
    ...Default.args!,
    configuration: {
      theme: "light",
    },
    mainNavigation: {
      ...mainNavigationData,
      logo: {
        url: "https://media-ae.cars24.com/production/consumer-web-ae/251214203843/js/1fdeb07cd6cbbc60a63e83b590f94cb2.svg",
        type: "image",
        alt: "Cars24 logo",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Light theme - uses slate-100 background for location header, main navigation, and hot link bar. City name is slate-900, area and phone are slate-500.",
      },
    },
  },
};

export const RealWorldUsageExample: Story = {
  args: {
    ...Default.args!,
    widgetUrl:
      "https://stage-consumer-web-ae.qac24svc.dev/sell-used-car-desktop/?device=mobile",
    showWidget: true,
    showNotch: false,
    showHomeTabOnScroll: true,
  },
  decorators: [
    (Story) => (
      <div className="min-h-screen">
        {/* This is how you would use it on your website */}
        <Story />

        {/* Your page content goes here - it will scroll normally while header stays sticky */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-6">Welcome to Our Website</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-2">Card {i + 1}</h3>
                <p className="text-gray-600 mb-4">
                  This is a sample card showing how your page content will flow
                  naturally below the sticky header.
                </p>
                <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                  Learn More
                </button>
              </div>
            ))}
          </div>

          <section className="bg-gray-100 p-8 rounded-lg mb-8">
            <h2 className="text-3xl font-bold mb-4">About Our Service</h2>
            <p className="text-gray-700 mb-4">
              As you scroll down this page, notice how the header (location,
              navigation, and hot links) stays fixed at the top. Once you scroll
              past the banner, the hot link bar background changes to white and
              the Home tab appears.
            </p>
            <p className="text-gray-700 mb-4">
              This is the exact behavior you'll get when using this component on
              your website. The component handles all the sticky positioning and
              scroll detection automatically.
            </p>
          </section>

          <div className="space-y-4">
            <h2 className="text-3xl font-bold">More Content</h2>
            {Array.from({ length: 15 }).map((_, i) => (
              <p key={i} className="text-gray-700">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            ))}
          </div>
        </div>
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story:
          "Real-world usage example showing how the component works on an actual website. The header stays sticky at the top while your page content scrolls normally. This demonstrates the exact behavior you'll get when integrating this component into your website.",
      },
    },
  },
};

export const WithWidgetIframe: Story = {
  args: {
    ...Default.args!,
    showWidget: true,
    widgetUrl:
      "https://stage-consumer-web-ae.qac24svc.dev/sell-used-car-desktop/?device=mobile",
    showNotch: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the widget iframe rendered in the top-right corner of the banner. The widget is displayed when showWidget is true and widgetUrl is provided.",
      },
    },
  },
};

export const WithWidgetImage: Story = {
  args: {
    ...Default.args!,
    showWidget: true,
    widget: {
      type: "image",
      media: {
        url: "https://static-cdn.cars24.com/prod/cms/2025/09/12/5e915baa-0eba-4a1a-b6c2-2be538a31df4REG%20NO.%20%282%29.png?width=1080&format=auto&quality=75",
        alt: "Promotional banner",
        fallbackUrl:
          "https://fastly-production.24c.in/cars24/seo/static/1_702e38f2de.png",
      },
      redirection: {
        action: "DEEP_LINK",
        data: { url: "https://www.cars24.com/sell-used-cars/" },
        ga: {},
      },
    },
    showNotch: false,
    actions: {
      onWidgetImageClick: (redirection) => {
        if (redirection?.data?.url) {
          window.location.href = redirection.data.url as string;
        }
        console.log("Widget image clicked", redirection);
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the widget with an image that redirects on click. The widget is displayed when showWidget is true and widget.type is 'image'.",
      },
    },
  },
};

export const WithWidgetForm: Story = {
  args: {
    ...Default.args!,
    showWidget: true,
    widget: {
      type: "form",
      formWidgetProps: {
        title: "Select your car brand  for best deal",
        linkCta: {
          cta: {},
          title: "",
        },
        regNumber: {
          regNumberList: [],
        },
        emailInput: {
          value: "",
          isError: false,
          helperText: "",
          placeholder: "",
          errorMessage: "",
        },
        primaryCta: {
          text: "Select your brand",
          redirection: {
            data: {
              url: "https://stage-consumer-web-ae.qac24svc.dev/sell-used-car/",
              isSeo: false,
            },
            action: "DEEP_LINK",
          },
        },
        trustBadge: {
          media: "",
          amount: "",
          description: "",
        },
        brandSearch: {
          brandChoices: [
            {
              id: "honda",
              icon: "https://static-cdn.cars24.com/qa/cms/2026/02/10/4ddb995b-d470-41e5-80e0-c1e1cd20b453honda.png",
              label: "Honda",
            },
            {
              id: "lexus",
              icon: "https://static-cdn.cars24.com/qa/cms/2026/02/10/38681c2f-ebed-424f-8d9a-093e0d888512lexus.png",
              label: "Lexus",
            },
            {
              id: "ford",
              icon: "https://static-cdn.cars24.com/qa/cms/2026/02/10/1f06579b-dd70-4012-bda9-1a358528b6b2ford.png",
              label: "Ford",
            },
            {
              id: "hyundai",
              icon: "https://static-cdn.cars24.com/qa/cms/2026/02/10/66fa7fc4-7628-4d83-bf7e-931ffa8986fdhyundai.png",
              label: "Hyundai",
            },
            {
              id: "merc",
              icon: "https://static-cdn.cars24.com/qa/cms/2026/02/10/38e7fa6c-c763-42c9-99bf-d8232abc98fdmercds.png",
              label: "Mercedes",
            },
            {
              id: "mg",
              icon: "https://static-cdn.cars24.com/qa/cms/2026/02/10/10b04c57-2d66-481a-916c-f8c1890f6d1cmg.png",
              label: "MG Motors",
            },
            {
              id: "rr",
              icon: "https://static-cdn.cars24.com/qa/cms/2026/02/10/0533a9e9-8b1c-4d66-8002-672c6827788drr.png",
              label: "Rolls Royce",
            },
            {
              id: "ww",
              icon: "https://static-cdn.cars24.com/qa/cms/2026/02/10/c8af8ddb-0d6c-4610-b7aa-ffcd5a0c61fbww.png",
              label: "Wolkswagon",
            },
            {
              id: "chev",
              icon: "https://static-cdn.cars24.com/qa/cms/2026/02/10/5b7ecc7d-fc4c-4a80-aa21-d3337eb81b73chev.png",
              label: "Cheverelete",
            },
          ],
          searchPlaceholder: "Select your brand",
        },
        selectState: {
          title: "",
          stateChoices: [],
          selectedStateId: "",
        },
        carBrandGroup: {
          cta: {},
          title: "Select your brand",
          brandChoices: [
            {
              id: "ford",
              icon: "",
              label: "Ford",
              mediaData: {
                url: "https://static-cdn.cars24.com/qa/cms/2026/02/10/1f06579b-dd70-4012-bda9-1a358528b6b2ford.png",
              },
            },
            {
              id: "lexus",
              icon: "",
              label: "Lexus",
              mediaData: {
                url: "https://static-cdn.cars24.com/qa/cms/2026/02/10/38681c2f-ebed-424f-8d9a-093e0d888512lexus.png",
              },
            },
            {
              id: "honda",
              icon: "",
              label: "Honda",
              mediaData: {
                url: "https://static-cdn.cars24.com/qa/cms/2026/02/10/4ddb995b-d470-41e5-80e0-c1e1cd20b453honda.png",
              },
            },
          ],
          showCarBrandGroup: false,
        },
        configuration: {
          theme: "light",
          showSeparator: true,
        },
        tryWithPhoneNumberCta: {
          cta: {},
          title: "",
        },
        actions: {
          onPrimaryCtaClick: (data) => {
            console.log("Form submitted:", data);
          },
          onViewAllBrandsClick: () => {
            console.log("View all brands clicked");
          },
        },
      },
    },
    showNotch: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the widget with the FormWidget component. The widget is displayed when showWidget is true and widget.type is 'form'.",
      },
    },
  },
};

/** Example slot content: any app-specific component can replace this tree. */
function CustomWidgetSlotDemo() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex flex-col gap-4 p-10 h-full min-h-0">
      <h3 className="text-fs-200 font-semibold text-slate-900">
        Custom widget slot
      </h3>
      <p className="text-fs-130 text-slate-600">
        Render any React tree via{" "}
        <code className="text-fs-130">widgetChildren</code>. Iframe, image, and
        form widgets take precedence when configured.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-fs-130 text-slate-700">Clicks: {count}</span>
        <Button
          cta={{ text: "Primary action", variant: "primary", size: "small" }}
          onClick={() => setCount((c) => c + 1)}
        />
      </div>
    </div>
  );
}

export const WithWidgetCustomContent: Story = {
  render: (args) => (
    <RooftopBannerDesktop {...args} widgetChildren={<CustomWidgetSlotDemo />} />
  ),
  args: {
    ...Default.args!,
    showWidget: true,
    showNotch: false,
    widgetUrl: undefined,
    widget: undefined,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Custom content in the right widget area using the widgetChildren prop. Use showWidget with widgetChildren when iframe, image, or FormWidget are not enough. Do not set widgetUrl; omit widget.type (or omit widget) so the custom slot renders.",
      },
    },
  },
};

export const WithNotchTabsRedirection: Story = {
  args: {
    ...Default.args!,
    notch: notchDataWithRedirection,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates notch tabs with redirection handling. Clicking tabs with DEEP_LINK redirection will navigate to the specified URL. Tabs with other redirection types (BOTTOM_SHEET, FULL_PAGE_MODAL) can be handled via the onTabClick callback.",
      },
    },
  },
};

export const HeaderOnlyMode: Story = {
  args: {
    ...Default.args!,
    showWidget: false,
    showNotch: false,
    showHomeTabOnScroll: true,
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: "100vh" }}>
        <Story />
        <div className="p-10 bg-slate-50">
          <h2 className="text-2xl font-bold mb-4">
            Header-Only Mode (No Banner)
          </h2>
          <p className="mb-4">
            When both showWidget and showNotch are false, the banner section is
            completely removed. Only the sticky header components (location
            header, main navigation, and hot link bar) are visible. The hot link
            bar is automatically in scrolled state.
          </p>
          <p className="mb-4">
            This mode is useful for pages where you don't need the hero banner
            but still want the navigation structure.
          </p>
          {Array.from({ length: 20 }).map((_, i) => (
            <p key={i} className="mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          ))}
        </div>
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates header-only mode where the banner is completely hidden. This is useful for internal pages that don't need a hero banner but still need the navigation structure.",
      },
    },
  },
};

export const LocationDisabled: Story = {
  args: {
    bannerWidget: {},
    showNotch: true,
    notch: notchData,
    activeTab: 0,
    locationEnabled: false,
    mainNavigation: {
      ...mainNavigationData,
      showSearch: false,
      call: {
        label: "Call Us",
        number: "1800-123-4567",
        leftIcon: "call-filled",
      },
      actions: {
        ...mainNavigationData.actions,
        onPhoneCallClick: (number, e) => {
          e?.preventDefault();
          console.log("Call clicked:", number);
        },
      },
    },
    hotLinkBar: hotLinkBarWithMegaMenu,
  },
  parameters: {
    docs: {
      description: {
        story:
          "When locationEnabled is false, the location header and search bar are hidden. Shows: Logo → MegaMenu → Call Us → Login/Profile in one combined navigation bar.",
      },
    },
  },
};

export const StickyWithPageContent: Story = {
  args: {
    bannerWidget: defaultBannerWidget,
    showNotch: true,
    notch: notchData,
    activeTab: undefined,
    locationEnabled: true,
    locationHeader: defaultLocationHeader,
    mainNavigation: mainNavigationData,
    hotLinkBar: hotLinkBarWithMegaMenu,
    showHomeTabOnScroll: true,
  },
  render: (args) => {
    const [activeTab, setActiveTab] = useState<number | undefined>(
      args.activeTab ?? undefined,
    );

    return (
      <div className="min-h-screen bg-gray-50">
        <RooftopBannerDesktop
          {...args}
          activeTab={activeTab}
          actions={{
            onPrimaryCtaClick: () => console.log("Primary CTA clicked"),
            onTabClick: (index, item) => {
              console.log("Tab clicked:", index, item);
              setActiveTab(index);
            },
          }}
        />

        {/* Simulate Real Website Content Below Banner */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Brand Section */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-900">
                Explore used cars by brands
              </h2>
              <a href="#" className="text-blue-600 hover:underline">
                View all
              </a>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {[
                "Nissan",
                "Hyundai",
                "Toyota",
                "Suzuki",
                "Chevrolet",
                "Renault",
                "Kia",
                "MG",
                "Honda",
                "Mercedes",
                "BMW",
                "Ford",
              ].map((brand, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg p-4 shadow hover:shadow-lg transition-shadow cursor-pointer flex flex-col items-center justify-center"
                >
                  <div className="w-16 h-16 bg-gray-200 rounded-full mb-2"></div>
                  <p className="text-sm font-medium text-gray-700">{brand}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Category Section */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Used cars for sale in UAE by category
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                "Sedan",
                "SUV",
                "Hatchback",
                "Coupe",
                "Convertible",
                "Wagon",
              ].map((category, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="h-48 bg-linear-to-br from-orange-200 to-orange-400"></div>
                  <div className="p-4">
                    <h3 className="text-xl font-semibold text-gray-900">
                      {category}
                    </h3>
                    <p className="text-gray-600 mt-2">
                      Explore {category.toLowerCase()} cars
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Cars Section */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Featured Cars
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="h-48 bg-gray-300"></div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Car Model {idx + 1}
                    </h3>
                    <p className="text-gray-600 mt-1">2023 • 15,000 km</p>
                    <div className="mt-4 flex justify-between items-center">
                      <span className="text-2xl font-bold text-blue-600">
                        AED 45,000
                      </span>
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Content Sections */}
          <div className="space-y-8">
            {Array.from({ length: 5 }).map((_, sectionIdx) => (
              <div key={sectionIdx} className="bg-white rounded-lg p-6 shadow">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Content Section {sectionIdx + 1}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Duis aute irure dolor in reprehenderit in voluptate velit esse
                  cillum dolore eu fugiat nulla pariatur. Excepteur sint
                  occaecat cupidatat non proident, sunt in culpa qui officia
                  deserunt mollit anim id est laborum.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Tests sticky behavior with real page content below. Scroll down to see the header stick to the top and the Home tab appear in the hot link bar. This simulates a real website with brand cards, categories, and other content sections.",
      },
    },
  },
};

export const ControlledLocationPopup: Story = {
  render: () => {
    const [isLocationPopupOpen, setIsLocationPopupOpen] = useState(false);
    const [selectedCityId, setSelectedCityId] = useState("city-1");

    const cities = [
      {
        cityId: "in-del",
        cityName: "Delhi",
        cityImageUrl:
          "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=200&h=120&auto=format&fit=crop",
        description: "",
      },
      {
        cityId: "in-mum",
        cityName: "Mumbai",
        cityImageUrl:
          "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=200&h=120&auto=format&fit=crop",
        description: "",
      },
      {
        cityId: "in-dell",
        cityName: "Delhi",
        cityImageUrl:
          "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=200&h=120&auto=format&fit=crop",
        description: "Delhiiii",
      },
      {
        cityId: "in-mummm",
        cityName: "Mumbai",
        cityImageUrl:
          "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=200&h=120&auto=format&fit=crop",
        description: "",
      },
      {
        cityId: "in-de5l",
        cityName: "Delhi",
        cityImageUrl:
          "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=200&h=120&auto=format&fit=crop",
        description: "",
      },
      {
        cityId: "in-mu34m",
        cityName: "Mumbai",
        cityImageUrl:
          "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=200&h=120&auto=format&fit=crop",
        description: "",
      },
    ];

    const selectedCity = cities.find((city) => city.cityId === selectedCityId);

    return (
      <div>
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          notch={notchData}
          activeTab={0}
          locationEnabled={true}
          locationHeader={{
            location: {
              flag: {
                url: "https://flagcdn.com/w20/au.png",
                type: "image",
                alt: "Australia flag",
              },
              cityId: selectedCityId,
              cityName: selectedCity?.cityName || "Sydney",
              areaName: "Parramatta Rd, Granville NSW",
              cities: cities,
              // Controlled popup state
              isPopupOpen: isLocationPopupOpen,
              onPopupStateChange: (isOpen) => {
                setIsLocationPopupOpen(isOpen);
                console.log("Popup state changed:", isOpen);
              },
              onLocationSelect: (cityId) => {
                console.log("Location selected:", cityId);
                setSelectedCityId(cityId);
                // Close popup from outside when location is selected
                setIsLocationPopupOpen(false);
              },
              handleCurrentLocationClick: () => {
                console.log("Detect location clicked");
                // Close popup after detecting location
                setIsLocationPopupOpen(false);
                setSelectedCityId("city-1");
              },
            },
            call: {
              label: "Call us",
              number: "+61 0987654321",
              leftIcon: "call-filled",
              onPhoneCallClick: (number, e) => {
                e?.preventDefault();
                console.log("Location header call clicked:", number);
              },
            },
          }}
          mainNavigation={{
            logo: {
              url: "https://media.cars24.com/seo/static/cars24-logo-new_1656408339.svg",
              type: "image",
              alt: "CARS24 Logo",
            },
            showSearch: true,
            searchPlaceholder: "Search by brand, model or budget",
            isLoggedIn: false,
          }}
          hotLinkBar={{
            links: [
              { label: "Buy Used Car", url: "/buy-used-cars" },
              { label: "Sell Car", url: "/sell-car" },
              { label: "Car Valuation", url: "/car-valuation" },
              { label: "Car Loan", url: "/car-loan" },
            ],
          }}
          configuration={{ theme: "dark" }}
        />

        {/* Page content */}
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Controlled Location Popup with City Selection
            </h2>
            <div className="space-y-4 text-gray-700">
              <div className="bg-slate-100 p-4 rounded-lg">
                <p className="font-semibold text-gray-900 mb-2">
                  Current Selection:
                </p>
                <p className="text-lg">
                  📍 <strong>{selectedCity?.cityName}</strong> (
                  {selectedCity?.description})
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  City ID: {selectedCityId}
                </p>
              </div>

              <p className="text-lg">
                This example demonstrates controlled location popup with city
                images:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Click on the location in the header to open the modal</li>
                <li>
                  Selected city shows with{" "}
                  <strong className="text-brand-blue-300">
                    brand-blue-300/40
                  </strong>{" "}
                  overlay
                </li>
                <li>
                  Border with{" "}
                  <strong className="text-brand-blue-300">
                    brand-blue-300
                  </strong>{" "}
                  color (2px)
                </li>
                <li>
                  Checkmark icon in{" "}
                  <strong className="text-brand-blue-300">
                    brand-blue-300
                  </strong>{" "}
                  circular badge
                </li>
                <li>Click any city to select it and see the visual changes</li>
              </ul>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mt-6">
                <p className="text-blue-900">
                  <strong>Try it:</strong> Click the location header (currently
                  showing "{selectedCity?.cityName}") to open the modal, then
                  click on any city image to select it. Notice the blue overlay,
                  border, and checkmark on the selected city!
                </p>
              </div>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="font-semibold text-gray-900 mb-3">
                  External Controls:
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setIsLocationPopupOpen(true)}
                    className="px-4 py-2 bg-brand-blue-300 text-white rounded-lg hover:bg-brand-blue-400 transition-colors"
                  >
                    Open Location Modal
                  </button>
                  <button
                    onClick={() => setIsLocationPopupOpen(false)}
                    className="px-4 py-2 bg-slate-500 text-white rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    Close Modal
                  </button>
                  <button
                    onClick={() => setSelectedCityId("city-3")}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                  >
                    Select Perth
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Interactive controlled location popup with city selection. Shows real city images from Australia with visual feedback when selected (blue overlay, border, and checkmark). Click on the location header to open the modal and select different cities to see the styling changes.",
      },
    },
  },
};

export const SearchableLocationPopup: Story = {
  render: () => {
    const [isLocationPopupOpen, setIsLocationPopupOpen] = useState(false);
    const [selectedCityId, setSelectedCityId] = useState("gurgaon");
    const [searchValue, setSearchValue] = useState("");

    const allCities = [
      {
        cityId: "gurgaon",
        cityName: "Gurgaon",
        cityImageUrl:
          "https://images.unsplash.com/photo-1515923162031-c6bfd4c65250?w=200&h=120&auto=format&fit=crop",
        description: "DLF Cyber City and Golf Course Road",
      },
      {
        cityId: "delhi",
        cityName: "Delhi",
        cityImageUrl:
          "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=200&h=120&auto=format&fit=crop",
        description: "South Delhi and Central Delhi hubs",
      },
      {
        cityId: "noida",
        cityName: "Noida",
        cityImageUrl:
          "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=200&h=120&auto=format&fit=crop",
        description: "Sector 18 and Expressway locations",
      },
      {
        cityId: "mumbai",
        cityName: "Mumbai",
        cityImageUrl:
          "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=200&h=120&auto=format&fit=crop",
        description: "Andheri, Thane and Navi Mumbai",
      },
      {
        cityId: "pune",
        cityName: "Pune",
        cityImageUrl:
          "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=200&h=120&auto=format&fit=crop",
        description: "Baner and Kharadi inspection hubs",
      },
      {
        cityId: "bangalore",
        cityName: "Bangalore",
        cityImageUrl:
          "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=200&h=120&auto=format&fit=crop",
        description: "Whitefield and HSR Layout",
      },
      {
        cityId: "hyderabad",
        cityName: "Hyderabad",
        cityImageUrl:
          "https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=200&h=120&auto=format&fit=crop",
        description: "Gachibowli and Banjara Hills",
      },
      {
        cityId: "chennai",
        cityName: "Chennai",
        cityImageUrl:
          "https://images.unsplash.com/photo-1588416499018-df4f3a1fd2b0?w=200&h=120&auto=format&fit=crop",
        description: "OMR and Anna Nagar zones",
      },
    ];

    const filteredCities = allCities.filter((city) => {
      const query = searchValue.trim().toLowerCase();
      if (!query) return true;

      return (
        city.cityName.toLowerCase().includes(query) ||
        city.description.toLowerCase().includes(query)
      );
    });

    const selectedCity =
      allCities.find((city) => city.cityId === selectedCityId) || allCities[0];

    return (
      <div>
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          notch={notchData}
          activeTab={0}
          locationEnabled={true}
          locationHeader={{
            location: {
              flag: {
                url: "https://flagcdn.com/w20/in.png",
                type: "image",
                alt: "India flag",
              },
              cityId: selectedCity.cityId,
              cityName: selectedCity.cityName,
              areaName: "Delivering across your nearest CARS24 hubs",
              cities: filteredCities,
              searchValue,
              searchPlaceholder: "Search city, area or hub",
              searchPopupTitle: "Choose your city",
              popupContentHeight: LocationPopupContentHeight.Small,
              emptyStateMedia: {
                url: "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=220&h=166&fit=crop&auto=format",
                type: "image",
                alt: "No location found",
              },
              emptyStateText: "No matching city found",
              isPopupOpen: isLocationPopupOpen,
              onPopupStateChange: (isOpen) => {
                setIsLocationPopupOpen(isOpen);
              },
              onSearchChange: (value) => {
                setSearchValue(value);
              },
              onLocationSelect: (cityId) => {
                setSelectedCityId(cityId);
                setIsLocationPopupOpen(false);
                setSearchValue("");
              },
              handleCurrentLocationClick: () => {
                setSelectedCityId("gurgaon");
                setIsLocationPopupOpen(false);
                setSearchValue("");
              },
            },
            call: {
              label: "Call us",
              number: "+91 1800 572 1848",
              leftIcon: "call-filled",
            },
          }}
          mainNavigation={{
            logo: {
              url: "https://media.cars24.com/seo/static/cars24-logo-new_1656408339.svg",
              type: "image",
              alt: "CARS24 Logo",
            },
            showSearch: true,
            searchPlaceholder: "Search by brand, model or budget",
            isLoggedIn: false,
          }}
          hotLinkBar={{
            links: [
              { label: "Buy Used Car", url: "/buy-used-cars" },
              { label: "Sell Car", url: "/sell-car" },
              { label: "Car Valuation", url: "/car-valuation" },
              { label: "Car Loan", url: "/car-loan" },
            ],
          }}
          configuration={{ theme: "dark" }}
        />

        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Searchable Location Popup
            </h2>
            <div className="space-y-4 text-gray-700">
              <div className="bg-slate-100 p-4 rounded-lg">
                <p className="font-semibold text-gray-900 mb-2">
                  Current Selection
                </p>
                <p className="text-lg">
                  <strong>{selectedCity.cityName}</strong> -{" "}
                  {selectedCity.description}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Search query: {searchValue || "none"}
                </p>
                <p className="text-sm text-gray-600">
                  Visible city cards: {filteredCities.length}
                </p>
              </div>

              <p className="text-lg">
                This story lets you validate live filtering on the location
                cities array with a realistic set of serviceable hubs.
              </p>

              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Open the location popup from the header</li>
                <li>Search by city name like "Delhi" or "Mumbai"</li>
                <li>Search by area keywords like "Golf" or "Whitefield"</li>
                <li>Try a no-match search to verify the empty state</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Real-world searchable location popup example with controlled search input. Filters the cities array live so you can test normal results, a single-card result, and no-result empty state while keeping the popup height fixed.",
      },
    },
  },
};

export const LocationEmptyState: Story = {
  render: () => {
    const [isLocationPopupOpen, setIsLocationPopupOpen] = useState(false);

    return (
      <div>
        <RooftopBannerDesktop
          bannerWidget={defaultBannerWidget}
          showNotch={true}
          notch={notchData}
          activeTab={0}
          locationEnabled={true}
          locationHeader={{
            location: {
              flag: {
                url: "https://flagcdn.com/w20/au.png",
                type: "image",
                alt: "Australia flag",
              },
              cityId: "melbourne-1",
              cityName: "Melbourne",
              areaName: "Granville NSW 2142",
              cities: [], // Empty cities array
              emptyStateMedia: {
                url: "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=220&h=166&fit=crop&auto=format",
                type: "image",
                alt: "No location found",
              },
              popupContentHeight: LocationPopupContentHeight.Small,
              emptyStateText: "No location found",
              isPopupOpen: isLocationPopupOpen,
              onPopupStateChange: (isOpen) => {
                setIsLocationPopupOpen(isOpen);
                console.log("Popup state changed:", isOpen);
              },
              onLocationSelect: (cityId) => {
                console.log("Location selected:", cityId);
              },
              handleCurrentLocationClick: () => {
                console.log("Detect location clicked");
              },
            },
            call: {
              label: "Call us",
              number: "+61 0987654321",
              leftIcon: "call-filled",
              onPhoneCallClick: (number, e) => {
                e?.preventDefault();
                console.log("Location header call clicked:", number);
              },
            },
          }}
          mainNavigation={{
            logo: {
              url: "https://media.cars24.com/seo/static/cars24-logo-new_1656408339.svg",
              type: "image",
              alt: "CARS24 Logo",
            },
            showSearch: true,
            searchPlaceholder: "Search by brand, model or budget",
            isLoggedIn: false,
          }}
          hotLinkBar={{
            links: [
              { label: "Buy Used Car", url: "/buy-used-cars" },
              { label: "Sell Car", url: "/sell-car" },
              { label: "Car Valuation", url: "/car-valuation" },
              { label: "Car Loan", url: "/car-loan" },
            ],
          }}
          configuration={{ theme: "dark" }}
        />

        {/* Page content */}
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Location Empty State
            </h2>
            <div className="space-y-4 text-gray-700">
              <p className="text-lg">
                This example demonstrates the empty state when no cities are
                available:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Small height keeps the empty state centered</li>
                <li>
                  Displays "No location found" message with proper styling
                </li>
                <li>Illustration is hidden for small height to avoid scroll</li>
                <li>
                  Content stays vertically aligned within the fixed container
                </li>
              </ul>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mt-6">
                <p className="text-blue-900">
                  <strong>Try it:</strong> The location modal is open by
                  default. You'll see the empty state with the illustration and
                  message since there are no cities in the data.
                </p>
              </div>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="font-semibold text-gray-900 mb-3">Controls:</p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setIsLocationPopupOpen(true)}
                    className="px-4 py-2 bg-brand-blue-300 text-white rounded-lg hover:bg-brand-blue-400 transition-colors"
                  >
                    Open Location Modal
                  </button>
                  <button
                    onClick={() => setIsLocationPopupOpen(false)}
                    className="px-4 py-2 bg-slate-500 text-white rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    Close Modal
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "Demonstrates the empty state shown when no cities are available in the small popup preset. The body stays fixed-height, centered, non-scrollable, and hides the empty-state illustration to avoid overflow.",
      },
    },
  },
};

export const LocationDisabledWithNoBannerWidget: Story = {
  args: {
    bannerWidget: {},
    showNotch: true,
    notch: notchData,
    activeTab: 0,
    locationEnabled: false,
    mainNavigation: {
      ...mainNavigationData,
      showSearch: false,
      call: {
        label: "Call Us",
        number: "1800-123-4567",
        leftIcon: "call-filled",
      },
      actions: {
        ...mainNavigationData.actions,
        onPhoneCallClick: (number, e) => {
          e?.preventDefault();
          console.log("Call clicked:", number);
        },
      },
    },
    hotLinkBar: hotLinkBarWithMegaMenu,
  },
  parameters: {
    docs: {
      description: {
        story:
          "When locationEnabled is false, the location header and search bar are hidden. Shows: Logo → MegaMenu → Call Us → Login/Profile in one combined navigation bar.",
      },
    },
  },
};

export const LocationDisabledWithCallUsPopup: Story = {
  render: () => {
    const [isCallPopupOpen, setIsCallPopupOpen] = useState(false);

    return (
      <RooftopBannerDesktop
        bannerWidget={{}}
        showNotch={true}
        notch={notchData}
        activeTab={0}
        locationEnabled={true}
        mainNavigation={{
          ...mainNavigationData,
          showSearch: true,
          actions: {
            ...mainNavigationData.actions,
            onPhoneCallClick: (_number, e) => {
              e?.preventDefault();
              setIsCallPopupOpen(!isCallPopupOpen);
            },
          },
          call: {
            label: "Call Us",
            leftIcon: "call-filled",
            popup: {
              open: isCallPopupOpen,
              onClose: () => setIsCallPopupOpen(false),
              header: {
                title: "Need help with your next step?",
                subtitle:
                  "Share your details and our team will reach out to answer your questions.",
                actionType: "close",
              },
              footer: {
                primaryButton: {
                  text: "Ask Question",
                  onClick: () => setIsCallPopupOpen(false),
                },
                secondaryButton: {
                  text: "Close",
                  onClick: () => setIsCallPopupOpen(false),
                },
                buttonStack: "horizontal",
              },
              children: (
                <div className="space-y-120 p-6">
                  <p className="text-fs-130 text-slate-700">
                    This version uses a text-only CTA with a popover instead of
                    a clickable tel link.
                  </p>
                  <div className="rounded-120 bg-slate-50 p-120">
                    <p className="text-fs-120 text-slate-600">
                      Popup body content can be any custom React node passed
                      through props.
                    </p>
                  </div>
                  <Button
                    cta={{ text: "Close from content", variant: "secondary" }}
                    onClick={() => setIsCallPopupOpen(false)}
                  />
                </div>
              ),
            },
          },
        }}
        hotLinkBar={hotLinkBarWithMegaMenu}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Shows the desktop rooftop banner with a text-only Call Us CTA. The popover opens when `call.number` is absent and `call.popup` is provided, then closes through the header close action, footer buttons, or the content button in this story.",
      },
    },
  },
};
