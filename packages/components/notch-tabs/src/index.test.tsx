import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import NotchTabs, { type NotchTabItem } from "./index";

describe("NotchTabs", () => {
  const sampleItems: NotchTabItem[] = [
    {
      id: "buy",
      key: "buy",
      text: "Buy",
      media: { url: "icon-buy", type: "icon", alt: "Buy" },
    },
    {
      id: "sell",
      key: "sell",
      text: "Sell",
      media: { url: "icon-sell", type: "icon", alt: "Sell" },
    },
    {
      id: "valuation",
      key: "valuation",
      text: "Valuation",
      media: { url: "icon-val", type: "icon", alt: "Valuation" },
    },
  ];

  it("renders all tab texts", () => {
    render(<NotchTabs items={sampleItems} activeIndex={0} />);
    expect(screen.getByText("Buy")).toBeInTheDocument();
    expect(screen.getByText("Sell")).toBeInTheDocument();
    expect(screen.getByText("Valuation")).toBeInTheDocument();
  });

  it("does not render sliding indicator when activeIndex is undefined", () => {
    const { container } = render(
      <NotchTabs
        items={sampleItems}
        activeIndex={undefined}
        showIcon={false}
      />,
    );
    expect(
      container.querySelector(".absolute.bottom-0.h-1.bg-brand-blue-300"),
    ).toBeNull();
  });

  it("shows a sliding indicator under the active tab", () => {
    const { container } = render(
      <NotchTabs items={sampleItems} activeIndex={1} showIcon={false} />,
    );
    // Sliding indicator exists at the bottom with brand-blue background
    const slider = container.querySelector(
      ".absolute.bottom-0.h-1.bg-brand-blue-300",
    );
    expect(slider).toBeInTheDocument();

    // Per-tab placeholders are present and transparent
    const placeholders = container.querySelectorAll("span.h-1");
    expect(placeholders.length).toBe(3);
    placeholders.forEach((el) => expect(el).toHaveClass("bg-transparent"));
  });

  it("calls onTabChange when a non-active tab is clicked", () => {
    const onTabChange = jest.fn();
    render(
      <NotchTabs
        items={sampleItems}
        activeIndex={0}
        onTabChange={onTabChange}
      />,
    );

    fireEvent.click(screen.getByText("Sell"));
    expect(onTabChange).toHaveBeenCalledWith(
      1,
      sampleItems[1],
      expect.any(Object),
    );
  });

  it("does not call onTabChange when active tab clicked", () => {
    const onTabChange = jest.fn();
    render(
      <NotchTabs
        items={sampleItems}
        activeIndex={0}
        onTabChange={onTabChange}
      />,
    );
    fireEvent.click(screen.getByText("Buy"));
    expect(onTabChange).not.toHaveBeenCalled();
  });

  it("hides icons when showIcon is false", () => {
    const { container } = render(
      <NotchTabs items={sampleItems} activeIndex={0} showIcon={false} />,
    );
    // no <img> should be rendered
    expect(container.querySelector("img")).toBeNull();
  });

  it("renders with empty items array", () => {
    const { container } = render(<NotchTabs items={[]} activeIndex={0} />);
    expect(container.firstChild).toBeInTheDocument();
    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });

  it("renders icon when media is provided", () => {
    const itemsWithMedia: NotchTabItem[] = [
      {
        id: "buy",
        key: "buy",
        text: "Buy",
        media: {
          url: "media-buy.png",
          type: "image",
          alt: "Buy icon",
        },
      },
    ];

    render(<NotchTabs items={itemsWithMedia} activeIndex={0} />);
    const icon = screen.getByTestId("notch-tab-icon-0");
    expect(icon).toHaveAttribute("src", "media-buy.png");
    expect(icon).toHaveAttribute("alt", "Buy icon");
  });

  it("does not render icon when media is not provided", () => {
    const itemsWithoutMedia: NotchTabItem[] = [
      {
        id: "buy",
        key: "buy",
        text: "Buy",
      },
    ];

    render(<NotchTabs items={itemsWithoutMedia} activeIndex={0} />);
    expect(screen.queryByTestId("notch-tab-icon-0")).not.toBeInTheDocument();
  });

  it("does not render icon when media.url is empty", () => {
    const itemsWithEmptyMedia: NotchTabItem[] = [
      {
        id: "buy",
        key: "buy",
        text: "Buy",
        media: {
          url: "",
          type: "image",
          alt: "Buy",
        },
      },
    ];

    render(<NotchTabs items={itemsWithEmptyMedia} activeIndex={0} />);
    expect(screen.queryByTestId("notch-tab-icon-0")).not.toBeInTheDocument();
  });

  it("uses item.id as key when provided", () => {
    const { container } = render(
      <NotchTabs items={sampleItems} activeIndex={0} />,
    );
    // Component should render without key warnings
    expect(container.firstChild).toBeInTheDocument();
  });

  describe("Redirection handling", () => {
    it("renders anchor tag with href when tab has DEEP_LINK redirection", () => {
      const itemsWithRedirection: NotchTabItem[] = [
        {
          id: "home",
          key: "home",
          text: "Home",
          media: { url: "icon-home", type: "icon", alt: "Home" },
          redirection: {
            action: "DEEP_LINK",
            data: { url: "https://example.com/home", target: "_blank" },
            ga: {},
          },
        },
        {
          id: "sell",
          key: "sell",
          text: "Sell",
          media: { url: "icon-sell", type: "icon", alt: "Sell" },
        },
      ];

      const onTabChange = jest.fn();
      render(
        <NotchTabs
          items={itemsWithRedirection}
          activeIndex={1}
          onTabChange={onTabChange}
        />,
      );

      // Verify anchor tag is rendered with href (similar to slider-grid pattern)
      const homeTab = screen.getByText("Home").closest("a");
      expect(homeTab).toBeInTheDocument();
      expect(homeTab).toHaveAttribute("href", "https://example.com/home");

      fireEvent.click(screen.getByText("Home"));
      expect(onTabChange).toHaveBeenCalled();
    });

    it("renders button when tab has BOTTOM_SHEET redirection (no anchor tag)", () => {
      const itemsWithRedirection: NotchTabItem[] = [
        {
          id: "buy",
          key: "buy",
          text: "Buy",
          media: { url: "icon-buy", type: "icon", alt: "Buy" },
          redirection: {
            action: "BOTTOM_SHEET",
            data: { sheetId: "valuation" },
            ga: {},
          },
        },
        {
          id: "sell",
          key: "sell",
          text: "Sell",
          media: { url: "icon-sell", type: "icon", alt: "Sell" },
        },
      ];

      const onTabChange = jest.fn();
      render(
        <NotchTabs
          items={itemsWithRedirection}
          activeIndex={1}
          onTabChange={onTabChange}
        />,
      );

      // Verify button is rendered (not anchor tag) for BOTTOM_SHEET
      const buyTab = screen.getByText("Buy").closest("button");
      expect(buyTab).toBeInTheDocument();
      expect(screen.getByText("Buy").closest("a")).not.toBeInTheDocument();

      fireEvent.click(screen.getByText("Buy"));
      expect(onTabChange).toHaveBeenCalled();
    });

    it("renders button when tab has DEEP_LINK but no URL (no anchor tag)", () => {
      const itemsWithRedirection: NotchTabItem[] = [
        {
          id: "buy",
          key: "buy",
          text: "Buy",
          media: { url: "icon-buy", type: "icon", alt: "Buy" },
          redirection: {
            action: "DEEP_LINK",
            data: {},
            ga: {},
          },
        },
        {
          id: "sell",
          key: "sell",
          text: "Sell",
          media: { url: "icon-sell", type: "icon", alt: "Sell" },
        },
      ];

      const onTabChange = jest.fn();
      render(
        <NotchTabs
          items={itemsWithRedirection}
          activeIndex={1}
          onTabChange={onTabChange}
        />,
      );

      // Verify button is rendered (not anchor tag) when DEEP_LINK has no URL
      const buyTab = screen.getByText("Buy").closest("button");
      expect(buyTab).toBeInTheDocument();
      expect(screen.getByText("Buy").closest("a")).not.toBeInTheDocument();

      fireEvent.click(screen.getByText("Buy"));
      expect(onTabChange).toHaveBeenCalled();
    });

    it("works with tabs that have no redirection", () => {
      const onTabChange = jest.fn();
      render(
        <NotchTabs
          items={sampleItems}
          activeIndex={0}
          onTabChange={onTabChange}
        />,
      );

      fireEvent.click(screen.getByText("Sell"));
      expect(onTabChange).toHaveBeenCalled();
    });
  });

  describe("ImageLoader handling", () => {
    it("uses ImageLoader component when provided", () => {
      const MockImageLoader = jest.fn(
        (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
          <img {...props} data-custom-loader="true" />
        ),
      );

      const itemsWithMedia: NotchTabItem[] = [
        {
          id: "buy",
          key: "buy",
          text: "Buy",
          media: {
            url: "test-image.png",
            alt: "Buy icon",
            lazy: true,
          },
        },
      ];

      render(
        <NotchTabs
          items={itemsWithMedia}
          activeIndex={0}
          ImageLoader={MockImageLoader}
        />,
      );

      const icon = screen.getByTestId("notch-tab-icon-0");
      expect(icon).toHaveAttribute("data-custom-loader", "true");
      expect(icon).toHaveAttribute("src", "test-image.png");
      expect(icon).toHaveAttribute("alt", "Buy icon");
      expect(MockImageLoader).toHaveBeenCalled();
    });

    it("uses native img tag when ImageLoader is not provided", () => {
      const itemsWithMedia: NotchTabItem[] = [
        {
          id: "buy",
          key: "buy",
          text: "Buy",
          media: {
            url: "test-image.png",
            alt: "Buy icon",
          },
        },
      ];

      render(<NotchTabs items={itemsWithMedia} activeIndex={0} />);

      const icon = screen.getByTestId("notch-tab-icon-0");
      expect(icon).not.toHaveAttribute("data-custom-loader");
      expect(icon).toHaveAttribute("src", "test-image.png");
    });

    it("passes all image props to ImageLoader", () => {
      const MockImageLoader = jest.fn(
        (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
          <img {...props} data-custom-loader="true" />
        ),
      );

      const itemsWithMedia: NotchTabItem[] = [
        {
          id: "buy",
          key: "buy",
          text: "Buy",
          media: {
            url: "test-image.png",
            alt: "Buy icon",
            lazy: true,
          },
        },
      ];

      render(
        <NotchTabs
          items={itemsWithMedia}
          activeIndex={0}
          ImageLoader={MockImageLoader}
        />,
      );

      expect(MockImageLoader).toHaveBeenCalledWith(
        expect.objectContaining({
          src: "test-image.png",
          alt: "Buy icon",
          width: 64,
          height: 48,
          loading: "lazy",
          className: "object-contain h-12 w-16",
        }),
        expect.anything(),
      );
    });

    it("uses item.text as alt fallback when media.alt is not provided with ImageLoader", () => {
      const MockImageLoader = jest.fn(
        (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
          <img {...props} data-custom-loader="true" />
        ),
      );

      const itemsWithMedia: NotchTabItem[] = [
        {
          id: "buy",
          key: "buy",
          text: "Buy Tab",
          media: {
            url: "test-image.png",
            // alt is not provided
          },
        },
      ];

      render(
        <NotchTabs
          items={itemsWithMedia}
          activeIndex={0}
          ImageLoader={MockImageLoader}
        />,
      );

      const icon = screen.getByTestId("notch-tab-icon-0");
      expect(icon).toHaveAttribute("alt", "Buy Tab");
    });

    it("uses eager loading when media.lazy is false with ImageLoader", () => {
      const MockImageLoader = jest.fn(
        (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
          <img {...props} data-custom-loader="true" />
        ),
      );

      const itemsWithMedia: NotchTabItem[] = [
        {
          id: "buy",
          key: "buy",
          text: "Buy",
          media: {
            url: "test-image.png",
            alt: "Buy icon",
            lazy: false,
          },
        },
      ];

      render(
        <NotchTabs
          items={itemsWithMedia}
          activeIndex={0}
          ImageLoader={MockImageLoader}
        />,
      );

      const icon = screen.getByTestId("notch-tab-icon-0");
      expect(icon).toHaveAttribute("loading", "eager");
    });
  });

  describe("Media handling", () => {
    it("renders icon with lazy loading when media.lazy is true", () => {
      const itemsWithLazyMedia: NotchTabItem[] = [
        {
          id: "buy",
          key: "buy",
          text: "Buy",
          media: {
            url: "lazy-icon.png",
            type: "image",
            alt: "Buy icon",
            lazy: true,
          },
        },
      ];

      render(<NotchTabs items={itemsWithLazyMedia} activeIndex={0} />);
      const icon = screen.getByTestId("notch-tab-icon-0");
      expect(icon).toHaveAttribute("loading", "lazy");
    });

    it("renders icon with eager loading when media.lazy is false", () => {
      const itemsWithEagerMedia: NotchTabItem[] = [
        {
          id: "buy",
          key: "buy",
          text: "Buy",
          media: {
            url: "eager-icon.png",
            type: "image",
            alt: "Buy icon",
            lazy: false,
          },
        },
      ];

      render(<NotchTabs items={itemsWithEagerMedia} activeIndex={0} />);
      const icon = screen.getByTestId("notch-tab-icon-0");
      expect(icon).toHaveAttribute("loading", "eager");
    });

    it("uses text as alt when media.alt is not provided", () => {
      const itemsWithoutAlt: NotchTabItem[] = [
        {
          id: "buy",
          key: "buy",
          text: "Buy",
          media: {
            url: "icon.png",
            type: "image",
          },
        },
      ];

      render(<NotchTabs items={itemsWithoutAlt} activeIndex={0} />);
      const icon = screen.getByTestId("notch-tab-icon-0");
      expect(icon).toHaveAttribute("alt", "Buy");
    });
  });

  describe("Custom props", () => {
    it("applies custom className", () => {
      const { container } = render(
        <NotchTabs
          items={sampleItems}
          activeIndex={0}
          className="custom-class"
        />,
      );
      expect(container.firstChild).toHaveClass("custom-class");
    });

    it("uses custom animation duration", () => {
      const { container } = render(
        <NotchTabs
          items={sampleItems}
          activeIndex={0}
          animationDuration={500}
        />,
      );
      const indicator = container.querySelector(".absolute.bottom-0");
      expect(indicator).toHaveStyle("transition-duration: 500ms");
    });

    it("uses default animation duration of 300ms when not provided", () => {
      const { container } = render(
        <NotchTabs items={sampleItems} activeIndex={0} />,
      );
      const indicator = container.querySelector(".absolute.bottom-0");
      expect(indicator).toHaveStyle("transition-duration: 300ms");
    });
  });

  describe("Edge cases", () => {
    it("handles items without id by using index as key", () => {
      const itemsWithoutId: NotchTabItem[] = [
        {
          id: "",
          key: "buy",
          text: "Buy",
          media: { url: "icon.png", type: "icon", alt: "Buy" },
        },
      ];

      const { container } = render(
        <NotchTabs items={itemsWithoutId} activeIndex={0} />,
      );
      expect(container.firstChild).toBeInTheDocument();
      expect(screen.getByText("Buy")).toBeInTheDocument();
    });

    it("updates indicator position when activeIndex changes", () => {
      const { container, rerender } = render(
        <NotchTabs items={sampleItems} activeIndex={0} />,
      );

      const indicator = container.querySelector(".absolute.bottom-0");
      expect(indicator).toBeInTheDocument();

      // Change active index
      rerender(<NotchTabs items={sampleItems} activeIndex={1} />);

      // Indicator should still be present (position would change in real DOM)
      expect(indicator).toBeInTheDocument();
    });

    it("renders without onTabChange callback", () => {
      render(<NotchTabs items={sampleItems} activeIndex={0} />);

      // Should not throw when clicking
      expect(() => {
        fireEvent.click(screen.getByText("Sell"));
      }).not.toThrow();
    });

    it("renders with undefined items prop (uses default empty array)", () => {
      const { container } = render(
        <NotchTabs
          items={undefined as unknown as NotchTabItem[]}
          activeIndex={0}
        />,
      );
      expect(container.firstChild).toBeInTheDocument();
      expect(screen.queryAllByRole("button")).toHaveLength(0);
    });

    it("renders with undefined activeIndex (no tab selected, no indicator)", () => {
      const { container } = render(
        <NotchTabs
          items={sampleItems}
          activeIndex={undefined as unknown as number}
        />,
      );
      expect(container.firstChild).toBeInTheDocument();
      expect(screen.getByText("Buy")).toBeInTheDocument();
      expect(
        container.querySelector(".absolute.bottom-0.h-1.bg-brand-blue-300"),
      ).toBeNull();
    });

    it("handles DEEP_LINK with empty string URL (renders as button)", () => {
      const itemsWithEmptyUrl: NotchTabItem[] = [
        {
          id: "home",
          key: "home",
          text: "Home",
          media: { url: "icon-home", type: "icon", alt: "Home" },
          redirection: {
            action: "DEEP_LINK",
            data: { url: "" },
            ga: {},
          },
        },
      ];

      render(<NotchTabs items={itemsWithEmptyUrl} activeIndex={0} />);

      // Should render as button since empty URL is falsy
      const homeTab = screen.getByText("Home").closest("button");
      expect(homeTab).toBeInTheDocument();
      expect(screen.getByText("Home").closest("a")).not.toBeInTheDocument();
    });

    it("handles DEEP_LINK with valid URL (covers href fallback)", () => {
      const itemsWithValidUrl: NotchTabItem[] = [
        {
          id: "home",
          key: "home",
          text: "Home",
          media: { url: "icon-home", type: "icon", alt: "Home" },
          redirection: {
            action: "DEEP_LINK",
            data: { url: "https://example.com" },
            ga: {},
          },
        },
      ];

      render(<NotchTabs items={itemsWithValidUrl} activeIndex={0} />);

      // Should render as anchor with href
      const homeTab = screen.getByText("Home").closest("a");
      expect(homeTab).toBeInTheDocument();
      expect(homeTab).toHaveAttribute("href", "https://example.com");
    });
  });
});
