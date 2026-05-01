import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ChoiceTiles from "./index";
import type { ChoiceTileItem, Configuration } from "./types";

// Mock Slider component
jest.mock("@cspl/slider", () => {
  return function MockSlider({
    children,
    onView,
    cardsPerView,
    gap,
    edgeGap,
    disableSnap,
  }: {
    children: React.ReactNode;
    onView?: (index: number) => void;
    cardsPerView?: number;
    gap?: string;
    edgeGap?: string;
    disableSnap?: boolean;
  }) {
    return (
      <div
        data-testid="slider"
        data-cards-per-view={cardsPerView}
        data-gap={gap}
        data-edge-gap={edgeGap}
        data-disable-snap={disableSnap}
        onClick={() => onView && onView(0)}
      >
        {children}
      </div>
    );
  };
});

// Mock ChoiceTile component
jest.mock("@cspl/choice-tile", () => {
  return {
    ChoiceTile: ({
      item,
      onItemClick,
      aspectRatioValue,
      fixedHeight,
    }: {
      item: {
        id: string;
        subTitle?: { text: string };
        title?: { text: string };
        description?: { text: string };
      };
      onItemClick?: (e: React.MouseEvent) => void;
      aspectRatioValue?: string;
      fixedHeight?: string;
      ImageLoader?: React.ComponentType<{
        src: string;
        alt?: string;
        className?: string;
      }>;
    }) => (
      <div
        data-testid={`choice-tile-${item.id}`}
        onClick={onItemClick}
        data-aspect-ratio={aspectRatioValue}
        data-fixed-height={fixedHeight}
      >
        {item.subTitle && <span>{item.subTitle.text}</span>}
        {item.title && <span>{item.title.text}</span>}
        {item.description && <span>{item.description.text}</span>}
      </div>
    ),
  };
});

