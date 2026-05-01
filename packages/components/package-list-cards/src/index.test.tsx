import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import PackageListCards from "./index";

const mockCards = [
  {
    id: "1",
    badge: "Badge",
    title: "Test Card 1",
    description: "Test description 1",
    linkText: "View details",
  },
  {
    id: "2",
    badge: "Badge",
    title: "Test Card 2",
    description: "Test description 2",
    linkText: "View details",
  },
];

const mockHeader = {
  title1: "Section title",
  title2: "Section title line 2",
  tag: "New",
  description: "Description goes here",
  showViewAll: true,
};

describe("PackageListCards", () => {
  it("renders header title correctly", () => {
    render(<PackageListCards header={mockHeader} cards={mockCards} />);
    expect(screen.getByText("Section title")).toBeInTheDocument();
  });

  it("renders header title2 when provided", () => {
    render(<PackageListCards header={mockHeader} cards={mockCards} />);
    expect(screen.getByText("Section title line 2")).toBeInTheDocument();
  });

  it("renders tag when provided", () => {
    render(<PackageListCards header={mockHeader} cards={mockCards} />);
    expect(screen.getByText("New")).toBeInTheDocument();
  });

  it("renders description when provided", () => {
    render(<PackageListCards header={mockHeader} cards={mockCards} />);
    expect(screen.getByText("Description goes here")).toBeInTheDocument();
  });

  it("renders View all button when showViewAll is true", () => {
    render(<PackageListCards header={mockHeader} cards={mockCards} />);
    expect(screen.getByText("View all")).toBeInTheDocument();
  });

  it("does not render View all button when showViewAll is false", () => {
    render(
      <PackageListCards
        header={{ ...mockHeader, showViewAll: false }}
        cards={mockCards}
      />,
    );
    expect(screen.queryByText("View all")).not.toBeInTheDocument();
  });

  it("renders all cards", () => {
    render(<PackageListCards header={mockHeader} cards={mockCards} />);
    expect(screen.getByText("Test Card 1")).toBeInTheDocument();
    expect(screen.getByText("Test Card 2")).toBeInTheDocument();
  });

  it("renders card badges", () => {
    render(<PackageListCards header={mockHeader} cards={mockCards} />);
    const badges = screen.getAllByText("Badge");
    expect(badges).toHaveLength(2);
  });

  it("renders card descriptions", () => {
    render(<PackageListCards header={mockHeader} cards={mockCards} />);
    expect(screen.getByText("Test description 1")).toBeInTheDocument();
    expect(screen.getByText("Test description 2")).toBeInTheDocument();
  });

  it("renders card link text", () => {
    render(<PackageListCards header={mockHeader} cards={mockCards} />);
    const links = screen.getAllByText("View details");
    expect(links).toHaveLength(2);
  });

  it("renders CTA button when provided", () => {
    render(
      <PackageListCards
        header={mockHeader}
        cards={mockCards}
        cta={{ text: "Label" }}
      />,
    );
    expect(screen.getByText("Label")).toBeInTheDocument();
  });

  it("does not render CTA button when not provided", () => {
    render(<PackageListCards header={mockHeader} cards={mockCards} />);
    expect(screen.queryByText("Label")).not.toBeInTheDocument();
  });

  it("calls onViewAllClick when View all is clicked", () => {
    const onViewAllClick = jest.fn();
    render(
      <PackageListCards
        header={{ ...mockHeader, onViewAllClick }}
        cards={mockCards}
      />,
    );
    fireEvent.click(screen.getByText("View all"));
    expect(onViewAllClick).toHaveBeenCalledTimes(1);
  });

  it("applies custom className", () => {
    const { container } = render(
      <PackageListCards
        header={mockHeader}
        cards={mockCards}
        className="custom-class"
      />,
    );
    expect(container.firstChild).toHaveClass("custom-class");
  });

  it("renders card image when imageUrl is provided", () => {
    const cardsWithImage = [
      {
        ...mockCards[0],
        imageUrl: "https://example.com/image.jpg",
      },
    ];
    render(<PackageListCards header={mockHeader} cards={cardsWithImage} />);
    const image = screen.getByAltText("Test Card 1");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "https://example.com/image.jpg");
  });

  it("renders placeholder icon when imageUrl is not provided", () => {
    const cardsWithoutImage = [
      {
        id: "1",
        title: "Card without image",
        description: "Description",
      },
    ];
    render(<PackageListCards header={mockHeader} cards={cardsWithoutImage} />);
    expect(screen.getByText("Card without image")).toBeInTheDocument();
  });

  it("uses ImageLoader when provided", () => {
    const MockImageLoader = ({ src, alt }: { src: string; alt: string }) => (
      <img src={src} alt={alt} data-testid="custom-loader" />
    );
    const cardsWithImage = [
      {
        ...mockCards[0],
        imageUrl: "https://example.com/image.jpg",
      },
    ];
    render(
      <PackageListCards
        header={mockHeader}
        cards={cardsWithImage}
        ImageLoader={MockImageLoader}
      />,
    );
    expect(screen.getByTestId("custom-loader")).toBeInTheDocument();
  });

  it("applies custom backgroundColor from configuration", () => {
    const { container } = render(
      <PackageListCards
        header={mockHeader}
        cards={mockCards}
        configuration={{ backgroundColor: "#f0f0f0" }}
      />,
    );
    expect(container.firstChild).toHaveStyle({ backgroundColor: "#f0f0f0" });
  });
});
