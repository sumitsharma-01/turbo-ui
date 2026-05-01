import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import SeoRotatingCarousel from "./index";
import { Modes } from "../../../../utils/mode";

// Mock dependencies
jest.mock("@cspl/carousel", () => ({
  __esModule: true,
  default: ({
    children,
    configuration,
    onSlideClick,
    onChange,
    slideWidth,
    aspectRatio,
    hideOverflow,
    marginBottom,
  }: {
    children: React.ReactNode[];
    configuration?: {
      theme?: string;
      autoPlay?: boolean;
      autoPlayInterval?: number;
      showDots?: boolean;
      showArrows?: boolean;
      addExtraPadding?: boolean;
      disableScaling?: boolean;
    };
    onSlideClick?: (event: React.MouseEvent, index: number) => void;
    onChange?: (index: number) => void;
    slideWidth?: string;
    aspectRatio?: string | number;
    hideOverflow?: boolean;
    marginBottom?: string;
  }) => (
    <div
      data-testid="carousel"
      data-mode={configuration?.theme}
      data-slide-width={slideWidth}
      data-aspect-ratio={aspectRatio}
      data-hide-overflow={hideOverflow}
      data-margin-bottom={marginBottom}
      data-autoplay={configuration?.autoPlay}
      data-show-dots={configuration?.showDots}
      data-show-arrows={configuration?.showArrows}
    >
      <button
        type="button"
        data-testid="carousel-change"
        onClick={() => onChange?.(1)}
      >
        change
      </button>
      {React.Children.map(children, (child, index) => (
        <div
          key={index}
          onClick={(e) => onSlideClick?.(e, index)}
          data-testid={`slide-${index}`}
        >
          {child}
        </div>
      ))}
    </div>
  ),
}));

jest.mock("@cspl/line-title", () => ({
  __esModule: true,
  default: ({
    widgetHeader,
    mode,
  }: {
    widgetHeader?: { title?: string; subTitle?: string; description?: string };
    mode?: string;
  }) => (
    <div data-testid="line-title" data-mode={mode}>
      {widgetHeader?.title && <div>{widgetHeader.title}</div>}
      {widgetHeader?.subTitle && <div>{widgetHeader.subTitle}</div>}
      {widgetHeader?.description && <div>{widgetHeader.description}</div>}
    </div>
  ),
}));

jest.mock("@cspl/button", () => ({
  __esModule: true,
  default: ({
    cta,
    onClick,
  }: {
    cta: { text: string; variant?: string; size?: string };
    onClick?: () => void;
  }) => (
    <button onClick={onClick} data-variant={cta.variant} data-size={cta.size}>
      {cta.text}
    </button>
  ),
}));