describe("ChoiceTiles", () => {
  const mockConfiguration: Configuration = {
    aspectRatioValue: "112/100",
    gap: 12,
    backgroundColor: "#FFFFFF",
    addExtraPadding: false,
  };

  const createMockItem = (
    id: string,
    hasOptionalFields = true,
  ): ChoiceTileItem => ({
    id,
    key: `tile-${id}`,
    media: {
      url: `https://example.com/image${id}.jpg`,
      type: "image",
      alt: `Tile ${id}`,
      fallbackUrl: "",
      id,
    },
    redirection: {
      action: "DEEP_LINK",
      data: { url: `/tile-${id}` },
      ga: {},
    },
    title: {
      text: `Title ${id}`,
      properties: {},
    },
    ...(hasOptionalFields && {
      subTitle: {
        text: `Subtitle ${id}`,
        properties: {},
      },
      description: {
        text: `Description ${id}`,
        properties: {},
      },
    }),
  });

  const mockItems: ChoiceTileItem[][] = [
    [createMockItem("1"), createMockItem("2")],
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Rendering", () => {
    it("should render without crashing", () => {
      render(
        <ChoiceTiles configuration={mockConfiguration} items={mockItems} />,
      );
      expect(screen.getByTestId("slider")).toBeInTheDocument();
    });

    it("should render all tiles", () => {
      render(
        <ChoiceTiles configuration={mockConfiguration} items={mockItems} />,
      );
      expect(screen.getByText("Title 1")).toBeInTheDocument();
      expect(screen.getByText("Title 2")).toBeInTheDocument();
    });

    it("should pass fixedHeight to tiles", () => {
      render(
        <ChoiceTiles configuration={mockConfiguration} items={mockItems} />,
      );
      expect(screen.getByTestId("choice-tile-1")).toHaveAttribute(
        "data-fixed-height",
        "h-[4.125rem]",
      );
    });

    it("should render tiles with subtitles", () => {
      render(
        <ChoiceTiles configuration={mockConfiguration} items={mockItems} />,
      );
      expect(screen.getByText("Subtitle 1")).toBeInTheDocument();
      expect(screen.getByText("Subtitle 2")).toBeInTheDocument();
    });

    it("should render tiles with descriptions", () => {
      render(
        <ChoiceTiles configuration={mockConfiguration} items={mockItems} />,
      );
      expect(screen.getByText("Description 1")).toBeInTheDocument();
      expect(screen.getByText("Description 2")).toBeInTheDocument();
    });

    it("should apply background color from configuration", () => {
      const { container } = render(
        <ChoiceTiles configuration={mockConfiguration} items={mockItems} />,
      );
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveStyle({ backgroundColor: "#FFFFFF" });
    });

    it("should apply extra padding when configured", () => {
      const configWithPadding = { ...mockConfiguration, addExtraPadding: true };
      const { container } = render(
        <ChoiceTiles configuration={configWithPadding} items={mockItems} />,
      );
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveClass("mt-120", "mb-120");
    });

    it("should not apply extra padding by default", () => {
      const { container } = render(
        <ChoiceTiles configuration={mockConfiguration} items={mockItems} />,
      );
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).not.toHaveClass("mt-120");
      expect(wrapper).not.toHaveClass("mb-120");
    });
  });

  describe("Slider integration", () => {
    it("should render Slider component", () => {
      render(
        <ChoiceTiles configuration={mockConfiguration} items={mockItems} />,
      );
      const slider = screen.getByTestId("slider");
      expect(slider).toBeInTheDocument();
    });

    it("should pass correct cardsPerView to Slider", () => {
      render(
        <ChoiceTiles configuration={mockConfiguration} items={mockItems} />,
      );
      const slider = screen.getByTestId("slider");
      expect(slider).toHaveAttribute("data-cards-per-view", "2.5");
    });

    it("should pass correct gap to Slider", () => {
      render(
        <ChoiceTiles configuration={mockConfiguration} items={mockItems} />,
      );
      const slider = screen.getByTestId("slider");
      expect(slider).toHaveAttribute("data-gap", "0.75rem");
    });

    it("should pass disableSnap=true to Slider", () => {
      render(
        <ChoiceTiles configuration={mockConfiguration} items={mockItems} />,
      );
      const slider = screen.getByTestId("slider");
      expect(slider).toHaveAttribute("data-disable-snap", "true");
    });

    it("should call onView callback when slider item is viewed", () => {
      const handleView = jest.fn();
      render(
        <ChoiceTiles
          configuration={mockConfiguration}
          items={mockItems}
          onView={handleView}
        />,
      );
      const slider = screen.getByTestId("slider");
      fireEvent.click(slider);
      expect(handleView).toHaveBeenCalled();
    });
  });

  describe("Item interaction", () => {
    it("should call onItemClick when tile is clicked", () => {
      const handleClick = jest.fn();
      render(
        <ChoiceTiles
          configuration={mockConfiguration}
          items={mockItems}
          onItemClick={handleClick}
        />,
      );
      const tile = screen.getByTestId("choice-tile-1");
      fireEvent.click(tile);
      expect(handleClick).toHaveBeenCalled();
    });

    it("should pass the clicked item to onItemClick", () => {
      const handleClick = jest.fn();
      render(
        <ChoiceTiles
          configuration={mockConfiguration}
          items={mockItems}
          onItemClick={handleClick}
        />,
      );
      const tile = screen.getByTestId("choice-tile-1");
      fireEvent.click(tile);
      expect(handleClick).toHaveBeenCalledWith(mockItems[0][0]);
    });
  });

  describe("Configuration", () => {
    it("should handle minimal configuration", () => {
      const minimalConfig: Configuration = {
        aspectRatioValue: "1/1",
      };
      render(<ChoiceTiles configuration={minimalConfig} items={mockItems} />);
      expect(screen.getByTestId("slider")).toBeInTheDocument();
    });

    it("should use default gap when not provided", () => {
      const configWithoutGap = { ...mockConfiguration, gap: undefined };
      render(
        <ChoiceTiles configuration={configWithoutGap} items={mockItems} />,
      );
      const slider = screen.getByTestId("slider");
      expect(slider).toHaveAttribute("data-gap", "0.5rem");
    });
  });

  describe("Edge cases", () => {
    it("should handle empty items array", () => {
      render(<ChoiceTiles configuration={mockConfiguration} items={[]} />);
      expect(screen.getByTestId("slider")).toBeInTheDocument();
    });

    it("should handle undefined items", () => {
      render(
        <ChoiceTiles
          configuration={mockConfiguration}
          items={undefined as unknown as ChoiceTileItem[][]}
        />,
      );
      expect(screen.getByTestId("slider")).toBeInTheDocument();
    });

    it("should flatten nested items array", () => {
      const nestedItems: ChoiceTileItem[][] = [
        [createMockItem("1")],
        [createMockItem("2")],
      ];
      render(
        <ChoiceTiles configuration={mockConfiguration} items={nestedItems} />,
      );
      expect(screen.getByText("Title 1")).toBeInTheDocument();
      expect(screen.getByText("Title 2")).toBeInTheDocument();
    });

    it("should handle items without optional fields", () => {
      const minimalItems: ChoiceTileItem[][] = [[createMockItem("3", false)]];
      render(
        <ChoiceTiles configuration={mockConfiguration} items={minimalItems} />,
      );
      expect(screen.getByText("Title 3")).toBeInTheDocument();
    });
  });

  describe("ImageLoader", () => {
    it("should pass ImageLoader to ChoiceTile", () => {
      const MockImageLoader = jest.fn(() => <img alt="mock" />);
      render(
        <ChoiceTiles
          configuration={mockConfiguration}
          items={mockItems}
          ImageLoader={MockImageLoader}
        />,
      );
      expect(screen.getByTestId("choice-tile-1")).toBeInTheDocument();
    });
  });

  describe("Custom edgeGap", () => {
    it("should use default edgeGap", () => {
      render(
        <ChoiceTiles configuration={mockConfiguration} items={mockItems} />,
      );
      const slider = screen.getByTestId("slider");
      expect(slider).toHaveAttribute("data-edge-gap", "0.6rem");
    });

    it("should accept custom edgeGap", () => {
      render(
        <ChoiceTiles
          configuration={mockConfiguration}
          items={mockItems}
          edgeGap="1rem"
        />,
      );
      const slider = screen.getByTestId("slider");
      expect(slider).toHaveAttribute("data-edge-gap", "1rem");
    });
  });
});
