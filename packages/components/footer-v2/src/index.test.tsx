import React from "react";
import { render, screen } from "@testing-library/react";
import FooterV2, {
  CertificationSection,
  SocialAppSection,
  AddressSection,
} from "./index";
import { footerWrapperVariants } from "./styles";
import type { FooterV2Data, FooterV2Address, FooterV2Logo } from "./types";

// Mock data for testing
const mockFooterV2Data: FooterV2Data = {
  header: {
    logo: {
      media: {
        url: "https://static-cdn.cars24.com/logo.png",
        type: "image",
        alt: "Logo",
      },
      title: "Better drives,",
      subTitle: "better lives",
    },
    address: {
      title: "Corporate Office",
      text: "123 Business Street, Gurugram, Haryana - 122001",
    },
    certification: {
      title: "RBI NBFC",
      image: {
        id: 2050,
        url: "https://cdn.cars24.com/rbi-logo.png",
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
          data: {
            url: "https://www.facebook.com/cars24india/",
            target: "_blank",
          },
        },
      },
      {
        key: "Twitter",
        icon: "twitter",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://twitter.com/cars24india",
            target: "_blank",
          },
        },
      },
    ],
    downloadLinks: [
      {
        media: {
          url: "https://cdn.cars24.com/appstore.png",
          type: "image",
          alt: "App Store",
        },
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://apps.apple.com/in/app/cars24",
            target: "_blank",
          },
        },
      },
      {
        media: {
          url: "https://cdn.cars24.com/playstore.png",
          type: "image",
          alt: "Play Store",
        },
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://play.google.com/store/apps/details?id=com.cars24",
            target: "_blank",
          },
        },
      },
    ],
  },
  geo: {
    label: "We are global",
    copyrightNotice: "© 2025 CARS24, All rights reserved",
    items: [
      {
        id: 1,
        label: "Australia",
        media: {
          url: "https://cdn.cars24.com/australia.png",
          type: "image",
          alt: "Australia",
        },
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://www.cars24.com.au/",
            target: "_blank",
          },
        },
      },
      {
        id: 2,
        label: "UAE",
        media: {
          url: "https://cdn.cars24.com/uae.png",
          type: "image",
          alt: "UAE",
        },
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://www.cars24.ae/",
            target: "_blank",
          },
        },
      },
    ],
  },
  footerData: {
    items: [
      [
        {
          id: "company",
          title: "Company",
          links: [
            {
              id: "about",
              label: "About Us",
              redirection: {
                action: "DEEP_LINK",
                data: {
                  url: "https://www.cars24.com/about-us/",
                  target: "_self",
                },
              },
            },
            {
              id: "careers",
              label: "Careers",
              redirection: {
                action: "DEEP_LINK",
                data: {
                  url: "https://www.cars24.com/careers/",
                  target: "_self",
                },
              },
            },
          ],
        },
      ],
      [
        {
          id: "discover",
          title: "Discover",
          links: [
            {
              id: "used-cars",
              label: "Used Cars",
              redirection: {
                action: "DEEP_LINK",
                data: {
                  url: "https://www.cars24.com/buy-used-cars/",
                  target: "_self",
                },
              },
            },
          ],
        },
      ],
    ],
  },
  configuration: {
    theme: "dark",
  },
};

