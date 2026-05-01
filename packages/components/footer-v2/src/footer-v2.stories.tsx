import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import FooterV2 from "./index";
import type { FooterV2Data } from "./types";

// Mock data based on the new data structure
const mockFooterV2DataIndia: FooterV2Data = {
  header: {
    logo: {
      media: {
        url: "https://www.cars24.com/assets/images/cars24-logo.svg",
        type: "image",
        alt: "CARS24 Logo",
      },
      title: "Better drives,",
      subTitle: "better lives",
      textColor: "red",
      description: "Made with ❤️ in Gurugram",
      redirection: {
        action: "DEEP_LINK",
        data: { url: "https://www.cars24.com" },
        ga: {},
      },
    },
    address: {
      title: "Corporate Office",
      text: "6th Floor, SAS Tower-C, Ch Baktawar Singh Road, Medicity Sector 38, Shivaji Nagar, Gurgaon, 122001, Haryana",
    },
    certification: {
      title: "RBI Registered NBFC",
      image: {
        id: 3001,
        url: "https://c.animaapp.com/B5fQIXKF/img/logo-1@2x.png",
        caption: "RBI",
        alternativeText: "RBI Logo",
      },
    },
    socialLinks: [
      {
        key: "Facebook",
        icon: "facebook",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.facebook.com/cars24india/" },
          ga: {},
        },
      },
      {
        key: "X",
        icon: "twitter",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://x.com/cars24india/" },
          ga: {},
        },
      },
      {
        key: "Instagram",
        icon: "instagram",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.instagram.com/cars24india/" },
          ga: {},
        },
      },
      {
        key: "Youtube",
        icon: "youtube",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://www.youtube.com/channel/UCV-CPspQhwTsaiftR4JvT0w",
          },
          ga: {},
        },
      },
      {
        key: "LinkedIn",
        icon: "linkedin",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.linkedin.com/company/cars24/" },
          ga: {},
        },
      },
    ],
    downloadLinks: [
      {
        media: {
          url: "https://cdn.cars24.com/qa/cms/2025/01/28/af06855c-ff0e-4af6-8430-26358b691fe4appstore.png",
          type: "image",
          alt: "App Store",
        },
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://apps.apple.com/in/app/cars24-sell-buy-used-cars/id1364492085",
          },
          ga: {},
        },
      },
      {
        media: {
          url: "https://cdn.cars24.com/qa/cms/2025/01/28/792eefd8-bb3c-4401-a763-f21806591741playstore.png",
          type: "image",
          alt: "Play Store",
        },
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://play.google.com/store/apps/details?id=com.cars24.seller",
          },
          ga: {},
        },
      },
    ],
  },
  geo: {
    label: "We are global",
    items: [
      {
        id: 1,
        label: "Australia",
        media: {
          url: "https://cdn.cars24.com/qa/cms/2025/01/28/6b5b5a14-3e69-4fbb-9827-86ba7eb00521australia.png",
          type: "image",
          alt: "Australia",
        },
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.cars24.com.au/" },
          ga: {},
        },
      },
      {
        id: 2,
        label: "UAE",
        media: {
          url: "https://cdn.cars24.com/qa/cms/2025/01/28/115ef785-4593-4773-90a1-60d8e0f1c6c8uae.png",
          type: "image",
          alt: "UAE",
        },
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.cars24.ae/" },
          ga: {},
        },
      },
    ],
    copyrightNotice: "© 2025 CARS24, All rights reserved",
  },
  footerData: {
    items: [
      [
        {
          id: "company-section",
          title: "Company",
          links: [
            {
              id: "about-us",
              label: "About Us",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/about-us/" },
              },
            },
            {
              id: "careers",
              label: "Careers",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/careers/" },
              },
            },
            {
              id: "press-kit",
              label: "Press kit",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/press-kit/" },
              },
            },
            {
              id: "blog",
              label: "Blog",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://autonauts.cars24.com/" },
              },
            },
            {
              id: "article",
              label: "Article",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/article/" },
              },
            },
            {
              id: "news",
              label: "News",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/news/" },
              },
            },
            {
              id: "privacy-policy",
              label: "Privacy Policy",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/privacy-policy/" },
              },
            },
            {
              id: "sustainability",
              label: "Sustainability",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/sustainability/" },
              },
            },
            {
              id: "testimonials",
              label: "Testimonials",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/testimonials/" },
              },
            },
          ],
        },
      ],
      [
        {
          id: "discover-section",
          title: "Discover",
          links: [
            {
              id: "buy-used-car",
              label: "Buy used car",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/buy-used-cars/" },
              },
            },
            {
              id: "sell-used-car",
              label: "Sell used car",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/sell-used-cars/" },
              },
            },
            {
              id: "used-car-valuation",
              label: "Used car valuation",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/used-car-valuation/" },
              },
            },
            {
              id: "motor-insurance",
              label: "Motor insurance",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://insure24.com/" },
              },
            },
            {
              id: "check-pay-challan",
              label: "Check & pay challan",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/traffic-challan/" },
              },
            },
            {
              id: "check-vehicle-details",
              label: "Check vehicle details",
              redirection: {
                action: "DEEP_LINK",
                data: {
                  url: "https://www.cars24.com/rto-vehicle-registration-details/",
                },
              },
            },
            {
              id: "explore-new-cars",
              label: "Explore new cars",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/new-cars/" },
              },
            },
            {
              id: "scrap-your-car",
              label: "Scrap your car",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/scrap-cars/" },
              },
            },
          ],
        },
      ],
      [
        {
          id: "help-support-section",
          title: "Help & support",
          links: [
            {
              id: "faqs",
              label: "FAQs",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/faq/" },
              },
            },
            {
              id: "security",
              label: "Security",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/security/" },
              },
            },
            {
              id: "contact-us",
              label: "Contact us",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/contact/" },
              },
            },
            {
              id: "become-partner",
              label: "Become a partner",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/become-our-partner/" },
              },
            },
            {
              id: "rc-transfer-status",
              label: "RC transfer status",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/rc-transfer/" },
              },
            },
            {
              id: "terms-conditions",
              label: "Terms & conditions",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/terms-and-conditions/" },
              },
            },
          ],
        },
      ],
    ],
  },
  configuration: {
    theme: "light",
  },
};

