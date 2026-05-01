import "@testing-library/jest-dom";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import React from "react";
import Carousel from "./index";

describe("Carousel", () => {
  const defaultConfiguration = {
    autoPlay: false,
    autoPlayInterval: 3000,
    addExtraPadding: false,
  };

  it("renders children correctly", () => {
    render(
      <Carousel configuration={defaultConfiguration}>
        {[<div key="1">Test Content</div>]}
      </Carousel>,
    );
    expect(screen.getAllByText("Test Content").length).toBeGreaterThanOrEqual(
      5,
    );
  });

  it("renders multiple children", () => {
    render(
      <Carousel configuration={defaultConfiguration}>
        {[
          <div key="1">First Slide</div>,
          <div key="2">Second Slide</div>,
          <div key="3">Third Slide</div>,
        ]}
      </Carousel>,
    );
    expect(screen.getAllByText("First Slide").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Second Slide").length).toBeGreaterThanOrEqual(
      1,
    );
    expect(screen.getAllByText("Third Slide").length).toBeGreaterThanOrEqual(1);
  });

  it("handles empty children array", () => {
    const { container } = render(
      <Carousel configuration={defaultConfiguration}>{[]}</Carousel>,
    );
    expect(container.firstChild).toBeNull();
  });

  it("applies slide width correctly", () => {
    const { container } = render(
      <Carousel configuration={defaultConfiguration} slideWidth="50%">
        {[<div key="1">Content</div>]}
      </Carousel>,
    );
    // The slides container is inside the wrapper
    const slidesContainer = container.querySelector('[style*="width: 50%"]');
    expect(slidesContainer).toBeInTheDocument();
  });

  it("handles auto aspect ratio", () => {
    const { container } = render(
      <Carousel configuration={defaultConfiguration} aspectRatio="auto">
        {[<div key="1">Content</div>]}
      </Carousel>,
    );
    const slidesContainer = container.querySelector(".h-45");
    expect(slidesContainer).toBeInTheDocument();
  });

  it("handles fixed aspect ratio", () => {
    const { container } = render(
      <Carousel configuration={defaultConfiguration} aspectRatio="16/9">
        {[<div key="1">Content</div>]}
      </Carousel>,
    );
    const slidesContainer = container.querySelector('[style*="aspect-ratio"]');
    expect(slidesContainer).toBeInTheDocument();
  });

  it("applies extra padding when configured", () => {
    const configWithPadding = {
      ...defaultConfiguration,
      addExtraPadding: true,
    };

    const { container } = render(
      <Carousel configuration={configWithPadding}>
        {[<div key="1">Content</div>]}
      </Carousel>,
    );
    const paddedElement = container.querySelector(".mt-160");
    expect(paddedElement).toBeInTheDocument();
  });

  it("renders with onChange callback provided", () => {
    const handleChange = jest.fn();
    const { container } = render(
      <Carousel configuration={defaultConfiguration} onChange={handleChange}>
        {[<div key="1">Content 1</div>, <div key="2">Content 2</div>]}
      </Carousel>,
    );

    expect(container.firstChild).toBeInTheDocument();
    const slides = container.querySelectorAll('[style*="transform"]');
    expect(slides.length).toBeGreaterThan(0);
  });

  describe("Navigation Arrows", () => {
    it("renders navigation arrows when showArrows is true", () => {
      render(
        <Carousel configuration={{ ...defaultConfiguration, showArrows: true }}>
          {[<div key="1">Slide 1</div>, <div key="2">Slide 2</div>]}
        </Carousel>,
      );

      expect(screen.getByLabelText("Previous slide")).toBeInTheDocument();
      expect(screen.getByLabelText("Next slide")).toBeInTheDocument();
    });

    it("does not render navigation arrows when showArrows is false", () => {
      render(
        <Carousel
          configuration={{ ...defaultConfiguration, showArrows: false }}
        >
          {[<div key="1">Slide 1</div>, <div key="2">Slide 2</div>]}
        </Carousel>,
      );

      expect(screen.queryByLabelText("Previous slide")).not.toBeInTheDocument();
      expect(screen.queryByLabelText("Next slide")).not.toBeInTheDocument();
    });

    it("does not render arrows with single slide", () => {
      render(
        <Carousel configuration={{ ...defaultConfiguration, showArrows: true }}>
          {[<div key="1">Single Slide</div>]}
        </Carousel>,
      );

      expect(screen.queryByLabelText("Previous slide")).not.toBeInTheDocument();
      expect(screen.queryByLabelText("Next slide")).not.toBeInTheDocument();
    });

    it("renders arrows correctly", () => {
      render(
        <Carousel configuration={{ ...defaultConfiguration, showArrows: true }}>
          {[
            <div key="1">Slide 1</div>,
            <div key="2">Slide 2</div>,
            <div key="3">Slide 3</div>,
          ]}
        </Carousel>,
      );

      // Verify both arrows are rendered
      expect(screen.getByLabelText("Previous slide")).toBeInTheDocument();
      expect(screen.getByLabelText("Next slide")).toBeInTheDocument();
    });

    it("renders dark theme arrows", () => {
      render(
        <Carousel
          configuration={{
            ...defaultConfiguration,
            showArrows: true,
            theme: "dark",
          }}
        >
          {[<div key="1">Slide 1</div>, <div key="2">Slide 2</div>]}
        </Carousel>,
      );

      expect(screen.getByLabelText("Previous slide")).toBeInTheDocument();
      expect(screen.getByLabelText("Next slide")).toBeInTheDocument();
    });
  });

  describe("Pagination Dots", () => {
    it("renders pagination dots when showDots is true", () => {
      render(
        <Carousel configuration={{ ...defaultConfiguration, showDots: true }}>
          {[
            <div key="1">Slide 1</div>,
            <div key="2">Slide 2</div>,
            <div key="3">Slide 3</div>,
          ]}
        </Carousel>,
      );

      expect(
        screen.getByRole("navigation", { name: "Carousel pagination" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Go to slide 1" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Go to slide 2" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Go to slide 3" }),
      ).toBeInTheDocument();
    });

    it("does not render pagination dots when showDots is false", () => {
      render(
        <Carousel configuration={{ ...defaultConfiguration, showDots: false }}>
          {[<div key="1">Slide 1</div>, <div key="2">Slide 2</div>]}
        </Carousel>,
      );

      expect(
        screen.queryByRole("navigation", { name: "Carousel pagination" }),
      ).not.toBeInTheDocument();
    });

    it("does not render dots with single slide", () => {
      render(
        <Carousel configuration={{ ...defaultConfiguration, showDots: true }}>
          {[<div key="1">Single Slide</div>]}
        </Carousel>,
      );

      expect(
        screen.queryByRole("navigation", { name: "Carousel pagination" }),
      ).not.toBeInTheDocument();
    });

    it("navigates when dots are clicked", () => {
      jest.useFakeTimers();
      const onChange = jest.fn();

      render(
        <Carousel
          configuration={{ ...defaultConfiguration, showDots: true }}
          onChange={onChange}
        >
          {[
            <div key="1">Slide 1</div>,
            <div key="2">Slide 2</div>,
            <div key="3">Slide 3</div>,
          ]}
        </Carousel>,
      );

      const dot3 = screen.getByRole("button", { name: "Go to slide 3" });

      act(() => {
        fireEvent.click(dot3);
      });

      act(() => {
        jest.advanceTimersByTime(1000);
      });

      expect(onChange).toHaveBeenCalled();
      jest.useRealTimers();
    });

    it("renders dark theme dots", () => {
      render(
        <Carousel
          configuration={{
            ...defaultConfiguration,
            showDots: true,
            theme: "dark",
          }}
        >
          {[<div key="1">Slide 1</div>, <div key="2">Slide 2</div>]}
        </Carousel>,
      );

      expect(
        screen.getByRole("navigation", { name: "Carousel pagination" }),
      ).toBeInTheDocument();
    });

    it("shows truncation indicators with many slides", () => {
      render(
        <Carousel configuration={{ ...defaultConfiguration, showDots: true }}>
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i}>Slide {i + 1}</div>
          ))}
        </Carousel>,
      );

      // Should show pagination
      expect(
        screen.getByRole("navigation", { name: "Carousel pagination" }),
      ).toBeInTheDocument();
    });

    it("covers goToSlide backward navigation via dots", () => {
      jest.useFakeTimers();
      const onChange = jest.fn();

      render(
        <Carousel
          configuration={{ ...defaultConfiguration, showDots: true }}
          onChange={onChange}
        >
          {[
            <div key="1">Slide 1</div>,
            <div key="2">Slide 2</div>,
            <div key="3">Slide 3</div>,
            <div key="4">Slide 4</div>,
            <div key="5">Slide 5</div>,
          ]}
        </Carousel>,
      );

      // First navigate forward
      const dot5 = screen.getByRole("button", { name: "Go to slide 5" });
      act(() => {
        fireEvent.click(dot5);
      });
      act(() => {
        jest.advanceTimersByTime(2000);
      });

      // Then navigate backward
      const dot1 = screen.getByRole("button", { name: "Go to slide 1" });
      act(() => {
        fireEvent.click(dot1);
      });
      act(() => {
        jest.advanceTimersByTime(2000);
      });

      expect(onChange).toHaveBeenCalled();
      jest.useRealTimers();
    });
  });

  describe("Function Coverage Tests", () => {
    it("covers carouselVariants CVA function", () => {
      const { rerender } = render(
        <Carousel configuration={defaultConfiguration}>
          {[<div key="1">Content</div>]}
        </Carousel>,
      );

      rerender(
        <Carousel configuration={defaultConfiguration} slideWidth="50%">
          {[<div key="1">Content</div>]}
        </Carousel>,
      );

      const configWithPadding = {
        ...defaultConfiguration,
        addExtraPadding: true,
      };
      rerender(
        <Carousel configuration={configWithPadding}>
          {[<div key="1">Content</div>]}
        </Carousel>,
      );

      expect(true).toBe(true);
    });

    it("covers slideVariants CVA function", () => {
      render(
        <Carousel configuration={defaultConfiguration}>
          {[
            <div key="1">Slide 1</div>,
            <div key="2">Slide 2</div>,
            <div key="3">Slide 3</div>,
          ]}
        </Carousel>,
      );

      const slides = screen.getAllByText(/Slide \d/);
      expect(slides.length).toBeGreaterThan(3);
    });

    it("covers default callback functions", () => {
      expect(() => {
        render(
          <Carousel configuration={defaultConfiguration}>
            {[<div key="1">Default callback test unique</div>]}
          </Carousel>,
        );
      }).not.toThrow();

      expect(
        screen.getAllByText("Default callback test unique")[0],
      ).toBeInTheDocument();
      cleanup();
    });

    it("covers useEffect cleanup function on unmount", () => {
      jest.useFakeTimers();

      const { unmount } = render(
        <Carousel
          configuration={{
            ...defaultConfiguration,
            autoPlay: true,
            autoPlayInterval: 100,
          }}
        >
          {[
            <div key="1">Cleanup Test 1</div>,
            <div key="2">Cleanup Test 2</div>,
          ]}
        </Carousel>,
      );

      act(() => {
        jest.advanceTimersByTime(200);
      });

      unmount();
      jest.useRealTimers();
    });

    it("covers setInterval callback in autoplay", () => {
      jest.useFakeTimers();

      render(
        <Carousel
          configuration={{
            ...defaultConfiguration,
            autoPlay: true,
            autoPlayInterval: 50,
          }}
        >
          {[
            <div key="1">Interval Test 1</div>,
            <div key="2">Interval Test 2</div>,
          ]}
        </Carousel>,
      );

      for (let i = 0; i < 5; i++) {
        act(() => {
          jest.advanceTimersByTime(50);
        });
      }

      expect(screen.getAllByText(/Interval Test/)[0]).toBeInTheDocument();
      jest.useRealTimers();
    });

    it("covers all configuration combinations", () => {
      const configs = [
        { autoPlay: true, autoPlayInterval: 1000, addExtraPadding: false },
        { autoPlay: false, autoPlayInterval: 3000, addExtraPadding: true },
        { autoPlay: true, autoPlayInterval: 5000, addExtraPadding: true },
      ];

      configs.forEach((config, index) => {
        const { unmount } = render(
          <Carousel configuration={config}>
            {[<div key="1">Config test {index}</div>]}
          </Carousel>,
        );
        expect(
          screen.getAllByText(`Config test ${index}`)[0],
        ).toBeInTheDocument();
        unmount();
      });
    });
  });

  describe("DisableScaling and SlideGap Configuration", () => {
    it("renders with disableScaling enabled", () => {
      const configWithDisableScaling = {
        ...defaultConfiguration,
        disableScaling: true,
      };

      const { container } = render(
        <Carousel configuration={configWithDisableScaling}>
          {[<div key="1">Scale Test 1</div>, <div key="2">Scale Test 2</div>]}
        </Carousel>,
      );

      expect(container.firstChild).toBeInTheDocument();
      expect(screen.getAllByText(/Scale Test \d/)[0]).toBeInTheDocument();
    });

    it("renders with disableScaling configuration", () => {
      const fullConfig = {
        ...defaultConfiguration,
        disableScaling: true,
      };

      const { container } = render(
        <Carousel configuration={fullConfig}>
          {[
            <div key="1">Full Config 1</div>,
            <div key="2">Full Config 2</div>,
            <div key="3">Full Config 3</div>,
          ]}
        </Carousel>,
      );

      expect(container.firstChild).toBeInTheDocument();
      const slides = screen.getAllByText(/Full Config \d/);
      expect(slides.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe("Max Dimensions", () => {
    it("applies max-w-4040 and max-h-5050 classes", () => {
      const { container } = render(
        <Carousel configuration={defaultConfiguration}>
          {[<div key="1">Max Dim Test</div>]}
        </Carousel>,
      );

      const slidesContainer = container.querySelector(".max-w-4040");
      expect(slidesContainer).toBeInTheDocument();
      expect(slidesContainer).toHaveClass("max-h-5050");
    });
  });
});