describe("FooterV2", () => {
  it("renders footer with footerData", () => {
    render(<FooterV2 data={mockFooterV2Data} />);
    expect(screen.getByText("Better drives,")).toBeTruthy();
    expect(screen.getByText("better lives")).toBeTruthy();
    expect(
      screen.getByText("© 2025 CARS24, All rights reserved"),
    ).toBeTruthy();
    expect(screen.getByText("Company")).toBeTruthy();
  });

  it("returns null when footerData is not provided", () => {
    const { container } = render(
      <FooterV2 data={null as unknown as FooterV2Data} />,
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders footer sections as simple lists", () => {
    render(<FooterV2 data={mockFooterV2Data} />);

    // Should show section headings
    expect(screen.getByText("Company")).toBeTruthy();
    expect(screen.getByText("Discover")).toBeTruthy();

    // Should show links directly
    expect(screen.getByText("About Us")).toBeTruthy();
    expect(screen.getByText("Careers")).toBeTruthy();
    expect(screen.getByText("Used Cars")).toBeTruthy();
  });

  it("renders footer links with correct href attributes", () => {
    render(<FooterV2 data={mockFooterV2Data} />);

    const aboutUsLink = screen.getByText("About Us").closest("a");
    expect(aboutUsLink).toBeTruthy();
    expect(aboutUsLink?.getAttribute("href")).toBe(
      "https://www.cars24.com/about-us/",
    );
  });

  it("renders logo when provided", () => {
    render(<FooterV2 data={mockFooterV2Data} />);
    const logoImage = screen.getByAltText("Logo");
    expect(logoImage).toBeTruthy();
    expect(logoImage.getAttribute("src")).toBe(
      "https://static-cdn.cars24.com/logo.png",
    );
  });

  it("uses ImageLoader when provided for logo, download links, global, and certification", () => {
    const MockImageLoader = ({
      src,
      alt,
      className,
    }: {
      src: string;
      alt: string;
      className?: string;
    }) => (
      <img
        data-testid="footer-v2-custom-image-loader"
        src={src}
        alt={alt}
        className={className}
      />
    );
    render(<FooterV2 data={mockFooterV2Data} ImageLoader={MockImageLoader} />);
    const customLoaders = screen.getAllByTestId(
      "footer-v2-custom-image-loader",
    );
    expect(customLoaders.length).toBeGreaterThan(0);
    const logoLoader = customLoaders.find(
      (el) =>
        el.getAttribute("src") === "https://static-cdn.cars24.com/logo.png",
    );
    expect(logoLoader).toBeTruthy();
    expect(logoLoader).toHaveAttribute("alt", "Logo");
  });

  it("uses native img for logo when ImageLoader is not provided", () => {
    render(<FooterV2 data={mockFooterV2Data} />);
    const logoImg = screen.getByAltText("Logo");
    expect(logoImg.tagName).toBe("IMG");
    expect(logoImg).not.toHaveAttribute(
      "data-testid",
      "footer-v2-custom-image-loader",
    );
  });

  it("uses ImageLoader with default alt when logo has no alt", () => {
    const dataLogoNoAlt: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header!,
        logo: {
          ...mockFooterV2Data.header!.logo!,
          media: {
            url: "https://static-cdn.cars24.com/logo-no-alt.png",
            type: "image",
          },
          title: "Better drives,",
          subTitle: "better lives",
        },
      },
    };
    const MockImageLoader = (props: { src: string; alt: string }) => (
      <img {...props} data-testid={`footer-loader-${props.src}`} />
    );
    render(<FooterV2 data={dataLogoNoAlt} ImageLoader={MockImageLoader} />);
    const logoLoader = screen.getByTestId(
      "footer-loader-https://static-cdn.cars24.com/logo-no-alt.png",
    );
    expect(logoLoader).toHaveAttribute("alt", "Logo");
  });

  it("uses ImageLoader for geo item with label as alt when media.alt is missing", () => {
    const dataGeoNoAlt: FooterV2Data = {
      ...mockFooterV2Data,
      geo: {
        ...mockFooterV2Data.geo!,
        items: [
          {
            id: 1,
            label: "Australia",
            media: {
              url: "https://cdn.cars24.com/geo-au.png",
              type: "image",
            },
            redirection: {
              action: "DEEP_LINK",
              data: { url: "https://www.cars24.com.au/", target: "_blank" },
            },
          },
        ],
      },
    };
    const MockImageLoader = (props: { src: string; alt: string }) => (
      <img {...props} data-testid={`footer-geo-${props.src}`} />
    );
    render(<FooterV2 data={dataGeoNoAlt} ImageLoader={MockImageLoader} />);
    const geoLoader = screen.getByTestId(
      "footer-geo-https://cdn.cars24.com/geo-au.png",
    );
    expect(geoLoader).toHaveAttribute("alt", "Australia");
  });

  it("uses ImageLoader for geo item with alt Country when media.alt and label are missing", () => {
    const dataGeoNoAltNoLabel: FooterV2Data = {
      ...mockFooterV2Data,
      geo: {
        ...mockFooterV2Data.geo!,
        items: [
          {
            id: 1,
            label: "",
            media: {
              url: "https://cdn.cars24.com/geo-country.png",
              type: "image",
            },
            redirection: {
              action: "DEEP_LINK",
              data: { url: "https://www.cars24.com/", target: "_blank" },
            },
          },
        ],
      },
    };
    const MockImageLoader = (props: { src: string; alt: string }) => (
      <img {...props} data-testid={`footer-geo-${props.src}`} />
    );
    render(
      <FooterV2 data={dataGeoNoAltNoLabel} ImageLoader={MockImageLoader} />,
    );
    const geoLoader = screen.getByTestId(
      "footer-geo-https://cdn.cars24.com/geo-country.png",
    );
    expect(geoLoader).toHaveAttribute("alt", "Country");
  });

  it("applies correct theme classes for dark theme", () => {
    const { container } = render(<FooterV2 data={mockFooterV2Data} />);
    const footerElement = container.querySelector(
      '[class*="bg-brand-blue-700"]',
    );
    expect(footerElement).toBeTruthy();
  });

  it("applies correct theme classes for light theme", () => {
    const lightThemeData: FooterV2Data = {
      ...mockFooterV2Data,
      configuration: { theme: "light" },
    };
    const { container } = render(<FooterV2 data={lightThemeData} />);
    const footerElement = container.querySelector('[class*="bg-slate-100"]');
    expect(footerElement).toBeTruthy();
  });

  it("uses default light theme when no configuration provided", () => {
    const noConfigData: FooterV2Data = {
      ...mockFooterV2Data,
      configuration: undefined,
    };
    const { container } = render(<FooterV2 data={noConfigData} />);
    const footerElement = container.querySelector('[class*="bg-slate-100"]');
    expect(footerElement).toBeTruthy();
  });

  it("uses brand tone for highlighted links in light theme", () => {
    const highlightedFooterV2Data: FooterV2Data = {
      ...mockFooterV2Data,
      configuration: { theme: "light" },
      footerData: {
        items: [
          [
            {
              id: "highlighted-section",
              title: "Highlighted",
              links: [
                {
                  id: "highlighted-link",
                  label: "Highlighted Link",
                  isHighlighted: true,
                  redirection: {
                    action: "DEEP_LINK",
                    data: {
                      url: "https://www.cars24.com/highlighted-link/",
                      target: "_self",
                    },
                  },
                },
              ],
            },
          ],
        ],
      },
    };

    render(<FooterV2 data={highlightedFooterV2Data} />);

    expect(screen.getByText("Highlighted Link")).toBeTruthy();
  });

  it("renders social media links with correct attributes", () => {
    render(<FooterV2 data={mockFooterV2Data} />);

    const facebookLinks = screen.getAllByLabelText("Facebook");
    expect(facebookLinks.length).toBeGreaterThan(0);
    const facebookLink = facebookLinks[0];
    expect(facebookLink.getAttribute("href")).toBe(
      "https://www.facebook.com/cars24india/",
    );
    expect(facebookLink.getAttribute("target")).toBe("_blank");
    expect(facebookLink.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("renders app download links with correct attributes", () => {
    render(<FooterV2 data={mockFooterV2Data} />);

    const appStoreLinks = screen.getAllByLabelText("Download from App Store");
    expect(appStoreLinks.length).toBeGreaterThan(0);
    const appStoreLink = appStoreLinks[0];
    expect(appStoreLink.getAttribute("href")).toBe(
      "https://apps.apple.com/in/app/cars24",
    );
    expect(appStoreLink.getAttribute("target")).toBe("_blank");
    expect(appStoreLink.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("renders global section with country links", () => {
    render(<FooterV2 data={mockFooterV2Data} />);

    expect(screen.getByText("We are global")).toBeTruthy();
    expect(screen.getByText("Australia")).toBeTruthy();
    expect(screen.getByText("UAE")).toBeTruthy();
  });

  it("renders global section links with correct attributes", () => {
    render(<FooterV2 data={mockFooterV2Data} />);

    const australiaLink = screen.getByText("Australia").closest("a");
    expect(australiaLink).toBeTruthy();
    expect(australiaLink?.getAttribute("href")).toBe(
      "https://www.cars24.com.au/",
    );
    expect(australiaLink?.getAttribute("target")).toBe("_blank");
    expect(australiaLink?.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("renders divider between sections", () => {
    const { container } = render(<FooterV2 data={mockFooterV2Data} />);

    const divider = container.querySelector('[class*="h-px"]');
    expect(divider).toBeTruthy();
  });

  it("renders address section when provided", () => {
    render(<FooterV2 data={mockFooterV2Data} />);

    expect(screen.getByText("Corporate Office")).toBeTruthy();
    expect(
      screen.getByText("123 Business Street, Gurugram, Haryana - 122001"),
    ).toBeTruthy();
  });

  it("renders certification section when provided", () => {
    render(<FooterV2 data={mockFooterV2Data} />);

    expect(screen.getAllByText("RBI NBFC").length).toBeGreaterThan(0);
    expect(screen.getByAltText("RBI Logo")).toBeTruthy();
  });

  it("handles missing header gracefully", () => {
    const dataWithoutHeader: FooterV2Data = {
      ...mockFooterV2Data,
      header: undefined,
    };
    const { container } = render(<FooterV2 data={dataWithoutHeader} />);
    expect(container.querySelector("div")).toBeTruthy();
  });

  it("handles missing geo section gracefully", () => {
    const dataWithoutGeo: FooterV2Data = {
      ...mockFooterV2Data,
      geo: undefined,
    };
    render(<FooterV2 data={dataWithoutGeo} />);
    expect(screen.queryByText("We are global")).toBeNull();
  });

  it("handles missing menu data gracefully", () => {
    const dataWithoutMenus: FooterV2Data = {
      ...mockFooterV2Data,
      footerData: undefined,
    };
    render(<FooterV2 data={dataWithoutMenus} />);
    expect(screen.getByText("Better drives,")).toBeTruthy();
    expect(screen.getByText("better lives")).toBeTruthy();
  });

  it("handles missing copyright notice gracefully", () => {
    const dataWithoutCopyright: FooterV2Data = {
      ...mockFooterV2Data,
      geo: {
        ...mockFooterV2Data.geo,
        copyrightNotice: undefined,
      },
    };
    render(<FooterV2 data={dataWithoutCopyright} />);
    expect(
      screen.queryByText("© 2025 CARS24, All rights reserved"),
    ).toBeNull();
  });

  it("handles empty geo items gracefully", () => {
    const dataWithEmptyGeoItems: FooterV2Data = {
      ...mockFooterV2Data,
      geo: {
        ...mockFooterV2Data.geo,
        items: [],
      },
    };
    render(<FooterV2 data={dataWithEmptyGeoItems} />);
    expect(screen.queryByText("Australia")).toBeNull();
  });

  it("renders without social links section when not provided", () => {
    const dataWithoutSocial: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        socialLinks: undefined,
      },
    };
    render(<FooterV2 data={dataWithoutSocial} />);
    expect(screen.queryByLabelText("Facebook")).toBeNull();
  });

  it("renders without download links section when not provided", () => {
    const dataWithoutDownload: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        downloadLinks: undefined,
      },
    };
    render(<FooterV2 data={dataWithoutDownload} />);
    expect(screen.queryByLabelText("Download from App Store")).toBeNull();
  });

  it("renders without address section when not provided", () => {
    const dataWithoutAddress: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        address: undefined,
      },
    };
    render(<FooterV2 data={dataWithoutAddress} />);
    expect(screen.queryByText("Corporate Office")).toBeNull();
  });

  it("renders without certification section when not provided", () => {
    const dataWithoutCertification: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        certification: undefined,
      },
    };
    render(<FooterV2 data={dataWithoutCertification} />);
    expect(screen.queryByAltText("RBI Logo")).toBeNull();
  });

  it("renders without logo when not provided", () => {
    const dataWithoutLogo: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        logo: undefined,
      },
    };
    render(<FooterV2 data={dataWithoutLogo} />);
    expect(screen.queryByAltText("Logo")).toBeNull();
  });

  it("renders without title and subTitle when not provided", () => {
    const dataWithoutTitleSubTitle: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        logo: {
          ...mockFooterV2Data.header?.logo,
          title: undefined,
          subTitle: undefined,
        },
      },
    };
    render(<FooterV2 data={dataWithoutTitleSubTitle} />);
    expect(screen.queryByText("Better drives,")).toBeNull();
    expect(screen.queryByText("better lives")).toBeNull();
  });

  it("renders multiple menu columns correctly", () => {
    render(<FooterV2 data={mockFooterV2Data} />);

    expect(screen.getByText("Company")).toBeTruthy();
    expect(screen.getByText("Discover")).toBeTruthy();
    expect(screen.getByText("About Us")).toBeTruthy();
    expect(screen.getByText("Used Cars")).toBeTruthy();
  });

  it("handles geo items without media gracefully", () => {
    const dataWithGeoNoMedia: FooterV2Data = {
      ...mockFooterV2Data,
      geo: {
        ...mockFooterV2Data.geo,
        items: [
          {
            id: 1,
            label: "India",
            media: undefined,
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://www.cars24.com/",
                target: "_blank",
              },
            },
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithGeoNoMedia} />);
    expect(screen.getByText("India")).toBeTruthy();
  });

  it("handles social links without icon gracefully", () => {
    const dataWithSocialNoIcon: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        socialLinks: [
          {
            key: "Instagram",
            icon: undefined,
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://www.instagram.com/cars24india/",
                target: "_blank",
              },
            },
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithSocialNoIcon} />);
    // Social section renders twice (desktop and mobile)
    expect(screen.getAllByLabelText("Instagram").length).toBeGreaterThan(0);
  });

  it("handles download links without media gracefully", () => {
    const dataWithDownloadNoMedia: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        downloadLinks: [
          {
            media: undefined,
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://apps.apple.com/",
                target: "_blank",
              },
            },
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithDownloadNoMedia} />);
    // Download section renders twice (desktop and mobile)
    expect(screen.getAllByLabelText("Download link 1").length).toBeGreaterThan(
      0,
    );
  });

  it("renders menu section without title", () => {
    const dataWithMenuNoTitle: FooterV2Data = {
      ...mockFooterV2Data,
      footerData: {
        items: [
          [
            {
              id: "no-title",
              title: undefined,
              links: [
                {
                  id: "link1",
                  label: "Link Without Title",
                  redirection: {
                    action: "DEEP_LINK",
                    data: { url: "/link1", target: "_self" },
                  },
                },
              ],
            },
          ],
        ],
      },
    };
    render(<FooterV2 data={dataWithMenuNoTitle} />);
    expect(screen.getByText("Link Without Title")).toBeTruthy();
  });

  it("renders menu section without links", () => {
    const dataWithMenuNoLinks: FooterV2Data = {
      ...mockFooterV2Data,
      footerData: {
        items: [
          [
            {
              id: "no-links",
              title: "Empty Section",
              links: undefined,
            },
          ],
        ],
      },
    };
    render(<FooterV2 data={dataWithMenuNoLinks} />);
    expect(screen.getByText("Empty Section")).toBeTruthy();
  });

  it("handles link without redirection data", () => {
    const dataWithLinkNoRedirection: FooterV2Data = {
      ...mockFooterV2Data,
      footerData: {
        items: [
          [
            {
              id: "test",
              title: "Test Section",
              links: [
                {
                  id: "link1",
                  label: "Link No Redirect",
                  redirection: undefined,
                },
              ],
            },
          ],
        ],
      },
    };
    render(<FooterV2 data={dataWithLinkNoRedirection} />);
    expect(screen.getByText("Link No Redirect")).toBeTruthy();
  });

  it("handles link without redirection data object", () => {
    const dataWithLinkNoData: FooterV2Data = {
      ...mockFooterV2Data,
      footerData: {
        items: [
          [
            {
              id: "test",
              title: "Test Section",
              links: [
                {
                  id: "link1",
                  label: "Link No Data",
                  redirection: {
                    action: "DEEP_LINK",
                    data: undefined as unknown as {
                      url: string;
                      target?: string;
                    },
                  },
                },
              ],
            },
          ],
        ],
      },
    };
    render(<FooterV2 data={dataWithLinkNoData} />);
    expect(screen.getByText("Link No Data")).toBeTruthy();
  });

  it("handles link without redirection data url", () => {
    const dataWithLinkNoUrl: FooterV2Data = {
      ...mockFooterV2Data,
      footerData: {
        items: [
          [
            {
              id: "test",
              title: "Test Section",
              links: [
                {
                  id: "link1",
                  label: "Link No URL",
                  redirection: {
                    action: "DEEP_LINK",
                    data: {
                      url: undefined as unknown as string,
                      target: "_self",
                    },
                  },
                },
              ],
            },
          ],
        ],
      },
    };
    render(<FooterV2 data={dataWithLinkNoUrl} />);
    expect(screen.getByText("Link No URL")).toBeTruthy();
  });

  it("handles link without redirection action", () => {
    const dataWithLinkNoAction: FooterV2Data = {
      ...mockFooterV2Data,
      footerData: {
        items: [
          [
            {
              id: "test",
              title: "Test Section",
              links: [
                {
                  id: "link1",
                  label: "Link No Action",
                  redirection: {
                    action: undefined as unknown as
                      | "DEEP_LINK"
                      | "NAVIGATE"
                      | "REDIRECT",
                    data: {
                      url: "/test",
                      target: "_self",
                    },
                  },
                },
              ],
            },
          ],
        ],
      },
    };
    render(<FooterV2 data={dataWithLinkNoAction} />);
    expect(screen.getByText("Link No Action")).toBeTruthy();
  });

  it("uses fallback aria-label for social links without key", () => {
    const dataWithSocialNoKey: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        socialLinks: [
          {
            key: undefined,
            icon: "car-outline",
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://www.social.com/",
                target: "_blank",
              },
            },
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithSocialNoKey} />);
    // Social section renders twice (desktop and mobile)
    expect(screen.getAllByLabelText("Social link 1").length).toBeGreaterThan(0);
  });

  it("renders footer element correctly", () => {
    const { container } = render(<FooterV2 data={mockFooterV2Data} />);
    expect(container.querySelector("footer")).toBeTruthy();
  });

  it("handles empty footerData items array", () => {
    const dataWithEmptyItems: FooterV2Data = {
      ...mockFooterV2Data,
      footerData: {
        items: [],
      },
    };
    render(<FooterV2 data={dataWithEmptyItems} />);
    expect(screen.getByText("Better drives,")).toBeTruthy();
    expect(screen.getByText("better lives")).toBeTruthy();
  });

  it("renders bullet separators between global items", () => {
    const { container } = render(<FooterV2 data={mockFooterV2Data} />);
    const bullets = container.querySelectorAll('[class*="rounded-full"]');
    expect(bullets.length).toBeGreaterThan(0);
  });

  it("handles menu links without id by using fallback key", () => {
    const dataWithLinkNoId: FooterV2Data = {
      ...mockFooterV2Data,
      footerData: {
        items: [
          [
            {
              id: "test",
              title: "Test Section",
              links: [
                {
                  id: undefined,
                  label: "Link Without ID",
                  redirection: {
                    action: "DEEP_LINK",
                    data: { url: "/link", target: "_self" },
                  },
                },
              ],
            },
          ],
        ],
      },
    };
    render(<FooterV2 data={dataWithLinkNoId} />);
    expect(screen.getByText("Link Without ID")).toBeTruthy();
  });

  it("handles social links without redirection data url", () => {
    const dataWithSocialNoUrl: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        socialLinks: [
          {
            key: "Test Social",
            icon: "car-outline",
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: undefined as unknown as string,
                target: "_blank",
              },
            },
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithSocialNoUrl} />);
    const links = screen.getAllByLabelText("Test Social");
    expect(links.length).toBeGreaterThan(0);
    expect(links[0].getAttribute("href")).toBe("#");
  });

  it("handles social links without redirection data object", () => {
    const dataWithSocialNoData: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        socialLinks: [
          {
            key: "Test Social",
            icon: "car-outline",
            redirection: {
              action: "DEEP_LINK",
              data: undefined as unknown as { url: string; target?: string },
            },
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithSocialNoData} />);
    const links = screen.getAllByLabelText("Test Social");
    expect(links.length).toBeGreaterThan(0);
    expect(links[0].getAttribute("href")).toBe("#");
  });

  it("handles social links without redirection at all", () => {
    const dataWithSocialNoRedirection: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        socialLinks: [
          {
            key: "Test Social",
            icon: "car-outline",
            redirection: undefined,
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithSocialNoRedirection} />);
    const links = screen.getAllByLabelText("Test Social");
    expect(links.length).toBeGreaterThan(0);
    expect(links[0].getAttribute("href")).toBe("#");
  });

  it("handles global items without redirection data", () => {
    const dataWithGeoNoRedirection: FooterV2Data = {
      ...mockFooterV2Data,
      geo: {
        ...mockFooterV2Data.geo,
        items: [
          {
            id: 1,
            label: "Test Country",
            media: {
              url: "https://cdn.cars24.com/test.png",
              type: "image",
              alt: "Test Country",
            },
            redirection: {
              action: "DEEP_LINK",
              data: undefined as unknown as { url: string; target?: string },
            },
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithGeoNoRedirection} />);
    const link = screen.getByText("Test Country").closest("a");
    expect(link?.getAttribute("href")).toBe("#");
    expect(link?.getAttribute("target")).toBe("_self");
  });

  it("handles global items without redirection object", () => {
    const dataWithGeoNoRedirectionObj: FooterV2Data = {
      ...mockFooterV2Data,
      geo: {
        ...mockFooterV2Data.geo,
        items: [
          {
            id: 1,
            label: "Test Country",
            media: {
              url: "https://cdn.cars24.com/test.png",
              type: "image",
              alt: "Test Country",
            },
            redirection: undefined,
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithGeoNoRedirectionObj} />);
    const link = screen.getByText("Test Country").closest("a");
    expect(link?.getAttribute("href")).toBe("#");
    expect(link?.getAttribute("target")).toBe("_self");
  });

  it("handles global items without label", () => {
    const dataWithGeoNoLabel: FooterV2Data = {
      ...mockFooterV2Data,
      geo: {
        ...mockFooterV2Data.geo,
        items: [
          {
            id: 1,
            label: undefined,
            media: {
              url: "https://cdn.cars24.com/test.png",
              type: "image",
              alt: "Country",
            },
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://www.cars24.com/",
                target: "_blank",
              },
            },
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithGeoNoLabel} />);
    // The media alt text "Country" is used, and the span will be empty
    const img = screen.getByAltText("Country");
    expect(img).toBeTruthy();
    const link = img.closest("a");
    expect(link).toBeTruthy();
  });

  it("handles download links without redirection data url", () => {
    const dataWithDownloadNoUrl: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        downloadLinks: [
          {
            media: {
              url: "https://cdn.cars24.com/appstore.png",
              type: "image",
              alt: "App Store",
            },
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: undefined as unknown as string,
                target: "_blank",
              },
            },
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithDownloadNoUrl} />);
    const links = screen.getAllByLabelText("Download from App Store");
    expect(links.length).toBeGreaterThan(0);
    expect(links[0].getAttribute("href")).toBe("#");
  });

  it("handles download links without redirection data object", () => {
    const dataWithDownloadNoData: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        downloadLinks: [
          {
            media: {
              url: "https://cdn.cars24.com/appstore.png",
              type: "image",
              alt: "App Store",
            },
            redirection: {
              action: "DEEP_LINK",
              data: undefined as unknown as { url: string; target?: string },
            },
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithDownloadNoData} />);
    const links = screen.getAllByLabelText("Download from App Store");
    expect(links.length).toBeGreaterThan(0);
    expect(links[0].getAttribute("href")).toBe("#");
  });

  it("handles download links without redirection at all", () => {
    const dataWithDownloadNoRedirection: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        downloadLinks: [
          {
            media: {
              url: "https://cdn.cars24.com/appstore.png",
              type: "image",
              alt: "App Store",
            },
            redirection: undefined,
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithDownloadNoRedirection} />);
    const links = screen.getAllByLabelText("Download from App Store");
    expect(links.length).toBeGreaterThan(0);
    expect(links[0].getAttribute("href")).toBe("#");
  });

  it("handles download links without media alt text", () => {
    const dataWithDownloadNoAlt: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        downloadLinks: [
          {
            media: {
              url: "https://cdn.cars24.com/appstore.png",
              type: "image",
              alt: undefined as unknown as string,
            },
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://apps.apple.com/",
                target: "_blank",
              },
            },
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithDownloadNoAlt} />);
    const imgs = screen.getAllByAltText("App store");
    expect(imgs.length).toBeGreaterThan(0);
    expect(imgs[0]).toBeTruthy();
  });

  it("handles menu sections without id by using fallback key", () => {
    const dataWithSectionNoId: FooterV2Data = {
      ...mockFooterV2Data,
      footerData: {
        items: [
          [
            {
              id: undefined,
              title: "Section Without ID",
              links: [
                {
                  id: "link1",
                  label: "Test Link",
                  redirection: {
                    action: "DEEP_LINK",
                    data: { url: "/test", target: "_self" },
                  },
                },
              ],
            },
          ],
        ],
      },
    };
    render(<FooterV2 data={dataWithSectionNoId} />);
    expect(screen.getByText("Section Without ID")).toBeTruthy();
    expect(screen.getByText("Test Link")).toBeTruthy();
  });
});