// UAE-specific mock data
const mockFooterV2DataUAE: FooterV2Data = {
  header: {
    logo: {
      media: {
        url: "https://www.cars24.com/assets/images/cars24-logo.svg",
        type: "image",
        alt: "CARS24 Logo",
      },
      title: "Better drives,",
      subTitle: "better lives",
      description: "Made with ❤️ in UAE",
      textColor: "#4736FE",
      redirection: {
        action: "DEEP_LINK",
        data: { url: "https://www.cars24.ae" },
        ga: {},
      },
    },
    address: {
      title: "Corporate Office",
      text: "Auto New Market Block - 008, Ras Al Khor Industrial Area 3, Al Aweer, Dubai, UAE",
    },
    certification: {
      title: "RBI Registered NBFC",
      image: {
        id: 3001,
        url: "https://c.animaapp.com/B5fQIXKF/img/logo-1@2x.png",
        caption: "RBI",
        alternativeText: "RBI Logo",
      },
    },
    socialLinks: [
      {
        key: "Facebook",
        icon: "facebook",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.facebook.com/cars24uae/" },
          ga: {},
        },
      },
      {
        key: "X",
        icon: "twitter",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://x.com/cars24uae/" },
          ga: {},
        },
      },
      {
        key: "Instagram",
        icon: "instagram",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.instagram.com/cars24uae/" },
          ga: {},
        },
      },
      {
        key: "Youtube",
        icon: "youtube",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.youtube.com/c/CARS24UAE" },
          ga: {},
        },
      },
      {
        key: "LinkedIn",
        icon: "linkedin",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.linkedin.com/company/cars24/" },
          ga: {},
        },
      },
    ],
    downloadLinks: [
      {
        media: {
          url: "https://cdn.cars24.com/qa/cms/2025/01/28/af06855c-ff0e-4af6-8430-26358b691fe4appstore.png",
          type: "image",
          alt: "App Store",
        },
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://apps.apple.com/ae/app/cars24-uae-buy-sell-cars/id1496303569",
          },
          ga: {},
        },
      },
      {
        media: {
          url: "https://cdn.cars24.com/qa/cms/2025/01/28/792eefd8-bb3c-4401-a763-f21806591741playstore.png",
          type: "image",
          alt: "Play Store",
        },
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://play.google.com/store/apps/details?id=com.cars24.uae",
          },
          ga: {},
        },
      },
    ],
  },
  geo: {
    label: "We are global",
    items: [
      {
        id: 1,
        label: "India",
        media: {
          url: "https://cdn.cars24.com/qa/cms/2025/01/28/115ef785-4593-4773-90a1-60d8e0f1c6c8uae.png",
          type: "image",
          alt: "India",
        },
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.cars24.com/" },
          ga: {},
        },
      },
      {
        id: 2,
        label: "Australia",
        media: {
          url: "https://cdn.cars24.com/qa/cms/2025/01/28/6b5b5a14-3e69-4fbb-9827-86ba7eb00521australia.png",
          type: "image",
          alt: "Australia",
        },
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.cars24.com.au/" },
          ga: {},
        },
      },
    ],
    copyrightNotice: "© 2025 CARS24, All rights reserved",
  },
  footerData: {
    items: [
      [
        {
          id: "location-section",
          title: "Used cars by location",
          links: [
            {
              id: "dubai",
              label: "Used cars in Dubai",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-cars-dubai/" },
              },
            },
            {
              id: "abu-dhabi",
              label: "Used cars in Abu Dhabi",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-cars-abu-dhabi/" },
              },
            },
            {
              id: "sharjah",
              label: "Used cars in Sharjah",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-cars-sharjah/" },
              },
            },
            {
              id: "ajman",
              label: "Used cars in Ajman",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-cars-ajman/" },
              },
            },
            {
              id: "al-ain",
              label: "Used cars in Al Ain",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-cars-al-ain/" },
              },
            },
            {
              id: "ras-al-khaimah",
              label: "Used cars in Ras-al-Khaimah",
              redirection: {
                action: "DEEP_LINK",
                data: {
                  url: "https://www.cars24.ae/buy-used-cars-ras-al-khaimah/",
                },
              },
            },
            {
              id: "fujairah",
              label: "Used cars in Fujairah",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-cars-fujairah/" },
              },
            },
            {
              id: "umm-al-quwain",
              label: "Used cars in Umm Al-Quwain",
              redirection: {
                action: "DEEP_LINK",
                data: {
                  url: "https://www.cars24.ae/buy-used-cars-umm-al-quwain/",
                },
              },
            },
          ],
        },
      ],
      [
        {
          id: "body-type-section",
          title: "Used cars by body type",
          links: [
            {
              id: "hatchback",
              label: "Used hatchback cars for sale",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-hatchback-cars/" },
              },
            },
            {
              id: "sedan",
              label: "Used sedan cars for sale",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-sedan-cars/" },
              },
            },
            {
              id: "convertible",
              label: "Used convertible cars for sale",
              redirection: {
                action: "DEEP_LINK",
                data: {
                  url: "https://www.cars24.ae/buy-used-convertible-cars/",
                },
              },
            },
            {
              id: "suv",
              label: "Used SUV cars for sale",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-suv-cars/" },
              },
            },
          ],
        },
      ],
      [
        {
          id: "budget-section",
          title: "Used cars by budget",
          links: [
            {
              id: "under-20000",
              label: "Used cars under 20000 AED",
              redirection: {
                action: "DEEP_LINK",
                data: {
                  url: "https://www.cars24.ae/buy-used-cars-under-20000/",
                },
              },
            },
            {
              id: "under-40000",
              label: "Used cars under 40000 AED",
              redirection: {
                action: "DEEP_LINK",
                data: {
                  url: "https://www.cars24.ae/buy-used-cars-under-40000/",
                },
              },
            },
            {
              id: "under-60000",
              label: "Used cars under 60000 AED",
              redirection: {
                action: "DEEP_LINK",
                data: {
                  url: "https://www.cars24.ae/buy-used-cars-under-60000/",
                },
              },
            },
            {
              id: "under-100000",
              label: "Used cars under 100000 AED",
              redirection: {
                action: "DEEP_LINK",
                data: {
                  url: "https://www.cars24.ae/buy-used-cars-under-100000/",
                },
              },
            },
          ],
        },
      ],
      [
        {
          id: "fuel-type-section",
          title: "Used car by fuel type",
          links: [
            {
              id: "petrol",
              label: "Used petrol cars",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-petrol-cars/" },
              },
            },
            {
              id: "hybrid",
              label: "Used hybrid cars",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-hybrid-cars/" },
              },
            },
            {
              id: "electric",
              label: "Used electric cars",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-electric-cars/" },
              },
            },
          ],
        },
      ],
      [
        {
          id: "luxury-section",
          title: "Buy used luxury cars",
          links: [
            {
              id: "bmw",
              label: "Used BMW cars",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-bmw-cars/" },
              },
            },
            {
              id: "audi",
              label: "Used Audi cars",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-audi-cars/" },
              },
            },
            {
              id: "mercedes",
              label: "Used Mercedes-Benz cars",
              redirection: {
                action: "DEEP_LINK",
                data: {
                  url: "https://www.cars24.ae/buy-used-mercedes-benz-cars/",
                },
              },
            },
            {
              id: "lexus",
              label: "Used Lexus cars",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-lexus-cars/" },
              },
            },
          ],
        },
      ],
      [
        {
          id: "popular-brands-section",
          title: "Popular brands",
          links: [
            {
              id: "nissan",
              label: "Used Nissan cars",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-nissan-cars/" },
              },
            },
            {
              id: "chevrolet",
              label: "Used Chevrolet cars",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-chevrolet-cars/" },
              },
            },
            {
              id: "toyota",
              label: "Used Toyota cars",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-toyota-cars/" },
              },
            },
            {
              id: "ford",
              label: "Used Ford cars",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-ford-cars/" },
              },
            },
            {
              id: "mitsubishi",
              label: "Used Mitsubishi cars",
              redirection: {
                action: "DEEP_LINK",
                data: {
                  url: "https://www.cars24.ae/buy-used-mitsubishi-cars/",
                },
              },
            },
            {
              id: "hyundai",
              label: "Used Hyundai cars",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-hyundai-cars/" },
              },
            },
            {
              id: "honda",
              label: "Used Honda cars",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-honda-cars/" },
              },
            },
            {
              id: "kia",
              label: "Used KIA cars",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/buy-used-kia-cars/" },
              },
            },
          ],
        },
      ],
      [
        {
          id: "useful-links-section",
          title: "Useful links",
          links: [
            {
              id: "car-loan",
              label: "Car loan calculator",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/car-loan-calculator/" },
              },
            },
            {
              id: "inside-arabia",
              label: "Inside Arabia",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/inside-arabia/" },
              },
            },
            {
              id: "car-servicing",
              label: "Car servicing",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/car-servicing/" },
              },
            },
            {
              id: "about",
              label: "About CARS24",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/about-us/" },
              },
            },
            {
              id: "valuation",
              label: "Valuation certificate",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/valuation-certificate/" },
              },
            },
            {
              id: "contact",
              label: "Contact us",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/contact/" },
              },
            },
            {
              id: "terms",
              label: "Terms of use",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/terms-of-use/" },
              },
            },
            {
              id: "privacy",
              label: "Privacy policy",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/privacy-policy/" },
              },
            },
            {
              id: "sitemap",
              label: "Sitemap",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/sitemap/" },
              },
            },
          ],
        },
      ],
      [
        {
          id: "sell-car-section",
          title: "Sell my car",
          links: [
            {
              id: "sell-dubai",
              label: "Sell car in Dubai",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/sell-car-dubai/" },
              },
            },
            {
              id: "sell-abu-dhabi",
              label: "Sell car in Abu Dhabi",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/sell-car-abu-dhabi/" },
              },
            },
          ],
        },
        {
          id: "resources-section",
          title: "Resources",
          links: [
            {
              id: "blog",
              label: "Blog",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/blog/" },
              },
            },
            {
              id: "news",
              label: "News",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/news/" },
              },
            },
            {
              id: "faqs",
              label: "FAQs",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.ae/faq/" },
              },
            },
          ],
        },
      ],
    ],
  },
  configuration: {
    theme: "light",
  },
};

