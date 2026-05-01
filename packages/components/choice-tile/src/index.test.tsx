import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ChoiceTile } from "./index";
import type { ChoiceTileItem } from "./types";

describe("ChoiceTile", () => {
  const mockItem: ChoiceTileItem = {
    id: "1",
    key: "test-tile",
    media: {
      url: "https://example.com/image.jpg",
      type: "image",
      alt: "Test Image",
      fallbackUrl: "https://example.com/fallback.jpg",
      id: "media-1",
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: "/test" },
      ga: {},
    },
    subTitle: {
      text: "Test Subtitle",
      properties: {
        lineLimit: 1,
        subTitleColor: "#FFFFFF",
      },
    },
    title: {
      text: "Test Title",
      properties: {
        lineLimit: 1,
        titleColor: "#FFFFFF",
      },
    },
    description: {
      text: "Test Description",
      properties: {
        lineLimit: 1,
        descriptionColor: "#E2E8F0",
      },
    },
    cardProperties: {
      leftIcon: "https://example.com/icon.png",
      cardTheme: "",
    },
  };

  it("renders without crashing", () => {
    render(<ChoiceTile item={mockItem} />);
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("renders subtitle when provided", () => {
    render(<ChoiceTile item={mockItem} />);
    expect(screen.getByText("Test Subtitle")).toBeInTheDocument();
  });

  it("renders title when provided", () => {
    render(<ChoiceTile item={mockItem} />);
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("renders description when provided", () => {
    render(<ChoiceTile item={mockItem} />);
    expect(screen.getByText("Test Description")).toBeInTheDocument();
  });

  it("renders background image", () => {
    const { container } = render(<ChoiceTile item={mockItem} />);
    const image = container.querySelector("img[alt='Test Image']");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "https://example.com/image.jpg");
  });

  it("renders left icon when provided", () => {
    const { container } = render(<ChoiceTile item={mockItem} />);
    const icon = container.querySelector(
      "img[src='https://example.com/icon.png']",
    );
    expect(icon).toBeInTheDocument();
  });

  it("does not render check icon (feature currently disabled)", () => {
    const selectedItem = { ...mockItem, isSelected: true };
    const { container } = render(<ChoiceTile item={selectedItem} />);
    expect(container.querySelector("svg")).not.toBeInTheDocument();
  });

  it("does not apply unselected shadow when selected", () => {
    const selectedItem = { ...mockItem, isSelected: true };
    const { container } = render(<ChoiceTile item={selectedItem} />);
    const tile = container.firstChild as HTMLElement;
    expect(tile).not.toHaveClass("shadow-choice-tile");
  });

  it("applies unselected shadow when not selected", () => {
    const unselectedItem = { ...mockItem, isSelected: false };
    const { container } = render(<ChoiceTile item={unselectedItem} />);
    const tile = container.firstChild as HTMLElement;
    expect(tile).toHaveClass("shadow-choice-tile");
  });

  it("calls onItemClick when clicked", () => {
    const handleClick = jest.fn();
    const { container } = render(
      <ChoiceTile item={mockItem} onItemClick={handleClick} />,
    );
    const tile = container.firstChild as HTMLElement;
    fireEvent.click(tile);
    expect(handleClick).toHaveBeenCalled();
  });

  it("renders as anchor tag when deep link is provided", () => {
    const { container } = render(<ChoiceTile item={mockItem} />);
    const tile = container.firstChild as HTMLElement;
    expect(tile.tagName).toBe("A");
    expect(tile).toHaveAttribute("href", "/test");
  });

  it("renders as div when no deep link is provided", () => {
    const itemWithoutDeepLink = {
      ...mockItem,
      redirection: {
        action: "BOTTOM_SHEET",
        data: {},
        ga: {},
      },
    };
    const { container } = render(<ChoiceTile item={itemWithoutDeepLink} />);
    const tile = container.firstChild as HTMLElement;
    expect(tile.tagName).toBe("DIV");
  });

  it("applies aspect ratio when provided", () => {
    const { container } = render(
      <ChoiceTile item={mockItem} aspectRatioValue="112/100" />,
    );
    const tile = container.firstChild as HTMLElement;
    expect(tile.style.aspectRatio).toBe("112/100");
  });

  it("renders without subtitle when not provided", () => {
    const itemWithoutSubtitle = { ...mockItem, subTitle: undefined };
    render(<ChoiceTile item={itemWithoutSubtitle} />);
    expect(screen.queryByText("Test Subtitle")).not.toBeInTheDocument();
  });

  it("renders without description when not provided", () => {
    const itemWithoutDescription = { ...mockItem, description: undefined };
    render(<ChoiceTile item={itemWithoutDescription} />);
    expect(screen.queryByText("Test Description")).not.toBeInTheDocument();
  });

  it("renders without left icon when not provided", () => {
    const itemWithoutIcon = {
      ...mockItem,
      cardProperties: { ...mockItem.cardProperties, leftIcon: undefined },
    };
    const { container } = render(<ChoiceTile item={itemWithoutIcon} />);
    const icon = container.querySelector("img[alt='']");
    expect(icon).not.toBeInTheDocument();
  });

  it("applies custom colors to subtitle", () => {
    render(<ChoiceTile item={mockItem} />);
    const subtitle = screen.getByText("Test Subtitle");
    expect(subtitle).toHaveStyle({ color: "#FFFFFF" });
  });

  it("applies custom colors to title", () => {
    render(<ChoiceTile item={mockItem} />);
    const title = screen.getByText("Test Title");
    expect(title).toHaveStyle({ color: "#FFFFFF" });
  });

  it("applies custom colors to description", () => {
    render(<ChoiceTile item={mockItem} />);
    const description = screen.getByText("Test Description");
    expect(description).toHaveStyle({ color: "#E2E8F0" });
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
        src={src}
        alt={alt}
        className={className}
        data-testid="custom-loader"
      />
    );
    const { container } = render(
      <ChoiceTile item={mockItem} ImageLoader={MockImageLoader} />,
    );
    const customImage = container.querySelector(
      "[data-testid='custom-loader']",
    );
    expect(customImage).toBeInTheDocument();
  });

  it("handles image error with fallback", () => {
    const { container } = render(<ChoiceTile item={mockItem} />);
    const image = container.querySelector(
      "img[alt='Test Image']",
    ) as HTMLImageElement;
    fireEvent.error(image);
    expect(image.src).toContain("fallback.jpg");
  });
});