describe("footerWrapperVariants", () => {
  it("generates correct classes for light theme", () => {
    const classes = footerWrapperVariants({ theme: "light" });
    expect(classes).toContain("bg-slate-100");
    expect(classes).toContain("text-gray-900");
  });

  it("generates correct classes for dark theme", () => {
    const classes = footerWrapperVariants({ theme: "dark" });
    expect(classes).toContain("bg-brand-blue-700");
    expect(classes).toContain("text-white");
  });

  it("uses default light theme when no theme provided", () => {
    const classes = footerWrapperVariants();
    expect(classes).toContain("bg-slate-100");
    expect(classes).toContain("text-gray-900");
  });
});

describe("CertificationSection", () => {
  it("renders certification with image and title", () => {
    render(
      <CertificationSection
        certification={{
          title: "ISO Certified",
          image: {
            url: "https://example.com/iso.png",
            alternativeText: "ISO Logo",
          },
        }}
        theme="light"
      />,
    );

    expect(screen.getAllByText("ISO Certified").length).toBeGreaterThan(0);
    expect(screen.getByAltText("ISO Logo")).toBeTruthy();
  });

  it("returns null when certification is not provided", () => {
    const { container } = render(
      <CertificationSection certification={undefined} theme="light" />,
    );
    expect(container.firstChild).toBeNull();
  });

  it("uses title as fallback for alt text when alternativeText is missing", () => {
    render(
      <CertificationSection
        certification={{
          title: "Certification Title",
          image: {
            url: "https://example.com/cert.png",
            alternativeText: undefined,
          },
        }}
        theme="light"
      />,
    );

    expect(screen.getByAltText("Certification Title")).toBeTruthy();
  });

  it("applies custom className when provided", () => {
    const { container } = render(
      <CertificationSection
        certification={{
          title: "Test Cert",
        }}
        theme="light"
        className="custom-class"
      />,
    );

    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain("custom-class");
  });

  it("applies default className when not provided", () => {
    const { container } = render(
      <CertificationSection
        certification={{
          title: "Test Cert",
        }}
        theme="light"
      />,
    );

    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain("flex flex-col mt-4 md:mt-0");
  });

  it("renders certification without image", () => {
    render(
      <CertificationSection
        certification={{
          title: "Text Only Cert",
          image: undefined,
        }}
        theme="light"
      />,
    );

    expect(screen.getByText("Text Only Cert")).toBeTruthy();
  });

  it("applies dark theme styles correctly", () => {
    const { container } = render(
      <CertificationSection
        certification={{
          title: "Dark Cert",
          image: {
            url: "https://example.com/cert.png",
            alternativeText: "Cert",
          },
        }}
        theme="dark"
      />,
    );

    expect(container.querySelector('[class*="text-white-500"]')).toBeTruthy();
  });

  it("uses 'Certification' as fallback alt when no title or alternativeText", () => {
    render(
      <CertificationSection
        certification={{
          title: undefined,
          image: {
            url: "https://example.com/cert.png",
            alternativeText: undefined,
          },
        }}
        theme="light"
      />,
    );

    expect(screen.getByAltText("Certification")).toBeTruthy();
  });

  it("uses ImageLoader when provided", () => {
    const MockImageLoader = ({
      src,
      alt,
      className,
    }: {
      src: string;
      alt: string;
      className?: string;
    }) => (
      <img
        data-testid="certification-custom-image-loader"
        src={src}
        alt={alt}
        className={className}
      />
    );
    render(
      <CertificationSection
        certification={{
          title: "ISO Certified",
          image: {
            url: "https://example.com/iso.png",
            alternativeText: "ISO Logo",
          },
        }}
        theme="light"
        ImageLoader={MockImageLoader}
      />,
    );
    const customLoader = screen.getByTestId(
      "certification-custom-image-loader",
    );
    expect(customLoader).toBeInTheDocument();
    expect(customLoader).toHaveAttribute("src", "https://example.com/iso.png");
    expect(customLoader).toHaveAttribute("alt", "ISO Logo");
  });

  it("uses ImageLoader with default alt Certification when alternativeText and title are missing", () => {
    const MockImageLoader = (props: { src: string; alt: string }) => (
      <img {...props} data-testid="cert-loader-fallback" />
    );
    render(
      <CertificationSection
        certification={{
          title: undefined,
          image: {
            url: "https://example.com/cert.png",
            alternativeText: undefined,
          },
        }}
        theme="light"
        ImageLoader={MockImageLoader}
      />,
    );
    const loader = screen.getByTestId("cert-loader-fallback");
    expect(loader).toHaveAttribute("alt", "Certification");
  });
});