const mockFooterDataMaxColumns: FooterV2Data = {
  header: {
    logo: {
      media: {
        url: "https://www.cars24.com/assets/images/cars24-logo.svg",
        type: "image",
        alt: "CARS24 Logo",
      },
      title: "Better drives,",
      subTitle: "better lives",
      redirection: {
        action: "DEEP_LINK",
        data: { url: "https://www.cars24.com" },
        ga: {},
      },
    },
    address: {
      title: "Corporate Office",
      text: "6th Floor, SAS Tower-C, Ch Baktawar Singh Road, Medicity Sector 38, Shivaji Nagar, Gurgaon, 122001, Haryana",
    },
    certification: {
      title: "RBI Registered NBFC",
      image: {
        id: 3001,
        url: "https://c.animaapp.com/B5fQIXKF/img/logo-1@2x.png",
        caption: "RBI",
        alternativeText: "RBI Logo",
      },
    },
    socialLinks: [
      {
        key: "Facebook",
        icon: "facebook",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.facebook.com/cars24india/" },
          ga: {},
        },
      },
      {
        key: "X",
        icon: "twitter",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://x.com/cars24india/" },
          ga: {},
        },
      },
      {
        key: "Instagram",
        icon: "instagram",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.instagram.com/cars24india/" },
          ga: {},
        },
      },
      {
        key: "Youtube",
        icon: "youtube",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://www.youtube.com/channel/UCV-CPspQhwTsaiftR4JvT0w",
          },
          ga: {},
        },
      },
      {
        key: "LinkedIn",
        icon: "linkedin",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.linkedin.com/company/cars24/" },
          ga: {},
        },
      },
    ],
    downloadLinks: [
      {
        media: {
          url: "https://cdn.cars24.com/qa/cms/2025/01/28/af06855c-ff0e-4af6-8430-26358b691fe4appstore.png",
          type: "image",
          alt: "App Store",
        },
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://apps.apple.com/in/app/cars24-sell-buy-used-cars/id1364492085",
          },
          ga: {},
        },
      },
      {
        media: {
          url: "https://cdn.cars24.com/qa/cms/2025/01/28/792eefd8-bb3c-4401-a763-f21806591741playstore.png",
          type: "image",
          alt: "Play Store",
        },
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://play.google.com/store/apps/details?id=com.cars24.seller",
          },
          ga: {},
        },
      },
    ],
  },
  geo: {
    label: "We are global",
    items: [
      {
        id: 1,
        label: "Australia",
        media: {
          url: "https://cdn.cars24.com/qa/cms/2025/01/28/6b5b5a14-3e69-4fbb-9827-86ba7eb00521australia.png",
          type: "image",
          alt: "Australia",
        },
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.cars24.com.au/" },
          ga: {},
        },
      },
      {
        id: 2,
        label: "UAE",
        media: {
          url: "https://cdn.cars24.com/qa/cms/2025/01/28/115ef785-4593-4773-90a1-60d8e0f1c6c8uae.png",
          type: "image",
          alt: "UAE",
        },
        redirection: {
          action: "DEEP_LINK",
          data: { url: "https://www.cars24.ae/" },
          ga: {},
        },
      },
    ],
    copyrightNotice: "© 2025 CARS24, All rights reserved",
  },
  footerData: {
    items: [
      [
        {
          id: "company-section",
          title: "Company",
          links: [
            {
              id: "about-us",
              label: "About Us",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/about-us/" },
              },
            },
            {
              id: "careers",
              label: "Careers",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/careers/" },
              },
            },
            {
              id: "press-kit",
              label: "Press kit",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/press-kit/" },
              },
            },
            {
              id: "blog",
              label: "Blog",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://autonauts.cars24.com/" },
              },
            },
            {
              id: "article",
              label: "Article",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/article/" },
              },
            },
            {
              id: "news",
              label: "News",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/news/" },
              },
            },
            {
              id: "privacy-policy",
              label: "Privacy Policy",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/privacy-policy/" },
              },
            },
            {
              id: "sustainability",
              label: "Sustainability",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/sustainability/" },
              },
            },
            {
              id: "testimonials",
              label: "Testimonials",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/testimonials/" },
              },
            },
          ],
        },
      ],
      [
        {
          id: "discover-section",
          title: "Discover",
          links: [
            {
              id: "buy-used-car",
              label: "Buy used car",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/buy-used-cars/" },
              },
            },
            {
              id: "sell-used-car",
              label: "Sell used car",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/sell-used-cars/" },
              },
            },
            {
              id: "used-car-valuation",
              label: "Used car valuation",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/used-car-valuation/" },
              },
            },
            {
              id: "motor-insurance",
              label: "Motor insurance",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://insure24.com/" },
              },
            },
            {
              id: "check-pay-challan",
              label: "Check & pay challan",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/traffic-challan/" },
              },
            },
            {
              id: "check-vehicle-details",
              label: "Check vehicle details",
              redirection: {
                action: "DEEP_LINK",
                data: {
                  url: "https://www.cars24.com/rto-vehicle-registration-details/",
                },
              },
            },
            {
              id: "explore-new-cars",
              label: "Explore new cars",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/new-cars/" },
              },
            },
            {
              id: "scrap-your-car",
              label: "Scrap your car",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/scrap-cars/" },
              },
            },
          ],
        },
      ],
      [
        {
          id: "help-support-section",
          title: "Help & support",
          links: [
            {
              id: "faqs",
              label: "FAQs",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/faq/" },
              },
            },
            {
              id: "security",
              label: "Security",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/security/" },
              },
            },
            {
              id: "contact-us",
              label: "Contact us",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/contact/" },
              },
            },
            {
              id: "become-partner",
              label: "Become a partner",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/become-our-partner/" },
              },
            },
            {
              id: "rc-transfer-status",
              label: "RC transfer status",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/rc-transfer/" },
              },
            },
            {
              id: "terms-conditions",
              label: "Terms & conditions",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/terms-and-conditions/" },
              },
            },
          ],
        },
      ],
      [
        {
          id: "help-support-section",
          title: "Help & support",
          links: [
            {
              id: "faqs",
              label: "FAQs",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/faq/" },
              },
            },
            {
              id: "security",
              label: "Security",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/security/" },
              },
            },
            {
              id: "contact-us",
              label: "Contact us",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/contact/" },
              },
            },
            {
              id: "become-partner",
              label: "Become a partner",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/become-our-partner/" },
              },
            },
            {
              id: "rc-transfer-status",
              label: "RC transfer status",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/rc-transfer/" },
              },
            },
            {
              id: "terms-conditions",
              label: "Terms & conditions",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/terms-and-conditions/" },
              },
            },
          ],
        },
      ],
      [
        {
          id: "help-support-section",
          title: "Help & support",
          links: [
            {
              id: "faqs",
              label: "FAQs",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/faq/" },
              },
            },
            {
              id: "security",
              label: "Security",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/security/" },
              },
            },
            {
              id: "contact-us",
              label: "Contact us",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/contact/" },
              },
            },
            {
              id: "become-partner",
              label: "Become a partner",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/become-our-partner/" },
              },
            },
            {
              id: "rc-transfer-status",
              label: "RC transfer status",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/rc-transfer/" },
              },
            },
            {
              id: "terms-conditions",
              label: "Terms & conditions",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "https://www.cars24.com/terms-and-conditions/" },
              },
            },
          ],
        },
      ],
    ],
  },
  configuration: {
    theme: "light",
  },
};

