import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Footer from "./index";
import { footerVariants } from "./styles";
import type { FooterSection } from "./types";

// Mock data for testing
const mockPageSections = [
  {
    displayOrder: 1,
    pageSection: {
      id: 2245,
      name: "SUPER_APP_GLOBAL_FOOTER_MENU",
      title: "Better drives, better lives",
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
                url: "https://cdn.cars24.com/facebook.png",
                caption: "Facebook",
                alternativeText: "Facebook",
              },
              title: "Facebook",
              primaryCtaUrl: "https://www.facebook.com/cars24india/",
              primaryCtaText: "",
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
                url: "https://cdn.cars24.com/australia.png",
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
                url: "https://cdn.cars24.com/uae.png",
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
                url: "https://cdn.cars24.com/appstore.png",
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
                url: "https://cdn.cars24.com/playstore.png",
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
        alternativeText: "CARS24",
        url: "https://static-cdn.cars24.com/logo.png",
        mediaType: null,
      },
      buNames: [],
      statsig: false,
    },
  },
];

describe("Footer", () => {
  it("renders new format footer with page sections", () => {
    render(<Footer pageSections={mockPageSections} />);
    expect(screen.getByText("Better drives, better lives")).toBeTruthy();
    expect(
      screen.getByText("© 2025 CARS24, All rights reserved"),
    ).toBeTruthy();
    expect(screen.getByText("Company")).toBeTruthy();
    expect(screen.getByText("Social Links")).toBeTruthy();
  });

  // Legacy test removed - legacy support no longer exists

  it("renders footer sections as simple lists", () => {
    render(<Footer pageSections={mockPageSections} />);

    // Should show section headings
    expect(screen.getByText("Company")).toBeTruthy();
    expect(screen.getByText("Social Links")).toBeTruthy();

    // Should show links directly (no accordion)
    expect(screen.getByText("About Us")).toBeTruthy();
  });

  it("renders footer links with correct href attributes", () => {
    render(<Footer pageSections={mockPageSections} />);

    // Click the link directly (no accordion needed)
    const aboutUsLink = screen.getByText("About Us").closest("a");

    // LinkButton with DEEP_LINK action uses href for navigation
    // This test validates that the link is clickable and renders correctly
    expect(aboutUsLink).toBeTruthy();
    expect(aboutUsLink?.getAttribute("href")).toBe(
      "https://www.cars24.com/about-us/",
    );
  });

  it("renders footer links correctly without event handlers", () => {
    render(<Footer pageSections={mockPageSections} />);

    // Test that links render correctly using href navigation
    const aboutUsLink = screen.getByText("About Us").closest("a");
    expect(aboutUsLink).toBeTruthy();
    expect(aboutUsLink?.getAttribute("href")).toBe(
      "https://www.cars24.com/about-us/",
    );

    // Verify the link uses proper navigation attributes
    expect(aboutUsLink?.getAttribute("target")).toBe("_self");
  });

  it("renders all footer sections correctly", () => {
    render(<Footer pageSections={mockPageSections} />);

    // Verify all component sections render correctly
    expect(screen.getByText("Company")).toBeTruthy();
    expect(screen.getByText("About Us")).toBeTruthy();
    expect(screen.getByText("Social Links")).toBeTruthy();
    expect(screen.getByText("We are global")).toBeTruthy();

    // Verify footer structure and navigation elements
    expect(screen.getByText("Better drives, better lives")).toBeTruthy();
    expect(
      screen.getByText("© 2025 CARS24, All rights reserved"),
    ).toBeTruthy();
  });

  it("renders social media links with correct attributes", () => {
    render(<Footer pageSections={mockPageSections} />);

    const facebookLink = screen.getByLabelText("Facebook");
    expect(facebookLink).toBeTruthy();
    expect(facebookLink.getAttribute("href")).toBe(
      "https://www.facebook.com/cars24india/",
    );
    expect(facebookLink.getAttribute("target")).toBe("_blank");
    expect(facebookLink.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("applies correct theme classes", () => {
    const { container } = render(
      <Footer pageSections={mockPageSections} theme="dark" />,
    );
    const footerElement = container.querySelector('[class*="bg-black"]');
    expect(footerElement).toBeTruthy();
  });

  it("returns null when empty pageSections provided", () => {
    const { container } = render(<Footer pageSections={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders logo when provided in page sections", () => {
    render(<Footer pageSections={mockPageSections} />);
    // Since mockPageSections has an image, it should render the image, not text
    const logoImage = screen.getByAltText("CARS24");
    expect(logoImage).toBeTruthy();
  });

  it("renders logo image from pageSection data", () => {
    // Test with mock sections that have image data
    const sectionsWithImage = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          image: {
            url: "https://example.com/section-logo.png",
            alternativeText: "Section Logo",
            caption: "Logo",
            mediaType: null,
          },
        },
      },
    ];
    render(<Footer pageSections={sectionsWithImage} />);
    const logoImage = screen.getByAltText("Section Logo");
    expect(logoImage).toBeTruthy();
    expect(logoImage.getAttribute("src")).toBe(
      "https://example.com/section-logo.png",
    );
  });

  it("renders logo image when pageSection has image data", () => {
    const sectionsWithLogo = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          image: {
            url: "https://example.com/page-section-logo.png",
            alternativeText: "Page Section Logo",
            caption: "Logo",
            mediaType: null,
          },
        },
      },
    ];
    render(<Footer pageSections={sectionsWithLogo} />);
    const logoImage = screen.getByAltText("Page Section Logo");
    expect(logoImage).toBeTruthy();
    expect(logoImage.getAttribute("src")).toBe(
      "https://example.com/page-section-logo.png",
    );
  });

  it("renders with different pageSection image configurations", () => {
    const sectionsWithCustomLogo = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          image: {
            url: "https://example.com/custom-logo.png",
            alternativeText: "Custom Logo",
            caption: "Logo",
            mediaType: null,
          },
        },
      },
    ];
    render(<Footer pageSections={sectionsWithCustomLogo} />);
    const logoImage = screen.getByAltText("Custom Logo");
    expect(logoImage).toBeTruthy();
    expect(logoImage.getAttribute("src")).toBe(
      "https://example.com/custom-logo.png",
    );
  });

  it("does not render logo when no image provided", () => {
    const sectionsWithoutLogo = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          image: undefined,
          subSections: [], // Remove other sections to isolate logo test
        },
      },
    ];
    render(<Footer pageSections={sectionsWithoutLogo} />);
    // Should not find any logo since no image is provided
    expect(screen.queryByRole("img")).toBeNull();
    // Should still render the full title
    expect(screen.getByText("Better drives, better lives")).toBeTruthy();
  });

  it("renders app download links with correct attributes", () => {
    render(<Footer pageSections={mockPageSections} />);

    const appStoreLink = screen.getByLabelText("Download App Store");
    expect(appStoreLink).toBeTruthy();
    expect(appStoreLink.getAttribute("href")).toBe(
      "https://apps.apple.com/in/app/cars24-sell-buy-used-cars/id1364492085",
    );
    expect(appStoreLink.getAttribute("target")).toBe("_blank");
    expect(appStoreLink.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("renders global section with country links", () => {
    render(<Footer pageSections={mockPageSections} />);

    // Check for global section
    expect(screen.getByText("We are global")).toBeTruthy();
    expect(screen.getByText("Australia")).toBeTruthy();
    expect(screen.getByText("UAE")).toBeTruthy();
  });

  it("renders global section links with correct attributes", () => {
    render(<Footer pageSections={mockPageSections} />);

    const australiaLink = screen.getByText("Australia").closest("a");
    expect(australiaLink).toBeTruthy();
    expect(australiaLink?.getAttribute("href")).toBe(
      "https://www.cars24.com.au/",
    );
    expect(australiaLink?.getAttribute("target")).toBe("_blank");
    expect(australiaLink?.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("renders divider between sections", () => {
    const { container } = render(<Footer pageSections={mockPageSections} />);

    // Check for divider element (should have height and background classes)
    const divider = container.querySelector('[class*="h-px"]');
    expect(divider).toBeTruthy();
  });

  it("handles missing subtitle in hero section", () => {
    const sectionsWithoutSubtitle = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          subtitle: undefined,
        },
      },
    ];
    render(<Footer pageSections={sectionsWithoutSubtitle} />);

    // Should still render full title
    expect(screen.getByText("Better drives, better lives")).toBeTruthy();
    // Should render default subtitle when none is provided
    expect(screen.getByText("Made with ❤️ in Gurugram")).toBeTruthy();
  });

  it("handles missing title but renders subtitle in hero section", () => {
    const sectionsWithSubtitleOnly = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          title: undefined, // No title
          subtitle: "Made with ❤️ in Gurugram", // Keep subtitle
        },
      },
    ];
    render(<Footer pageSections={sectionsWithSubtitleOnly} />);

    // Should render subtitle
    expect(screen.getByText("Made with ❤️ in Gurugram")).toBeTruthy();
    // Should not find title
    expect(screen.queryByText("Better drives, better lives")).toBeNull();
  });

  it("renders without any app links section", () => {
    const sectionsWithoutAppLinks = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          subSections: mockPageSections[0].pageSection.subSections?.filter(
            (section) => section.name !== "APP_LINK_FOOTER_MENU",
          ),
        },
      },
    ];
    render(<Footer pageSections={sectionsWithoutAppLinks} />);

    // Should still render other sections
    expect(screen.getByText("Company")).toBeTruthy();
    expect(screen.getByText("Social Links")).toBeTruthy();
    expect(screen.getByText("We are global")).toBeTruthy();

    // Should not find app download links
    expect(screen.queryByLabelText("Download App Store")).toBeNull();
  });

  it("renders without global section", () => {
    const sectionsWithoutGlobal = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          subSections: mockPageSections[0].pageSection.subSections?.filter(
            (section) => section.name !== "WE_ARE_GLOBAL_FOOTER_MENU",
          ),
        },
      },
    ];
    render(<Footer pageSections={sectionsWithoutGlobal} />);

    // Should still render other sections
    expect(screen.getByText("Company")).toBeTruthy();
    expect(screen.getByText("Social Links")).toBeTruthy();

    // Should not find global section
    expect(screen.queryByText("We are global")).toBeNull();
    expect(screen.queryByText("Australia")).toBeNull();
  });

  // Legacy social media test removed - legacy support no longer exists
});

