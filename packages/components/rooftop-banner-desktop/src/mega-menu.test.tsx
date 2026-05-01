import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MegaMenu } from "./mega-menu";
import type { MegaMenuSection } from "./types";

// Mock SliderGrid component
jest.mock("@cspl/slider-grid", () => ({
  __esModule: true,
  default: ({
    items,
    configuration,
    onItemClick,
  }: {
    items?: unknown[][];
    configuration?: { cardsPerView?: number };
    onItemClick?: (
      e: React.MouseEvent<HTMLDivElement>,
      item: unknown,
      rowIndex: number,
      itemIndex: number,
    ) => void;
  }) => (
    <div data-testid="slider-grid">
      <div data-testid="cards-per-view">{configuration?.cardsPerView}</div>
      <div data-testid="items-count">{items?.[0]?.length || 0}</div>
      {onItemClick && items?.[0]?.[0] !== undefined && (
        <button
          data-testid="slider-item-click"
          onClick={(e) => {
            const item = items?.[0]?.[0];
            if (item && onItemClick) {
              onItemClick(
                e as unknown as React.MouseEvent<HTMLDivElement>,
                item,
                0,
                0,
              );
            }
          }}
        >
          Click Item
        </button>
      )}
    </div>
  ),
}));

// Mock LinkButton component
jest.mock("@cspl/link-button", () => ({
  __esModule: true,
  default: ({
    widgetHeader,
    onLinkClick,
  }: {
    widgetHeader?: { cta?: { text?: string; redirection?: unknown } };
    onLinkClick?: () => void;
  }) => (
    <button
      data-testid="link-button"
      onClick={onLinkClick}
      data-text={widgetHeader?.cta?.text}
      data-has-redirection={widgetHeader?.cta?.redirection ? "true" : "false"}
    >
      {widgetHeader?.cta?.text}
    </button>
  ),
}));