type FooterV2StoryArgs = {
  data: FooterV2Data;
  theme?: "light" | "dark";
};

const meta: Meta<FooterV2StoryArgs> = {
  title: "Components/FooterV2",
  component: FooterV2,
  parameters: {
    layout: "fullscreen",
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#2B2098" },
      ],
    },
  },
  tags: ["autodocs"],
  argTypes: {
    data: {
      description:
        "FooterV2 data containing header, geo, footerData (menu items), and configuration",
      control: { type: "object" },
    },
    theme: {
      description: "Theme mode for the footer",
      control: { type: "radio" },
      options: ["light", "dark"],
      defaultValue: "light",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "100%", margin: "0 auto", minHeight: "100vh" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    data: mockFooterV2DataIndia,
    theme: "light",
  },
  render: (args) => {
    const footerDataWithTheme = {
      ...args.data,
      configuration: {
        ...args.data.configuration,
        theme: args.theme || "light",
      },
    };
    return <FooterV2 data={footerDataWithTheme} />;
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default footer optimized for mobile with custom gradient colors and two-column layout that does not wrap.",
      },
    },
  },
};

export const DarkMode: Story = {
  args: {
    data: mockFooterV2DataIndia,
    theme: "dark",
  },
  render: (args) => {
    const footerDataWithTheme = {
      ...args.data,
      configuration: {
        ...args.data.configuration,
        theme: args.theme || "dark",
      },
    };
    return <FooterV2 data={footerDataWithTheme} />;
  },
  parameters: {
    backgrounds: { default: "dark" },
    docs: {
      description: {
        story:
          "FooterV2 component in dark mode showing proper contrast and styling.",
      },
    },
  },
};