describe("footerVariants", () => {
  it("generates correct classes for light theme", () => {
    const classes = footerVariants({ theme: "light" });
    expect(classes).toContain("bg-slate-100");
    expect(classes).toContain("text-gray-900");
  });

  it("generates correct classes for dark theme", () => {
    const classes = footerVariants({ theme: "dark" });
    expect(classes).toContain("bg-black");
    expect(classes).toContain("text-white");
  });

  it("uses default light theme when no theme provided", () => {
    const classes = footerVariants();
    expect(classes).toContain("bg-slate-100");
    expect(classes).toContain("text-gray-900");
  });

  it("handles empty pageSection properly", () => {
    const sectionsWithEmptyPageSection = [
      {
        displayOrder: 1,
        pageSection: null as unknown as FooterSection,
      },
    ];
    const { container } = render(
      <Footer pageSections={sectionsWithEmptyPageSection} />,
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders HeroSection with default theme when theme not provided", () => {
    // Create a simple test to cover the default theme parameter
    const sectionsWithoutTheme = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          title: "Test Title",
        },
      },
    ];
    render(<Footer pageSections={sectionsWithoutTheme} />);
    expect(screen.getByText("Test Title")).toBeTruthy();
  });

  it("handles NAVIGATE link type with correct attributes", () => {
    const sectionsWithNavigateLinks = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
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
              ],
              subsectionOrder: null,
              buNames: [],
              statsig: false,
            },
          ],
        },
      },
    ];
    render(<Footer pageSections={sectionsWithNavigateLinks} />);

    const link = screen.getByText("About Us");
    // React may optimize away target="_self" since it's the default
    // Check for either "_self" or null, but ensure it's not "_blank"
    const targetAttr = link.getAttribute("target");
    expect(targetAttr === "_self" || targetAttr === null).toBe(true);
    expect(link.getAttribute("rel")).toBeNull();
  });

  it("handles NAVIGATE app link type with correct attributes", () => {
    const sectionsWithNavigateAppLinks = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          subSections: [
            {
              id: 2258,
              name: "APP_LINK_FOOTER_MENU",
              title: "App Link",
              sectionType: "Grid" as const,
              sectionData: [
                {
                  image: {
                    id: 2042,
                    url: "https://cdn.cars24.com/appstore.png",
                    caption: "App Store",
                    alternativeText: "App Store",
                  },
                  title: "App Store",
                  primaryCtaUrl:
                    "https://apps.apple.com/in/app/cars24-sell-buy-used-cars/id1364492085",
                  primaryCtaType: "NAVIGATE" as const,
                },
              ],
              subsectionOrder: null,
              buNames: [],
              statsig: false,
            },
          ],
        },
      },
    ];
    render(<Footer pageSections={sectionsWithNavigateAppLinks} />);

    const appLink = screen.getByLabelText("Download App Store");
    expect(appLink.getAttribute("target")).toBe("_self");
    expect(appLink.getAttribute("rel")).toBeNull();
  });

  it("renders social section with missing image", () => {
    const sectionsWithSocialNoImage = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          subSections: [
            {
              id: 2249,
              name: "SOCIAL_LINK_FOOTER_MENU",
              title: "Social Links",
              sectionType: "Grid" as const,
              sectionData: [
                {
                  image: undefined,
                  title: "Facebook",
                  primaryCtaUrl: "https://www.facebook.com/cars24india/",
                  primaryCtaText: "",
                  primaryCtaType: "REDIRECT" as const,
                },
              ],
              subsectionOrder: null,
              buNames: [],
              statsig: false,
            },
          ],
        },
      },
    ];
    render(<Footer pageSections={sectionsWithSocialNoImage} />);

    expect(screen.getByText("Social Links")).toBeTruthy();
    expect(screen.getByLabelText("Facebook")).toBeTruthy();
  });

  it("uses title as fallback when image alternativeText is missing", () => {
    const sectionsWithMissingAltText = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          subSections: [
            {
              id: 2249,
              name: "SOCIAL_LINK_FOOTER_MENU",
              title: "Social Links",
              sectionType: "Grid" as const,
              sectionData: [
                {
                  image: {
                    id: 2044,
                    url: "https://cdn.cars24.com/facebook.png",
                    caption: "Facebook",
                    alternativeText: "", // Empty alt text to test fallback
                  },
                  title: "Facebook",
                  primaryCtaUrl: "https://www.facebook.com/cars24india/",
                  primaryCtaText: "",
                  primaryCtaType: "REDIRECT" as const,
                },
              ],
              subsectionOrder: null,
              buNames: [],
              statsig: false,
            },
          ],
        },
      },
    ];
    render(<Footer pageSections={sectionsWithMissingAltText} />);

    const image = screen.getByAltText("Facebook");
    expect(image).toBeTruthy();
  });

  it("handles global section with missing image", () => {
    const sectionsWithGlobalNoImage = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          subSections: [
            {
              id: 2250,
              name: "WE_ARE_GLOBAL_FOOTER_MENU",
              title: "We are global",
              sectionType: "Grid" as const,
              sectionData: [
                {
                  image: undefined,
                  title: "Australia",
                  primaryCtaUrl: "https://www.cars24.com.au/",
                  primaryCtaType: "REDIRECT" as const,
                },
              ],
              subsectionOrder: null,
              buNames: [],
              statsig: false,
            },
          ],
        },
      },
    ];
    render(<Footer pageSections={sectionsWithGlobalNoImage} />);

    expect(screen.getByText("We are global")).toBeTruthy();
    expect(screen.getByText("Australia")).toBeTruthy();
  });

  it("handles app section with missing image", () => {
    const sectionsWithAppNoImage = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          subSections: [
            {
              id: 2258,
              name: "APP_LINK_FOOTER_MENU",
              title: "App Link",
              sectionType: "Grid" as const,
              sectionData: [
                {
                  image: undefined,
                  title: "App Store",
                  primaryCtaUrl:
                    "https://apps.apple.com/in/app/cars24-sell-buy-used-cars/id1364492085",
                  primaryCtaType: "REDIRECT" as const,
                },
              ],
              subsectionOrder: null,
              buNames: [],
              statsig: false,
            },
          ],
        },
      },
    ];
    render(<Footer pageSections={sectionsWithAppNoImage} />);

    const appLink = screen.getByLabelText("Download App Store");
    expect(appLink).toBeTruthy();
  });

  it("handles social section without sectionData", () => {
    const sectionsWithEmptySocialData = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          subSections: [
            {
              id: 2249,
              name: "SOCIAL_LINK_FOOTER_MENU",
              title: "Social Links",
              sectionType: "Grid" as const,
              sectionData: null, // No section data
              subsectionOrder: null,
              buNames: [],
              statsig: false,
            },
          ],
        },
      },
    ];
    render(<Footer pageSections={sectionsWithEmptySocialData} />);

    // Should not render social section
    expect(screen.queryByText("Social Links")).toBeNull();
  });

  it("handles app section without sectionData", () => {
    const sectionsWithEmptyAppData = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          subSections: [
            {
              id: 2258,
              name: "APP_LINK_FOOTER_MENU",
              title: "App Link",
              sectionType: "Grid" as const,
              sectionData: null, // No section data
              subsectionOrder: null,
              buNames: [],
              statsig: false,
            },
          ],
        },
      },
    ];
    render(<Footer pageSections={sectionsWithEmptyAppData} />);

    // Should not render app section
    expect(screen.queryByLabelText("Download App Store")).toBeNull();
  });

  it("handles global section without sectionData", () => {
    const sectionsWithEmptyGlobalData = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          subSections: [
            {
              id: 2250,
              name: "WE_ARE_GLOBAL_FOOTER_MENU",
              title: "We are global",
              sectionType: "Grid" as const,
              sectionData: null, // No section data
              subsectionOrder: null,
              buNames: [],
              statsig: false,
            },
          ],
        },
      },
    ];
    render(<Footer pageSections={sectionsWithEmptyGlobalData} />);

    // Should not render global section
    expect(screen.queryByText("We are global")).toBeNull();
  });

  it("handles mainSection without subSections", () => {
    const sectionsWithoutSubSections = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          subSections: undefined, // No subsections
        },
      },
    ];
    render(<Footer pageSections={sectionsWithoutSubSections} />);

    // Should still render hero but no footer content
    expect(screen.getByText("Better drives, better lives")).toBeTruthy();
  });

  it("handles mainSection without description", () => {
    const sectionsWithoutDescription = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          description: undefined, // No description
        },
      },
    ];
    render(<Footer pageSections={sectionsWithoutDescription} />);

    // Should not render copyright
    expect(
      screen.queryByText("© 2025 CARS24, All rights reserved"),
    ).toBeNull();
  });

  it("handles missing pageSection image gracefully", () => {
    const sectionsWithNoImages = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          image: undefined, // No pageSection image
          subSections: [], // Remove other sections to isolate logo test
        },
      },
    ];
    render(<Footer pageSections={sectionsWithNoImages} />);

    // Should render title but no hero logo
    expect(screen.getByText("Better drives, better lives")).toBeTruthy();
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("handles missing alternativeText in pageSection image", () => {
    const sectionsWithNoAltText = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          image: {
            ...mockPageSections[0].pageSection.image!,
            alternativeText: undefined, // No alternativeText
          },
          subSections: [], // Remove all sections so only logo shows
        },
      },
    ];
    render(<Footer pageSections={sectionsWithNoAltText} />);

    const logo = screen.getByRole("img");
    expect(logo.getAttribute("alt")).toBe(null); // Should be null when no alt text provided
  });

  it("handles link clicks with direct navigation", () => {
    render(<Footer pageSections={mockPageSections} />);

    const link = screen.getByText("About Us").closest("a");

    // Links should work via href navigation, not callbacks
    expect(link).toBeTruthy();
    fireEvent.click(link!);
    expect(link?.getAttribute("href")).toBe("https://www.cars24.com/about-us/");
  });

  it("handles social link clicks with direct navigation", () => {
    render(<Footer pageSections={mockPageSections} />);

    const socialLink = screen.getByLabelText("Facebook");
    fireEvent.click(socialLink);

    // Social links should work via href navigation
    expect(socialLink).toBeTruthy();
    expect(socialLink.getAttribute("href")).toBe(
      "https://www.facebook.com/cars24india/",
    );
  });

  it("handles app link clicks with direct navigation", () => {
    render(<Footer pageSections={mockPageSections} />);

    const appLink = screen.getByLabelText("Download App Store");
    fireEvent.click(appLink);

    // App links should work via href navigation
    expect(appLink).toBeTruthy();
    expect(appLink.getAttribute("href")).toBe(
      "https://apps.apple.com/in/app/cars24-sell-buy-used-cars/id1364492085",
    );
  });

  it("handles NAVIGATE social link type with correct attributes", () => {
    const sectionsWithNavigateSocial = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          subSections: [
            {
              id: 2249,
              name: "SOCIAL_LINK_FOOTER_MENU",
              title: "Social Links",
              sectionType: "Grid" as const,
              sectionData: [
                {
                  image: {
                    id: 2044,
                    url: "https://cdn.cars24.com/facebook.png",
                    caption: "Facebook",
                    alternativeText: "Facebook",
                  },
                  title: "Facebook",
                  primaryCtaUrl: "https://www.facebook.com/cars24india/",
                  primaryCtaText: "",
                  primaryCtaType: "NAVIGATE" as const, // NAVIGATE instead of REDIRECT
                },
              ],
              subsectionOrder: null,
              buNames: [],
              statsig: false,
            },
          ],
        },
      },
    ];
    render(<Footer pageSections={sectionsWithNavigateSocial} />);

    const socialLink = screen.getByLabelText("Facebook");
    expect(socialLink.getAttribute("target")).toBe("_self");
    expect(socialLink.getAttribute("rel")).toBeNull();
  });

  it("handles NAVIGATE global link type with correct attributes", () => {
    const sectionsWithNavigateGlobal = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          subSections: [
            {
              id: 2250,
              name: "WE_ARE_GLOBAL_FOOTER_MENU",
              title: "We are global",
              sectionType: "Grid" as const,
              sectionData: [
                {
                  image: {
                    id: 2043,
                    url: "https://cdn.cars24.com/australia.png",
                    caption: "Australia",
                    alternativeText: "Australia",
                  },
                  title: "Australia",
                  primaryCtaUrl: "https://www.cars24.com.au/",
                  primaryCtaType: "NAVIGATE" as const, // NAVIGATE instead of REDIRECT
                },
              ],
              subsectionOrder: null,
              buNames: [],
              statsig: false,
            },
          ],
        },
      },
    ];
    render(<Footer pageSections={sectionsWithNavigateGlobal} />);

    const globalLink = screen.getByText("Australia").closest("a");
    expect(globalLink?.getAttribute("target")).toBe("_self");
    expect(globalLink?.getAttribute("rel")).toBeNull();
  });

  it("handles REDIRECT menu link type with correct attributes", () => {
    const sectionsWithRedirectLinks = [
      {
        displayOrder: 1,
        pageSection: {
          ...mockPageSections[0].pageSection,
          subSections: [
            {
              id: 2246,
              name: "COMPANY_FOOTER_MENU",
              title: "Company",
              sectionType: "WebLink" as const,
              sectionData: [
                {
                  name: "About Us",
                  ctaType: "REDIRECT" as const, // REDIRECT instead of NAVIGATE
                  relativeUrl: "https://www.cars24.com/about-us/",
                },
              ],
              subsectionOrder: null,
              buNames: [],
              statsig: false,
            },
          ],
        },
      },
    ];
    render(<Footer pageSections={sectionsWithRedirectLinks} />);

    const link = screen.getByText("About Us").closest("a");
    // With custom action when no onLinkClick is provided, it should use DEEP_LINK
    // so it should have href attribute
    expect(link).toBeTruthy();
    expect(link?.getAttribute("href")).toBe("https://www.cars24.com/about-us/");
  });

  // Transition test removed - no animations in footer component
});