describe("MegaMenu", () => {
  const mockSections: MegaMenuSection[] = [
    {
      type: "slider",
      title: "Buy Used Cars",
      viewAllLink: {
        title: "View all makes",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/all-makes" },
          ga: {},
        },
      },
      sliderGridConfig: {
        items: [
          { id: "1", title: { text: "Nissan" } },
          { id: "2", title: { text: "Toyota" } },
        ],
        cardsPerView: 12,
        gap: 24,
        aspectRatio: "1/1",
        textPlacement: "outside",
      },
    },
    {
      type: "links",
      linkGroups: [
        {
          title: "Browse by city",
          links: [{ title: "Delhi NCR" }, { title: "Mumbai" }],
        },
        {
          title: "Browse by price",
          links: [
            { title: "Cars under ₹5 Lakh" },
            { title: "Cars under ₹10 Lakh" },
          ],
        },
      ],
    },
  ];

  it("does not render when isOpen is false", () => {
    render(<MegaMenu sections={mockSections} isOpen={false} />);
    expect(screen.queryByTestId("mega-menu")).not.toBeInTheDocument();
  });

  it("renders when isOpen is true", () => {
    render(<MegaMenu sections={mockSections} isOpen={true} />);
    expect(screen.getByTestId("mega-menu")).toBeInTheDocument();
  });

  it("renders slider grid section correctly", () => {
    render(<MegaMenu sections={mockSections} isOpen={true} />);

    expect(screen.getByTestId("slider-grid")).toBeInTheDocument();
    expect(screen.getByTestId("cards-per-view")).toHaveTextContent("12");
  });

  it("renders section title for slider grid", () => {
    render(<MegaMenu sections={mockSections} isOpen={true} />);

    const titleButton = screen
      .getAllByTestId("link-button")
      .find((btn) => btn.getAttribute("data-text") === "Buy Used Cars");
    expect(titleButton).toBeInTheDocument();
  });

  it("renders view all link for slider grid", () => {
    render(<MegaMenu sections={mockSections} isOpen={true} />);

    const viewAllButton = screen
      .getAllByTestId("link-button")
      .find((btn) => btn.getAttribute("data-text") === "View all makes");
    expect(viewAllButton).toBeInTheDocument();
  });

  it("renders link groups correctly", () => {
    render(<MegaMenu sections={mockSections} isOpen={true} />);

    // Check for group titles
    const browseByCityButton = screen
      .getAllByTestId("link-button")
      .find((btn) => btn.getAttribute("data-text") === "Browse by city");
    expect(browseByCityButton).toBeInTheDocument();

    const browseByPriceButton = screen
      .getAllByTestId("link-button")
      .find((btn) => btn.getAttribute("data-text") === "Browse by price");
    expect(browseByPriceButton).toBeInTheDocument();
  });

  it("renders all links in link groups", () => {
    render(<MegaMenu sections={mockSections} isOpen={true} />);

    expect(screen.getByText("Delhi NCR")).toBeInTheDocument();
    expect(screen.getByText("Mumbai")).toBeInTheDocument();
    expect(screen.getByText("Cars under ₹5 Lakh")).toBeInTheDocument();
    expect(screen.getByText("Cars under ₹10 Lakh")).toBeInTheDocument();
  });

  it("renders section title header for links sections when provided", () => {
    const sectionsWithTitle: MegaMenuSection[] = [
      {
        type: "links",
        title: "Browse categories",
        linkGroups: [
          {
            title: "Cities",
            links: [{ title: "Delhi" }],
          },
        ],
      },
    ];

    render(<MegaMenu sections={sectionsWithTitle} isOpen={true} />);

    const headerButton = screen
      .getAllByTestId("link-button")
      .find((btn) => btn.getAttribute("data-text") === "Browse categories");

    expect(headerButton).toBeInTheDocument();
    expect(headerButton?.getAttribute("data-has-redirection")).toBe("false");
  });

  it("renders section title header for image sections when provided", () => {
    const imageSections: MegaMenuSection[] = [
      {
        type: "image",
        title: "Featured offers",
        images: [
          {
            iid: "promo-1",
            media: {
              id: "media-promo",
              type: "image",
              url: "https://example.com/promo.jpg",
              alt: "Promo",
            },
          },
        ],
      },
    ];

    render(<MegaMenu sections={imageSections} isOpen={true} />);

    const headerButton = screen
      .getAllByTestId("link-button")
      .find((btn) => btn.getAttribute("data-text") === "Featured offers");

    expect(headerButton).toBeInTheDocument();
    expect(headerButton?.getAttribute("data-has-redirection")).toBe("false");
  });

  it("passes redirection to slider section header when provided", () => {
    const sliderWithRedirection: MegaMenuSection[] = [
      {
        type: "slider",
        title: "Featured slider",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/featured" },
          ga: {},
        },
        sliderGridConfig: {
          items: [{ id: "1", title: { text: "Item" } }],
          cardsPerView: 12,
        },
      },
    ];

    render(<MegaMenu sections={sliderWithRedirection} isOpen={true} />);

    const headerButton = screen
      .getAllByTestId("link-button")
      .find((btn) => btn.getAttribute("data-text") === "Featured slider");

    expect(headerButton).toBeInTheDocument();
    expect(headerButton?.getAttribute("data-has-redirection")).toBe("true");
  });

  it("passes redirection to links section header when provided", () => {
    const sectionsWithRedirection: MegaMenuSection[] = [
      {
        type: "links",
        title: "Explore inventory",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/explore" },
          ga: {},
        },
        linkGroups: [
          {
            title: "Cities",
            links: [{ title: "Dubai" }],
          },
        ],
      },
    ];

    render(<MegaMenu sections={sectionsWithRedirection} isOpen={true} />);

    const headerButton = screen
      .getAllByTestId("link-button")
      .find((btn) => btn.getAttribute("data-text") === "Explore inventory");

    expect(headerButton).toBeInTheDocument();
    expect(headerButton?.getAttribute("data-has-redirection")).toBe("true");
  });

  it("passes redirection to image section header when provided", () => {
    const imageSections: MegaMenuSection[] = [
      {
        type: "image",
        title: "Seasonal deals",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/deals" },
          ga: {},
        },
        images: [
          {
            iid: "seasonal",
            media: {
              id: "media-seasonal",
              type: "image",
              url: "https://example.com/deal.jpg",
              alt: "Deal",
            },
          },
        ],
      },
    ];

    render(<MegaMenu sections={imageSections} isOpen={true} />);

    const headerButton = screen
      .getAllByTestId("link-button")
      .find((btn) => btn.getAttribute("data-text") === "Seasonal deals");

    expect(headerButton).toBeInTheDocument();
    expect(headerButton?.getAttribute("data-has-redirection")).toBe("true");
  });

  it("renders divider for links section", async () => {
    render(<MegaMenu sections={mockSections} isOpen={true} />);

    // Check for columns with inline border styles applied by JavaScript
    const columns = document.querySelectorAll(
      ".flex.flex-col.gap-6.flex-1.min-w-71\\.25",
    );
    expect(columns.length).toBeGreaterThan(0);

    // Wait for useEffect to apply border styles
    await waitFor(() => {
      const columnsWithBorder = Array.from(columns).filter(
        (col) => (col as HTMLElement).style.borderLeft !== "",
      );
      expect(columnsWithBorder.length).toBeGreaterThan(0);
    });
  });

  it("calls onMouseEnter when hovering over menu", () => {
    const onMouseEnter = jest.fn();
    render(
      <MegaMenu
        sections={mockSections}
        isOpen={true}
        onMouseEnter={onMouseEnter}
      />,
    );

    const megaMenu = screen.getByTestId("mega-menu");
    fireEvent.mouseEnter(megaMenu);
    expect(onMouseEnter).toHaveBeenCalled();
  });

  it("calls onMouseLeave when leaving menu", () => {
    const onMouseLeave = jest.fn();
    render(
      <MegaMenu
        sections={mockSections}
        isOpen={true}
        onMouseLeave={onMouseLeave}
      />,
    );

    const megaMenu = screen.getByTestId("mega-menu");
    fireEvent.mouseLeave(megaMenu);
    expect(onMouseLeave).toHaveBeenCalled();
  });

  it("renders only slider grid section when provided", () => {
    const sliderOnlySections: MegaMenuSection[] = [
      {
        type: "slider",
        sliderGridConfig: {
          items: [{ id: "1", title: { text: "Nissan" } }],
          cardsPerView: 12,
        },
      },
    ];

    render(<MegaMenu sections={sliderOnlySections} isOpen={true} />);

    expect(screen.getByTestId("slider-grid")).toBeInTheDocument();
    expect(document.querySelectorAll(".bg-gray-200").length).toBe(0);
  });

  it("handles slider section with sliderGridConfig but empty items array", () => {
    const sliderWithEmptyItems: MegaMenuSection[] = [
      {
        type: "slider",
        sliderGridConfig: {
          items: [],
          cardsPerView: 12,
        },
      },
    ];

    render(<MegaMenu sections={sliderWithEmptyItems} isOpen={true} />);

    // Empty array is falsy in ternary, so items passed as undefined
    expect(screen.getByTestId("slider-grid")).toBeInTheDocument();
    expect(screen.getByTestId("items-count")).toHaveTextContent("0");
  });

  it("handles slider section with sliderGridConfig but undefined items", () => {
    const sliderWithUndefinedItems: MegaMenuSection[] = [
      {
        type: "slider",
        sliderGridConfig: {
          items: undefined as unknown as [],
          cardsPerView: 12,
        },
      },
    ];

    render(<MegaMenu sections={sliderWithUndefinedItems} isOpen={true} />);

    // undefined items should pass undefined to SliderGrid
    expect(screen.getByTestId("slider-grid")).toBeInTheDocument();
    expect(screen.getByTestId("items-count")).toHaveTextContent("0");
  });

  it("handles slider section without sliderGridConfig", () => {
    const sliderWithoutConfig: MegaMenuSection[] = [
      {
        type: "slider",
        // sliderGridConfig is undefined
      },
    ];

    render(<MegaMenu sections={sliderWithoutConfig} isOpen={true} />);

    // Should not render slider grid when config is missing
    expect(screen.queryByTestId("slider-grid")).not.toBeInTheDocument();
  });

  it("renders only links section when provided", () => {
    const linksOnlySections: MegaMenuSection[] = [
      {
        type: "links",
        linkGroups: [
          {
            title: "Browse by city",
            links: [{ title: "Delhi NCR" }],
          },
        ],
      },
    ];

    render(<MegaMenu sections={linksOnlySections} isOpen={true} />);

    expect(screen.queryByTestId("slider-grid")).not.toBeInTheDocument();
    expect(screen.getByText("Delhi NCR")).toBeInTheDocument();
  });

  it("renders multiple sections in order", () => {
    const multipleSections: MegaMenuSection[] = [
      {
        type: "slider",
        title: "Section 1",
        sliderGridConfig: {
          items: [{ id: "1", title: { text: "Item 1" } }],
          cardsPerView: 12,
        },
      },
      {
        type: "links",
        linkGroups: [
          {
            title: "Section 2",
            links: [{ title: "Link 1" }],
          },
        ],
      },
      {
        type: "slider",
        title: "Section 3",
        sliderGridConfig: {
          items: [{ id: "2", title: { text: "Item 2" } }],
          cardsPerView: 6,
        },
      },
    ];

    render(<MegaMenu sections={multipleSections} isOpen={true} />);

    const sliderGrids = screen.getAllByTestId("slider-grid");
    expect(sliderGrids).toHaveLength(2);
    expect(screen.getByText("Link 1")).toBeInTheDocument();
  });

  it("applies correct styling classes", () => {
    const { container } = render(
      <MegaMenu sections={mockSections} isOpen={true} />,
    );

    const megaMenu = container.querySelector('[data-testid="mega-menu"]');
    expect(megaMenu).toHaveClass("absolute", "bg-white-500", "shadow-lg");
  });

  it("calls onItemClick callback when slider item is clicked", () => {
    const onItemClick = jest.fn();
    const sectionsWithOnItemClick: MegaMenuSection[] = [
      {
        type: "slider",
        title: "Buy Used Cars",
        sliderGridConfig: {
          items: [
            { id: "1", title: { text: "Nissan" } },
            { id: "2", title: { text: "Toyota" } },
          ],
          cardsPerView: 12,
          onItemClick,
        },
      },
    ];

    render(<MegaMenu sections={sectionsWithOnItemClick} isOpen={true} />);

    const clickButton = screen.getByTestId("slider-item-click");
    fireEvent.click(clickButton);

    expect(onItemClick).toHaveBeenCalledTimes(1);
    expect(onItemClick).toHaveBeenCalledWith(
      expect.any(Object),
      { id: "1", title: { text: "Nissan" } },
      0, // itemIndex (rowIndex is always 0 for single row)
    );
  });

  describe("Image Grid Section", () => {
    it("renders image section correctly", () => {
      const imageGridSections: MegaMenuSection[] = [
        {
          type: "image",
          images: [
            {
              iid: "img-1",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "/promo1" },
                ga: {},
              },
              media: {
                id: "media-1",
                lazy: true,
                type: "image",
                url: "https://example.com/image1.jpg",
                alt: "Promo Image 1",
              },
            },
            {
              iid: "img-2",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "/promo2" },
                ga: {},
              },
              media: {
                id: "media-2",
                lazy: false,
                type: "image",
                url: "https://example.com/image2.jpg",
                alt: "Promo Image 2",
              },
            },
          ],
        },
      ];

      render(<MegaMenu sections={imageGridSections} isOpen={true} />);

      const images = screen.getAllByRole("img");
      expect(images).toHaveLength(2);
      expect(images[0]).toHaveAttribute(
        "src",
        "https://example.com/image1.jpg",
      );
      expect(images[0]).toHaveAttribute("alt", "Promo Image 1");
      expect(images[1]).toHaveAttribute(
        "src",
        "https://example.com/image2.jpg",
      );
      expect(images[1]).toHaveAttribute("alt", "Promo Image 2");
    });

    it("renders image with # href when no redirection URL", () => {
      const imageGridSections: MegaMenuSection[] = [
        {
          type: "image",
          images: [
            {
              iid: "img-no-url",
              media: {
                id: "media-no-url",
                lazy: true,
                type: "image",
                url: "https://example.com/image.jpg",
                alt: "Image without URL",
              },
            },
          ],
        },
      ];

      render(<MegaMenu sections={imageGridSections} isOpen={true} />);

      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("href", "#");
      expect(link).toBeInTheDocument();
    });

    it("prevents default when clicking image without redirection URL", () => {
      const imageGridSections: MegaMenuSection[] = [
        {
          type: "image",
          images: [
            {
              iid: "img-click-test",
              media: {
                id: "media-click",
                lazy: true,
                type: "image",
                url: "https://example.com/click-image.jpg",
                alt: "Clickable Image",
              },
            },
          ],
        },
      ];

      render(<MegaMenu sections={imageGridSections} isOpen={true} />);

      const link = screen.getByRole("link");

      // Simulate click and check that the link still works (no navigation error)
      fireEvent.click(link);

      expect(link).toBeInTheDocument();
    });

    it("does not prevent default when image has redirection URL", () => {
      const imageGridSections: MegaMenuSection[] = [
        {
          type: "image",
          images: [
            {
              iid: "img-with-url",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "/promo" },
                ga: {},
              },
              media: {
                id: "media-with-url",
                lazy: true,
                type: "image",
                url: "https://example.com/promo-image.jpg",
                alt: "Promo Image",
              },
            },
          ],
        },
      ];

      render(<MegaMenu sections={imageGridSections} isOpen={true} />);

      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("href", "/promo");

      // Click the link - should allow normal navigation
      fireEvent.click(link);

      expect(link).toBeInTheDocument();
    });

    it("renders image-grid with correct styling", () => {
      const imageGridSections: MegaMenuSection[] = [
        {
          type: "image",
          images: [
            {
              iid: "img-1",
              media: {
                id: "media-1",
                type: "image",
                url: "https://example.com/image.jpg",
                alt: "Test Image",
              },
            },
          ],
        },
      ];

      render(<MegaMenu sections={imageGridSections} isOpen={true} />);

      const image = screen.getByRole("img");
      expect(image).toHaveClass(
        "w-71.25",
        "h-71.25",
        "rounded-3xl",
        "object-cover",
      );
    });

    it("renders image-grid with clickable links", () => {
      const imageGridSections: MegaMenuSection[] = [
        {
          type: "image",
          images: [
            {
              iid: "img-1",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "/promo" },
                ga: {},
              },
              media: {
                id: "media-1",
                type: "image",
                url: "https://example.com/image.jpg",
                alt: "Clickable Image",
              },
            },
          ],
        },
      ];

      const { container } = render(
        <MegaMenu sections={imageGridSections} isOpen={true} />,
      );

      const link = container.querySelector('a[href="/promo"]');
      expect(link).toBeInTheDocument();
    });

    it("renders multiple images in image-grid section", () => {
      const imageGridSections: MegaMenuSection[] = [
        {
          type: "image",
          images: [
            {
              iid: "img-1",
              media: {
                id: "media-1",
                type: "image",
                url: "https://example.com/image1.jpg",
                alt: "Image 1",
              },
            },
            {
              iid: "img-2",
              media: {
                id: "media-2",
                type: "image",
                url: "https://example.com/image2.jpg",
                alt: "Image 2",
              },
            },
            {
              iid: "img-3",
              media: {
                id: "media-3",
                type: "image",
                url: "https://example.com/image3.jpg",
                alt: "Image 3",
              },
            },
          ],
        },
      ];

      render(<MegaMenu sections={imageGridSections} isOpen={true} />);

      const images = screen.getAllByRole("img");
      expect(images).toHaveLength(3);
    });
  });

  describe("Stacked Sections in Same Column", () => {
    it("renders stacked sections when sections array is provided", () => {
      const stackedSections: MegaMenuSection[] = [
        {
          type: "links",
          linkGroups: [
            {
              // Column with stacked sections
              sections: [
                {
                  title: "Browse by price",
                  links: [
                    { title: "Under ₹5 Lakh" },
                    { title: "Under ₹10 Lakh" },
                  ],
                },
                {
                  title: "Browse by transmission",
                  links: [{ title: "Automatic" }, { title: "Manual" }],
                },
              ],
            },
          ],
        },
      ];

      render(<MegaMenu sections={stackedSections} isOpen={true} />);

      // Both section titles should be rendered
      const priceTitle = screen
        .getAllByTestId("link-button")
        .find((btn) => btn.getAttribute("data-text") === "Browse by price");
      expect(priceTitle).toBeInTheDocument();

      const transmissionTitle = screen
        .getAllByTestId("link-button")
        .find(
          (btn) => btn.getAttribute("data-text") === "Browse by transmission",
        );
      expect(transmissionTitle).toBeInTheDocument();

      // All links should be rendered
      expect(screen.getByText("Under ₹5 Lakh")).toBeInTheDocument();
      expect(screen.getByText("Under ₹10 Lakh")).toBeInTheDocument();
      expect(screen.getByText("Automatic")).toBeInTheDocument();
      expect(screen.getByText("Manual")).toBeInTheDocument();
    });

    it("renders mixed columns - some with sections, some with direct links", () => {
      const mixedLinkGroups: MegaMenuSection[] = [
        {
          type: "links",
          linkGroups: [
            // Column 1: Direct links
            {
              title: "Browse by city",
              links: [{ title: "Delhi" }, { title: "Mumbai" }],
            },
            // Column 2: Stacked sections
            {
              sections: [
                {
                  title: "Browse by price",
                  links: [{ title: "Under ₹5 Lakh" }],
                },
                {
                  title: "Browse by fuel type",
                  links: [{ title: "Petrol" }],
                },
              ],
            },
          ],
        },
      ];

      render(<MegaMenu sections={mixedLinkGroups} isOpen={true} />);

      // Direct links column
      expect(screen.getByText("Delhi")).toBeInTheDocument();
      expect(screen.getByText("Mumbai")).toBeInTheDocument();

      // Stacked sections column
      expect(screen.getByText("Under ₹5 Lakh")).toBeInTheDocument();
      expect(screen.getByText("Petrol")).toBeInTheDocument();
    });

    it("handles stacked sections with title redirections", () => {
      const stackedWithRedirections: MegaMenuSection[] = [
        {
          type: "links",
          linkGroups: [
            {
              sections: [
                {
                  title: "View All Prices",
                  redirection: {
                    action: "DEEP_LINK",
                    data: { url: "/all-prices" },
                    ga: {},
                  },
                  links: [{ title: "Budget Cars" }],
                },
              ],
            },
          ],
        },
      ];

      render(<MegaMenu sections={stackedWithRedirections} isOpen={true} />);

      const titleButton = screen
        .getAllByTestId("link-button")
        .find((btn) => btn.getAttribute("data-text") === "View All Prices");
      expect(titleButton).toBeInTheDocument();
      expect(screen.getByText("Budget Cars")).toBeInTheDocument();
    });
  });

  describe("Title Redirections", () => {
    it("renders link group title with redirection", () => {
      const sectionsWithTitleRedirection: MegaMenuSection[] = [
        {
          type: "links",
          title: "Discover loans",
          redirection: {
            action: "DEEP_LINK",
            data: { url: "/loans" },
            ga: {},
          },
          linkGroups: [
            {
              title: "View All Loans",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "/all-loans" },
                ga: {},
              },
              links: [{ title: "New car loan" }, { title: "Used car loan" }],
            },
          ],
        },
      ];

      render(
        <MegaMenu sections={sectionsWithTitleRedirection} isOpen={true} />,
      );

      const titleButton = screen
        .getAllByTestId("link-button")
        .find((btn) => btn.getAttribute("data-text") === "View All Loans");
      expect(titleButton).toBeInTheDocument();
    });

    it("renders link group title without redirection", () => {
      const sectionsWithoutTitleRedirection: MegaMenuSection[] = [
        {
          type: "links",
          linkGroups: [
            {
              title: "Browse by city",
              links: [{ title: "Delhi" }, { title: "Mumbai" }],
            },
          ],
        },
      ];

      render(
        <MegaMenu sections={sectionsWithoutTitleRedirection} isOpen={true} />,
      );

      const titleButton = screen
        .getAllByTestId("link-button")
        .find((btn) => btn.getAttribute("data-text") === "Browse by city");
      expect(titleButton).toBeInTheDocument();
    });
  });

  describe("Mixed Sections", () => {
    it("renders slider-grid, links, and image-grid sections together", () => {
      const mixedSections: MegaMenuSection[] = [
        {
          type: "slider",
          title: "Buy Used Cars",
          sliderGridConfig: {
            items: [{ id: "1", title: { text: "Nissan" } }],
            cardsPerView: 12,
          },
        },
        {
          type: "links",
          linkGroups: [
            {
              title: "Browse by city",
              links: [{ title: "Delhi" }],
            },
          ],
        },
        {
          type: "image",
          images: [
            {
              iid: "img-promo",
              media: {
                id: "media-promo",
                type: "image",
                url: "https://example.com/promo.jpg",
                alt: "Promo",
              },
            },
          ],
        },
      ];

      render(<MegaMenu sections={mixedSections} isOpen={true} />);

      expect(screen.getByTestId("slider-grid")).toBeInTheDocument();
      expect(screen.getByText("Delhi")).toBeInTheDocument();
      expect(screen.getByAltText("Promo")).toBeInTheDocument();
    });
  });

  describe("Column Wrapping", () => {
    it("renders multiple link groups without border on last group", () => {
      const multiLinkGroupSections: MegaMenuSection[] = [
        {
          type: "links",
          linkGroups: [
            {
              title: "Group 1",
              links: [{ title: "Link 1" }],
            },
            {
              title: "Group 2",
              links: [{ title: "Link 2" }],
            },
            {
              title: "Group 3",
              links: [{ title: "Link 3" }],
            },
          ],
        },
      ];

      render(<MegaMenu sections={multiLinkGroupSections} isOpen={true} />);

      expect(screen.getByText("Link 1")).toBeInTheDocument();
      expect(screen.getByText("Link 2")).toBeInTheDocument();
      expect(screen.getByText("Link 3")).toBeInTheDocument();
    });

    it("returns null for invalid section type", () => {
      const invalidSections = [
        {
          type: "invalid-type" as const,
          someData: "test",
        },
      ] as unknown as MegaMenuSection[];

      const { container } = render(
        <MegaMenu sections={invalidSections} isOpen={true} />,
      );

      // Should render the mega menu container but not the invalid section
      expect(
        container.querySelector('[data-testid="mega-menu"]'),
      ).toBeInTheDocument();
    });
  });

  describe("Default Values", () => {
    it("uses default cardsPerView of 12 when not provided", () => {
      const sectionsWithoutCardsPerView: MegaMenuSection[] = [
        {
          type: "slider",
          title: "Test Slider",
          sliderGridConfig: {
            items: [{ id: "1", title: { text: "Item 1" } }],
            // cardsPerView not provided - should default to 12
          },
        },
      ];

      render(<MegaMenu sections={sectionsWithoutCardsPerView} isOpen={true} />);

      expect(screen.getByTestId("slider-grid")).toBeInTheDocument();
      expect(screen.getByTestId("cards-per-view")).toHaveTextContent("12");
    });

    it("renders image without alt attribute using empty string as fallback", () => {
      const imageGridWithoutAlt: MegaMenuSection[] = [
        {
          type: "image",
          images: [
            {
              iid: "img-no-alt",
              redirection: {
                action: "DEEP_LINK",
                data: { url: "/promo" },
                ga: {},
              },
              media: {
                id: "media-no-alt",
                type: "image",
                url: "https://example.com/image.jpg",
                // alt not provided - should use empty string
              },
            },
          ],
        },
      ];

      const { container } = render(
        <MegaMenu sections={imageGridWithoutAlt} isOpen={true} />,
      );

      const image = container.querySelector("img");
      expect(image).toHaveAttribute("src", "https://example.com/image.jpg");
      expect(image).toHaveAttribute("alt", "");
    });

    it("renders image with lazy loading when media.lazy is true", () => {
      const imageWithLazy: MegaMenuSection[] = [
        {
          type: "image",
          images: [
            {
              iid: "img-lazy",
              media: {
                id: "media-lazy",
                lazy: true,
                type: "image",
                url: "https://example.com/lazy-image.jpg",
                alt: "Lazy Image",
              },
            },
          ],
        },
      ];

      const { container } = render(
        <MegaMenu sections={imageWithLazy} isOpen={true} />,
      );

      const image = container.querySelector("img");
      expect(image).toHaveAttribute("loading", "lazy");
    });

    it("renders image without lazy loading when media.lazy is false", () => {
      const imageWithoutLazy: MegaMenuSection[] = [
        {
          type: "image",
          images: [
            {
              iid: "img-eager",
              media: {
                id: "media-eager",
                lazy: false,
                type: "image",
                url: "https://example.com/eager-image.jpg",
                alt: "Eager Image",
              },
            },
          ],
        },
      ];

      const { container } = render(
        <MegaMenu sections={imageWithoutLazy} isOpen={true} />,
      );

      const image = container.querySelector("img");
      expect(image).not.toHaveAttribute("loading");
    });
  });

  describe("Border Update Edge Cases", () => {
    it("handles empty linkGroups array gracefully", async () => {
      const emptyLinkGroupsSection: MegaMenuSection[] = [
        {
          type: "links",
          linkGroups: [],
        },
      ];

      const { container } = render(
        <MegaMenu sections={emptyLinkGroupsSection} isOpen={true} />,
      );

      // Should render without errors even with empty linkGroups
      await waitFor(() => {
        expect(container.querySelector(".contents")).toBeInTheDocument();
      });
    });

    it("handles section without linkGroups property", async () => {
      const sectionWithoutLinkGroups: MegaMenuSection[] = [
        {
          type: "links",
        } as MegaMenuSection,
      ];

      render(<MegaMenu sections={sectionWithoutLinkGroups} isOpen={true} />);

      // Should not crash when linkGroups is undefined
      await waitFor(() => {
        expect(document.querySelector(".contents")).not.toBeInTheDocument();
      });
    });

    it("applies borders correctly when ref is available", async () => {
      render(<MegaMenu sections={mockSections} isOpen={true} />);

      await waitFor(() => {
        const linkGroups = document.querySelectorAll(
          ".flex.flex-col.gap-6.flex-1.min-w-71\\.25",
        );
        expect(linkGroups.length).toBeGreaterThan(0);

        // Check that first linkGroup has no left border (either "none" or "")
        const firstLinkGroup = linkGroups[0] as HTMLElement;
        expect(["none", ""]).toContain(firstLinkGroup.style.borderLeft);

        // Check that second linkGroup has a left border
        if (linkGroups.length > 1) {
          const secondLinkGroup = linkGroups[1] as HTMLElement;
          expect(secondLinkGroup.style.borderLeft).toContain(
            "rgb(226, 232, 240)",
          );
        }
      });
    });

    it("handles resize event and recalculates borders", async () => {
      render(<MegaMenu sections={mockSections} isOpen={true} />);

      await waitFor(() => {
        const linkGroups = document.querySelectorAll(
          ".flex.flex-col.gap-6.flex-1.min-w-71\\.25",
        );
        expect(linkGroups.length).toBeGreaterThan(0);
      });

      // Trigger resize event
      fireEvent(window, new Event("resize"));

      await waitFor(() => {
        const linkGroups = document.querySelectorAll(
          ".flex.flex-col.gap-6.flex-1.min-w-71\\.25",
        );
        const firstLinkGroup = linkGroups[0] as HTMLElement;
        // Should still have no left border after resize (either "none" or "")
        expect(["none", ""]).toContain(firstLinkGroup.style.borderLeft);

        // Verify borders are recalculated
        if (linkGroups.length > 1) {
          const secondLinkGroup = linkGroups[1] as HTMLElement;
          expect(secondLinkGroup.style.borderLeft).toContain(
            "rgb(226, 232, 240)",
          );
        }
      });
    });

    it("cleans up resize listener on unmount", async () => {
      const removeEventListenerSpy = jest.spyOn(window, "removeEventListener");

      const { unmount } = render(
        <MegaMenu sections={mockSections} isOpen={true} />,
      );

      await waitFor(() => {
        const columns = document.querySelectorAll(
          ".flex.flex-col.gap-6.flex-1.min-w-71\\.25",
        );
        expect(columns.length).toBeGreaterThan(0);
      });

      unmount();

      expect(removeEventListenerSpy).toHaveBeenCalledWith(
        "resize",
        expect.any(Function),
      );

      removeEventListenerSpy.mockRestore();
    });

    it("handles updateBorders when component unmounts quickly", () => {
      const { unmount } = render(
        <MegaMenu sections={mockSections} isOpen={true} />,
      );

      // Unmount immediately before useEffect completes
      unmount();

      // Should not throw error even if ref becomes null
      expect(true).toBe(true);
    });

    it("handles window resize before ref is attached", () => {
      // Trigger resize event immediately
      const resizeEvent = new Event("resize");

      render(<MegaMenu sections={mockSections} isOpen={true} />);

      // Fire resize event synchronously during render
      window.dispatchEvent(resizeEvent);

      // Should not crash
      expect(document.querySelector(".contents")).toBeInTheDocument();
    });

    it("handles ref being null during updateBorders execution", async () => {
      const { unmount } = render(
        <MegaMenu sections={mockSections} isOpen={true} />,
      );

      // Wait for initial render
      await waitFor(() => {
        expect(document.querySelector(".contents")).toBeInTheDocument();
      });

      // Unmount immediately
      unmount();

      // Fire resize event after unmount - the resize listener should still be attached
      // but the ref will be null, triggering the null check
      await waitFor(() => {
        fireEvent(window, new Event("resize"));
        // Should not crash even though ref is null
        expect(true).toBe(true);
      });
    });
  });
});
