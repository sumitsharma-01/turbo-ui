import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import MenuTree, { MenuTreeListItem } from "./index";
import type {
  MenuTreeProps,
  MenuTreeL2Section,
  MenuTreeListItemConfig,
} from "./index";

/* ─── Test Data ─── */

const defaultHeader: MenuTreeProps["header"] = {
  iconName: "car-front-view",
  heading: "Buy Car",
  subheading: "Explore cars",
};

const listSections: MenuTreeL2Section[] = [
  {
    id: "section-1",
    label: "Popular Cars",
    expanded: true,
    contentType: "list",
    listItems: [
      { id: "item-1", label: "Maruti Suzuki" },
      { id: "item-2", label: "Hyundai" },
      { id: "item-3", label: "Tata" },
    ],
  },
];

const multiSections: MenuTreeL2Section[] = [
  {
    id: "section-1",
    label: "Buy Car",
    expanded: true,
    contentType: "list",
    listItems: [
      { id: "buy-1", label: "Maruti Suzuki Cars" },
      { id: "buy-2", label: "Hyundai Cars" },
    ],
  },
  {
    id: "section-2",
    label: "Sell Car",
    expanded: true,
    contentType: "list",
    listItems: [
      { id: "sell-1", label: "Sell Your Car" },
      { id: "sell-2", label: "Car Valuation" },
    ],
  },
];

const gridSections: MenuTreeL2Section[] = [
  {
    id: "brands",
    label: "Popular Brands",
    expanded: true,
    contentType: "grid",
    gridItems: [
      {
        id: "tata",
        label: "Tata",
        media: { url: "https://example.com/tata.png", alt: "Tata" },
      },
      {
        id: "suzuki",
        label: "Maruti Suzuki",
        media: {
          url: "https://example.com/suzuki.png",
          alt: "Maruti Suzuki",
        },
      },
      {
        id: "kia",
        label: "KIA",
        media: { url: "https://example.com/kia.png", alt: "KIA" },
      },
    ],
  },
];

const sampleListItem: MenuTreeListItemConfig = {
  id: "nav-1",
  iconName: "car-front-view",
  heading: "Heading",
  subheading: "Subheading",
  badge: "Badge",
};

/* ─── Tests ─── */

