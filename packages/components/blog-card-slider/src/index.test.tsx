import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import BlogCardSlider from "./index";
import type { BlogCardItem, BlogCardSliderProps } from "./types";

// Mock the dependencies
jest.mock("@cspl/line-title", () => {
  return function MockLineTitle({
    widgetHeader,
  }: {
    widgetHeader?: {
      title?: string;
      subTitle?: string;
      description?: string;
      tag?: string;
    };
  }) {
    return (
      <div data-testid="line-title">
        {widgetHeader?.title && <div>{widgetHeader.title}</div>}
        {widgetHeader?.subTitle && <div>{widgetHeader.subTitle}</div>}
        {widgetHeader?.description && <div>{widgetHeader.description}</div>}
        {widgetHeader?.tag && <div>{widgetHeader.tag}</div>}
      </div>
    );
  };
});

jest.mock("@cspl/slider", () => {
  return function MockSlider({
    children,
    onView,
  }: {
    children?: React.ReactNode;
    onView?: (index: number) => void;
    [key: string]: unknown;
  }) {
    React.useEffect(() => {
      if (onView) {
        onView(0);
      }
    }, [onView]);

    return <div data-testid="mock-slider">{children}</div>;
  };
});

jest.mock("@cspl/blog-card", () => {
  return function MockBlogCard(props: {
    title?: string;
    description?: string;
    onClick?: (e: React.MouseEvent) => void;
    badge?: { text: string; variant?: string };
    [key: string]: unknown;
  }) {
    return (
      <div data-testid="blog-card" onClick={props.onClick}>
        <div>{props.title}</div>
        <div>{props.description}</div>
        {props.badge && (
          <div data-testid="blog-card-badge" data-variant={props.badge.variant}>
            {props.badge.text}
          </div>
        )}
      </div>
    );
  };
});

const mockBlogItem: BlogCardItem = {
  media: {
    url: "https://example.com/image.jpg",
    fallbackUrl: "https://example.com/fallback.jpg",
    videoUrl: "https://example.com/video.mp4",
    alt: "Test Blog",
    id: "test-blog-1",
    lazy: true,
  },
  size: "large",
  title: "Test Blog Title",
  description: "Test blog description",
  authorImage: "https://example.com/author.jpg",
  authorName: "John Doe",
  primaryText: "5 min read",
  secondaryText: "Dec 1, 2024",
  icon: "https://example.com/bookmark.png",
  isSelected: false,
};

const mockProps: BlogCardSliderProps = {
  widgetHeader: {
    title: "Latest Blogs",
    subTitle: "Stay updated",
    description: "Read our latest articles",
    tag: "New",
  },
  configuration: {
    backgroundColor: "#ffffff",
    addExtraPadding: false,
    theme: "light",
  },
  items: [mockBlogItem],
  viewGa: {
    eventAction: "blog_view",
    eventCategory: "blog_slider",
    eventLabel: "all",
  },
};

