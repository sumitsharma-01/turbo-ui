import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import ListFilter from "./index";
import * as styles from "./styles";

describe("ListFilter", () => {
  const defaultProps = {
    id: "test",
    label: { text: "Test Label" },
  };

  describe("Rendering", () => {
    it("renders with minimal props", () => {
      render(<ListFilter {...defaultProps} />);
      expect(screen.getByTestId("list-filter")).toBeInTheDocument();
      expect(screen.getByText("Test Label")).toBeInTheDocument();
    });

    it("renders label correctly", () => {
      render(<ListFilter id="test" label={{ text: "My Filter Label" }} />);
      expect(screen.getByTestId("list-filter-label")).toHaveTextContent(
        "My Filter Label",
      );
    });

    it("renders description when provided", () => {
      render(
        <ListFilter
          {...defaultProps}
          description={{ text: "Test Description" }}
        />,
      );
      expect(screen.getByTestId("list-filter-description")).toHaveTextContent(
        "Test Description",
      );
    });

    it("does not render description when not provided", () => {
      render(<ListFilter {...defaultProps} />);
      expect(
        screen.queryByTestId("list-filter-description"),
      ).not.toBeInTheDocument();
    });

    it("renders items when provided without description", () => {
      render(
        <ListFilter
          {...defaultProps}
          items={["First item", { text: "Second item", color: "#4736fe" }]}
        />,
      );

      const items = screen.getAllByTestId("list-filter-item");
      expect(items).toHaveLength(2);
      expect(items[0]).toHaveTextContent("First item");
      expect(items[1]).toHaveTextContent("Second item");
      expect(items[1].querySelector("p")).toHaveStyle({ color: "#4736fe" });
    });

    it("renders items along with description when both are provided", () => {
      render(
        <ListFilter
          {...defaultProps}
          description={{ text: "Test Description" }}
          items={["First item"]}
        />,
      );

      expect(screen.getByTestId("list-filter-description")).toHaveTextContent(
        "Test Description",
      );
      expect(screen.getByTestId("list-filter-item")).toHaveTextContent(
        "First item",
      );
    });

    it("renders subText when provided", () => {
      render(<ListFilter {...defaultProps} subText={{ text: "New Delhi" }} />);
      expect(screen.getByTestId("list-filter-subtext")).toHaveTextContent(
        "New Delhi",
      );
    });

    it("does not render subText when not provided", () => {
      render(<ListFilter {...defaultProps} />);
      expect(
        screen.queryByTestId("list-filter-subtext"),
      ).not.toBeInTheDocument();
    });

    it("renders caption when provided", () => {
      render(<ListFilter {...defaultProps} caption={[{ text: "(388)" }]} />);
      expect(screen.getByTestId("list-filter-caption")).toHaveTextContent(
        "(388)",
      );
    });

    it("renders multiple caption items with bullet separator", () => {
      render(
        <ListFilter
          {...defaultProps}
          caption={[{ text: "138 Cars" }, { text: "3.5km away" }]}
        />,
      );
      const caption = screen.getByTestId("list-filter-caption");
      expect(caption).toHaveTextContent("138 Cars • 3.5km away");
    });

    it("does not render caption when not provided", () => {
      render(<ListFilter {...defaultProps} />);
      expect(
        screen.queryByTestId("list-filter-caption"),
      ).not.toBeInTheDocument();
    });

    it("does not render caption when empty array", () => {
      render(<ListFilter {...defaultProps} caption={[]} />);
      expect(
        screen.queryByTestId("list-filter-caption"),
      ).not.toBeInTheDocument();
    });

    it("renders checkbox by default", () => {
      const { container } = render(<ListFilter {...defaultProps} />);
      const checkbox = container.querySelector('input[type="checkbox"]');
      expect(checkbox).toBeInTheDocument();
    });

    it("applies custom className", () => {
      render(<ListFilter {...defaultProps} className="custom-class" />);
      expect(screen.getByTestId("list-filter")).toHaveClass("custom-class");
    });

    it("applies custom width as number", () => {
      render(<ListFilter {...defaultProps} width={300} />);
      expect(screen.getByTestId("list-filter")).toHaveStyle({ width: "300px" });
    });

    it("applies custom width as string", () => {
      render(<ListFilter {...defaultProps} width="100%" />);
      expect(screen.getByTestId("list-filter")).toHaveStyle({ width: "100%" });
    });

    it("does not apply width style when not provided", () => {
      render(<ListFilter {...defaultProps} />);
      expect(screen.getByTestId("list-filter")).not.toHaveAttribute("style");
    });
  });

  describe("Star Rating", () => {
    it("renders star rating when showRating is true", () => {
      render(<ListFilter {...defaultProps} showRating={true} />);
      expect(screen.getByTestId("list-filter-rating")).toBeInTheDocument();
    });

    it("does not render star rating when showRating is false", () => {
      render(<ListFilter {...defaultProps} showRating={false} />);
      expect(
        screen.queryByTestId("list-filter-rating"),
      ).not.toBeInTheDocument();
    });

    it("renders correct number of filled stars", () => {
      render(<ListFilter {...defaultProps} showRating={true} rating={3} />);
      expect(screen.getByTestId("list-filter-rating")).toBeInTheDocument();
      // Should have 5 star elements (default max)
      expect(screen.getByTestId("star-0")).toBeInTheDocument();
      expect(screen.getByTestId("star-1")).toBeInTheDocument();
      expect(screen.getByTestId("star-2")).toBeInTheDocument();
      expect(screen.getByTestId("star-3")).toBeInTheDocument();
      expect(screen.getByTestId("star-4")).toBeInTheDocument();
    });

    it("renders 5 full stars when rating is 5", () => {
      render(<ListFilter {...defaultProps} showRating={true} rating={5} />);
      const star0 = screen.getByTestId("star-0");
      const star4 = screen.getByTestId("star-4");
      expect(star0).toHaveClass("empty-full-rating");
      expect(star0).toHaveClass("text-amber-400");
      expect(star4).toHaveClass("empty-full-rating");
      expect(star4).toHaveClass("text-amber-400");
    });

    it("renders 0 filled stars when rating is 0", () => {
      render(<ListFilter {...defaultProps} showRating={true} rating={0} />);
      const star0 = screen.getByTestId("star-0");
      expect(star0).toHaveClass("empty-full-rating");
      expect(star0).toHaveClass("text-slate-300");
    });

    it("renders half star for decimal ratings (4.5)", () => {
      render(<ListFilter {...defaultProps} showRating={true} rating={4.5} />);
      const star0 = screen.getByTestId("star-0");
      const star4 = screen.getByTestId("star-4");

      // First 4 stars should be full
      expect(star0).toHaveClass("empty-full-rating");
      expect(star0).toHaveClass("text-amber-400");

      // 5th star should be half
      expect(star4).toHaveClass("haft-rating");
      expect(star4).toHaveClass("text-amber-400");
    });

    it("renders correct mix of full, half, and empty stars (3.5)", () => {
      render(<ListFilter {...defaultProps} showRating={true} rating={3.5} />);

      // First 3 stars should be full (orange)
      const star0 = screen.getByTestId("star-0");
      const star2 = screen.getByTestId("star-2");
      expect(star0).toHaveClass("empty-full-rating");
      expect(star0).toHaveClass("text-amber-400");
      expect(star2).toHaveClass("empty-full-rating");
      expect(star2).toHaveClass("text-amber-400");

      // 4th star should be half (orange)
      const star3 = screen.getByTestId("star-3");
      expect(star3).toHaveClass("haft-rating");
      expect(star3).toHaveClass("text-amber-400");

      // 5th star should be empty (slate-300)
      const star4 = screen.getByTestId("star-4");
      expect(star4).toHaveClass("empty-full-rating");
      expect(star4).toHaveClass("text-slate-300");
    });

    it("renders correct aria-label for rating", () => {
      render(<ListFilter {...defaultProps} showRating={true} rating={3} />);
      expect(screen.getByTestId("list-filter-rating")).toHaveAttribute(
        "aria-label",
        "3 out of 5 stars",
      );
    });
  });

  describe("Media", () => {
    it("renders media image when provided", () => {
      render(
        <ListFilter
          {...defaultProps}
          media={{ url: "https://example.com/image.jpg", alt: "Test image" }}
        />,
      );
      const image = screen.getByTestId("list-filter-media");
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute("src", "https://example.com/image.jpg");
      expect(image).toHaveAttribute("alt", "Test image");
    });

    it("renders media image with empty alt when alt not provided", () => {
      render(
        <ListFilter
          {...defaultProps}
          media={{ url: "https://example.com/image.jpg" }}
        />,
      );
      const image = screen.getByTestId("list-filter-media");
      expect(image).toHaveAttribute("alt", "");
    });

    it("does not render media when not provided", () => {
      render(<ListFilter {...defaultProps} />);
      expect(screen.queryByTestId("list-filter-media")).not.toBeInTheDocument();
    });
  });

  describe("Selection Variants", () => {
    it("renders checkbox variant by default", () => {
      const { container } = render(<ListFilter {...defaultProps} />);
      const checkbox = container.querySelector('input[type="checkbox"]');
      expect(checkbox).toBeInTheDocument();
      expect(screen.getByTestId("list-filter")).toHaveAttribute(
        "data-variant",
        "checkbox",
      );
    });

    it("renders radio variant when specified in configuration", () => {
      const { container } = render(
        <ListFilter {...defaultProps} configuration={{ variant: "radio" }} />,
      );
      const radio = container.querySelector('input[type="radio"]');
      expect(radio).toBeInTheDocument();
      expect(screen.getByTestId("list-filter")).toHaveAttribute(
        "data-variant",
        "radio",
      );
    });

    it("defaults to checkbox when configuration is not provided", () => {
      const { container } = render(<ListFilter {...defaultProps} />);
      const checkbox = container.querySelector('input[type="checkbox"]');
      expect(checkbox).toBeInTheDocument();
    });

    it("defaults to checkbox when configuration.variant is undefined", () => {
      const { container } = render(
        <ListFilter {...defaultProps} configuration={{}} />,
      );
      const checkbox = container.querySelector('input[type="checkbox"]');
      expect(checkbox).toBeInTheDocument();
    });
  });

  describe("Selection State", () => {
    it("renders as unselected by default", () => {
      render(<ListFilter {...defaultProps} />);
      expect(screen.getByTestId("list-filter")).toHaveAttribute(
        "data-selected",
        "false",
      );
      expect(screen.getByTestId("list-filter")).toHaveAttribute(
        "aria-selected",
        "false",
      );
    });

    it("renders as selected when selected prop is true", () => {
      render(<ListFilter {...defaultProps} selected={true} />);
      expect(screen.getByTestId("list-filter")).toHaveAttribute(
        "data-selected",
        "true",
      );
      expect(screen.getByTestId("list-filter")).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });

    it("applies selected styles", () => {
      render(<ListFilter {...defaultProps} selected={true} />);
      const container = screen.getByTestId("list-filter");
      expect(container).toHaveClass("bg-brand-blue-25");
      expect(container).toHaveClass("ring-brand-blue-300");
    });

    it("applies unselected styles", () => {
      render(<ListFilter {...defaultProps} selected={false} />);
      const container = screen.getByTestId("list-filter");
      expect(container).toHaveClass("bg-white-500");
      expect(container).toHaveClass("border-slate-300");
    });
  });

  describe("Disabled State", () => {
    it("renders as enabled by default", () => {
      render(<ListFilter {...defaultProps} />);
      expect(screen.getByTestId("list-filter")).toHaveAttribute(
        "data-disabled",
        "false",
      );
      expect(screen.getByTestId("list-filter")).toHaveAttribute(
        "aria-disabled",
        "false",
      );
    });

    it("renders as disabled when disabled prop is true", () => {
      render(<ListFilter {...defaultProps} disabled={true} />);
      expect(screen.getByTestId("list-filter")).toHaveAttribute(
        "data-disabled",
        "true",
      );
      expect(screen.getByTestId("list-filter")).toHaveAttribute(
        "aria-disabled",
        "true",
      );
    });

    it("applies disabled styles", () => {
      render(<ListFilter {...defaultProps} disabled={true} />);
      const container = screen.getByTestId("list-filter");
      expect(container).toHaveClass("cursor-not-allowed");
      expect(container).toHaveClass("opacity-50");
    });
  });

  describe("Interactions", () => {
    it("calls onClick when container is clicked", () => {
      const handleClick = jest.fn();
      render(<ListFilter {...defaultProps} onClick={handleClick} />);

      fireEvent.click(screen.getByTestId("list-filter"));

      expect(handleClick).toHaveBeenCalledTimes(1);
      expect(handleClick).toHaveBeenCalledWith("test", true);
    });

    it("calls onClick with false when already selected", () => {
      const handleClick = jest.fn();
      render(
        <ListFilter {...defaultProps} selected={true} onClick={handleClick} />,
      );

      fireEvent.click(screen.getByTestId("list-filter"));

      expect(handleClick).toHaveBeenCalledWith("test", false);
    });

    it("does not call onClick when disabled", () => {
      const handleClick = jest.fn();
      render(
        <ListFilter {...defaultProps} disabled={true} onClick={handleClick} />,
      );

      fireEvent.click(screen.getByTestId("list-filter"));

      expect(handleClick).not.toHaveBeenCalled();
    });

    it("calls onClick when checkbox is changed", () => {
      const handleClick = jest.fn();
      const { container } = render(
        <ListFilter {...defaultProps} onClick={handleClick} />,
      );

      const checkbox = container.querySelector(
        'input[type="checkbox"]',
      ) as HTMLInputElement;
      fireEvent.click(checkbox);

      // Called twice: once from checkbox onChange, once from container onClick
      expect(handleClick).toHaveBeenCalledTimes(2);
      expect(handleClick).toHaveBeenCalledWith("test", true);
    });

    it("calls onClick when radio is changed", () => {
      const handleClick = jest.fn();
      const { container } = render(
        <ListFilter
          {...defaultProps}
          configuration={{ variant: "radio" }}
          onClick={handleClick}
        />,
      );

      const radio = container.querySelector(
        'input[type="radio"]',
      ) as HTMLInputElement;
      fireEvent.click(radio);

      // Called twice: once from radio onChange, once from container onClick
      expect(handleClick).toHaveBeenCalledTimes(2);
      expect(handleClick).toHaveBeenCalledWith("test", true);
    });
  });

  describe("Accessibility", () => {
    it("has correct role", () => {
      render(<ListFilter {...defaultProps} />);
      expect(screen.getByTestId("list-filter")).toHaveAttribute(
        "role",
        "option",
      );
    });

    it("has correct aria-selected attribute", () => {
      render(<ListFilter {...defaultProps} selected={true} />);
      expect(screen.getByTestId("list-filter")).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });

    it("has correct aria-disabled attribute", () => {
      render(<ListFilter {...defaultProps} disabled={true} />);
      expect(screen.getByTestId("list-filter")).toHaveAttribute(
        "aria-disabled",
        "true",
      );
    });

    it("has correct role for star rating", () => {
      render(<ListFilter {...defaultProps} showRating={true} rating={4} />);
      expect(screen.getByTestId("list-filter-rating")).toHaveAttribute(
        "role",
        "img",
      );
      expect(screen.getByTestId("list-filter-rating")).toHaveAttribute(
        "aria-label",
        "4 out of 5 stars",
      );
    });
  });

  describe("Style Variants Coverage", () => {
    it("calls containerVariants", () => {
      const spy = jest.spyOn(styles, "containerVariants");
      render(<ListFilter {...defaultProps} />);
      expect(spy).toHaveBeenCalled();
      spy.mockRestore();
    });

    it("calls contentWrapperVariants", () => {
      const spy = jest.spyOn(styles, "contentWrapperVariants");
      render(<ListFilter {...defaultProps} />);
      expect(spy).toHaveBeenCalled();
      spy.mockRestore();
    });

    it("calls labelContainerVariants", () => {
      const spy = jest.spyOn(styles, "labelContainerVariants");
      render(<ListFilter {...defaultProps} />);
      expect(spy).toHaveBeenCalled();
      spy.mockRestore();
    });

    it("calls labelVariants", () => {
      const spy = jest.spyOn(styles, "labelVariants");
      render(<ListFilter {...defaultProps} />);
      expect(spy).toHaveBeenCalled();
      spy.mockRestore();
    });

    it("calls subTextVariants", () => {
      const spy = jest.spyOn(styles, "subTextVariants");
      render(<ListFilter {...defaultProps} subText={{ text: "City Name" }} />);
      expect(spy).toHaveBeenCalled();
      spy.mockRestore();
    });

    it("calls ratingContainerVariants", () => {
      const spy = jest.spyOn(styles, "ratingContainerVariants");
      render(<ListFilter {...defaultProps} showRating={true} />);
      expect(spy).toHaveBeenCalled();
      spy.mockRestore();
    });

    it("calls starVariants", () => {
      const spy = jest.spyOn(styles, "starVariants");
      render(<ListFilter {...defaultProps} showRating={true} />);
      expect(spy).toHaveBeenCalled();
      spy.mockRestore();
    });

    it("calls mediaImageVariants", () => {
      const spy = jest.spyOn(styles, "mediaImageVariants");
      render(
        <ListFilter
          {...defaultProps}
          media={{ url: "https://example.com/image.jpg" }}
        />,
      );
      expect(spy).toHaveBeenCalled();
      spy.mockRestore();
    });

    it("calls captionVariants", () => {
      const spy = jest.spyOn(styles, "captionVariants");
      render(<ListFilter {...defaultProps} caption={[{ text: "(388)" }]} />);
      expect(spy).toHaveBeenCalled();
      spy.mockRestore();
    });

    it("calls itemRowVariants and itemTextVariants for items", () => {
      const rowSpy = jest.spyOn(styles, "itemRowVariants");
      const textSpy = jest.spyOn(styles, "itemTextVariants");

      render(<ListFilter {...defaultProps} items={["First item"]} />);

      expect(rowSpy).toHaveBeenCalled();
      expect(textSpy).toHaveBeenCalled();

      rowSpy.mockRestore();
      textSpy.mockRestore();
    });

    it("calls descriptionVariants", () => {
      const spy = jest.spyOn(styles, "descriptionVariants");
      render(
        <ListFilter {...defaultProps} description={{ text: "Description" }} />,
      );
      expect(spy).toHaveBeenCalled();
      spy.mockRestore();
    });
  });

  describe("Complete Configuration", () => {
    it("renders with all props", () => {
      render(
        <ListFilter
          id="complete"
          label={{ text: "Complete Label" }}
          subText={{ text: "City Name" }}
          description={{ text: "Complete Description" }}
          caption={[{ text: "(999)" }]}
          showRating={true}
          rating={4}
          media={{ url: "https://example.com/image.jpg", alt: "Test" }}
          selected={true}
          disabled={false}
          configuration={{ variant: "checkbox" }}
          onClick={jest.fn()}
          className="custom"
          width={400}
        />,
      );

      expect(screen.getByText("Complete Label")).toBeInTheDocument();
      expect(screen.getByText("City Name")).toBeInTheDocument();
      expect(screen.getByText("Complete Description")).toBeInTheDocument();
      expect(screen.getByText("(999)")).toBeInTheDocument();
      expect(screen.getByTestId("list-filter-rating")).toBeInTheDocument();
      expect(screen.getByTestId("list-filter-media")).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("handles empty label text", () => {
      render(<ListFilter id="test" label={{ text: "" }} />);
      expect(screen.getByTestId("list-filter-label")).toHaveTextContent("");
    });

    it("handles empty description text", () => {
      render(<ListFilter {...defaultProps} description={{ text: "" }} />);
      expect(screen.getByTestId("list-filter-description")).toHaveTextContent(
        "",
      );
    });

    it("handles rating of 0", () => {
      render(<ListFilter {...defaultProps} showRating={true} rating={0} />);
      const star0 = screen.getByTestId("star-0");
      expect(star0).toHaveClass("empty-full-rating");
      expect(star0).toHaveClass("text-slate-300");
    });

    it("handles rating greater than maxRating", () => {
      render(<ListFilter {...defaultProps} showRating={true} rating={10} />);
      // All 5 stars should be filled (orange)
      const star4 = screen.getByTestId("star-4");
      expect(star4).toHaveClass("empty-full-rating");
      expect(star4).toHaveClass("text-amber-400");
    });

    it("handles undefined onClick", () => {
      render(<ListFilter {...defaultProps} />);
      // Should not throw error
      fireEvent.click(screen.getByTestId("list-filter"));
    });
  });
});