export const ResponsiveDemo: Story = {
  args: {
    data: mockFooterV2DataIndia,
    theme: "light",
  },
  render: (args) => {
    const footerDataWithTheme = {
      ...args.data,
      configuration: {
        ...args.data.configuration,
        theme: args.theme || "light",
      },
    };
    return <FooterV2 data={footerDataWithTheme} />;
  },
  parameters: {
    viewport: {
      defaultViewport: "responsive",
    },
    docs: {
      description: {
        story: "Responsive footer that adapts to different screen sizes.",
      },
    },
  },
};

export const WithCustomLogo: Story = {
  args: {
    data: {
      ...mockFooterV2DataIndia,
      header: {
        ...mockFooterV2DataIndia.header,
        logo: {
          media: {
            url: "https://via.placeholder.com/200x60/4F46E5/FFFFFF?text=CUSTOM+LOGO",
            type: "image",
            alt: "Custom Logo",
          },
          title: "Custom Brand",
          redirection: {
            action: "DEEP_LINK",
            data: { url: "https://example.com" },
            ga: {},
          },
        },
      },
    },
    theme: "light",
  },
  render: (args) => {
    const footerDataWithTheme = {
      ...args.data,
      configuration: {
        ...args.data.configuration,
        theme: args.theme || "light",
      },
    };
    return <FooterV2 data={footerDataWithTheme} />;
  },
  parameters: {
    docs: {
      description: {
        story: "FooterV2 with a custom logo set via the header.logo property.",
      },
    },
  },
};