describe("BlogCardSlider", () => {
  it("renders without crashing", () => {
    render(<BlogCardSlider {...mockProps} />);
    expect(screen.getByTestId("blog-card-slider")).toBeInTheDocument();
  });

  it("renders LineTitle with correct props", () => {
    render(<BlogCardSlider {...mockProps} />);
    expect(screen.getByTestId("line-title")).toBeInTheDocument();
    expect(screen.getByText("Latest Blogs")).toBeInTheDocument();
    expect(screen.getByText("Stay updated")).toBeInTheDocument();
  });

  it("renders Slider component", () => {
    render(<BlogCardSlider {...mockProps} />);
    expect(screen.getByTestId("mock-slider")).toBeInTheDocument();
  });

  it("renders blog cards for each item", () => {
    const multipleItems = [
      mockBlogItem,
      { ...mockBlogItem, title: "Second Blog" },
    ];
    render(<BlogCardSlider {...mockProps} items={multipleItems} />);
    const blogCards = screen.getAllByTestId("blog-card");
    expect(blogCards).toHaveLength(2);
  });

  it("returns null when items array is empty", () => {
    const { container } = render(<BlogCardSlider {...mockProps} items={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("applies correct theme class", () => {
    render(<BlogCardSlider {...mockProps} />);
    const container = screen.getByTestId("blog-card-slider");
    expect(container).toHaveAttribute("data-theme", "light");
  });

  it("applies dark theme correctly", () => {
    const darkProps = {
      ...mockProps,
      configuration: { ...mockProps.configuration, theme: "dark" as const },
    };
    render(<BlogCardSlider {...darkProps} />);
    const container = screen.getByTestId("blog-card-slider");
    expect(container).toHaveAttribute("data-theme", "dark");
  });

  it("applies background color from configuration", () => {
    render(<BlogCardSlider {...mockProps} />);
    const container = screen.getByTestId("blog-card-slider");
    expect(container).toHaveStyle({ backgroundColor: "#ffffff" });
  });

  it("calls onItemClick when blog card is clicked", () => {
    const onItemClick = jest.fn();
    render(<BlogCardSlider {...mockProps} onItemClick={onItemClick} />);
    const blogCard = screen.getByTestId("blog-card");
    fireEvent.click(blogCard);
    expect(onItemClick).toHaveBeenCalledWith(
      expect.any(Object),
      mockBlogItem,
      0,
    );
  });

  it("calls onView callback when slider triggers view", () => {
    const onView = jest.fn();
    render(<BlogCardSlider {...mockProps} onView={onView} />);
    expect(onView).toHaveBeenCalledWith(mockBlogItem, 0);
  });

  it("renders with extra padding when configured", () => {
    const paddingProps = {
      ...mockProps,
      configuration: { ...mockProps.configuration, addExtraPadding: true },
    };
    render(<BlogCardSlider {...paddingProps} />);
    expect(screen.getByTestId("blog-card-slider")).toBeInTheDocument();
  });

  it("passes ImageLoader to blog cards", () => {
    const MockImageLoader = ({ src, alt }: { src: string; alt: string }) => (
      <img src={src} alt={alt} data-testid="custom-image-loader" />
    );
    render(<BlogCardSlider {...mockProps} ImageLoader={MockImageLoader} />);
    expect(screen.getByTestId("blog-card")).toBeInTheDocument();
  });

  it("handles multiple blog items correctly", () => {
    const multipleItems = [
      mockBlogItem,
      { ...mockBlogItem, title: "Second Blog" },
      { ...mockBlogItem, title: "Third Blog" },
    ];
    render(<BlogCardSlider {...mockProps} items={multipleItems} />);
    const blogCards = screen.getAllByTestId("blog-card");
    expect(blogCards).toHaveLength(3);
  });

  it("renders without widgetHeader when not provided", () => {
    const propsWithoutHeader = { ...mockProps, widgetHeader: undefined };
    render(<BlogCardSlider {...propsWithoutHeader} />);
    expect(screen.getByTestId("blog-card-slider")).toBeInTheDocument();
  });

  it("renders badge on all cards when badge prop is provided", () => {
    const propsWithBadge = {
      ...mockProps,
      items: [mockBlogItem, { ...mockBlogItem, title: "Second Blog" }],
      badge: { text: "Featured", variant: "feature" as const },
    };
    render(<BlogCardSlider {...propsWithBadge} />);
    const badges = screen.getAllByTestId("blog-card-badge");
    expect(badges).toHaveLength(2);
    badges.forEach((badge) => {
      expect(badge).toHaveTextContent("Featured");
      expect(badge).toHaveAttribute("data-variant", "feature");
    });
  });

  it("does not render badge when badge prop is not provided", () => {
    render(<BlogCardSlider {...mockProps} />);
    expect(screen.queryByTestId("blog-card-badge")).not.toBeInTheDocument();
  });

  it("renders badge with default variant when variant is not specified", () => {
    const propsWithBadge = {
      ...mockProps,
      badge: { text: "New" },
    };
    render(<BlogCardSlider {...propsWithBadge} />);
    const badge = screen.getByTestId("blog-card-badge");
    expect(badge).toHaveTextContent("New");
  });
});