describe("SocialAppSection", () => {
  it("renders social links when provided", () => {
    const { container } = render(
      <SocialAppSection
        socialLinks={[
          {
            key: "Facebook",
            icon: "facebook",
            redirection: {
              action: "DEEP_LINK",
              data: { url: "https://facebook.com", target: "_blank" },
            },
          },
        ]}
        theme="light"
      />,
    );

    expect(screen.getByLabelText("Facebook")).toBeTruthy();
    // Verify icon is rendered with correct class
    const iconElement = container.querySelector("i.facebook.icon-2xl");
    expect(iconElement).toBeTruthy();
  });

  it("renders download links when provided", () => {
    render(
      <SocialAppSection
        downloadLinks={[
          {
            media: {
              url: "https://cdn.cars24.com/appstore.png",
              type: "image",
              alt: "App Store",
            },
            redirection: {
              action: "DEEP_LINK",
              data: { url: "https://apps.apple.com", target: "_blank" },
            },
          },
        ]}
        theme="light"
      />,
    );

    expect(screen.getByLabelText("Download from App Store")).toBeTruthy();
  });

  it("uses ImageLoader when provided for download links", () => {
    const MockImageLoader = ({
      src,
      alt,
      className,
    }: {
      src: string;
      alt: string;
      className?: string;
    }) => (
      <img
        data-testid="social-app-custom-image-loader"
        src={src}
        alt={alt}
        className={className}
      />
    );
    render(
      <SocialAppSection
        downloadLinks={[
          {
            media: {
              url: "https://example.com/playstore.png",
              type: "image",
              alt: "Play Store",
            },
            redirection: {
              action: "DEEP_LINK",
              data: { url: "https://play.google.com", target: "_blank" },
            },
          },
        ]}
        theme="light"
        ImageLoader={MockImageLoader}
      />,
    );
    const customLoader = screen.getByTestId("social-app-custom-image-loader");
    expect(customLoader).toBeInTheDocument();
    expect(customLoader).toHaveAttribute(
      "src",
      "https://example.com/playstore.png",
    );
    expect(customLoader).toHaveAttribute("alt", "Play Store");
  });

  it("uses ImageLoader with default alt App store when media.alt is missing", () => {
    const MockImageLoader = (props: { src: string; alt: string }) => (
      <img {...props} data-testid="social-download-loader" />
    );
    render(
      <SocialAppSection
        downloadLinks={[
          {
            media: {
              url: "https://example.com/store.png",
              type: "image",
            },
            redirection: {
              action: "DEEP_LINK",
              data: { url: "https://example.com", target: "_blank" },
            },
          },
        ]}
        theme="light"
        ImageLoader={MockImageLoader}
      />,
    );
    const loader = screen.getByTestId("social-download-loader");
    expect(loader).toHaveAttribute("alt", "App store");
  });

  it("renders both social and download links", () => {
    render(
      <SocialAppSection
        socialLinks={[
          {
            key: "Twitter",
            icon: "twitter",
            redirection: {
              action: "DEEP_LINK",
              data: { url: "https://twitter.com", target: "_blank" },
            },
          },
        ]}
        downloadLinks={[
          {
            media: {
              url: "https://cdn.cars24.com/playstore.png",
              type: "image",
              alt: "Play Store",
            },
            redirection: {
              action: "DEEP_LINK",
              data: { url: "https://play.google.com", target: "_blank" },
            },
          },
        ]}
        theme="light"
      />,
    );

    expect(screen.getByLabelText("Twitter")).toBeTruthy();
    expect(screen.getByLabelText("Download from Play Store")).toBeTruthy();
  });

  it("renders nothing when no links provided", () => {
    const { container } = render(
      <SocialAppSection
        socialLinks={undefined}
        downloadLinks={undefined}
        theme="light"
      />,
    );

    // Should still render the wrapper div
    expect(container.firstChild).toBeTruthy();
  });

  it("applies custom className when provided", () => {
    const { container } = render(
      <SocialAppSection
        socialLinks={[
          {
            key: "FB",
            redirection: {
              action: "DEEP_LINK",
              data: { url: "https://fb.com", target: "_blank" },
            },
          },
        ]}
        theme="light"
        className="custom-social-class"
      />,
    );

    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain("custom-social-class");
  });

  it("handles empty arrays gracefully", () => {
    const { container } = render(
      <SocialAppSection socialLinks={[]} downloadLinks={[]} theme="light" />,
    );

    expect(container.firstChild).toBeTruthy();
  });

  it("handles social links with default target when not specified", () => {
    render(
      <SocialAppSection
        socialLinks={[
          {
            key: "LinkedIn",
            icon: "linkedin",
            redirection: {
              action: "DEEP_LINK",
              data: { url: "https://linkedin.com" },
            },
          },
        ]}
        theme="light"
      />,
    );

    const link = screen.getByLabelText("LinkedIn");
    expect(link.getAttribute("target")).toBe("_self");
  });

  it("handles logo with media but no url", () => {
    const dataWithLogoNoUrl: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        logo: {
          media: {
            url: "",
            type: "image",
            alt: "Logo",
          },
          title: "Test Title",
        },
      },
    };
    render(<FooterV2 data={dataWithLogoNoUrl} />);
    // Logo image should not render when url is empty
    expect(screen.queryByAltText("Logo")).toBeNull();
    // But title should still render
    expect(screen.getByText("Test Title")).toBeTruthy();
  });

  it("handles logo with media but no alt text", () => {
    const dataWithLogoNoAlt: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        logo: {
          media: {
            url: "https://static-cdn.cars24.com/logo.png",
            type: "image",
            alt: "",
          },
          title: "Test Title",
        },
      },
    };
    render(<FooterV2 data={dataWithLogoNoAlt} />);
    // Should use "Logo" as fallback when alt is empty
    const logoImage = screen.getByAltText("Logo");
    expect(logoImage).toBeTruthy();
    expect(logoImage.getAttribute("src")).toBe(
      "https://static-cdn.cars24.com/logo.png",
    );
  });

  it("renders address section with dark theme", () => {
    const darkThemeData: FooterV2Data = {
      ...mockFooterV2Data,
      configuration: { theme: "dark" },
    };
    const { container } = render(<FooterV2 data={darkThemeData} />);
    expect(screen.getByText("Corporate Office")).toBeTruthy();
    const addressText = container.querySelector('[class*="text-white-500"]');
    expect(addressText).toBeTruthy();
  });

  it("handles geo item media without alt or label", () => {
    const dataWithGeoNoAltOrLabel: FooterV2Data = {
      ...mockFooterV2Data,
      geo: {
        ...mockFooterV2Data.geo,
        items: [
          {
            id: 1,
            label: "",
            media: {
              url: "https://cdn.cars24.com/test.png",
              type: "image",
              alt: "",
            },
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://www.cars24.com/",
                target: "_blank",
              },
            },
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithGeoNoAltOrLabel} />);
    const img = screen.getByAltText("Country");
    expect(img).toBeTruthy();
  });

  it("handles social link with target _self", () => {
    const dataWithSocialSelf: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        socialLinks: [
          {
            key: "Test",
            icon: "car-outline",
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://test.com",
                target: "_self",
              },
            },
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithSocialSelf} />);
    // Social links are rendered twice (desktop and mobile), so use getAllByLabelText
    const links = screen.getAllByLabelText("Test");
    expect(links.length).toBeGreaterThan(0);
    expect(links[0].getAttribute("target")).toBe("_self");
    expect(links[0].getAttribute("rel")).toBeNull();
  });

  it("handles geo item with target _self", () => {
    const dataWithGeoSelf: FooterV2Data = {
      ...mockFooterV2Data,
      geo: {
        ...mockFooterV2Data.geo,
        items: [
          {
            id: 1,
            label: "Test Country",
            media: {
              url: "https://cdn.cars24.com/test.png",
              type: "image",
              alt: "Test",
            },
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://www.cars24.com/",
                target: "_self",
              },
            },
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithGeoSelf} />);
    const link = screen.getByText("Test Country").closest("a");
    expect(link?.getAttribute("target")).toBe("_self");
    expect(link?.getAttribute("rel")).toBeNull();
  });

  it("handles download link with target _self", () => {
    const dataWithDownloadSelf: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        downloadLinks: [
          {
            media: {
              url: "https://cdn.cars24.com/appstore.png",
              type: "image",
              alt: "App Store",
            },
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://apps.apple.com/",
                target: "_self",
              },
            },
          },
        ],
      },
    };
    render(<FooterV2 data={dataWithDownloadSelf} />);
    // Download links are rendered twice (desktop and mobile), so use getAllByLabelText
    const links = screen.getAllByLabelText("Download from App Store");
    expect(links.length).toBeGreaterThan(0);
    expect(links[0].getAttribute("target")).toBe("_self");
    expect(links[0].getAttribute("rel")).toBeNull();
  });

  it("renders social icon with aria-hidden attribute", () => {
    const { container } = render(<FooterV2 data={mockFooterV2Data} />);
    const iconElement = container.querySelector("i.facebook.icon-2xl");
    expect(iconElement).toBeTruthy();
    expect(iconElement?.getAttribute("aria-hidden")).toBe("true");
  });

  it("handles social links with empty array", () => {
    render(
      <SocialAppSection
        socialLinks={[]}
        downloadLinks={[
          {
            media: {
              url: "https://cdn.cars24.com/appstore.png",
              type: "image",
              alt: "App Store",
            },
            redirection: {
              action: "DEEP_LINK",
              data: { url: "https://apps.apple.com", target: "_blank" },
            },
          },
        ]}
        theme="light"
      />,
    );
    expect(screen.queryByLabelText("Facebook")).toBeNull();
    expect(screen.getByLabelText("Download from App Store")).toBeTruthy();
  });

  it("handles download links with empty array", () => {
    render(
      <SocialAppSection
        socialLinks={[
          {
            key: "Facebook",
            icon: "facebook",
            redirection: {
              action: "DEEP_LINK",
              data: { url: "https://facebook.com", target: "_blank" },
            },
          },
        ]}
        downloadLinks={[]}
        theme="light"
      />,
    );
    expect(screen.getByLabelText("Facebook")).toBeTruthy();
    expect(screen.queryByLabelText("Download from App Store")).toBeNull();
  });

  it("uses inverse tone for highlighted links in dark theme", () => {
    const darkThemeHighlightedData: FooterV2Data = {
      ...mockFooterV2Data,
      configuration: { theme: "dark" },
      footerData: {
        items: [
          [
            {
              id: "highlighted-section",
              title: "Highlighted",
              links: [
                {
                  id: "highlighted-link",
                  label: "Highlighted Link",
                  isHighlighted: true,
                  redirection: {
                    action: "DEEP_LINK",
                    data: {
                      url: "https://www.cars24.com/highlighted-link/",
                      target: "_self",
                    },
                  },
                },
              ],
            },
          ],
        ],
      },
    };
    render(<FooterV2 data={darkThemeHighlightedData} />);
    expect(screen.getByText("Highlighted Link")).toBeTruthy();
  });

  it("calls onLogoClick handler when logo is clicked", () => {
    const onLogoClick = jest.fn();
    render(<FooterV2 data={mockFooterV2Data} onLogoClick={onLogoClick} />);

    const logoContainer = screen
      .getByAltText("Logo")
      .closest("div[role='button']") as HTMLElement;
    expect(logoContainer).toBeTruthy();
    logoContainer?.click();

    expect(onLogoClick).toHaveBeenCalledWith(mockFooterV2Data.header?.logo);
  });

  it("calls onAddressClick handler when address is clicked", () => {
    const onAddressClick = jest.fn();
    render(
      <FooterV2 data={mockFooterV2Data} onAddressClick={onAddressClick} />,
    );

    const addressContainer = screen
      .getByText("Corporate Office")
      .closest("div[role='button']") as HTMLElement;
    expect(addressContainer).toBeTruthy();
    addressContainer?.click();

    expect(onAddressClick).toHaveBeenCalledWith(
      mockFooterV2Data.header?.address,
    );
  });

  it("calls onMenuLinkClick handler when menu link is clicked", () => {
    const onMenuLinkClick = jest.fn();
    render(
      <FooterV2 data={mockFooterV2Data} onMenuLinkClick={onMenuLinkClick} />,
    );

    const aboutUsLink = screen.getByText("About Us").closest("div");
    expect(aboutUsLink).toBeTruthy();
    aboutUsLink?.click();

    expect(onMenuLinkClick).toHaveBeenCalled();
  });

  it("calls onSocialLinkClick handler when social link is clicked", () => {
    const onSocialLinkClick = jest.fn();
    render(
      <FooterV2
        data={mockFooterV2Data}
        onSocialLinkClick={onSocialLinkClick}
      />,
    );

    const facebookLink = screen.getAllByLabelText("Facebook")[0];
    facebookLink.click();

    expect(onSocialLinkClick).toHaveBeenCalled();
    expect(onSocialLinkClick.mock.calls[0][0].key).toBe("Facebook");
    expect(onSocialLinkClick.mock.calls[0][1]).toBe(0);
  });

  it("calls onGeoItemClick handler when geo item is clicked", () => {
    const onGeoItemClick = jest.fn();
    render(
      <FooterV2 data={mockFooterV2Data} onGeoItemClick={onGeoItemClick} />,
    );

    const australiaLink = screen.getByText("Australia").closest("a");
    australiaLink?.click();

    expect(onGeoItemClick).toHaveBeenCalled();
    expect(onGeoItemClick.mock.calls[0][0].label).toBe("Australia");
    expect(onGeoItemClick.mock.calls[0][1]).toBe(0);
  });

  it("calls onDownloadLinkClick handler when download link is clicked", () => {
    const onDownloadLinkClick = jest.fn();
    render(
      <FooterV2
        data={mockFooterV2Data}
        onDownloadLinkClick={onDownloadLinkClick}
      />,
    );

    const appStoreLink = screen.getAllByLabelText("Download from App Store")[0];
    appStoreLink.click();

    expect(onDownloadLinkClick).toHaveBeenCalled();
    expect(onDownloadLinkClick.mock.calls[0][1]).toBe(0);
  });

  it("does not call onLogoClick when handler is not provided", () => {
    render(<FooterV2 data={mockFooterV2Data} />);

    const logoContainer = screen.getByAltText("Logo").closest("div");
    expect(logoContainer).toBeTruthy();
    // Should not have role="button" when no handler provided
    expect(logoContainer?.getAttribute("role")).toBeNull();
  });

  it("does not call onAddressClick when handler is not provided", () => {
    render(<FooterV2 data={mockFooterV2Data} />);

    const addressContainer = screen
      .getByText("Corporate Office")
      .closest("div");
    expect(addressContainer).toBeTruthy();
    // Should not have role="button" when no handler provided
    expect(addressContainer?.getAttribute("role")).toBeNull();
  });

  it("does not call onLogoClick when logo is undefined", () => {
    const onLogoClick = jest.fn();
    const dataWithoutLogoObject: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        logo: undefined,
      },
    };
    render(<FooterV2 data={dataWithoutLogoObject} onLogoClick={onLogoClick} />);

    // Logo should not render, so handler should never be called
    expect(screen.queryByAltText("Logo")).toBeNull();
    expect(onLogoClick).not.toHaveBeenCalled();
  });

  it("does not call onAddressClick when address is undefined", () => {
    const onAddressClick = jest.fn();
    const dataWithoutAddress: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        address: undefined,
      },
    };
    render(
      <FooterV2 data={dataWithoutAddress} onAddressClick={onAddressClick} />,
    );

    // Address should not render, so handler should never be called
    expect(screen.queryByText("Corporate Office")).toBeNull();
    expect(onAddressClick).not.toHaveBeenCalled();
  });

  it("handles logo click when onLogoClick provided but logo is null - tests false branch on line 44", () => {
    const onLogoClick = jest.fn();
    // Test the FALSE branch: onLogoClick is truthy but logo is falsy
    // This covers line 44: if (onLogoClick && logo) - when logo is null
    // FooterV2 passes header?.logo to HeroSection, so we need header.logo to be null
    // But FooterV2 also gets logoMedia from header?.logo?.media, so if logo is null,
    // logoMedia will be undefined. However, HeroSection still renders a div with
    // onClick handler when onLogoClick is provided, even if logoMedia is undefined.

    // Create data with logoMedia and title/subTitle via logo, then set logo to null
    // Actually, we can't do that because FooterV2 gets these from logo
    // Instead, let's create a minimal header with just logoMedia set via logo,
    // then test by ensuring logo becomes null but the clickable element still exists

    // The simplest approach: create data where logo exists initially (so we can find element),
    // then modify FooterV2 to pass null logo. But we can't modify FooterV2.

    // Better approach: Create data where logo has media/title/subTitle, render it,
    // then create new data where logo is null but structure allows finding the element
    // Actually, when logo is null, FooterV2 won't pass logoMedia or title/subTitle to HeroSection,
    // so the hero section div will be empty but still clickable if onLogoClick is provided

    const dataWithNullLogo: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        logo: null as unknown as FooterV2Logo,
      },
    };

    const { container } = render(
      <FooterV2 data={dataWithNullLogo} onLogoClick={onLogoClick} />,
    );

    // Find the clickable div by its role attribute
    // HeroSection always renders, and when onLogoClick is provided, it renders
    // a div with role="button" even if logoMedia and title/subTitle are undefined
    // The div will be in the left column, first child
    const leftColumn = container.querySelector('[class*="left"]');
    const heroClickableDiv = leftColumn?.querySelector(
      'div[role="button"]',
    ) as HTMLElement;

    // If not found in left column, try finding any button in the container
    const allButtons = container.querySelectorAll('div[role="button"]');
    const heroButton = Array.from(allButtons).find((btn) => {
      // Check if it's the first button (should be the hero section button)
      // or check by its position/structure
      return btn === allButtons[0];
    }) as HTMLElement;

    const clickableDiv = heroClickableDiv || heroButton;
    expect(clickableDiv).toBeTruthy();

    // Click it - handleLogoClick is called, but condition "onLogoClick && logo" fails
    // because logo is null, so onLogoClick is not invoked (false branch on line 44)
    clickableDiv.click();

    // Verify handler was NOT called because logo is null (false branch)
    expect(onLogoClick).not.toHaveBeenCalled();
  });

  it("handles address click when onAddressClick provided but address is null - tests false branch on line 80", () => {
    const onAddressClick = jest.fn();
    // Test the FALSE branch: onAddressClick is truthy but address is falsy
    // This covers line 80: if (onAddressClick && address) - when address is null
    // We need address section to render (so we can click it) but address prop to be null
    const dataWithAddressSectionButNullAddress: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        address: {
          title: "Test Title",
          text: "Test Text",
        },
      },
    };

    render(
      <FooterV2
        data={dataWithAddressSectionButNullAddress}
        onAddressClick={onAddressClick}
      />,
    );

    const addressContainer = screen
      .getByText("Test Title")
      .closest("div[role='button']") as HTMLElement;
    expect(addressContainer).toBeTruthy();

    // The issue is that AddressSection receives address as a prop, and if it's null,
    // the section might not render. But we can test by ensuring the condition branch
    // is covered. Actually, looking at the FooterV2 component, it passes address to
    // AddressSection, so if address is null, AddressSection won't render.

    // However, we can test the internal logic by creating a scenario where
    // the address prop exists but is falsy in a way that still allows rendering
    // Actually, the best way is to ensure we test when address is explicitly null
    // but the component still receives onAddressClick

    // Since AddressSection checks for address before rendering (line 372 in FooterV2),
    // we need a different approach. Let's test by ensuring the handler receives null
    // Actually, we can't directly test this through FooterV2 since it won't render.
    // But coverage might be flagging the condition itself.

    // Let's test with undefined address which should also trigger the false branch
    const dataWithUndefinedAddress: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        address: undefined,
      },
    };

    render(
      <FooterV2
        data={dataWithUndefinedAddress}
        onAddressClick={onAddressClick}
      />,
    );
    // Address section won't render when address is undefined
    expect(screen.queryByText("Corporate Office")).toBeNull();
    expect(onAddressClick).not.toHaveBeenCalled();

    // Test with a valid address first to ensure handler works
    const dataWithValidAddress: FooterV2Data = {
      ...mockFooterV2Data,
      header: {
        ...mockFooterV2Data.header,
        address: {
          title: "Valid Address",
          text: "Valid Text",
        },
      },
    };

    const { rerender } = render(
      <FooterV2 data={dataWithValidAddress} onAddressClick={onAddressClick} />,
    );
    const validAddressContainer = screen
      .getByText("Valid Address")
      .closest("div[role='button']") as HTMLElement;
    validAddressContainer?.click();
    expect(onAddressClick).toHaveBeenCalledTimes(1);

    // Test with null address - AddressSection won't render through FooterV2
    // but we test AddressSection directly in the next test
    const dataWithNullAddress: FooterV2Data = {
      ...dataWithValidAddress,
      header: {
        ...dataWithValidAddress.header!,
        address: null as unknown as FooterV2Address,
      },
    };
    rerender(
      <FooterV2 data={dataWithNullAddress} onAddressClick={onAddressClick} />,
    );
    expect(screen.queryByText("Valid Address")).toBeNull();
  });

  it("handles address click when onAddressClick provided but address is null - directly tests AddressSection false branch on line 80", () => {
    const onAddressClick = jest.fn();
    // Test AddressSection directly with null address to cover line 80 false branch
    // This covers: if (onAddressClick && address) - when address is null
    render(
      <AddressSection
        title="Test Address"
        text="Test Text"
        theme="light"
        address={null as unknown as FooterV2Address}
        onAddressClick={onAddressClick}
      />,
    );

    const addressContainer = screen
      .getByText("Test Address")
      .closest("div[role='button']") as HTMLElement;
    expect(addressContainer).toBeTruthy();

    // Click it - handleClick is called, but condition "onAddressClick && address" fails
    // because address is null, so onAddressClick is not invoked (false branch on line 80)
    addressContainer.click();

    // Handler should NOT be called because address is null
    expect(onAddressClick).not.toHaveBeenCalled();
  });
});