describe("SeoRotatingCarousel", () => {
  const defaultConfiguration = {
    aspectRatioValue: "16/9",
    aspectRatio: "16/9",
    theme: Modes.Light,
    backgroundColor: "#ffffff",
    autoPlay: false,
    autoPlayInterval: 3000,
    addExtraPadding: false,
    disableScaling: false,
    showDots: false,
    showArrows: false,
  };

  const sampleMediaList = [
    {
      media: {
        url: "https://example.com/image1.jpg",
        alt: "Slide 1 Alt Text",
      },
      heading: "Slide 1 Heading",
      subHeading: "Slide 1 SubHeading",
      contentPosition: "top" as const,
    },
    {
      media: {
        url: "https://example.com/image2.jpg",
        alt: "Slide 2 Alt Text",
      },
      heading: "Slide 2 Heading",
      subHeading: "Slide 2 SubHeading",
      contentPosition: "bottom" as const,
    },
    {
      media: {
        url: "https://example.com/image3.jpg",
        alt: "Slide 3 Alt Text",
      },
      heading: "Slide 3 Heading",
      subHeading: "Slide 3 SubHeading",
    },
  ];

  it("renders without crashing", () => {
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
      />,
    );
    expect(screen.getByTestId("carousel")).toBeInTheDocument();
  });

  it("renders null when mediaList is empty", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={[]}
        configuration={defaultConfiguration}
      />,
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders all slide items with heading and subHeading", () => {
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
      />,
    );
    expect(screen.getByText("Slide 1 Heading")).toBeInTheDocument();
    expect(screen.getByText("Slide 1 SubHeading")).toBeInTheDocument();
    expect(screen.getByText("Slide 2 Heading")).toBeInTheDocument();
    expect(screen.getByText("Slide 2 SubHeading")).toBeInTheDocument();
    expect(screen.getByText("Slide 3 Heading")).toBeInTheDocument();
    expect(screen.getByText("Slide 3 SubHeading")).toBeInTheDocument();
  });

  it("renders all images with correct src and alt attributes", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
      />,
    );
    const images = container.querySelectorAll("img");
    expect(images).toHaveLength(3);
    expect(images[0]).toHaveAttribute("src", "https://example.com/image1.jpg");
    expect(images[0]).toHaveAttribute("alt", "Slide 1 Alt Text");
    expect(images[1]).toHaveAttribute("src", "https://example.com/image2.jpg");
    expect(images[1]).toHaveAttribute("alt", "Slide 2 Alt Text");
    expect(images[2]).toHaveAttribute("src", "https://example.com/image3.jpg");
    expect(images[2]).toHaveAttribute("alt", "Slide 3 Alt Text");
  });

  it("renders widget header when provided", () => {
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
        widgetHeader={{
          title: "Featured Collection",
          subTitle: "New Arrivals",
          description: "Check out our latest products",
        }}
      />,
    );
    expect(screen.getByTestId("line-title")).toBeInTheDocument();
    expect(screen.getByText("Featured Collection")).toBeInTheDocument();
    expect(screen.getByText("New Arrivals")).toBeInTheDocument();
    expect(
      screen.getByText("Check out our latest products"),
    ).toBeInTheDocument();
  });

  it("does not render widget header when not provided", () => {
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
      />,
    );
    expect(screen.queryByTestId("line-title")).not.toBeInTheDocument();
  });

  it("passes correct mode to LineTitle", () => {
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={{ ...defaultConfiguration, theme: Modes.Dark }}
        widgetHeader={{
          title: "Test Title",
        }}
      />,
    );
    const lineTitle = screen.getByTestId("line-title");
    expect(lineTitle).toHaveAttribute("data-mode", "dark");
  });

  it("renders CTA button when provided", () => {
    const onClickMock = jest.fn();
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
        cta={{
          text: "Shop Now",
          variant: "primary",
          size: "medium",
          redirection: { action: "DEEP_LINK", data: {}, ga: {} },
        }}
        onPrimaryCTAClick={onClickMock}
      />,
    );
    const button = screen.getByText("Shop Now");
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("data-variant", "primary");
    expect(button).toHaveAttribute("data-size", "medium");
    fireEvent.click(button);
    expect(onClickMock).toHaveBeenCalledTimes(1);
  });

  it("does not render CTA button when not provided", () => {
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
      />,
    );
    expect(screen.queryByText("Shop Now")).not.toBeInTheDocument();
  });

  it("does not render CTA button when cta.text is empty", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
        cta={{
          text: "",
          redirection: { action: "DEEP_LINK", data: {}, ga: {} },
        }}
      />,
    );
    // Should not render CTA button wrapper (button with data-variant attribute)
    const ctaButton = container.querySelector("[data-variant]");
    expect(ctaButton).not.toBeInTheDocument();
  });

  it("renders CTA button with default variant in light mode", () => {
    const onClickMock = jest.fn();
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
        cta={{
          text: "View All",
          redirection: { action: "DEEP_LINK", data: {}, ga: {} },
        }}
        onPrimaryCTAClick={onClickMock}
      />,
    );
    const button = screen.getByText("View All");
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("data-variant", "primary");
    expect(button).toHaveAttribute("data-size", "medium");
  });

  it("renders CTA button with white variant in dark mode when variant not provided", () => {
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={{ ...defaultConfiguration, theme: Modes.Dark }}
        cta={{
          text: "View All",
          redirection: { action: "DEEP_LINK", data: {}, ga: {} },
        }}
      />,
    );
    const button = screen.getByText("View All");
    expect(button).toHaveAttribute("data-variant", "white");
  });

  it("applies content position top correctly", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={[sampleMediaList[0]]}
        configuration={defaultConfiguration}
      />,
    );
    const contentWrapper = container.querySelector(".top-0");
    expect(contentWrapper).toBeInTheDocument();
    expect(contentWrapper).toHaveClass("top-0");
  });

  it("applies content position bottom correctly", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={[sampleMediaList[1]]}
        configuration={defaultConfiguration}
      />,
    );
    const contentWrapper = container.querySelector(".bottom-0");
    expect(contentWrapper).toBeInTheDocument();
    expect(contentWrapper).toHaveClass("bottom-0");
  });

  it("defaults to top content position when not specified", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={[sampleMediaList[2]]}
        configuration={defaultConfiguration}
      />,
    );
    const contentWrapper = container.querySelector(".top-0");
    expect(contentWrapper).toBeInTheDocument();
  });

  it("applies correct heading styling", () => {
    render(
      <SeoRotatingCarousel
        mediaList={[sampleMediaList[0]]}
        configuration={defaultConfiguration}
      />,
    );
    const heading = screen.getByText("Slide 1 Heading");
    expect(heading.tagName).toBe("H4");
    expect(heading).toHaveClass(
      "text-fs-170",
      "font-semibold",
      "line-clamp-2",
      "text-slate-900",
    );
  });

  it("applies correct subHeading styling", () => {
    render(
      <SeoRotatingCarousel
        mediaList={[sampleMediaList[0]]}
        configuration={defaultConfiguration}
      />,
    );
    const subHeading = screen.getByText("Slide 1 SubHeading");
    expect(subHeading.tagName).toBe("P");
    expect(subHeading).toHaveClass(
      "text-fs-130",
      "font-normal",
      "line-clamp-2",
      "text-slate-600",
    );
  });

  it("handles slide click event", () => {
    const onItemClickMock = jest.fn();
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
        onItemClick={onItemClickMock}
      />,
    );

    // Click on the first slide
    const firstSlide = screen.getByTestId("slide-0");
    fireEvent.click(firstSlide);

    expect(onItemClickMock).toHaveBeenCalledTimes(1);
    expect(onItemClickMock).toHaveBeenCalledWith(
      expect.anything(),
      sampleMediaList[0],
      0,
    );
  });

  it("handles slide click on second slide", () => {
    const onItemClickMock = jest.fn();
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
        onItemClick={onItemClickMock}
      />,
    );

    const secondSlide = screen.getByTestId("slide-1");
    fireEvent.click(secondSlide);

    expect(onItemClickMock).toHaveBeenCalledWith(
      expect.anything(),
      sampleMediaList[1],
      1,
    );
  });

  it("calls onView when carousel index changes", () => {
    const onViewMock = jest.fn();
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
        onView={onViewMock}
      />,
    );

    fireEvent.click(screen.getByTestId("carousel-change"));
    expect(onViewMock).toHaveBeenCalledTimes(1);
    expect(onViewMock).toHaveBeenCalledWith(sampleMediaList[1], 1);
  });

  it("applies light theme correctly", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
      />,
    );
    const carousel = screen.getByTestId("carousel");
    expect(carousel).toHaveAttribute("data-mode", "light");

    const section = container.querySelector("section");
    expect(section).toHaveClass("text-neutral-900");
  });

  it("applies dark theme correctly", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={{ ...defaultConfiguration, theme: Modes.Dark }}
      />,
    );
    const carousel = screen.getByTestId("carousel");
    expect(carousel).toHaveAttribute("data-mode", "dark");

    const section = container.querySelector("section");
    expect(section).toHaveClass("text-white-500");
  });

  it("passes carousel configuration correctly", () => {
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={{
          ...defaultConfiguration,
          autoPlay: true,
          autoPlayInterval: 5000,
          showDots: true,
          showArrows: true,
          aspectRatioValue: "4/3",
        }}
      />,
    );

    const carousel = screen.getByTestId("carousel");
    expect(carousel).toHaveAttribute("data-autoplay", "true");
    expect(carousel).toHaveAttribute("data-show-dots", "true");
    expect(carousel).toHaveAttribute("data-show-arrows", "true");
    expect(carousel).toHaveAttribute("data-aspect-ratio", "4/3");
  });

  it("applies correct aspect ratio to slide container", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={{ ...defaultConfiguration, aspectRatioValue: "4/3" }}
      />,
    );
    const slides = container.querySelectorAll(".rounded-200");
    expect(slides[0]).toHaveStyle("aspect-ratio: 4/3");
  });

  it("handles auto aspect ratio", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={{ ...defaultConfiguration, aspectRatioValue: "auto" }}
      />,
    );
    const slides = container.querySelectorAll(".rounded-200");
    // Should not have inline aspect-ratio style when auto
    expect(slides[0]).not.toHaveStyle("aspect-ratio: auto");
  });

  it("applies border-radius to slide containers", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
      />,
    );
    const slides = container.querySelectorAll(".rounded-200");
    expect(slides).toHaveLength(3);
  });

  it("applies padding to overlay content", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
      />,
    );
    const contentWrappers = container.querySelectorAll(".p-200");
    expect(contentWrappers).toHaveLength(3);
  });

  it("applies gap between heading and subHeading", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
      />,
    );
    const contentWrappers = container.querySelectorAll(".gap-20");
    expect(contentWrappers).toHaveLength(3);
  });

  it("applies correct styling to slide container", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={[sampleMediaList[0]]}
        configuration={defaultConfiguration}
      />,
    );
    const slideContainer = container.querySelector(".rounded-200");
    expect(slideContainer).toHaveClass(
      "relative",
      "w-full",
      "overflow-hidden",
      "cursor-pointer",
    );
  });

  it("applies correct styling to overlay content wrapper", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={[sampleMediaList[0]]}
        configuration={defaultConfiguration}
      />,
    );
    // Select the overlay content wrapper specifically (has z-10, not z-0)
    const overlayWrapper = container.querySelector(".absolute.z-10");
    expect(overlayWrapper).toBeInTheDocument();
    expect(overlayWrapper).toHaveClass(
      "left-0",
      "right-0",
      "z-10",
      "flex",
      "flex-col",
    );
  });

  it("renders with all props combined", () => {
    const onItemClickMock = jest.fn();
    const onCtaClickMock = jest.fn();
    const onViewMock = jest.fn();

    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={{
          ...defaultConfiguration,
          autoPlay: true,
          showDots: true,
          showArrows: true,
          aspectRatioValue: "3/2",
          theme: Modes.Dark,
          backgroundColor: "#000000",
        }}
        widgetHeader={{
          title: "Featured Products",
          subTitle: "Shop Now",
        }}
        cta={{
          text: "View All",
          variant: "secondary",
          size: "large",
          redirection: { action: "DEEP_LINK", data: {}, ga: {} },
        }}
        onItemClick={onItemClickMock}
        onPrimaryCTAClick={onCtaClickMock}
        onView={onViewMock}
        slideWidth="70%"
        className="custom-class"
      />,
    );

    expect(screen.getByText("Featured Products")).toBeInTheDocument();
    expect(screen.getByText("View All")).toBeInTheDocument();
    expect(screen.getByText("Slide 1 Heading")).toBeInTheDocument();
    expect(screen.getByTestId("carousel")).toHaveAttribute("data-mode", "dark");
  });

  it("handles image error with fallback URL", () => {
    const itemWithFallback = [
      {
        ...sampleMediaList[0],
        media: {
          ...sampleMediaList[0].media,
          fallbackUrl: "https://example.com/fallback.jpg",
        },
      },
    ];

    const { container } = render(
      <SeoRotatingCarousel
        mediaList={itemWithFallback}
        configuration={defaultConfiguration}
      />,
    );

    const image = container.querySelector("img");
    expect(image).toBeInTheDocument();

    if (image) {
      fireEvent.error(image);
      expect(image).toHaveAttribute("src", "https://example.com/fallback.jpg");
    }
  });

  it("handles image error without fallback URL", () => {
    const itemWithoutFallback = [
      {
        media: {
          url: "https://example.com/broken-image.jpg",
          alt: "Broken Image",
        },
        heading: "Test Heading",
        subHeading: "Test SubHeading",
      },
    ];

    const { container } = render(
      <SeoRotatingCarousel
        mediaList={itemWithoutFallback}
        configuration={defaultConfiguration}
      />,
    );

    const image = container.querySelector("img");
    expect(image).toBeInTheDocument();

    if (image) {
      const originalSrc = image.getAttribute("src");
      fireEvent.error(image);
      expect(image).toHaveAttribute("src", originalSrc);
    }
  });

  it("handles missing alt attribute on image", () => {
    const itemWithEmptyAlt = [
      {
        media: {
          url: "https://example.com/image.jpg",
          alt: "",
        },
        heading: "Test Heading",
        subHeading: "Test SubHeading",
      },
    ];

    const { container } = render(
      <SeoRotatingCarousel
        mediaList={itemWithEmptyAlt}
        configuration={defaultConfiguration}
      />,
    );

    const image = container.querySelector("img");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("alt", "");
  });

  it("uses custom ImageLoader when provided", () => {
    const CustomImageLoader = jest.fn(
      (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
        <img {...props} data-custom-loader="true" />
      ),
    );

    const { container } = render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
        ImageLoader={CustomImageLoader}
      />,
    );

    // Verify custom loader was called for each slide
    expect(CustomImageLoader).toHaveBeenCalledTimes(3);

    // Verify custom loader images are rendered
    const customImages = container.querySelectorAll(
      '[data-custom-loader="true"]',
    );
    expect(customImages).toHaveLength(3);
  });

  it("uses regular img tag when ImageLoader not provided", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
      />,
    );

    const images = container.querySelectorAll("img");
    expect(images).toHaveLength(3);
    expect(images[0]).not.toHaveAttribute("data-custom-loader");
  });

  it("handles non-percentage slideWidth", () => {
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
        slideWidth="300px"
      />,
    );

    const carousel = screen.getByTestId("carousel");
    expect(carousel).toBeInTheDocument();
    // Non-percentage slideWidth should default to "60%"
    expect(carousel).toHaveAttribute("data-slide-width", "60%");
  });

  it("handles percentage slideWidth", () => {
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
        slideWidth="80%"
      />,
    );

    const carousel = screen.getByTestId("carousel");
    expect(carousel).toHaveAttribute("data-slide-width", "80%");
  });

  it("applies background color from configuration", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={{
          ...defaultConfiguration,
          backgroundColor: "#ff0000",
        }}
      />,
    );

    const section = container.querySelector("section");
    expect(section).toHaveStyle("background-color: #ff0000");
  });

  it("passes className to Carousel component", () => {
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
        className="my-custom-class"
      />,
    );

    expect(screen.getByTestId("carousel")).toBeInTheDocument();
  });

  it("sets marginBottom to 'none' when CTA is present", () => {
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
        cta={{
          text: "Click Me",
          redirection: { action: "DEEP_LINK", data: {}, ga: {} },
        }}
      />,
    );

    const carousel = screen.getByTestId("carousel");
    expect(carousel).toHaveAttribute("data-margin-bottom", "none");
  });

  it("sets marginBottom to 'bottom' when CTA is not present", () => {
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
      />,
    );

    const carousel = screen.getByTestId("carousel");
    expect(carousel).toHaveAttribute("data-margin-bottom", "bottom");
  });

  it("sets hideOverflow to true on Carousel", () => {
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
      />,
    );

    const carousel = screen.getByTestId("carousel");
    expect(carousel).toHaveAttribute("data-hide-overflow", "true");
  });

  it("works without optional callbacks", () => {
    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
        cta={{
          text: "Click Me",
          redirection: {
            action: "DEEP_LINK",
            data: {},
            ga: {},
          },
        }}
      />,
    );

    // Trigger carousel change without onView callback
    fireEvent.click(screen.getByTestId("carousel-change"));

    // Trigger slide click without onItemClick callback
    const firstSlide = screen.getByTestId("slide-0");
    fireEvent.click(firstSlide);

    // Trigger CTA click without onPrimaryCTAClick callback
    const ctaButton = screen.getByText("Click Me");
    fireEvent.click(ctaButton);

    expect(screen.getByText("Slide 1 Heading")).toBeInTheDocument();
  });

  it("applies aria-hidden to images", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
      />,
    );

    const images = container.querySelectorAll("img");
    images.forEach((img) => {
      expect(img).toHaveAttribute("aria-hidden", "true");
    });
  });

  it("sets images as not draggable", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
      />,
    );

    const images = container.querySelectorAll("img");
    images.forEach((img) => {
      expect(img).toHaveAttribute("draggable", "false");
    });
  });

  it("applies image styling classes correctly", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={[sampleMediaList[0]]}
        configuration={defaultConfiguration}
      />,
    );

    const image = container.querySelector("img");
    expect(image).toHaveClass(
      "absolute",
      "inset-0",
      "w-full",
      "h-full",
      "object-cover",
      "object-center",
      "z-0",
    );
  });

  it("renders section element with correct structure", () => {
    const { container } = render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={defaultConfiguration}
      />,
    );

    const section = container.querySelector("section");
    expect(section).toBeInTheDocument();
    expect(section).toHaveClass(
      "flex",
      "flex-col",
      "overflow-hidden",
      "py-120",
    );
  });

  it("defaults showDots and showArrows to false when not provided in configuration", () => {
    const configWithoutDotsAndArrows = {
      aspectRatioValue: "16/9",
      aspectRatio: "16/9",
      theme: Modes.Light,
      backgroundColor: "#ffffff",
      autoPlay: false,
      autoPlayInterval: 3000,
      addExtraPadding: false,
      disableScaling: false,
    };

    render(
      <SeoRotatingCarousel
        mediaList={sampleMediaList}
        configuration={configWithoutDotsAndArrows}
      />,
    );

    const carousel = screen.getByTestId("carousel");
    expect(carousel).toHaveAttribute("data-show-dots", "false");
    expect(carousel).toHaveAttribute("data-show-arrows", "false");
  });
});
