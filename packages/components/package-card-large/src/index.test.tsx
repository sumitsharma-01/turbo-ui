import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import PackageCardLarge from "./index";

const defaultProps = {
  price: {
    currentPrice: 299,
    slashedPrice: 599,
    discountTag: "50% off",
  },
  cta: {
    text: "Buy now",
  },
};

const defaultHeader = {
  title: "Buy new FASTag",
  subtitle: "Activated instantly | Avoid toll delays",
  imageUrl: "https://example.com/fastag.png",
};

const defaultOfferings = [
  { text: "Instant activation" },
  { text: "Delivered in 3–5 days" },
  { text: "Works at all toll plazas" },
];

describe("PackageCardLarge", () => {
  it("renders price correctly", () => {
    render(<PackageCardLarge {...defaultProps} />);
    expect(screen.getByText("₹299")).toBeInTheDocument();
  });

  it("renders slashed price when provided", () => {
    render(<PackageCardLarge {...defaultProps} />);
    expect(screen.getByText("₹599")).toBeInTheDocument();
  });

  it("renders discount tag when provided", () => {
    render(<PackageCardLarge {...defaultProps} />);
    expect(screen.getByText("50% off")).toBeInTheDocument();
  });

  it("renders header title and subtitle", () => {
    render(<PackageCardLarge {...defaultProps} header={defaultHeader} />);
    expect(screen.getByText("Buy new FASTag")).toBeInTheDocument();
    expect(
      screen.getByText("Activated instantly | Avoid toll delays"),
    ).toBeInTheDocument();
  });

  it("renders header image when provided", () => {
    render(<PackageCardLarge {...defaultProps} header={defaultHeader} />);
    expect(screen.getByAltText("Buy new FASTag")).toBeInTheDocument();
  });

  it("renders offerings correctly", () => {
    render(<PackageCardLarge {...defaultProps} offerings={defaultOfferings} />);
    expect(screen.getByText("Instant activation")).toBeInTheDocument();
    expect(screen.getByText("Delivered in 3–5 days")).toBeInTheDocument();
    expect(screen.getByText("Works at all toll plazas")).toBeInTheDocument();
  });

  it("renders CTA button with correct text", () => {
    render(<PackageCardLarge {...defaultProps} />);
    expect(screen.getByText("Buy now")).toBeInTheDocument();
  });

  it("hides selection by default", () => {
    render(<PackageCardLarge {...defaultProps} />);
    expect(screen.queryAllByRole("radio")).toHaveLength(0);
  });

  it("renders radio button when showSelection is true with header", () => {
    render(
      <PackageCardLarge
        {...defaultProps}
        header={defaultHeader}
        showSelection={true}
      />,
    );
    const radios = screen.getAllByRole("radio");
    expect(radios.length).toBeGreaterThan(0);
  });

  it("renders checkbox when selectionType is checkbox with header", () => {
    render(
      <PackageCardLarge
        {...defaultProps}
        header={defaultHeader}
        selectionType="checkbox"
        showSelection={true}
      />,
    );
    const checkboxes = screen.getAllByRole("checkbox");
    expect(checkboxes.length).toBeGreaterThan(0);
  });

  it("calls onSelectionChange when selection changes", () => {
    const onSelectionChange = jest.fn();
    render(
      <PackageCardLarge
        {...defaultProps}
        header={defaultHeader}
        showSelection={true}
        onSelectionChange={onSelectionChange}
      />,
    );
    const radios = screen.getAllByRole("radio");
    fireEvent.click(radios[radios.length - 1]);
    expect(onSelectionChange).toHaveBeenCalledWith(true);
  });

  it("applies selected state correctly", () => {
    const { container } = render(
      <PackageCardLarge {...defaultProps} selected={true} />,
    );
    const card = container.querySelector("[class*='border-brand-blue-300']");
    expect(card).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <PackageCardLarge {...defaultProps} className="custom-class" />,
    );
    const card = container.firstChild;
    expect(card).toHaveClass("custom-class");
  });

  it("uses ImageLoader when provided for header image", () => {
    const MockImageLoader = ({ src, alt }: { src: string; alt: string }) => (
      <img src={src} alt={alt} data-testid="custom-loader" />
    );
    render(
      <PackageCardLarge
        {...defaultProps}
        header={defaultHeader}
        ImageLoader={MockImageLoader}
      />,
    );
    expect(screen.getByTestId("custom-loader")).toBeInTheDocument();
  });

  it("renders header without subtitle", () => {
    const headerWithoutSubtitle = {
      title: "Title Only",
      imageUrl: "https://example.com/image.png",
    };
    render(
      <PackageCardLarge {...defaultProps} header={headerWithoutSubtitle} />,
    );
    expect(screen.getByText("Title Only")).toBeInTheDocument();
  });

  it("renders linkButton when provided", () => {
    render(
      <PackageCardLarge
        {...defaultProps}
        offerings={defaultOfferings}
        linkButton={{
          text: "View more benefits",
          onClick: jest.fn(),
        }}
      />,
    );
    expect(screen.getByText("View more benefits")).toBeInTheDocument();
  });

  it("applies custom backgroundColor from configuration", () => {
    const { container } = render(
      <PackageCardLarge
        {...defaultProps}
        configuration={{ backgroundColor: "#f0f0f0" }}
      />,
    );
    expect(container.firstChild).toHaveStyle({ backgroundColor: "#f0f0f0" });
  });

  it("renders header with empty title gracefully", () => {
    const headerWithEmptyTitle = {
      title: "",
      subtitle: "",
      imageUrl: "https://example.com/image.png",
    };
    render(
      <PackageCardLarge {...defaultProps} header={headerWithEmptyTitle} />,
    );
    expect(screen.getByAltText("")).toBeInTheDocument();
  });
});
