import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import SeoStaticBanner from "./index";
import type { BannerImageItem } from "./types";

const mockButton = jest.fn(
  ({ cta, onClick }: { cta: { text: string }; onClick?: () => void }) => (
    <button type="button" onClick={onClick}>
      {cta.text}
    </button>
  ),
);

jest.mock("@cspl/button", () => ({
  __esModule: true,
  default: (props: { cta: { text: string }; onClick?: () => void }) =>
    mockButton(props),
}));

const mockSliderCarousel = jest.fn(
  ({
    items,
    showDots,
    dotsConfiguration,
    onView,
    onItemClick,
    aspectRatioValue,
  }: {
    items: React.ReactNode[];
    showDots?: boolean;
    dotsConfiguration?: Record<string, string>;
    onView?: (item: React.ReactNode, index: number) => void;
    onItemClick?: (
      e: React.MouseEvent,
      item: React.ReactNode,
      index: number,
    ) => void;
    aspectRatioValue?: string;
  }) => {
    React.useEffect(() => {
      if (items?.length) onView?.(items[0], 0);
    }, [items, onView]);

    return (
      <div data-testid="mock-slider" data-aspect-ratio={aspectRatioValue}>
        {items.map((item, index) => (
          <div
            key={index}
            data-testid={`mock-slide-${index}`}
            onClick={(e) => onItemClick?.(e, item, index)}
          >
            {item}
          </div>
        ))}
        {showDots && (
          <div
            data-testid="mock-dots"
            data-active={dotsConfiguration?.active}
            data-inactive={dotsConfiguration?.inactive}
          />
        )}
      </div>
    );
  },
);

jest.mock("@cspl/slider-carousel", () => ({
  __esModule: true,
  default: (props: {
    items: React.ReactNode[];
    showDots?: boolean;
    dotsConfiguration?: Record<string, string>;
    onView?: (item: React.ReactNode, index: number) => void;
    onItemClick?: (
      e: React.MouseEvent,
      item: React.ReactNode,
      index: number,
    ) => void;
    aspectRatioValue?: string;
  }) => mockSliderCarousel(props),
}));

const TEST_IMAGES: BannerImageItem[] = [
  {
    id: "img-1",
    url: "https://example.com/slide1.png",
    alt: "Slide 1",
    title: "Check complete service history report",
    subtitle: "Get verified service history",
    text: "Buy now",
    textAlignment: "left",
  },
  {
    id: "img-2",
    url: "https://example.com/slide2.png",
    alt: "Slide 2",
    title: "Verify PUC status",
    subtitle: "Ensure certificate validity",
    text: "Verify now",
    textAlignment: "center",
  },
];

describe("SeoStaticBanner", () => {
  beforeEach(() => {
    mockButton.mockClear();
    mockSliderCarousel.mockClear();
  });

  it("renders nothing when images is empty", () => {
    const { container } = render(<SeoStaticBanner images={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders h1 title and subtitle from slide data", () => {
    render(<SeoStaticBanner images={TEST_IMAGES} />);

    const heading = screen.getAllByRole("heading", { level: 1 })[0];
    expect(heading).toHaveTextContent("Check complete service history report");
    expect(
      screen.getByText("Get verified service history"),
    ).toBeInTheDocument();
  });

  it("applies per-slide text alignment classes", () => {
    const { container } = render(<SeoStaticBanner images={TEST_IMAGES} />);

    const heading = screen.getAllByRole("heading", { level: 1 })[0];
    expect(heading).toHaveClass("text-left");

    const overlay = container.querySelector("h1")?.parentElement;
    expect(overlay).toHaveClass("items-start");
    expect(screen.getByText("Get verified service history")).toHaveClass(
      "text-left",
    );
  });

  it("uses fallback heading and subtitle when slide values are empty", () => {
    render(
      <SeoStaticBanner
        images={[{ ...TEST_IMAGES[0], title: "", subtitle: "" }]}
        heading="Fallback Heading"
        subtitle="Fallback Subtitle"
      />,
    );

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Fallback Heading",
    );
    expect(screen.getByText("Fallback Subtitle")).toBeInTheDocument();
  });

  it("keeps 8px gap between subtitle and CTA", () => {
    render(<SeoStaticBanner images={TEST_IMAGES} />);

    const cta = screen.getByRole("button", { name: "Buy now" });
    expect(cta.parentElement).toHaveClass("mt-[8px]");
  });

  it("calls onView with first image and index", () => {
    const onView = jest.fn();
    render(<SeoStaticBanner images={TEST_IMAGES} onView={onView} />);

    expect(onView).toHaveBeenCalledWith(TEST_IMAGES[0], 0);
  });

  it("calls onItemClick with the correct image when CTA is clicked", () => {
    const onItemClick = jest.fn();
    render(<SeoStaticBanner images={TEST_IMAGES} onItemClick={onItemClick} />);

    fireEvent.click(screen.getByRole("button", { name: "Buy now" }));

    expect(onItemClick).toHaveBeenCalledWith(
      expect.any(Object),
      TEST_IMAGES[0],
    );
  });

  it("passes aspectRatioValue directly to slider", () => {
    render(<SeoStaticBanner images={TEST_IMAGES} aspectRatioValue="4/5" />);

    const sliderProps = mockSliderCarousel.mock.calls[0]?.[0] as {
      aspectRatioValue?: string;
    };
    expect(sliderProps.aspectRatioValue).toBe("4/5");
  });

  it("uses updated dot configuration", () => {
    render(<SeoStaticBanner images={TEST_IMAGES} />);

    const sliderProps = mockSliderCarousel.mock.calls[0]?.[0] as {
      showDots?: boolean;
      dotsConfiguration?: Record<string, string>;
    };

    expect(sliderProps.showDots).toBe(true);
    expect(sliderProps.dotsConfiguration?.active).toContain("w-[8px]");
    expect(sliderProps.dotsConfiguration?.active).toContain("h-[8px]");
    expect(sliderProps.dotsConfiguration?.active).toContain("bg-white");

    expect(sliderProps.dotsConfiguration?.inactive).toContain("w-[4px]");
    expect(sliderProps.dotsConfiguration?.inactive).toContain("h-[4px]");
    expect(sliderProps.dotsConfiguration?.inactive).toContain("bg-white");
    expect(sliderProps.dotsConfiguration?.inactive).toContain("opacity-70");
  });

  it("hides dots for a single image", () => {
    render(<SeoStaticBanner images={[TEST_IMAGES[0]]} />);

    const sliderProps = mockSliderCarousel.mock.calls[0]?.[0] as {
      showDots?: boolean;
    };

    expect(sliderProps.showDots).toBe(false);
  });
});
