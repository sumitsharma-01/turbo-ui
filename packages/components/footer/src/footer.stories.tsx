import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import Footer from "./index";

// Mock data based on the exact structure provided by the user
const mockPageSectionsFromUser = [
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
              name: "Press kit",
              ctaType: "REDIRECT" as const,
              relativeUrl: "https://www.cars24.com/press-kit/",
            },
            {
              name: "Blog",
              ctaType: "REDIRECT" as const,
              relativeUrl: "https://autonauts.cars24.com/",
            },
            {
              name: "Article",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/article/",
            },
            {
              name: "News",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/news/",
            },
            {
              name: "Privacy Policy",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/privacy-policy/",
            },
            {
              name: "Sustainability",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/sustainability/",
            },
            {
              name: "Testimonials",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/testimonials/",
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
            {
              name: "Used car valuation",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/used-car-valuation/",
            },
            {
              name: "Motor insurance",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://insure24.com/",
            },
            {
              name: "Check & pay challan",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/traffic-challan/",
            },
            {
              name: "Check vehicle details",
              ctaType: "NAVIGATE" as const,
              relativeUrl:
                "https://www.cars24.com/rto-vehicle-registration-details/",
            },
            {
              name: "Explore new cars",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/new-cars/",
            },
            {
              name: "Scrap your car",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/scrap-cars/",
            },
          ],
          subsectionOrder: null,
          buNames: [],
          statsig: false,
        },
        {
          id: 2248,
          name: "HELP_FOOTER_MENU",
          title: "Help & support",
          sectionType: "WebLink" as const,
          sectionData: [
            {
              name: "FAQs",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/faq/",
            },
            {
              name: "Security",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/security/",
            },
            {
              name: "Contact us",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/contact/",
            },
            {
              name: "Become a partner",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/become-our-partner/",
            },
            {
              name: "RC transfer status",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/rc-transfer/",
            },
            {
              name: "Terms & conditions",
              ctaType: "NAVIGATE" as const,
              relativeUrl: "https://www.cars24.com/terms-and-conditions/",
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
            {
              image: {
                id: 2045,
                url: "https://cdn.cars24.com/qa/cms/2025/01/28/744c742a-864f-4616-9a25-c664d0dbb652instragram.png",
                caption: "Instagram",
                alternativeText: "Instagram",
              },
              title: "Instagram",
              primaryCtaUrl: "https://www.instagram.com/cars24india/",
              primaryCtaText: "",
              primaryCtaType: "REDIRECT" as const,
            },
            {
              image: {
                id: 2049,
                url: "https://cdn.cars24.com/qa/cms/2025/01/28/456bd9b6-6fca-4659-8c6c-427c6f571317youtube.png",
                caption: "Youtube",
                alternativeText: "Youtube",
              },
              title: "Youtube",
              primaryCtaUrl:
                "https://www.youtube.com/channel/UCV-CPspQhwTsaiftR4JvT0w",
              primaryCtaType: "REDIRECT" as const,
            },
            {
              image: {
                id: 2046,
                url: "https://cdn.cars24.com/qa/cms/2025/01/28/1cf9514f-9a2b-44df-8407-9eb9c5984812linkin.png",
                caption: "LinkedIn",
                alternativeText: "LinkedIn",
              },
              title: "LinkedIn",
              primaryCtaUrl: "https://www.linkedin.com/company/cars24/",
              primaryCtaType: "REDIRECT" as const,
            },
          ],
          subsectionOrder: null,
          buNames: [],
          statsig: false,
        },
        {
          id: 2250,
          name: "WE_ARE_GLOBAL_FOOTER_MENU",
          title: "We are global",
          sectionType: "Grid" as const,
          sectionData: [
            {
              image: {
                id: 2043,
                url: "https://cdn.cars24.com/qa/cms/2025/01/28/6b5b5a14-3e69-4fbb-9827-86ba7eb00521australia.png",
                caption: "Australia",
                alternativeText: "Australia",
              },
              title: "Australia",
              primaryCtaUrl: "https://www.cars24.com.au/",
              primaryCtaType: "REDIRECT" as const,
            },
            {
              image: {
                id: 2048,
                url: "https://cdn.cars24.com/qa/cms/2025/01/28/115ef785-4593-4773-90a1-60d8e0f1c6c8uae.png",
                caption: "UAE",
                alternativeText: "UAE",
              },
              title: "UAE",
              primaryCtaUrl: "https://www.cars24.ae/",
              primaryCtaType: "REDIRECT" as const,
            },
          ],
          subsectionOrder: null,
          buNames: [],
          statsig: false,
        },
        {
          id: 2258,
          name: "APP_LINK_FOOTER_MENU",
          title: "App Link",
          sectionType: "Grid" as const,
          sectionData: [
            {
              image: {
                id: 2042,
                url: "https://cdn.cars24.com/qa/cms/2025/01/28/af06855c-ff0e-4af6-8430-26358b691fe4appstore.png",
                caption: "App Store",
                alternativeText: "App Store",
              },
              title: "App Store",
              primaryCtaUrl:
                "https://apps.apple.com/in/app/cars24-sell-buy-used-cars/id1364492085",
              primaryCtaType: "REDIRECT" as const,
            },
            {
              image: {
                id: 2047,
                url: "https://cdn.cars24.com/qa/cms/2025/01/28/792eefd8-bb3c-4401-a763-f21806591741playstore.png",
                caption: "Play Store",
                alternativeText: "Play Store",
              },
              title: "Play Store",
              primaryCtaUrl:
                "https://play.google.com/store/apps/details?id=com.cars24.seller&referrer=utm_source%3Dapp-download%26utm_medium%3Dweb-footer",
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

// Legacy mock data removed - legacy support discontinued

const meta: Meta<typeof Footer> = {
  title: "Components/Footer",
  component: Footer,
  parameters: {
    layout: "fullscreen",
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#1f2937" },
      ],
    },
  },
  tags: ["autodocs"],
  argTypes: {
    pageSections: {
      description: "Array of page sections containing footer data",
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
      <div style={{ width: "360px", margin: "0 auto", minHeight: "100vh" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    pageSections: mockPageSectionsFromUser,
    theme: "light",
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
    pageSections: mockPageSectionsFromUser,
    theme: "dark",
  },
  parameters: {
    backgrounds: { default: "dark" },
    docs: {
      description: {
        story:
          "Footer component in dark mode showing proper contrast and styling.",
      },
    },
  },
};

// Legacy format story removed - legacy support discontinued

export const ResponsiveDemo: Story = {
  args: {
    pageSections: mockPageSectionsFromUser,
    theme: "light",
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
    pageSections: [
      {
        ...mockPageSectionsFromUser[0],
        pageSection: {
          ...mockPageSectionsFromUser[0].pageSection,
          image: {
            caption: "CUSTOM LOGO",
            alternativeText: "Custom Company Logo",
            url: "https://via.placeholder.com/200x60/4F46E5/FFFFFF?text=CUSTOM+LOGO",
            mediaType: null,
          },
        },
      },
    ],
    theme: "light",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Footer with a custom logo set via the pageSection image property.",
      },
    },
  },
};

export const WithoutLogo: Story = {
  args: {
    pageSections: [
      {
        ...mockPageSectionsFromUser[0],
        pageSection: {
          ...mockPageSectionsFromUser[0].pageSection,
          image: undefined, // Remove the image to show fallback
        },
      },
    ],
    theme: "light",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Footer without a logo image, showing the fallback CARS24 text logo.",
      },
    },
  },
};

export const InteractiveDemo: Story = {
  render: (args) => {
    const [isDark, setIsDark] = React.useState(false);

    const toggleTheme = () => {
      setIsDark(!isDark);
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

        <Footer
          {...args}
          pageSections={mockPageSectionsFromUser}
          theme={isDark ? "dark" : "light"}
        />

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
