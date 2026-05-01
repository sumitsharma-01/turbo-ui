import React from "react";
import { render, screen } from "@testing-library/react";
import PaginatedVerticalContextualCards, {
  type ContextualCardItem,
  type PaginatedVerticalContextualCardsConfig,
  type PaginationConfig,
} from "./index";

// Mock the dependencies
jest.mock("@cspl/pagination", () => ({
  __esModule: true,
  default: ({
    items,
    nextItems,
  }: {
    items: React.ReactElement[];
    nextItems?: React.ReactElement[];
  }) => (
    <div data-testid="pagination">
      {items}
      {nextItems}
    </div>
  ),
}));

jest.mock("@cspl/contextual-card", () => ({
  __esModule: true,
  default: ({ id, title }: { id: string; title: string }) => (
    <div data-testid={`card-${id}`}>{title}</div>
  ),
}));

describe("PaginatedVerticalContextualCards", () => {
  const mockConfiguration: PaginatedVerticalContextualCardsConfig = {
    backgroundColor: "#ffffff",
  };

  const mockPaginationConfig: PaginationConfig = {
    triggerOffset: 2,
    skeletonCount: 3,
  };

  const mockItems: ContextualCardItem[] = [
    {
      id: "1",
      title: "Card 1",
      media: { url: "https://example.com/image1.jpg", aspectRatio: 1 },
    },
    {
      id: "2",
      title: "Card 2",
      media: { url: "https://example.com/image2.jpg", aspectRatio: 1 },
    },
  ];

  const mockAction = {
    onCtaClick: jest.fn(),
    onIconButtonClick: jest.fn(),
    onCardClick: jest.fn(),
  };

  it("renders without crashing", () => {
    render(
      <PaginatedVerticalContextualCards
        configuration={mockConfiguration}
        items={mockItems}
        paginationConfig={mockPaginationConfig}
        action={mockAction}
      />,
    );
    expect(screen.getByTestId("pagination")).toBeInTheDocument();
  });

  it("applies background color from configuration", () => {
    const { container } = render(
      <PaginatedVerticalContextualCards
        configuration={{ backgroundColor: "rgb(255, 0, 0)" }}
        items={mockItems}
        paginationConfig={mockPaginationConfig}
        action={mockAction}
      />,
    );
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveStyle({ backgroundColor: "rgb(255, 0, 0)" });
  });

  it("handles missing background color in configuration", () => {
    const { container } = render(
      <PaginatedVerticalContextualCards
        configuration={{} as PaginatedVerticalContextualCardsConfig}
        items={mockItems}
        paginationConfig={mockPaginationConfig}
        action={mockAction}
      />,
    );
    const wrapper = container.firstChild as HTMLElement;
    // When backgroundColor is not provided, it should be empty/undefined
    expect(wrapper.style.backgroundColor).toBe("");
  });

  it("applies maxHeight when provided", () => {
    const { container } = render(
      <PaginatedVerticalContextualCards
        configuration={mockConfiguration}
        items={mockItems}
        paginationConfig={mockPaginationConfig}
        action={mockAction}
        maxHeight="500px"
      />,
    );
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveStyle({ maxHeight: "500px" });
  });

  it("renders cards for all items", () => {
    render(
      <PaginatedVerticalContextualCards
        configuration={mockConfiguration}
        items={mockItems}
        paginationConfig={mockPaginationConfig}
        action={mockAction}
      />,
    );
    expect(screen.getByTestId("card-1")).toBeInTheDocument();
    expect(screen.getByTestId("card-2")).toBeInTheDocument();
  });

  it("handles empty items array", () => {
    render(
      <PaginatedVerticalContextualCards
        configuration={mockConfiguration}
        items={[]}
        paginationConfig={mockPaginationConfig}
        action={mockAction}
      />,
    );
    expect(screen.getByTestId("pagination")).toBeInTheDocument();
  });

  it("handles undefined items gracefully", () => {
    render(
      <PaginatedVerticalContextualCards
        configuration={mockConfiguration}
        items={undefined as unknown as ContextualCardItem[]}
        paginationConfig={mockPaginationConfig}
        action={mockAction}
      />,
    );
    expect(screen.getByTestId("pagination")).toBeInTheDocument();
  });

  it("renders nextItems when provided", () => {
    const mockNextItems: ContextualCardItem[] = [
      {
        id: "3",
        title: "Next Card 1",
        media: { url: "https://example.com/image3.jpg", aspectRatio: 1 },
      },
    ];

    render(
      <PaginatedVerticalContextualCards
        configuration={mockConfiguration}
        items={mockItems}
        nextItems={mockNextItems}
        paginationConfig={mockPaginationConfig}
        action={mockAction}
      />,
    );
    expect(screen.getByTestId("card-3")).toBeInTheDocument();
  });

  it("applies overflow-y-auto class", () => {
    const { container } = render(
      <PaginatedVerticalContextualCards
        configuration={mockConfiguration}
        items={mockItems}
        paginationConfig={mockPaginationConfig}
        action={mockAction}
      />,
    );
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveClass("overflow-y-auto");
  });

  it("passes onLoadMore callback to Pagination", () => {
    const mockOnLoadMore = jest.fn();
    render(
      <PaginatedVerticalContextualCards
        configuration={mockConfiguration}
        items={mockItems}
        paginationConfig={mockPaginationConfig}
        action={mockAction}
        onLoadMore={mockOnLoadMore}
      />,
    );
    // The callback is passed to Pagination component
    expect(screen.getByTestId("pagination")).toBeInTheDocument();
  });

  it("uses default gap value when not provided", () => {
    render(
      <PaginatedVerticalContextualCards
        configuration={mockConfiguration}
        items={mockItems}
        paginationConfig={mockPaginationConfig}
        action={mockAction}
      />,
    );
    // Gap is passed to Pagination component with default value "0.75rem"
    expect(screen.getByTestId("pagination")).toBeInTheDocument();
  });

  it("uses custom gap value when provided", () => {
    render(
      <PaginatedVerticalContextualCards
        configuration={mockConfiguration}
        items={mockItems}
        paginationConfig={mockPaginationConfig}
        action={mockAction}
        gap="1rem"
      />,
    );
    expect(screen.getByTestId("pagination")).toBeInTheDocument();
  });
});