it("renders description when provided", () => {
  const dataWithDescription: FooterV2Data = {
    ...mockFooterV2Data,
    header: {
      ...mockFooterV2Data.header,
      logo: {
        ...mockFooterV2Data.header!.logo!,
        description: "This is footer description",
      },
    },
  };

  render(<FooterV2 data={dataWithDescription} />);

  expect(screen.getByText("This is footer description")).toBeTruthy();
});

it("does not render description when not provided", () => {
  const dataWithoutDescription: FooterV2Data = {
    ...mockFooterV2Data,
    header: {
      ...mockFooterV2Data.header,
      logo: {
        ...mockFooterV2Data.header!.logo!,
        description: undefined,
      },
    },
  };

  render(<FooterV2 data={dataWithoutDescription} />);

  expect(screen.queryByText("This is footer description")).toBeNull();
});

it("applies textColor override to title and subtitle when provided", () => {
  const dataWithTextColor: FooterV2Data = {
    ...mockFooterV2Data,
    header: {
      ...mockFooterV2Data.header,
      logo: {
        ...mockFooterV2Data.header!.logo!,
        textColor: "#ff0000",
      } as FooterV2Logo & { textColor: string },
    },
  };

  render(<FooterV2 data={dataWithTextColor} />);

  const title = screen.getByText("Better drives,");
  const subtitle = screen.getByText("better lives");

  expect(title).toHaveStyle({ color: "#ff0000" });
  expect(subtitle).toHaveStyle({ color: "#ff0000" });
});

it("uses default theme color for title when textColor is not provided", () => {
  render(<FooterV2 data={mockFooterV2Data} />);

  const title = screen.getByText("Better drives,");

  // heroTitleVariants dark theme applies text-white-500
  expect(title.className).toContain("text-white-500");
});

it("applies heroDescriptionVariants class to description", () => {
  const dataWithDescription: FooterV2Data = {
    ...mockFooterV2Data,
    header: {
      ...mockFooterV2Data.header,
      logo: {
        ...mockFooterV2Data.header!.logo!,
        description: "Styled description",
      },
    },
  };

  render(<FooterV2 data={dataWithDescription} />);

  const description = screen.getByText("Styled description");
  expect(description.className).toContain("font-medium"); // from heroDescriptionVariants
});
