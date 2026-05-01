import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import BookingDetailCard from "./index";

jest.mock("@cspl/line-title", () => () => (
  <div data-testid="line-title">LineTitle</div>
));

const CustomImageLoader = (
  props: React.ImgHTMLAttributes<HTMLImageElement>,
) => <img data-testid="custom-image" {...props} />;

describe("BookingDetailCard", () => {
  const defaultProps = {
    data: {
      items: [],
      ctas: [],
    },
    widgetHeader: undefined,
    handleCtaClick: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders without crashing when data is empty", () => {
    render(<BookingDetailCard {...defaultProps} />);
    expect(document.querySelector(".flex.flex-col")).toBeInTheDocument();
  });

  it("renders widget header when provided", () => {
    render(
      <BookingDetailCard
        {...defaultProps}
        widgetHeader={{ title: "Test Header" }}
      />,
    );
    expect(screen.getByTestId("line-title")).toBeInTheDocument();
  });

  it("renders detail items with icon type", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [
          {
            media: {
              type: "icon" as const,
              icon: { name: "test-icon", color: "#ff0000" },
            },
            title: { text: "Title 1", color: "#000000" },
            subTitle: { text: "Subtitle 1", color: "#666666" },
          },
        ],
        ctas: [],
      },
    };

    render(<BookingDetailCard {...props} />);
    expect(screen.getByText("Title 1")).toBeInTheDocument();
    expect(screen.getByText("Subtitle 1")).toBeInTheDocument();
    expect(document.querySelector(".test-icon")).toBeTruthy();
  });

  it("renders detail items with image type using ImageLoader", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [
          {
            media: {
              type: "image" as const,
              url: "https://example.com/image.jpg",
              alt: "Test Image",
            },
            title: { text: "Image Title" },
          },
        ],
        ctas: [],
      },
      ImageLoader: CustomImageLoader,
    };

    render(<BookingDetailCard {...props} />);
    expect(screen.getByText("Image Title")).toBeInTheDocument();
    expect(screen.getByTestId("custom-image")).toBeInTheDocument();
  });

  it("renders detail items with image type using native img when ImageLoader not provided", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [
          {
            media: {
              type: "image" as const,
              url: "https://example.com/image.jpg",
              alt: "Test Image",
            },
            title: { text: "Image Title" },
          },
        ],
        ctas: [],
      },
    };

    const { container } = render(<BookingDetailCard {...props} />);
    expect(screen.getByText("Image Title")).toBeInTheDocument();
    const img = container.querySelector("img");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "https://example.com/image.jpg");
  });

  it("renders multiple detail items with dividers between them", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [
          { title: { text: "Item 1" } },
          { title: { text: "Item 2" } },
          { title: { text: "Item 3" } },
        ],
        ctas: [],
      },
    };

    const { container } = render(<BookingDetailCard {...props} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
    expect(screen.getByText("Item 2")).toBeInTheDocument();
    expect(screen.getByText("Item 3")).toBeInTheDocument();
    // Check for dividers between items
    const dividers = container.querySelectorAll(".border-dashed");
    expect(dividers.length).toBe(2); // 2 dividers between 3 items
  });

  it("renders CTA buttons when provided", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [],
        ctas: [
          { text: "Primary CTA", variant: "primary" as const },
          { text: "Secondary CTA", variant: "secondary" as const },
        ],
      },
    };

    render(<BookingDetailCard {...props} />);
    expect(screen.getByText("Primary CTA")).toBeInTheDocument();
    expect(screen.getByText("Secondary CTA")).toBeInTheDocument();
  });

  it("calls handleCtaClick when CTA is clicked", () => {
    const handleCtaClick = jest.fn();
    const props = {
      ...defaultProps,
      data: {
        items: [],
        ctas: [{ text: "Click Me", variant: "primary" as const }],
      },
      handleCtaClick,
    };

    render(<BookingDetailCard {...props} />);
    fireEvent.click(screen.getByText("Click Me"));
    expect(handleCtaClick).toHaveBeenCalledTimes(1);
    expect(handleCtaClick).toHaveBeenCalledWith(
      expect.objectContaining({ text: "Click Me", variant: "primary" }),
    );
  });

  it("handles CTA click safely when handleCtaClick is not provided", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [],
        ctas: [{ text: "Click Me" }],
      },
      handleCtaClick: undefined,
    };

    expect(() => {
      render(<BookingDetailCard {...props} />);
      fireEvent.click(screen.getByText("Click Me"));
    }).not.toThrow();
  });

  it("renders disabled CTA button when disabled is true", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [],
        ctas: [{ text: "Disabled CTA", disabled: true }],
      },
    };

    render(<BookingDetailCard {...props} />);
    const button = screen.getByRole("button", { name: "Disabled CTA" });
    expect(button).toBeDisabled();
  });

  it("applies title and subtitle colors when provided", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [
          {
            title: { text: "Colored Title", color: "#ff0000" },
            subTitle: { text: "Colored Subtitle", color: "#00ff00" },
          },
        ],
        ctas: [],
      },
    };

    render(<BookingDetailCard {...props} />);
    const title = screen.getByText("Colored Title");
    const subtitle = screen.getByText("Colored Subtitle");
    expect(title).toHaveStyle({ color: "#ff0000" });
    expect(subtitle).toHaveStyle({ color: "#00ff00" });
  });

  it("applies icon color when provided", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [
          {
            media: {
              type: "icon" as const,
              icon: { name: "colored-icon", color: "#0000ff" },
            },
            title: { text: "With Icon" },
          },
        ],
        ctas: [],
      },
    };

    const { container } = render(<BookingDetailCard {...props} />);
    const icon = container.querySelector(".colored-icon") as HTMLElement;
    expect(icon).toHaveStyle({ color: "#0000ff" });
  });

  it("does not render media section when neither icon nor image is provided", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [
          {
            title: { text: "No Media" },
          },
        ],
        ctas: [],
      },
    };

    render(<BookingDetailCard {...props} />);
    expect(screen.getByText("No Media")).toBeInTheDocument();
    expect(screen.queryByTestId("custom-image")).not.toBeInTheDocument();
  });

  it("uses title as fallback when text is not provided in CTA", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [],
        ctas: [{ title: "Fallback Title" }],
      },
    };

    render(<BookingDetailCard {...props} />);
    expect(screen.getByText("Fallback Title")).toBeInTheDocument();
  });

  it("uses type as variant fallback when variant is not provided", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [],
        ctas: [{ text: "Type Variant", type: "SECONDARY" }],
      },
    };

    render(<BookingDetailCard {...props} />);
    expect(screen.getByText("Type Variant")).toBeInTheDocument();
  });

  it("does not render widget header when widgetHeader is empty object", () => {
    render(<BookingDetailCard {...defaultProps} widgetHeader={{}} />);
    expect(screen.queryByTestId("line-title")).not.toBeInTheDocument();
  });

  it("does not render CTA section when ctas array is empty", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [{ title: { text: "Item" } }],
        ctas: [],
      },
    };

    const { container } = render(<BookingDetailCard {...props} />);
    const ctaSection = container.querySelector(".border-t.border-slate-200");
    expect(ctaSection).not.toBeInTheDocument();
  });

  it("renders with default empty data when data prop is undefined", () => {
    render(<BookingDetailCard {...defaultProps} data={undefined} />);
    expect(document.querySelector(".flex.flex-col")).toBeInTheDocument();
  });

  it("renders multiple CTAs with gap between them", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [],
        ctas: [
          { text: "CTA 1", variant: "primary" as const },
          { text: "CTA 2", variant: "secondary" as const },
          { text: "CTA 3", variant: "tertiary" as const },
        ],
      },
    };

    const { container } = render(<BookingDetailCard {...props} />);
    expect(screen.getByText("CTA 1")).toBeInTheDocument();
    expect(screen.getByText("CTA 2")).toBeInTheDocument();
    expect(screen.getByText("CTA 3")).toBeInTheDocument();
    // CTA wrapper should have gap class
    const ctaWrapper = container.querySelector(".gap-120");
    expect(ctaWrapper).toBeInTheDocument();
  });

  it("renders widget header with description", () => {
    render(
      <BookingDetailCard
        {...defaultProps}
        widgetHeader={{
          title: "Test Header",
          description: "Test Description",
        }}
      />,
    );
    expect(screen.getByTestId("line-title")).toBeInTheDocument();
  });

  it("passes ctaItem to handleCtaClick with all properties", () => {
    const handleCtaClick = jest.fn();
    const props = {
      ...defaultProps,
      data: {
        items: [],
        ctas: [
          {
            text: "Full CTA",
            variant: "primary" as const,
            disabled: false,
            redirection: { url: "/test" },
          },
        ],
      },
      handleCtaClick,
    };

    render(<BookingDetailCard {...props} />);
    fireEvent.click(screen.getByText("Full CTA"));
    expect(handleCtaClick).toHaveBeenCalledWith(
      expect.objectContaining({
        text: "Full CTA",
        variant: "primary",
        disabled: false,
        redirection: { url: "/test" },
      }),
    );
  });

  it("handles item with undefined values gracefully", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [
          {} as never, // empty item to trigger fallback
        ],
        ctas: [],
      },
    };

    const { container } = render(<BookingDetailCard {...props} />);
    // Should render the detail item wrapper even with empty item
    expect(container.querySelector(".flex.items-start")).toBeInTheDocument();
  });

  it("handles undefined item in items array (triggers item || {} fallback)", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [
          undefined as never, // undefined item to trigger || {} fallback on line 31
        ],
        ctas: [],
      },
    };

    const { container } = render(<BookingDetailCard {...props} />);
    // Should render without crashing
    expect(container.querySelector(".flex.flex-col")).toBeInTheDocument();
  });

  it("handles null item in items array", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [
          null as never, // null item to trigger || {} fallback
        ],
        ctas: [],
      },
    };

    const { container } = render(<BookingDetailCard {...props} />);
    // Should render without crashing
    expect(container.querySelector(".flex.flex-col")).toBeInTheDocument();
  });

  it("renders icon without color (no style applied)", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [
          {
            media: {
              type: "icon" as const,
              icon: { name: "no-color-icon" },
            },
            title: { text: "Icon Without Color" },
          },
        ],
        ctas: [],
      },
    };

    const { container } = render(<BookingDetailCard {...props} />);
    const icon = container.querySelector(".no-color-icon") as HTMLElement;
    expect(icon).toBeInTheDocument();
    // Icon should not have inline color style
    expect(icon.style.color).toBe("");
  });

  it("renders subtitle without color (no style applied)", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [
          {
            title: { text: "Title" },
            subTitle: { text: "Subtitle Without Color" },
          },
        ],
        ctas: [],
      },
    };

    render(<BookingDetailCard {...props} />);
    const subtitle = screen.getByText("Subtitle Without Color");
    expect(subtitle).toBeInTheDocument();
    // Subtitle should not have inline color style
    expect(subtitle).not.toHaveAttribute("style");
  });

  it("handles CTA with neither text nor title provided (empty string fallback)", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [],
        ctas: [{ variant: "primary" as const }],
      },
    };

    // Should not throw when CTA has no text or title
    expect(() => render(<BookingDetailCard {...props} />)).not.toThrow();
    // CTA wrapper section should still render
    const ctaWrapper = document.querySelector(".border-t");
    expect(ctaWrapper).toBeInTheDocument();
  });

  it("handles image type media without url", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [
          {
            media: {
              type: "image" as const,
              // No url provided
            },
            title: { text: "Image Without URL" },
          },
        ],
        ctas: [],
      },
    };

    render(<BookingDetailCard {...props} />);
    expect(screen.getByText("Image Without URL")).toBeInTheDocument();
    // No image should be rendered
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("renders title without color (no style applied)", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [
          {
            title: { text: "Title Without Color" },
          },
        ],
        ctas: [],
      },
    };

    render(<BookingDetailCard {...props} />);
    const title = screen.getByText("Title Without Color");
    expect(title).toBeInTheDocument();
    // Title should not have inline color style
    expect(title).not.toHaveAttribute("style");
  });

  it("renders image with default empty alt when alt not provided", () => {
    const props = {
      ...defaultProps,
      data: {
        items: [
          {
            media: {
              type: "image" as const,
              url: "https://example.com/image.jpg",
              // No alt provided
            },
            title: { text: "Image Title" },
          },
        ],
        ctas: [],
      },
    };

    const { container } = render(<BookingDetailCard {...props} />);
    const img = container.querySelector("img");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("alt", "");
  });
});
