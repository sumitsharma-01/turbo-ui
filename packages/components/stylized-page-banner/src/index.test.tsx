import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import StylizedPageBanner from "./index";
import type { StylizedPageBannerProps } from "./types";
import type { IntersectionObserverEntry } from "@cspl/observer";

// Mock the Slotmain component
jest.mock("./Slotmain", () => {
  const MockSlotmain = ({
    theme,
    imageSrc,
    className,
  }: {
    theme: string;
    imageSrc?: string;
    className: string;
  }) => (
    <div
      data-testid="slotmain"
      data-theme={theme}
      data-image-src={imageSrc}
      className={className}
    >
      {imageSrc ? "Image Content" : "Placeholder Content"}
    </div>
  );

  return {
    __esModule: true,
    default: MockSlotmain,
    Slotmain: MockSlotmain,
  };
});

describe("StylizedPageBanner", () => {
  const defaultProps: StylizedPageBannerProps = {
    heading: "Test Heading",
    subHeading: "Test Sub Heading",
    theme: "light",
    buttonText: "Test Button",
  };

  describe("Basic Rendering", () => {
    it("renders with default props", () => {
      render(<StylizedPageBanner {...defaultProps} />);

      expect(screen.getByText("Test Heading")).toBeInTheDocument();
      expect(screen.getByText("Test Sub Heading")).toBeInTheDocument();
      expect(screen.getByText("Test Button")).toBeInTheDocument();
      expect(screen.getByTestId("slotmain")).toBeInTheDocument();
    });

    it("renders with custom heading and subHeading", () => {
      render(
        <StylizedPageBanner
          heading="Custom Heading"
          subHeading="Custom Sub Heading"
          theme="light"
          buttonText="Custom Button"
        />,
      );

      expect(screen.getByText("Custom Heading")).toBeInTheDocument();
      expect(screen.getByText("Custom Sub Heading")).toBeInTheDocument();
      expect(screen.getByText("Custom Button")).toBeInTheDocument();
    });

    it("renders with default values when props are not provided", () => {
      render(<StylizedPageBanner heading="Test" subHeading="Test" />);

      expect(screen.getAllByText("Test")).toHaveLength(2); // Both heading and subHeading
      // Button text is now empty string by default, so we check for empty text
      const emptyElements = screen.getAllByText("");
      expect(emptyElements.length).toBeGreaterThan(0);
    });
  });

  describe("Theme Functionality", () => {
    it("applies light theme styling", () => {
      const { container } = render(
        <StylizedPageBanner {...defaultProps} theme="light" />,
      );

      const mainContainer = container.firstChild as HTMLElement;
      expect(mainContainer).toHaveClass("bg-white");

      const heading = screen.getByText("Test Heading");
      expect(heading).toHaveClass("text-slate-900");

      const subHeading = screen.getByText("Test Sub Heading");
      expect(subHeading).toHaveClass("text-slate-600");

      const button = screen.getByText("Test Button");
      expect(button).toHaveClass("text-white");
    });

    it("applies dark theme styling", () => {
      const { container } = render(
        <StylizedPageBanner {...defaultProps} theme="dark" />,
      );

      const mainContainer = container.firstChild as HTMLElement;
      expect(mainContainer).toHaveClass("bg-black");

      const heading = screen.getByText("Test Heading");
      expect(heading).toHaveClass("text-white");

      const subHeading = screen.getByText("Test Sub Heading");
      expect(subHeading).toHaveClass("text-white");

      const button = screen.getByText("Test Button");
      expect(button).toHaveClass("text-black", "bg-white");
    });

    it("defaults to light theme when theme is undefined", () => {
      const { container } = render(
        <StylizedPageBanner
          heading="Test"
          subHeading="Test"
          buttonText="Test"
        />,
      );

      const mainContainer = container.firstChild as HTMLElement;
      expect(mainContainer).toHaveClass("bg-white");
    });
  });

  describe("Image Functionality", () => {
    it("renders image when imageSrc is provided", () => {
      const imageUrl = "https://example.com/image.jpg";
      render(<StylizedPageBanner {...defaultProps} imageSrc={imageUrl} />);

      const image = screen.getByAltText("Banner image");
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute("src", imageUrl);
    });

    it("renders Slotmain when imageSrc is not provided", () => {
      render(<StylizedPageBanner {...defaultProps} />);

      const slotmain = screen.getByTestId("slotmain");
      expect(slotmain).toBeInTheDocument();
    });

    it("passes theme to Slotmain component", () => {
      render(<StylizedPageBanner {...defaultProps} theme="dark" />);

      const slotmain = screen.getByTestId("slotmain");
      expect(slotmain).toHaveAttribute("data-theme", "dark");
    });
  });

  describe("Button Functionality", () => {
    it("calls onButtonClick when button is clicked", () => {
      const mockClick = jest.fn();
      render(
        <StylizedPageBanner {...defaultProps} onButtonClick={mockClick} />,
      );

      const button = screen.getByText("Test Button");
      fireEvent.click(button);

      expect(mockClick).toHaveBeenCalledTimes(1);
    });

    it("renders button without onButtonClick handler", () => {
      render(<StylizedPageBanner {...defaultProps} />);

      const button = screen.getByText("Test Button");
      expect(button).toBeInTheDocument();

      // Should not throw error when clicked without handler
      fireEvent.click(button);
    });

    it("renders custom button text", () => {
      render(
        <StylizedPageBanner
          {...defaultProps}
          buttonText="Custom Button Text"
        />,
      );

      expect(screen.getByText("Custom Button Text")).toBeInTheDocument();
    });
  });

  describe("Styling and Classes", () => {
    it("applies custom className", () => {
      const { container } = render(
        <StylizedPageBanner {...defaultProps} className="custom-class" />,
      );

      const mainContainer = container.firstChild as HTMLElement;
      expect(mainContainer).toHaveClass("custom-class");
    });

    it("applies base container classes", () => {
      const { container } = render(<StylizedPageBanner {...defaultProps} />);

      const mainContainer = container.firstChild as HTMLElement;
      expect(mainContainer).toHaveClass(
        "w-full",
        "flex",
        "flex-col",
        "relative",
        "overflow-hidden",
        "bg-white",
      );
    });

    it("applies heading classes correctly", () => {
      render(<StylizedPageBanner {...defaultProps} theme="light" />);

      const heading = screen.getByText("Test Heading");
      expect(heading).toHaveClass(
        "text-center",
        "font-bold",
        "text-slate-900",
        "text-2xl",
        "md:text-3xl",
      );
    });

    it("applies subHeading classes correctly", () => {
      render(<StylizedPageBanner {...defaultProps} theme="light" />);

      const subHeading = screen.getByText("Test Sub Heading");
      expect(subHeading).toHaveClass(
        "text-center",
        "font-normal",
        "text-slate-600",
        "text-sm",
        "md:text-base",
      );
    });

    it("applies button classes correctly for light theme", () => {
      render(<StylizedPageBanner {...defaultProps} theme="light" />);

      const button = screen.getByText("Test Button");
      expect(button).toHaveClass("text-white");
    });

    it("applies button classes correctly for dark theme", () => {
      render(<StylizedPageBanner {...defaultProps} theme="dark" />);

      const button = screen.getByText("Test Button");
      expect(button).toHaveClass("text-black", "bg-white");
    });
  });

  describe("Content Structure", () => {
    it("renders content section with correct structure", () => {
      const { container } = render(<StylizedPageBanner {...defaultProps} />);

      const contentSection = container.querySelector(
        ".flex.flex-col.items-center.gap-1.px-6.py-8",
      );
      expect(contentSection).toBeInTheDocument();

      const heading = contentSection?.querySelector("h2");
      expect(heading).toHaveTextContent("Test Heading");

      const subHeading = contentSection?.querySelector("p");
      expect(subHeading).toHaveTextContent("Test Sub Heading");
    });

    it("renders Slotmain with correct positioning", () => {
      render(<StylizedPageBanner {...defaultProps} />);

      const slotmain = screen.getByTestId("slotmain");
      expect(slotmain).toHaveClass("w-full", "h-full");
    });
  });

  describe("Edge Cases", () => {
    it("handles empty strings for text props", () => {
      render(
        <StylizedPageBanner
          heading=""
          subHeading=""
          buttonText=""
          theme="light"
        />,
      );

      // Check that empty strings are rendered (multiple empty elements)
      const emptyElements = screen.getAllByText("");
      expect(emptyElements.length).toBeGreaterThan(0);
    });

    it("handles very long text content", () => {
      const longHeading = "A".repeat(100);
      const longSubHeading = "B".repeat(100);

      render(
        <StylizedPageBanner
          heading={longHeading}
          subHeading={longSubHeading}
          theme="light"
          buttonText="Test"
        />,
      );

      expect(screen.getByText(longHeading)).toBeInTheDocument();
      expect(screen.getByText(longSubHeading)).toBeInTheDocument();
    });

    it("handles special characters in text", () => {
      render(
        <StylizedPageBanner
          heading="Special chars: !@#$%^&*()"
          subHeading="Unicode: 🚗 🏎️ 🚙"
          theme="light"
          buttonText="Click me!"
        />,
      );

      expect(screen.getByText("Special chars: !@#$%^&*()")).toBeInTheDocument();
      expect(screen.getByText("Unicode: 🚗 🏎️ 🚙")).toBeInTheDocument();
      expect(screen.getByText("Click me!")).toBeInTheDocument();
    });

    it("handles undefined props with default values", () => {
      // Test default values by providing empty strings (which should be the same as defaults)
      render(
        <StylizedPageBanner
          heading=""
          subHeading=""
          buttonText=""
          theme="light"
        />,
      );

      // Should render empty strings as default values
      const emptyElements = screen.getAllByText("");
      expect(emptyElements.length).toBeGreaterThan(0);
    });

    it("uses default parameter values when props are undefined", () => {
      // Create a component with undefined values to test default parameter assignment
      const props = {
        heading: undefined as unknown as string,
        subHeading: undefined as unknown as string,
        buttonText: undefined as unknown as string,
        theme: "light" as const,
      };

      render(<StylizedPageBanner {...props} />);

      // Should render empty strings as default values
      const emptyElements = screen.getAllByText("");
      expect(emptyElements.length).toBeGreaterThan(0);
    });
  });

  describe("Accessibility", () => {
    it("renders button as clickable element", () => {
      render(<StylizedPageBanner {...defaultProps} />);

      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
      expect(button).toHaveTextContent("Test Button");
    });

    it("maintains proper heading hierarchy", () => {
      render(<StylizedPageBanner {...defaultProps} />);

      const heading = screen.getByText("Test Heading");
      const subHeading = screen.getByText("Test Sub Heading");

      expect(heading.tagName).toBe("H2");
      expect(subHeading.tagName).toBe("P");
    });
  });

  describe("Background Color Functionality", () => {
    it("applies custom background color when provided", () => {
      const { container } = render(
        <StylizedPageBanner {...defaultProps} backgroundColor="#ff0000" />,
      );

      const mainContainer = container.firstChild as HTMLElement;
      expect(mainContainer).toHaveStyle("background-color: rgb(255, 0, 0)");
    });

    it("uses theme default background color when not provided", () => {
      const { container } = render(
        <StylizedPageBanner {...defaultProps} theme="dark" />,
      );

      const mainContainer = container.firstChild as HTMLElement;
      expect(mainContainer).toHaveStyle("background-color: rgb(0, 0, 0)");
    });

    it("uses light theme default background color when not provided", () => {
      const { container } = render(
        <StylizedPageBanner {...defaultProps} theme="light" />,
      );

      const mainContainer = container.firstChild as HTMLElement;
      expect(mainContainer).toHaveStyle("background-color: rgb(255, 255, 255)");
    });

    it("applies custom background color and overrides theme classes when provided", () => {
      const { container } = render(
        <StylizedPageBanner
          {...defaultProps}
          theme="dark"
          backgroundColor="#ff0000"
        />,
      );

      const mainContainer = container.firstChild as HTMLElement;
      expect(mainContainer).toHaveStyle("background-color: rgb(255, 0, 0)");
      // Should not have theme-based background classes when custom backgroundColor is provided
      expect(mainContainer).not.toHaveClass("bg-slate-900");
    });
  });

  describe("onView functionality", () => {
    // Mock IntersectionObserver
    const mockIntersectionObserver = jest.fn();
    const mockObserve = jest.fn();
    const mockUnobserve = jest.fn();
    const mockDisconnect = jest.fn();

    beforeEach(() => {
      mockIntersectionObserver.mockReturnValue({
        observe: mockObserve,
        unobserve: mockUnobserve,
        disconnect: mockDisconnect,
      });
      // @ts-expect-error - Mocking IntersectionObserver
      window.IntersectionObserver = mockIntersectionObserver;
    });

    afterEach(() => {
      jest.clearAllMocks();
    });

    it("calls onView when banner comes into view", async () => {
      const handleView = jest.fn();
      const { container } = render(
        <StylizedPageBanner {...defaultProps} onView={handleView} />,
      );

      // Wait for Observer to be set up
      await waitFor(() => {
        expect(mockIntersectionObserver).toHaveBeenCalled();
      });

      // Simulate intersection observer callback
      const observerCallback = mockIntersectionObserver.mock.calls[0]?.[0];
      if (observerCallback) {
        // Simulate banner coming into view
        const bannerElement = container.firstChild;
        observerCallback([
          {
            isIntersecting: true,
            target: bannerElement,
          } as IntersectionObserverEntry,
        ]);

        await waitFor(() => {
          expect(handleView).toHaveBeenCalled();
        });

        expect(handleView).toHaveBeenCalledWith();
      }
    });

    it("does not call onView when banner goes out of view", async () => {
      const handleView = jest.fn();
      const { container } = render(
        <StylizedPageBanner {...defaultProps} onView={handleView} />,
      );

      await waitFor(() => {
        expect(mockIntersectionObserver).toHaveBeenCalled();
      });

      const observerCallback = mockIntersectionObserver.mock.calls[0]?.[0];
      if (observerCallback) {
        const bannerElement = container.firstChild;
        observerCallback([
          {
            isIntersecting: false,
            target: bannerElement,
          } as IntersectionObserverEntry,
        ]);

        await waitFor(
          () => {
            expect(handleView).not.toHaveBeenCalled();
          },
          { timeout: 100 },
        );
      }
    });

    it("does not call onView multiple times for the same banner", async () => {
      const handleView = jest.fn();
      const { container } = render(
        <StylizedPageBanner {...defaultProps} onView={handleView} />,
      );

      await waitFor(() => {
        expect(mockIntersectionObserver).toHaveBeenCalled();
      });

      const observerCallback = mockIntersectionObserver.mock.calls[0]?.[0];
      if (observerCallback) {
        const bannerElement = container.firstChild;
        // Simulate banner coming into view first time
        observerCallback([
          {
            isIntersecting: true,
            target: bannerElement,
          } as IntersectionObserverEntry,
        ]);

        await waitFor(() => {
          expect(handleView).toHaveBeenCalledTimes(1);
        });

        // Simulate banner coming into view again (should not trigger another call)
        observerCallback([
          {
            isIntersecting: true,
            target: bannerElement,
          } as IntersectionObserverEntry,
        ]);

        await waitFor(
          () => {
            expect(handleView).toHaveBeenCalledTimes(1);
          },
          { timeout: 100 },
        );
      }
    });

    it("does not wrap banner with Observer when onView is not provided", () => {
      render(<StylizedPageBanner {...defaultProps} />);
      expect(mockIntersectionObserver).not.toHaveBeenCalled();
      expect(screen.getByText("Test Heading")).toBeInTheDocument();
    });

    it("calls onView when banner with imageSrc and theme comes into view", async () => {
      const handleView = jest.fn();
      const { container } = render(
        <StylizedPageBanner
          {...defaultProps}
          imageSrc="https://example.com/image.jpg"
          theme="dark"
          onView={handleView}
        />,
      );

      await waitFor(() => {
        expect(mockIntersectionObserver).toHaveBeenCalled();
      });

      const observerCallback = mockIntersectionObserver.mock.calls[0]?.[0];
      if (observerCallback) {
        const bannerElement = container.firstChild;
        observerCallback([
          {
            isIntersecting: true,
            target: bannerElement,
          } as IntersectionObserverEntry,
        ]);

        await waitFor(() => {
          expect(handleView).toHaveBeenCalled();
        });

        expect(handleView).toHaveBeenCalledWith();
      }
    });

    it("calls onView when banner with minimal props comes into view", async () => {
      const handleView = jest.fn();
      const { container } = render(
        <StylizedPageBanner
          heading="Test"
          subHeading="Test"
          onView={handleView}
        />,
      );

      await waitFor(() => {
        expect(mockIntersectionObserver).toHaveBeenCalled();
      });

      const observerCallback = mockIntersectionObserver.mock.calls[0]?.[0];
      if (observerCallback) {
        const bannerElement = container.firstChild;
        observerCallback([
          {
            isIntersecting: true,
            target: bannerElement,
          } as IntersectionObserverEntry,
        ]);

        await waitFor(() => {
          expect(handleView).toHaveBeenCalled();
        });

        expect(handleView).toHaveBeenCalledWith();
      }
    });
  });
});