describe("MenuTree", () => {
  describe("Rendering", () => {
    it("renders with minimal props", () => {
      render(<MenuTree header={{ heading: "Test" }} />);
      expect(screen.getByTestId("menu-tree")).toBeInTheDocument();
      expect(screen.getByText("Test")).toBeInTheDocument();
    });

    it("renders header with heading and subheading", () => {
      render(<MenuTree header={defaultHeader} />);
      expect(screen.getByText("Buy Car")).toBeInTheDocument();
      expect(screen.getByText("Explore cars")).toBeInTheDocument();
    });

    it("renders header without subheading when not provided", () => {
      render(<MenuTree header={{ heading: "Only Heading" }} />);
      expect(screen.getByText("Only Heading")).toBeInTheDocument();
    });

    it("renders collapsed by default", () => {
      render(<MenuTree header={defaultHeader} sections={listSections} />);
      expect(screen.getByTestId("menu-tree")).toHaveAttribute(
        "data-expanded",
        "false",
      );
      expect(screen.queryByTestId("menu-tree-content")).not.toBeInTheDocument();
    });

    it("renders expanded when expanded prop is true", () => {
      render(
        <MenuTree
          header={defaultHeader}
          sections={listSections}
          expanded={true}
        />,
      );
      expect(screen.getByTestId("menu-tree")).toHaveAttribute(
        "data-expanded",
        "true",
      );
      expect(screen.getByTestId("menu-tree-content")).toBeInTheDocument();
    });

    it("renders L2 heading with correct label", () => {
      render(
        <MenuTree
          header={defaultHeader}
          sections={listSections}
          expanded={true}
        />,
      );
      expect(screen.getByText("Popular Cars")).toBeInTheDocument();
    });

    it("renders L3 list items", () => {
      render(
        <MenuTree
          header={defaultHeader}
          sections={listSections}
          expanded={true}
        />,
      );
      expect(screen.getByText("Maruti Suzuki")).toBeInTheDocument();
      expect(screen.getByText("Hyundai")).toBeInTheDocument();
      expect(screen.getByText("Tata")).toBeInTheDocument();
    });

    it("renders a single divider at the bottom when showDivider is true", () => {
      render(
        <MenuTree
          header={defaultHeader}
          sections={multiSections}
          expanded={true}
          showDivider={true}
        />,
      );
      const dividers = screen.getAllByTestId("menu-tree-divider");
      expect(dividers).toHaveLength(1);
      const menuTree = screen.getByTestId("menu-tree");
      expect(dividers[0].parentElement).toBe(menuTree);
    });

    it("renders divider even when collapsed", () => {
      render(
        <MenuTree
          header={defaultHeader}
          sections={multiSections}
          showDivider={true}
        />,
      );
      expect(screen.queryByTestId("menu-tree-content")).not.toBeInTheDocument();
      expect(screen.getByTestId("menu-tree-divider")).toBeInTheDocument();
    });

    it("renders divider by default (showDivider defaults to true)", () => {
      render(<MenuTree header={defaultHeader} sections={listSections} />);
      expect(screen.getByTestId("menu-tree-divider")).toBeInTheDocument();
    });

    it("does not render divider when showDivider is false", () => {
      render(
        <MenuTree
          header={defaultHeader}
          sections={multiSections}
          expanded={true}
          showDivider={false}
        />,
      );
      expect(screen.queryByTestId("menu-tree-divider")).not.toBeInTheDocument();
    });

    it("renders divider with right-aligned indentation", () => {
      render(
        <MenuTree
          header={defaultHeader}
          sections={listSections}
          showDivider={true}
        />,
      );
      const divider = screen.getByTestId("menu-tree-divider");
      expect(divider).toHaveClass("self-end");
      expect(divider).not.toHaveClass("w-full");
    });

    it("renders grid items with images", () => {
      render(
        <MenuTree
          header={defaultHeader}
          sections={gridSections}
          expanded={true}
        />,
      );
      expect(screen.getByText("Tata")).toBeInTheDocument();
      expect(screen.getByText("Maruti Suzuki")).toBeInTheDocument();
      expect(screen.getByText("KIA")).toBeInTheDocument();
      const images = screen.getAllByRole("img");
      expect(images.length).toBe(3);
    });

    it("renders grid items with custom ImageLoader", () => {
      const CustomLoader: React.FC<
        React.ImgHTMLAttributes<HTMLImageElement> & {
          src: string;
          alt: string;
        }
      > = (props) => <img {...props} data-testid="custom-img" />;

      render(
        <MenuTree
          header={defaultHeader}
          sections={gridSections}
          expanded={true}
          ImageLoader={CustomLoader}
        />,
      );
      expect(screen.getAllByTestId("custom-img").length).toBe(3);
    });
  });

  describe("Interactions", () => {
    it("toggles expanded state when header is clicked", () => {
      const onToggle = jest.fn();
      render(
        <MenuTree
          header={defaultHeader}
          sections={listSections}
          onToggle={onToggle}
        />,
      );

      // Click to expand
      fireEvent.click(screen.getByTestId("menu-tree-header"));
      expect(onToggle).toHaveBeenCalledWith(true);
    });

    it("toggles L2 section when L2 heading is clicked", () => {
      const onSectionToggle = jest.fn();
      render(
        <MenuTree
          header={defaultHeader}
          sections={listSections}
          expanded={true}
          onSectionToggle={onSectionToggle}
        />,
      );

      // L3 items should be visible initially
      expect(screen.getByText("Maruti Suzuki")).toBeInTheDocument();

      // Click L2 heading to collapse
      fireEvent.click(screen.getByTestId("menu-tree-l2-heading"));
      expect(onSectionToggle).toHaveBeenCalledWith("section-1", false);
    });

    it("calls onClick on L3 list item when clicked", () => {
      const onClick = jest.fn();
      const sections: MenuTreeL2Section[] = [
        {
          id: "s1",
          label: "Section",
          expanded: true,
          contentType: "list",
          listItems: [{ id: "item-1", label: "Clickable Item", onClick }],
        },
      ];

      render(
        <MenuTree header={defaultHeader} sections={sections} expanded={true} />,
      );

      fireEvent.click(screen.getByText("Clickable Item"));
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("calls onClick on grid item when clicked", () => {
      const onClick = jest.fn();
      const sections: MenuTreeL2Section[] = [
        {
          id: "s1",
          label: "Brands",
          expanded: true,
          contentType: "grid",
          gridItems: [
            {
              id: "brand-1",
              label: "Tata",
              onClick,
              media: { url: "https://example.com/tata.png", alt: "Tata" },
            },
          ],
        },
      ];

      render(
        <MenuTree header={defaultHeader} sections={sections} expanded={true} />,
      );

      fireEvent.click(screen.getByText("Tata"));
      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("Edge cases", () => {
    it("renders without sections", () => {
      render(<MenuTree header={defaultHeader} expanded={true} />);
      expect(screen.getByTestId("menu-tree")).toBeInTheDocument();
      expect(screen.queryByTestId("menu-tree-content")).not.toBeInTheDocument();
    });

    it("renders section with empty list items", () => {
      const sections: MenuTreeL2Section[] = [
        {
          id: "empty",
          label: "Empty Section",
          expanded: true,
          contentType: "list",
          listItems: [],
        },
      ];
      render(
        <MenuTree header={defaultHeader} sections={sections} expanded={true} />,
      );
      expect(screen.getByText("Empty Section")).toBeInTheDocument();
    });

    it("renders header with icon URL instead of icon name", () => {
      render(
        <MenuTree
          header={{
            heading: "Custom Icon",
            iconUrl: "https://example.com/icon.png",
          }}
        />,
      );
      const header = screen.getByTestId("menu-tree-header");
      const img = header.querySelector("img");
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute("src", "https://example.com/icon.png");
    });

    it("renders header icon URL with custom ImageLoader", () => {
      const CustomLoader: React.FC<
        React.ImgHTMLAttributes<HTMLImageElement> & {
          src: string;
          alt: string;
        }
      > = (props) => <img {...props} data-testid="custom-header-img" />;

      render(
        <MenuTree
          header={{
            heading: "Custom Loader Icon",
            iconUrl: "https://example.com/icon.png",
          }}
          ImageLoader={CustomLoader}
        />,
      );
      const img = screen.getByTestId("custom-header-img");
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute("src", "https://example.com/icon.png");
    });

    it("renders header icon without circle container", () => {
      render(
        <MenuTree
          header={{
            iconName: "car-front-view",
            heading: "Bare Icon",
          }}
        />,
      );
      const header = screen.getByTestId("menu-tree-header");
      const icon = header.querySelector("i.car-front-view");
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveAttribute("aria-hidden", "true");
      expect(header.querySelector(".rounded-full")).toBeNull();
    });

    it("renders header icon URL without circle container", () => {
      render(
        <MenuTree
          header={{
            heading: "URL Icon",
            iconUrl: "https://example.com/icon.png",
          }}
        />,
      );
      const header = screen.getByTestId("menu-tree-header");
      const img = header.querySelector("img");
      expect(img).toBeInTheDocument();
      expect(img?.parentElement).toBe(header);
      expect(header.querySelector(".rounded-full")).toBeNull();
    });

    it("handles grid with fewer items than columns", () => {
      const sections: MenuTreeL2Section[] = [
        {
          id: "partial",
          label: "Partial Grid",
          expanded: true,
          contentType: "grid",
          gridColumns: 3,
          gridItems: [
            {
              id: "only-one",
              label: "Only One",
              media: { url: "https://example.com/one.png", alt: "One" },
            },
          ],
        },
      ];
      render(
        <MenuTree header={defaultHeader} sections={sections} expanded={true} />,
      );
      expect(screen.getByText("Only One")).toBeInTheDocument();
    });

    it("falls back to fallbackUrl on img error for grid items", () => {
      const sections: MenuTreeL2Section[] = [
        {
          id: "fb",
          label: "Fallback",
          expanded: true,
          contentType: "grid",
          gridItems: [
            {
              id: "fb-1",
              label: "FBItem",
              media: {
                url: "https://example.com/broken.png",
                alt: "Broken",
                fallbackUrl: "https://example.com/fallback.png",
              },
            },
          ],
        },
      ];
      render(
        <MenuTree header={defaultHeader} sections={sections} expanded={true} />,
      );
      const img = screen.getByRole("img");
      fireEvent.error(img);
      expect(img).toHaveAttribute("src", "https://example.com/fallback.png");
    });

    it("does not change src on img error when no fallbackUrl", () => {
      const sections: MenuTreeL2Section[] = [
        {
          id: "nofb",
          label: "NoFallback",
          expanded: true,
          contentType: "grid",
          gridItems: [
            {
              id: "nofb-1",
              label: "NoFBItem",
              media: { url: "https://example.com/broken.png", alt: "Broken" },
            },
          ],
        },
      ];
      render(
        <MenuTree header={defaultHeader} sections={sections} expanded={true} />,
      );
      const img = screen.getByRole("img");
      fireEvent.error(img);
      expect(img).toHaveAttribute("src", "https://example.com/broken.png");
    });

    it("falls back to fallbackUrl on error with custom ImageLoader", () => {
      const CustomLoader: React.FC<
        React.ImgHTMLAttributes<HTMLImageElement> & {
          src: string;
          alt: string;
        }
      > = (props) => <img {...props} data-testid="custom-grid-img" />;

      const sections: MenuTreeL2Section[] = [
        {
          id: "fb-loader",
          label: "FBLoader",
          expanded: true,
          contentType: "grid",
          gridItems: [
            {
              id: "fb-loader-1",
              label: "FBLoaderItem",
              media: {
                url: "https://example.com/broken.png",
                alt: "Broken",
                fallbackUrl: "https://example.com/fallback.png",
              },
            },
          ],
        },
      ];
      render(
        <MenuTree
          header={defaultHeader}
          sections={sections}
          expanded={true}
          ImageLoader={CustomLoader}
        />,
      );
      const img = screen.getByTestId("custom-grid-img");
      fireEvent.error(img);
      expect(img).toHaveAttribute("src", "https://example.com/fallback.png");
    });

    it("renders grid item without media", () => {
      const sections: MenuTreeL2Section[] = [
        {
          id: "no-media",
          label: "NoMedia",
          expanded: true,
          contentType: "grid",
          gridItems: [{ id: "nm-1", label: "NoMediaItem" }],
        },
      ];
      render(
        <MenuTree header={defaultHeader} sections={sections} expanded={true} />,
      );
      expect(screen.getByText("NoMediaItem")).toBeInTheDocument();
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });

    it("renders section with no listItems and no gridItems as null", () => {
      const sections: MenuTreeL2Section[] = [
        {
          id: "no-content",
          label: "No Content",
          expanded: true,
          contentType: "list",
        },
      ];
      render(
        <MenuTree header={defaultHeader} sections={sections} expanded={true} />,
      );
      expect(screen.getByText("No Content")).toBeInTheDocument();
      expect(screen.queryByTestId("menu-tree-l3-list")).not.toBeInTheDocument();
      expect(screen.queryByTestId("menu-tree-l3-grid")).not.toBeInTheDocument();
    });

    it("does not change src on ImageLoader error when no fallbackUrl", () => {
      const CustomLoader: React.FC<
        React.ImgHTMLAttributes<HTMLImageElement> & {
          src: string;
          alt: string;
        }
      > = (props) => <img {...props} data-testid="custom-no-fb" />;

      const sections: MenuTreeL2Section[] = [
        {
          id: "loader-nofb",
          label: "LoaderNoFB",
          expanded: true,
          contentType: "grid",
          gridItems: [
            {
              id: "lnfb-1",
              label: "NoFBLoader",
              media: { url: "https://example.com/broken.png", alt: "Broken" },
            },
          ],
        },
      ];
      render(
        <MenuTree
          header={defaultHeader}
          sections={sections}
          expanded={true}
          ImageLoader={CustomLoader}
        />,
      );
      const img = screen.getByTestId("custom-no-fb");
      fireEvent.error(img);
      expect(img).toHaveAttribute("src", "https://example.com/broken.png");
    });

    it("uses fallback label as alt when media.alt is not provided", () => {
      const sections: MenuTreeL2Section[] = [
        {
          id: "no-alt",
          label: "NoAlt",
          expanded: true,
          contentType: "grid",
          gridItems: [
            {
              id: "na-1",
              label: "FallbackAlt",
              media: { url: "https://example.com/img.png" },
            },
          ],
        },
      ];
      render(
        <MenuTree header={defaultHeader} sections={sections} expanded={true} />,
      );
      const img = screen.getByRole("img");
      expect(img).toHaveAttribute("alt", "FallbackAlt");
    });

    it("renders header without subheading when not provided", () => {
      render(<MenuTree header={{ heading: "No Sub" }} expanded={true} />);
      expect(screen.getByText("No Sub")).toBeInTheDocument();
    });

    it("uses fallback label as alt in ImageLoader when media.alt is not provided", () => {
      const CustomLoader: React.FC<
        React.ImgHTMLAttributes<HTMLImageElement> & {
          src: string;
          alt: string;
        }
      > = (props) => <img {...props} data-testid="alt-fallback-img" />;

      const sections: MenuTreeL2Section[] = [
        {
          id: "alt-fb",
          label: "AltFB",
          expanded: true,
          contentType: "grid",
          gridItems: [
            {
              id: "afb-1",
              label: "LabelAsAlt",
              media: { url: "https://example.com/img.png" },
            },
          ],
        },
      ];
      render(
        <MenuTree
          header={defaultHeader}
          sections={sections}
          expanded={true}
          ImageLoader={CustomLoader}
        />,
      );
      expect(screen.getByTestId("alt-fallback-img")).toHaveAttribute(
        "alt",
        "LabelAsAlt",
      );
    });

    it("renders header without icon when neither iconName nor iconUrl provided", () => {
      render(<MenuTree header={{ heading: "No Icon" }} />);
      expect(screen.getByText("No Icon")).toBeInTheDocument();
    });

    it("defaults new dynamically added sections to collapsed", () => {
      const initialSections: MenuTreeL2Section[] = [
        {
          id: "s1",
          label: "Section 1",
          expanded: true,
          contentType: "list",
          listItems: [{ id: "i1", label: "Item 1" }],
        },
      ];
      const { rerender } = render(
        <MenuTree
          header={defaultHeader}
          sections={initialSections}
          expanded={true}
        />,
      );
      expect(screen.getByText("Item 1")).toBeInTheDocument();

      const updatedSections: MenuTreeL2Section[] = [
        ...initialSections,
        {
          id: "s2",
          label: "Section 2",
          contentType: "list",
          listItems: [{ id: "i2", label: "Item 2" }],
        },
      ];
      rerender(
        <MenuTree
          header={defaultHeader}
          sections={updatedSections}
          expanded={true}
        />,
      );
      // New section defaults to collapsed
      expect(screen.queryByText("Item 2")).not.toBeInTheDocument();
    });

    it("renders section with showHeading false (no L2 heading, always expanded, non-indented list)", () => {
      const sections: MenuTreeL2Section[] = [
        {
          id: "headless",
          label: "Hidden Heading",
          showHeading: false,
          contentType: "list",
          listItems: [
            { id: "h1", label: "Direct Item 1" },
            { id: "h2", label: "Direct Item 2" },
          ],
        },
      ];
      render(
        <MenuTree header={defaultHeader} sections={sections} expanded={true} />,
      );
      expect(screen.queryByText("Hidden Heading")).not.toBeInTheDocument();
      expect(screen.getByText("Direct Item 1")).toBeInTheDocument();
      expect(screen.getByText("Direct Item 2")).toBeInTheDocument();
    });

    it("initializes section expanded state from undefined (defaults to false via ??)", () => {
      const sections: MenuTreeL2Section[] = [
        {
          id: "no-expanded-prop",
          label: "Unset Expanded",
          contentType: "list",
          listItems: [{ id: "u1", label: "Hidden Item" }],
        },
      ];
      render(
        <MenuTree header={defaultHeader} sections={sections} expanded={true} />,
      );
      expect(screen.getByText("Unset Expanded")).toBeInTheDocument();
      expect(screen.queryByText("Hidden Item")).not.toBeInTheDocument();
    });

    it("renders list item without redirect arrow when showRedirectArrow is false", () => {
      const sections: MenuTreeL2Section[] = [
        {
          id: "s1",
          label: "Section",
          expanded: true,
          contentType: "list",
          listItems: [
            { id: "item-1", label: "No Arrow", showRedirectArrow: false },
          ],
        },
      ];
      render(
        <MenuTree header={defaultHeader} sections={sections} expanded={true} />,
      );
      expect(screen.getByText("No Arrow")).toBeInTheDocument();
      // The redirect arrow icon should not be rendered
      const l3Item = screen.getByTestId("menu-tree-l3-item");
      expect(l3Item.querySelector(".arrow-up-right-outline")).toBeNull();
    });
  });
});

describe("MenuTreeListItem", () => {
  it("renders with all fields", () => {
    render(<MenuTreeListItem item={sampleListItem} />);
    expect(screen.getByText("Heading")).toBeInTheDocument();
    expect(screen.getByText("Subheading")).toBeInTheDocument();
    expect(screen.getByText("Badge")).toBeInTheDocument();
  });

  it("renders without badge when not provided", () => {
    render(
      <MenuTreeListItem
        item={{
          id: "no-badge",
          heading: "No Badge",
          subheading: "Sub",
        }}
      />,
    );
    expect(screen.getByText("No Badge")).toBeInTheDocument();
    expect(screen.getByText("Sub")).toBeInTheDocument();
  });

  it("renders without subheading when not provided", () => {
    render(
      <MenuTreeListItem
        item={{
          id: "no-sub",
          heading: "No Sub",
        }}
      />,
    );
    expect(screen.getByText("No Sub")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const onClick = jest.fn();
    render(<MenuTreeListItem item={{ ...sampleListItem, onClick }} />);
    fireEvent.click(screen.getByTestId("menu-tree-list-item"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders with icon URL without circle container", () => {
    render(
      <MenuTreeListItem
        item={{
          id: "icon-url",
          heading: "With URL",
          iconUrl: "https://example.com/icon.png",
        }}
      />,
    );
    const listItem = screen.getByTestId("menu-tree-list-item");
    const img = listItem.querySelector("img");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "https://example.com/icon.png");
    expect(listItem.querySelector(".rounded-full")).toBeNull();
  });

  it("renders with icon name without circle container", () => {
    render(<MenuTreeListItem item={sampleListItem} />);
    const listItem = screen.getByTestId("menu-tree-list-item");
    const icon = listItem.querySelector("i.car-front-view");
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveAttribute("aria-hidden", "true");
    expect(listItem.querySelector(".rounded-full")).toBeNull();
  });

  it("renders with custom ImageLoader", () => {
    const CustomLoader: React.FC<
      React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
      }
    > = (props) => <img {...props} data-testid="custom-loader" />;

    render(
      <MenuTreeListItem
        item={{
          id: "custom",
          heading: "Custom",
          iconUrl: "https://example.com/icon.png",
        }}
        ImageLoader={CustomLoader}
      />,
    );
    expect(screen.getByTestId("custom-loader")).toBeInTheDocument();
  });
});