export const WithoutLogo: Story = {
  args: {
    data: {
      ...mockFooterV2DataIndia,
      header: {
        ...mockFooterV2DataIndia.header,
        logo: {
          title: "Better drives,",
          subTitle: "better lives",
        },
      },
    },
    theme: "light",
  },
  render: (args) => {
    const footerDataWithTheme = {
      ...args.data,
      configuration: {
        ...args.data.configuration,
        theme: args.theme || "light",
      },
    };
    return <FooterV2 data={footerDataWithTheme} />;
  },
  parameters: {
    docs: {
      description: {
        story: "FooterV2 without a logo image, showing only the title text.",
      },
    },
  },
};

export const InteractiveDemo: Story = {
  args: {
    data: mockFooterV2DataIndia,
  },

  render: () => {
    const [isDark, setIsDark] = React.useState(false);

    const toggleTheme = () => {
      setIsDark(!isDark);
    };

    const footerDataWithTheme = {
      ...mockFooterV2DataIndia,
      configuration: { theme: isDark ? ("dark" as const) : ("light" as const) },
    };

    return (
      <div className="min-h-screen transition-colors duration-300">
        {/* Theme Toggle Button */}
        <div className="fixed top-4 right-4 z-50">
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-lg transition-colors"
          >
            {isDark ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>

        <FooterV2 data={footerDataWithTheme} />

        {/* Info Display */}
        <div className="fixed bottom-4 left-4 max-w-xs p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg">
          <h4 className="text-sm font-semibold mb-2 text-gray-900 dark:text-gray-100">
            Interactive Footer Demo
          </h4>
          <div className="text-xs text-gray-600 dark:text-gray-400">
            <p>Toggle between light and dark themes using the button above.</p>
            <p className="mt-1">All links work with direct navigation.</p>
          </div>
        </div>
      </div>
    );
  },

  parameters: {
    docs: {
      description: {
        story: "Interactive demo with theme toggle functionality.",
      },
    },
  },
};

export const GeographyComparison: Story = {
  render: () => {
    const [theme, setTheme] = React.useState<"light" | "dark">("light");
    const [variant, setVariant] = React.useState<"india" | "uae">("india");
    const toggleVariant = () => {
      setVariant(variant === "india" ? "uae" : "india");
    };

    const toggleTheme = () => {
      setTheme(theme === "dark" ? "light" : "dark");
    };

    const baseData =
      variant === "india" ? mockFooterV2DataIndia : mockFooterV2DataUAE;
    const footerDataWithTheme = {
      ...baseData,
      configuration: { theme },
    };

    return (
      <div className="min-h-screen transition-colors duration-300">
        <div className="fixed top-4 right-4 z-50 ">
          <button
            onClick={toggleVariant}
            className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white shadow-lg transition-colors"
          >
            {variant === "india" ? "🇮🇳 India" : "🇦🇪 UAE"}
          </button>

          <button
            onClick={toggleTheme}
            className="ml-4 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white shadow-lg transition-colors"
          >
            {theme}
          </button>
        </div>

        <FooterV2 data={footerDataWithTheme} />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive comparison showing India vs UAE layouts. Notice how the menu structure adapts based on the data provided.",
      },
    },
  },
};

export const MockFourColumns: Story = {
  args: {
    data: mockFooterDataMaxColumns,
    theme: "light",
  },

  render: (args) => {
    const footerDataWithTheme = {
      ...args.data,
      configuration: {
        ...args.data.configuration,
        theme: args.theme || "light",
      },
    };
    return (
      <div
        style={{
          width: "1440px",
          transform: "scale(0.88)",
          transformOrigin: "top left",
        }}
      >
        <FooterV2 data={footerDataWithTheme} />
      </div>
    );
  },

  parameters: {
    docs: {
      description: {
        story:
          "Mocks a footer menu layout with 6 total columns — 4 in the first row and 2 in the second row. Useful for testing multi-row grid behavior.",
      },
    },
  },
};
