import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import BreadcrumbList from "./index";
import type { BreadcrumbItem } from "./index";

describe("BreadcrumbList", () => {
  const mockItems: BreadcrumbItem[] = [
    {
      id: "1",
      text: "Home",
      redirection: {
        action: "DEEP_LINK",
        data: {
          url: "https://www.cars24.com/",
          isSeo: false,
        },
        buTag: "bu_home",
      },
    },
    {
      id: "2",
      text: "Services",
      redirection: {
        action: "DEEP_LINK",
        data: {
          url: "https://www.cars24.com/services/",
          isSeo: false,
        },
      },
    },
    {
      id: "3",
      text: "Challan",
    },
  ];

  it("renders items correctly", () => {
    render(<BreadcrumbList items={mockItems} />);
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Services")).toBeInTheDocument();
    expect(screen.getByText("Challan")).toBeInTheDocument();
  });

  it("renders link for items with DEEP_LINK redirection", () => {
    render(<BreadcrumbList items={mockItems} />);
    const homeLink = screen.getByText("Home").closest("a");
    expect(homeLink).toBeInTheDocument();
    expect(homeLink).toHaveAttribute("href", "https://www.cars24.com/");
  });

  it("renders span for items without redirection", () => {
    render(<BreadcrumbList items={mockItems} />);
    const challanSpan = screen.getByText("Challan").closest("span");
    expect(challanSpan).toBeInTheDocument();
  });

  describe("selectedItemIndex behavior", () => {
    it("applies primary text color to selected item (default is index 0)", () => {
      render(<BreadcrumbList items={mockItems} />);
      const firstItem = screen.getByText("Home").closest("div");
      expect(firstItem).toHaveClass("text-slate-900");
    });

    it("applies secondary text color to non-selected items", () => {
      render(<BreadcrumbList items={mockItems} />);
      const secondItem = screen.getByText("Services").closest("div");
      expect(secondItem).toHaveClass("text-slate-500");
    });

    it("applies primary text color to custom selected item", () => {
      render(<BreadcrumbList items={mockItems} selectedItemIndex={1} />);
      const selectedItem = screen.getByText("Services").closest("div");
      expect(selectedItem).toHaveClass("text-slate-900");
    });

    it("applies primary text color to last item when selectedItemIndex is negative", () => {
      render(<BreadcrumbList items={mockItems} selectedItemIndex={-1} />);
      const lastItem = screen.getByText("Challan").closest("div");
      expect(lastItem).toHaveClass("text-slate-900");
    });

    it("does not render separator after last selected item", () => {
      const twoItems: BreadcrumbItem[] = [
        {
          id: "1",
          text: "Home",
          redirection: {
            action: "DEEP_LINK",
            data: {
              url: "https://www.cars24.com/",
            },
          },
        },
        {
          id: "2",
          text: "Challan",
        },
      ];
      const { container } = render(
        <BreadcrumbList items={twoItems} selectedItemIndex={1} />,
      );
      // Should have 1 separator between Home and Challan
      // Query for separator wrapper divs (not script tags which contain URLs with slashes)
      // Separator wrapper has classes: inline-flex flex-col items-center gap-2.5 px-3 py-0
      const breadcrumbContainer = container.querySelector(
        ".inline-flex.items-center.relative",
      );
      const separatorWrappers =
        breadcrumbContainer?.querySelectorAll("div.flex-col.px-3");
      expect(separatorWrappers?.length).toBe(1);
    });
  });

  describe("separator rendering", () => {
    it("renders separator for multiple items when last is selected", () => {
      const { container } = render(
        <BreadcrumbList items={mockItems} selectedItemIndex={2} />,
      );
      // Should have 2 separators for 3 items when last item is selected
      // Query for separator wrapper divs (not script tags which contain URLs with slashes)
      // Separator wrapper has classes: inline-flex flex-col items-center gap-2.5 px-3 py-0
      const breadcrumbContainer = container.querySelector(
        ".inline-flex.items-center.relative",
      );
      const separatorWrappers =
        breadcrumbContainer?.querySelectorAll("div.flex-col.px-3");
      expect(separatorWrappers?.length).toBe(2);
    });

    it("does not render separator for single item", () => {
      const singleItem: BreadcrumbItem[] = [
        {
          id: "1",
          text: "Home",
        },
      ];
      const { container } = render(<BreadcrumbList items={singleItem} />);
      expect(screen.getByText("Home")).toBeInTheDocument();
      // Query for separator wrapper divs (not script tags which contain URLs with slashes)
      // Separator wrapper has classes: inline-flex flex-col items-center gap-2.5 px-3 py-0
      const breadcrumbContainer = container.querySelector(
        ".inline-flex.items-center.relative",
      );
      const separatorWrappers =
        breadcrumbContainer?.querySelectorAll("div.flex-col.px-3");
      expect(separatorWrappers?.length).toBe(0);
    });
  });

  describe("JSON-LD Schema generation", () => {
    it("generates JSON-LD schema by default", () => {
      const { container } = render(<BreadcrumbList items={mockItems} />);
      const schemaScript = container.querySelector(
        'script[type="application/ld+json"]',
      );
      expect(schemaScript).toBeInTheDocument();
    });

    it("includes correct breadcrumb schema structure", () => {
      const { container } = render(<BreadcrumbList items={mockItems} />);
      const schemaScript = container.querySelector(
        'script[type="application/ld+json"]',
      );
      expect(schemaScript).toBeInTheDocument();

      const schemaContent = JSON.parse(schemaScript?.innerHTML || "{}");
      expect(schemaContent["@context"]).toBe("http://schema.org");
      expect(schemaContent["@type"]).toBe("BreadcrumbList");
      expect(schemaContent.itemListElement).toHaveLength(3);
    });

    it("generates correct item positions in schema", () => {
      const { container } = render(<BreadcrumbList items={mockItems} />);
      const schemaScript = container.querySelector(
        'script[type="application/ld+json"]',
      );
      const schemaContent = JSON.parse(schemaScript?.innerHTML || "{}");

      expect(schemaContent.itemListElement[0].position).toBe(1);
      expect(schemaContent.itemListElement[1].position).toBe(2);
      expect(schemaContent.itemListElement[2].position).toBe(3);
    });

    it("includes item names and URLs in schema", () => {
      const { container } = render(<BreadcrumbList items={mockItems} />);
      const schemaScript = container.querySelector(
        'script[type="application/ld+json"]',
      );
      const schemaContent = JSON.parse(schemaScript?.innerHTML || "{}");

      expect(schemaContent.itemListElement[0].item.name).toBe("Home");
      expect(schemaContent.itemListElement[0].item["@id"]).toBe(
        "https://www.cars24.com/",
      );
      expect(schemaContent.itemListElement[1].item.name).toBe("Services");
      expect(schemaContent.itemListElement[1].item["@id"]).toBe(
        "https://www.cars24.com/services/",
      );
    });

    it("removes @id from last item in schema", () => {
      const { container } = render(<BreadcrumbList items={mockItems} />);
      const schemaScript = container.querySelector(
        'script[type="application/ld+json"]',
      );
      const schemaContent = JSON.parse(schemaScript?.innerHTML || "{}");

      const lastItem = schemaContent.itemListElement[2];
      expect(lastItem.item.name).toBe("Challan");
      expect(lastItem.item["@id"]).toBeUndefined();
    });

    it("does not generate schema when addSchema is false", () => {
      const { container } = render(
        <BreadcrumbList items={mockItems} addSchema={false} />,
      );
      const schemaScript = container.querySelector(
        'script[type="application/ld+json"]',
      );
      expect(schemaScript).not.toBeInTheDocument();
    });
  });

  describe("click handlers", () => {
    it("calls onItemClick when item with redirection is clicked", () => {
      const onItemClick = jest.fn();
      render(<BreadcrumbList items={mockItems} onItemClick={onItemClick} />);

      const homeLink = screen.getByText("Home").closest("a");
      fireEvent.click(homeLink!);

      expect(onItemClick).toHaveBeenCalledTimes(1);
      expect(onItemClick).toHaveBeenCalledWith(
        expect.any(Object), // event
        mockItems[0],
        0,
      );
    });

    it("does not call onItemClick for items without redirection (span)", () => {
      const onItemClick = jest.fn();
      const itemsWithoutRedirection: BreadcrumbItem[] = [
        {
          id: "1",
          text: "Home",
        },
        {
          id: "2",
          text: "Challan",
        },
      ];

      render(
        <BreadcrumbList
          items={itemsWithoutRedirection}
          onItemClick={onItemClick}
        />,
      );

      const homeSpan = screen.getByText("Home").closest("span");
      if (homeSpan) {
        fireEvent.click(homeSpan);
        expect(onItemClick).not.toHaveBeenCalled();
      }
    });
  });

  describe("action types", () => {
    it("renders items with BOTTOM_SHEET action as span (no link)", () => {
      const itemsWithBottomSheet: BreadcrumbItem[] = [
        {
          id: "1",
          text: "Home",
          redirection: {
            action: "BOTTOM_SHEET",
            data: {
              url: "https://www.cars24.com/",
            },
          },
        },
      ];

      render(<BreadcrumbList items={itemsWithBottomSheet} />);
      const homeSpan = screen.getByText("Home").closest("span");
      expect(homeSpan).toBeInTheDocument();
      const homeLink = screen.queryByRole("link", { name: "Home" });
      expect(homeLink).not.toBeInTheDocument();
    });

    it("renders items with FULL_PAGE_MODAL action as span (no link)", () => {
      const itemsWithModal: BreadcrumbItem[] = [
        {
          id: "1",
          text: "Home",
          redirection: {
            action: "FULL_PAGE_MODAL",
            data: {
              url: "https://www.cars24.com/",
            },
          },
        },
      ];

      render(<BreadcrumbList items={itemsWithModal} />);
      const homeSpan = screen.getByText("Home").closest("span");
      expect(homeSpan).toBeInTheDocument();
      const homeLink = screen.queryByRole("link", { name: "Home" });
      expect(homeLink).not.toBeInTheDocument();
    });

    it("handles items with DEEP_LINK but no URL as span", () => {
      const itemsWithoutUrl: BreadcrumbItem[] = [
        {
          id: "1",
          text: "Home",
          redirection: {
            action: "DEEP_LINK",
            data: {
              isSeo: false,
            },
          },
        },
      ];

      render(<BreadcrumbList items={itemsWithoutUrl} />);
      const homeSpan = screen.getByText("Home").closest("span");
      expect(homeSpan).toBeInTheDocument();
    });
  });

  describe("edge cases", () => {
    it("handles empty items array", () => {
      const { container } = render(<BreadcrumbList items={[]} />);
      expect(container.firstChild).toBeNull();
    });

    it("returns null for null/undefined items", () => {
      const { container } = render(
        <BreadcrumbList items={undefined as unknown as BreadcrumbItem[]} />,
      );
      expect(container.firstChild).toBeNull();
    });

    it("uses item id as key when available", () => {
      const { container } = render(<BreadcrumbList items={mockItems} />);
      // This test ensures no React key warnings occur
      expect(container.querySelector('[class*="flex"]')).toBeInTheDocument();
    });

    it("falls back to index as key when id is missing or empty", () => {
      const itemsWithoutId: BreadcrumbItem[] = [
        {
          id: "",
          text: "Home",
        },
        {
          id: "",
          text: "Challan",
        },
      ];

      const { container } = render(<BreadcrumbList items={itemsWithoutId} />);
      expect(container.querySelector('[class*="flex"]')).toBeInTheDocument();
      expect(screen.getByText("Home")).toBeInTheDocument();
      expect(screen.getByText("Challan")).toBeInTheDocument();
    });

    it("handles selectedItemIndex beyond array bounds", () => {
      render(<BreadcrumbList items={mockItems} selectedItemIndex={10} />);
      // Should still render without crashing
      expect(screen.getByText("Home")).toBeInTheDocument();
      expect(screen.getByText("Services")).toBeInTheDocument();
      expect(screen.getByText("Challan")).toBeInTheDocument();
    });
  });

  describe("dark mode support", () => {
    it("applies white-alpha-60 to selected item in dark mode", () => {
      render(
        <BreadcrumbList
          items={mockItems}
          selectedItemIndex={0}
          configuration={{ theme: "dark" }}
        />,
      );
      const selectedItem = screen.getByText("Home").closest("div");
      expect(selectedItem).toHaveClass("text-white-alpha-60");
    });

    it("applies white color to non-selected items in dark mode", () => {
      render(
        <BreadcrumbList
          items={mockItems}
          selectedItemIndex={0}
          configuration={{ theme: "dark" }}
        />,
      );
      const nonSelectedItem = screen.getByText("Services").closest("div");
      expect(nonSelectedItem).toHaveClass("text-white");
    });

    it("applies white-alpha-40 to separator in dark mode", () => {
      const { container } = render(
        <BreadcrumbList
          items={mockItems}
          selectedItemIndex={2}
          configuration={{ theme: "dark" }}
        />,
      );
      const separator = container.querySelector(".text-white-alpha-40");
      expect(separator).toBeInTheDocument();
      expect(separator?.textContent).toBe("/");
    });

    it("applies slate-400 to separator in light mode", () => {
      const { container } = render(
        <BreadcrumbList
          items={mockItems}
          selectedItemIndex={2}
          configuration={{ theme: "light" }}
        />,
      );
      const separator = container.querySelector(".text-slate-400");
      expect(separator).toBeInTheDocument();
      expect(separator?.textContent).toBe("/");
    });

    it("defaults to light mode when configuration is not provided", () => {
      render(<BreadcrumbList items={mockItems} selectedItemIndex={0} />);
      const selectedItem = screen.getByText("Home").closest("div");
      expect(selectedItem).toHaveClass("text-slate-900");
    });

    it("defaults to light mode when theme is not provided in configuration", () => {
      render(
        <BreadcrumbList
          items={mockItems}
          selectedItemIndex={0}
          configuration={{}}
        />,
      );
      const selectedItem = screen.getByText("Home").closest("div");
      expect(selectedItem).toHaveClass("text-slate-900");
    });

    it("handles multiple items with correct dark mode colors", () => {
      render(
        <BreadcrumbList
          items={mockItems}
          selectedItemIndex={1}
          configuration={{ theme: "dark" }}
        />,
      );
      const selectedItem = screen.getByText("Services").closest("div");
      const nonSelectedItem1 = screen.getByText("Home").closest("div");
      const nonSelectedItem2 = screen.getByText("Challan").closest("div");

      expect(selectedItem).toHaveClass("text-white-alpha-60");
      expect(nonSelectedItem1).toHaveClass("text-white");
      expect(nonSelectedItem2).toHaveClass("text-white");
    });
  });
});
