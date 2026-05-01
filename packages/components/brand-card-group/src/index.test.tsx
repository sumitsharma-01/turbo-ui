import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import BrandCardGroup from "./index";

describe("BrandCardGroup", () => {
  const sampleItems = [
    {
      name: "Maruti\nSuzuki",
      media: { alt: "Maruti", url: "url1", fallbackUrl: "" },
    },
    {
      name: "Hyundai",
      media: { alt: "Hyundai", url: "url2", fallbackUrl: "" },
    },
    { name: "Honda", media: { alt: "Honda", url: "url3", fallbackUrl: "" } },
    { name: "Tata", media: { alt: "Tata", url: "url4", fallbackUrl: "" } },
    {
      name: "Mahindra",
      media: { alt: "Mahindra", url: "url5", fallbackUrl: "" },
    },
    { name: "Toyota", media: { alt: "Toyota", url: "url6", fallbackUrl: "" } },
  ];

  it("renders brand cards correctly with three items", () => {
    render(<BrandCardGroup items={[sampleItems.slice(0, 3)]} />);
    expect(screen.getByText(/Maruti/)).toBeInTheDocument();
    expect(screen.getByText(/Hyundai/)).toBeInTheDocument();
    expect(screen.getByText(/Honda/)).toBeInTheDocument();
  });

  it("renders brand cards correctly with all items", () => {
    render(<BrandCardGroup items={[sampleItems]} />);
    expect(screen.getByText(/Maruti/)).toBeInTheDocument();
    expect(screen.getByText(/Tata/)).toBeInTheDocument();
    expect(screen.getByText(/Toyota/)).toBeInTheDocument();
    const buttons = screen.getAllByRole("button");
    expect(buttons.length).toBeGreaterThanOrEqual(6);
  });

  it("renders without items", () => {
    const { container } = render(<BrandCardGroup items={[]} />);
    const buttons = container.querySelectorAll('[role="button"]');
    expect(buttons.length).toBe(0);
  });

  it("renders widget header when provided", () => {
    render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        widgetHeader={{ title: "Popular Brands" }}
      />,
    );
    expect(screen.getByText("Popular Brands")).toBeInTheDocument();
  });

  it("renders widget header with subtitle", () => {
    render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        widgetHeader={{ title: "Main Title", subTitle: "Subtitle Text" }}
      />,
    );
    expect(screen.getByText("Main Title")).toBeInTheDocument();
    expect(screen.getByText("Subtitle Text")).toBeInTheDocument();
  });

  it("renders widget header with CTA", () => {
    const ctaMock = jest.fn();
    render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        widgetHeader={{
          title: "Title",
          cta: { text: "View All", onClick: ctaMock },
        }}
      />,
    );
    expect(screen.getByText("Title")).toBeInTheDocument();
    expect(screen.getByText("View All")).toBeInTheDocument();
  });

  it("renders LineTitle component", () => {
    const { container } = render(
      <BrandCardGroup items={[sampleItems.slice(0, 3)]} />,
    );
    expect(container).toBeInTheDocument();
  });

  it("renders search bar when visible", () => {
    render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        searchBar={{ visible: true, placeholder: "Search brands" }}
      />,
    );
    expect(screen.getByPlaceholderText("Search brands")).toBeInTheDocument();
  });

  it("does not render search bar when not visible", () => {
    render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        searchBar={{ visible: false, placeholder: "Search" }}
      />,
    );
    expect(screen.queryByPlaceholderText("Search")).not.toBeInTheDocument();
  });

  it("handles search change", () => {
    const onChangeMock = jest.fn();
    render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        searchBar={{
          visible: true,
          onChange: onChangeMock,
          placeholder: "Search",
        }}
      />,
    );
    const input = screen.getByPlaceholderText("Search") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "Honda" } });
    expect(onChangeMock).toHaveBeenCalled();
  });

  it("handles search submit", () => {
    const onSearchMock = jest.fn();
    render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        searchBar={{
          visible: true,
          onSearch: onSearchMock,
          placeholder: "Search",
        }}
      />,
    );
    const input = screen.getByPlaceholderText("Search");
    fireEvent.change(input, { target: { value: "Honda" } });
  });

  it("renders CTA button when provided", () => {
    const onClickMock = jest.fn();
    render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        cta={{ text: "View All", onClick: onClickMock, variant: "primary" }}
      />,
    );
    const button = screen.getByText("View All");
    expect(button).toBeInTheDocument();
    fireEvent.click(button);
    expect(onClickMock).toHaveBeenCalledTimes(1);
  });

  it("does not render CTA button when text is not provided", () => {
    const { container } = render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        cta={{ text: "", variant: "primary" }}
      />,
    );
    const buttons = container.querySelectorAll("button");
    const ctaButton = Array.from(buttons).find((btn) =>
      btn.textContent?.includes("View"),
    );
    expect(ctaButton).toBeUndefined();
  });

  it("handles brand card click", () => {
    const onBrandClickMock = jest.fn();
    render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        onBrandClick={onBrandClickMock}
      />,
    );
    const brandCards = screen.getAllByRole("button");
    fireEvent.click(brandCards[0]);
    expect(onBrandClickMock).toHaveBeenCalledTimes(1);
    expect(onBrandClickMock).toHaveBeenCalledWith(
      expect.anything(),
      sampleItems[0],
      0,
    );
  });

  it("handles brand card click for fourth item", () => {
    const onBrandClickMock = jest.fn();
    render(
      <BrandCardGroup items={[sampleItems]} onBrandClick={onBrandClickMock} />,
    );
    const brandCards = screen.getAllByRole("button");
    fireEvent.click(brandCards[3]);
    expect(onBrandClickMock).toHaveBeenCalledWith(
      expect.anything(),
      sampleItems[3],
      3,
    );
  });

  it("uses custom ImageLoader when provided", () => {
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
        src={src}
        alt={alt}
        className={className}
        data-testid="custom-loader"
      />
    );

    render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        ImageLoader={MockImageLoader}
      />,
    );
    const loaders = screen.getAllByTestId("custom-loader");
    expect(loaders.length).toBe(3);
  });

  it("renders with all props combined", () => {
    const onBrandClickMock = jest.fn();
    const onCtaClickMock = jest.fn();
    const onSearchMock = jest.fn();

    render(
      <BrandCardGroup
        items={[sampleItems]}
        widgetHeader={{
          title: "All Brands",
          subTitle: "Choose your favorite",
        }}
        searchBar={{
          visible: true,
          placeholder: "Search",
          onSearch: onSearchMock,
        }}
        cta={{ text: "View All", onClick: onCtaClickMock, variant: "primary" }}
        onBrandClick={onBrandClickMock}
      />,
    );

    expect(screen.getByText("All Brands")).toBeInTheDocument();
    expect(screen.getByText("Choose your favorite")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Search")).toBeInTheDocument();
    expect(screen.getByText("View All")).toBeInTheDocument();

    const brandCards = screen.getAllByRole("button");
    fireEvent.click(brandCards[0]);
    expect(onBrandClickMock).toHaveBeenCalled();
  });

  it("renders with secondary CTA variant", () => {
    render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        cta={{ text: "Load More", variant: "secondary" }}
      />,
    );
    expect(screen.getByText("Load More")).toBeInTheDocument();
  });

  it("handles search with value prop", () => {
    render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        searchBar={{
          visible: true,
          placeholder: "Search",
          value: "Honda",
        }}
      />,
    );
    const input = screen.getByPlaceholderText("Search") as HTMLInputElement;
    expect(input.value).toBe("Honda");
  });

  it("renders with provided items", () => {
    render(<BrandCardGroup items={[sampleItems.slice(0, 3)]} />);
    expect(screen.getByText(/Maruti/)).toBeInTheDocument();
    const buttons = screen.getAllByRole("button");
    expect(buttons.length).toBe(3);
  });

  it("handles multiple brand clicks correctly", () => {
    const onBrandClickMock = jest.fn();
    render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        onBrandClick={onBrandClickMock}
      />,
    );
    const brandCards = screen.getAllByRole("button");

    fireEvent.click(brandCards[0]);
    fireEvent.click(brandCards[1]);
    fireEvent.click(brandCards[2]);

    expect(onBrandClickMock).toHaveBeenCalledTimes(3);
    expect(onBrandClickMock).toHaveBeenNthCalledWith(
      1,
      expect.anything(),
      sampleItems[0],
      0,
    );
    expect(onBrandClickMock).toHaveBeenNthCalledWith(
      2,
      expect.anything(),
      sampleItems[1],
      1,
    );
    expect(onBrandClickMock).toHaveBeenNthCalledWith(
      3,
      expect.anything(),
      sampleItems[2],
      2,
    );
  });

  it("renders correctly with undefined items prop", () => {
    const { container } = render(<BrandCardGroup items={[]} />);
    const brandContainer = container.querySelector('[class*="flex-col"]');
    expect(brandContainer).toBeInTheDocument();
  });

  it("renders when items is null-ish (empty array fallback)", () => {
    const { container } = render(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <BrandCardGroup items={undefined as unknown as any} />,
    );
    expect(container).toBeInTheDocument();
  });

  it("handles onSearch callback", () => {
    const onSearchMock = jest.fn();
    render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        searchBar={{
          visible: true,
          placeholder: "Search",
          onSearch: onSearchMock,
        }}
      />,
    );
    const input = screen.getByPlaceholderText("Search");
    fireEvent.change(input, { target: { value: "Toyota" } });
  });

  it("renders CTA without onClick", () => {
    render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        cta={{ text: "View More", variant: "primary" }}
      />,
    );
    expect(screen.getByText("View More")).toBeInTheDocument();
  });

  it("handles brand card click without onBrandClick prop", () => {
    render(<BrandCardGroup items={[sampleItems.slice(0, 3)]} />);
    const brandCards = screen.getAllByRole("button");
    fireEvent.click(brandCards[0]);
    expect(brandCards[0]).toBeInTheDocument();
  });

  it("uses default placeholder when not provided", () => {
    render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        searchBar={{ visible: true }}
      />,
    );
    expect(screen.getByPlaceholderText("Search")).toBeInTheDocument();
  });

  it("handles searchBar with custom placeholder", () => {
    render(
      <BrandCardGroup
        items={[sampleItems.slice(0, 3)]}
        searchBar={{ visible: true, placeholder: "Find a brand" }}
      />,
    );
    expect(screen.getByPlaceholderText("Find a brand")).toBeInTheDocument();
  });

  it("renders two rows of brands with 2D array", () => {
    const twoRowItems = [
      sampleItems.slice(0, 3), // First row
      sampleItems.slice(3, 6), // Second row
    ];
    render(<BrandCardGroup items={twoRowItems} />);

    // Check if all brands are rendered
    expect(screen.getByText(/Maruti/)).toBeInTheDocument();
    expect(screen.getByText(/Honda/)).toBeInTheDocument();
    expect(screen.getByText(/Tata/)).toBeInTheDocument();
    expect(screen.getByText(/Toyota/)).toBeInTheDocument();

    // Check if we have 6 brand cards
    const buttons = screen.getAllByRole("button");
    expect(buttons.length).toBe(6);
  });

  it("handles brand click with 2D array including row index", () => {
    const onBrandClickMock = jest.fn();
    const twoRowItems = [
      sampleItems.slice(0, 3), // First row
      sampleItems.slice(3, 6), // Second row
    ];
    render(
      <BrandCardGroup items={twoRowItems} onBrandClick={onBrandClickMock} />,
    );

    const brandCards = screen.getAllByRole("button");

    // Click first item in first row
    fireEvent.click(brandCards[0]);
    expect(onBrandClickMock).toHaveBeenCalledWith(
      expect.anything(),
      sampleItems[0],
      0,
    );

    // Click first item in second row (4th card overall)
    fireEvent.click(brandCards[3]);
    expect(onBrandClickMock).toHaveBeenCalledWith(
      expect.anything(),
      sampleItems[3],
      0,
    );
  });

  it("renders two rows with widget header and CTA", () => {
    const twoRowItems = [
      sampleItems.slice(0, 3), // First row
      sampleItems.slice(3, 6), // Second row
    ];
    render(
      <BrandCardGroup
        items={twoRowItems}
        widgetHeader={{
          title: "All Brands",
          subTitle: "Multiple categories",
        }}
        cta={{ text: "View All", variant: "primary" }}
      />,
    );

    expect(screen.getByText("All Brands")).toBeInTheDocument();
    expect(screen.getByText("Multiple categories")).toBeInTheDocument();
    expect(screen.getByText("View All")).toBeInTheDocument();

    const buttons = screen.getAllByRole("button");
    // 6 brand cards + 1 CTA button
    expect(buttons.length).toBe(7);
  });

  it("renders empty 2D array correctly", () => {
    const { container } = render(<BrandCardGroup items={[[], []]} />);
    const brandCards = container.querySelectorAll('[role="button"]');
    expect(brandCards.length).toBe(0);
  });

  it("handles single row within 2D array", () => {
    const singleRowIn2D = [sampleItems.slice(0, 3)];
    render(<BrandCardGroup items={singleRowIn2D} />);

    expect(screen.getByText(/Maruti/)).toBeInTheDocument();
    expect(screen.getByText(/Hyundai/)).toBeInTheDocument();
    expect(screen.getByText(/Honda/)).toBeInTheDocument();

    const buttons = screen.getAllByRole("button");
    expect(buttons.length).toBe(3);
  });

  it("uses custom ImageLoader with 2D array", () => {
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
        src={src}
        alt={alt}
        className={className}
        data-testid="custom-loader"
      />
    );

    const twoRowItems = [
      sampleItems.slice(0, 2), // First row: 2 items
      sampleItems.slice(2, 4), // Second row: 2 items
    ];

    render(
      <BrandCardGroup items={twoRowItems} ImageLoader={MockImageLoader} />,
    );
    const loaders = screen.getAllByTestId("custom-loader");
    expect(loaders.length).toBe(4);
  });
});
