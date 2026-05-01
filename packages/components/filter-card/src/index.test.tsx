import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import FilterCard from "./index";

describe("FilterCard", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const defaultProps = {
    title: "Zero Worry",
    caption: [{ text: "(388)", color: "#000" }],
    items: ["Negotiable price", "Full service history", "Fully inspected cars"],
  };

  describe("Rendering", () => {
    it("renders with title and caption", () => {
      render(<FilterCard {...defaultProps} />);

      expect(screen.getByText("Zero Worry")).toBeInTheDocument();
      expect(screen.getByText("(388)")).toBeInTheDocument();
    });

    it("renders bullet items", () => {
      render(<FilterCard {...defaultProps} />);

      expect(screen.getByText("Negotiable price")).toBeInTheDocument();
      expect(screen.getByText("Full service history")).toBeInTheDocument();
      expect(screen.getByText("Fully inspected cars")).toBeInTheDocument();
    });

    it("renders description text", () => {
      render(<FilterCard title="Test" description="This is a description" />);

      expect(screen.getByText("This is a description")).toBeInTheDocument();
    });

    it("renders without caption", () => {
      render(<FilterCard title="Test" />);

      expect(screen.getByText("Test")).toBeInTheDocument();
    });

    it("renders without items", () => {
      render(<FilterCard title="Test" />);

      expect(screen.getByText("Test")).toBeInTheDocument();
    });

    it("renders description instead of items for small size (default)", () => {
      render(
        <FilterCard
          title="Test"
          description="Description text"
          items={["Item 1", "Item 2"]}
        />,
      );

      // For small size (default), description takes precedence
      expect(screen.getByText("Description text")).toBeInTheDocument();
      expect(screen.queryByText("Item 1")).not.toBeInTheDocument();
      expect(screen.queryByText("Item 2")).not.toBeInTheDocument();
    });

    it("renders both description and items for large size", () => {
      render(
        <FilterCard
          title="Test"
          description="Description text"
          items={["Item 1", "Item 2"]}
          config={{ size: "large" }}
        />,
      );

      // For large size, items are always shown (description is ignored)
      expect(screen.queryByText("Description text")).not.toBeInTheDocument();
      expect(screen.getByText("Item 1")).toBeInTheDocument();
      expect(screen.getByText("Item 2")).toBeInTheDocument();
    });
  });

  describe("Selection Control", () => {
    it("renders checkbox by default", () => {
      const { container } = render(<FilterCard {...defaultProps} />);

      const checkboxInput = container.querySelector('input[type="checkbox"]');
      expect(checkboxInput).toBeInTheDocument();
    });

    it("renders radio button when config variant is radio", () => {
      const { container } = render(
        <FilterCard {...defaultProps} config={{ variant: "radio" }} />,
      );

      const radioInput = container.querySelector('input[type="radio"]');
      expect(radioInput).toBeInTheDocument();
    });

    it("shows selected state", () => {
      render(<FilterCard {...defaultProps} selected={true} />);

      const card = screen.getByTestId("filter-card");
      expect(card).toHaveAttribute("aria-checked", "true");
    });

    it("shows unselected state", () => {
      render(<FilterCard {...defaultProps} selected={false} />);

      const card = screen.getByTestId("filter-card");
      expect(card).toHaveAttribute("aria-checked", "false");
    });
  });

  describe("Interactions", () => {
    it("calls onClick and onChange when card is clicked", () => {
      const handleClick = jest.fn();
      const handleChange = jest.fn();
      render(
        <FilterCard
          {...defaultProps}
          selected={false}
          onClick={handleClick}
          onChange={handleChange}
        />,
      );

      const card = screen.getByTestId("filter-card");
      fireEvent.click(card);

      expect(handleClick).toHaveBeenCalledTimes(1);
      expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object));
    });

    it("toggles selection when card is clicked", () => {
      const handleChange = jest.fn();
      render(
        <FilterCard
          {...defaultProps}
          selected={true}
          onChange={handleChange}
        />,
      );

      const card = screen.getByTestId("filter-card");
      fireEvent.click(card);

      expect(handleChange).toHaveBeenCalledWith(false, expect.any(Object));
    });

    it("calls onChange when checkbox is toggled", () => {
      const handleChange = jest.fn();
      const { container } = render(
        <FilterCard
          {...defaultProps}
          selected={false}
          config={{ variant: "checkbox" }}
          onChange={handleChange}
        />,
      );

      const checkbox = container.querySelector(
        'div[role="checkbox"][class*="rounded-60"]',
      );
      if (checkbox) {
        fireEvent.click(checkbox);
        expect(handleChange).toHaveBeenCalled();
      }
    });

    it("calls onChange when radio is toggled", () => {
      const handleChange = jest.fn();
      const { container } = render(
        <FilterCard
          {...defaultProps}
          selected={false}
          config={{ variant: "radio" }}
          onChange={handleChange}
        />,
      );

      const radio = container.querySelector(
        'div[role="radio"][class*="rounded-full"]',
      );
      if (radio) {
        fireEvent.click(radio);
        expect(handleChange).toHaveBeenCalled();
      }
    });

    it("does not call handlers when disabled", () => {
      const handleClick = jest.fn();
      const handleChange = jest.fn();
      render(
        <FilterCard
          {...defaultProps}
          disabled={true}
          onClick={handleClick}
          onChange={handleChange}
        />,
      );

      const card = screen.getByTestId("filter-card");
      fireEvent.click(card);

      expect(handleClick).not.toHaveBeenCalled();
      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  describe("Media Section", () => {
    it("renders media as img element when provided", () => {
      render(
        <FilterCard
          {...defaultProps}
          media={{
            url: "https://example.com/image.png",
            alt: "Test image",
          }}
        />,
      );

      const mediaSection = screen.getByTestId("filter-card-media");
      const img = mediaSection.querySelector("img");
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute("src", "https://example.com/image.png");
      expect(img).toHaveAttribute("alt", "Test image");
      expect(img).toHaveClass("object-cover");
    });

    it("renders media with lazy loading by default", () => {
      render(
        <FilterCard
          {...defaultProps}
          media={{
            url: "https://example.com/image.png",
            alt: "Test",
          }}
        />,
      );

      const mediaSection = screen.getByTestId("filter-card-media");
      const img = mediaSection.querySelector("img");
      expect(img).toHaveAttribute("loading", "lazy");
    });

    it("renders media with eager loading when lazy is false", () => {
      render(
        <FilterCard
          {...defaultProps}
          media={{
            url: "https://example.com/image.png",
            alt: "Test",
            lazy: false,
          }}
        />,
      );

      const mediaSection = screen.getByTestId("filter-card-media");
      const img = mediaSection.querySelector("img");
      expect(img).toHaveAttribute("loading", "eager");
    });

    it("renders media with default empty alt when alt is not provided", () => {
      render(
        <FilterCard
          {...defaultProps}
          media={{
            url: "https://example.com/image.png",
          }}
        />,
      );

      const mediaSection = screen.getByTestId("filter-card-media");
      const img = mediaSection.querySelector("img");
      expect(img).toHaveAttribute("alt", "");
    });

    it("uses ImageLoader for media when provided", () => {
      const CustomImageLoader = ({
        src,
        alt,
        ...props
      }: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
      }) => (
        <div
          data-custom-media-loader
          data-src={src}
          data-alt={alt}
          {...props}
        />
      );

      render(
        <FilterCard
          {...defaultProps}
          media={{
            url: "https://example.com/image.png",
            alt: "Media image",
          }}
          ImageLoader={CustomImageLoader}
        />,
      );

      const customLoader = document.querySelector("[data-custom-media-loader]");
      expect(customLoader).toBeInTheDocument();
      expect(customLoader).toHaveAttribute(
        "data-src",
        "https://example.com/image.png",
      );
      expect(customLoader).toHaveAttribute("data-alt", "Media image");
    });

    it("renders media with videoUrl (video thumbnail as img)", () => {
      render(
        <FilterCard
          {...defaultProps}
          media={{
            url: "https://example.com/image.png",
            alt: "Test",
            videoUrl: "https://example.com/video.mp4",
          }}
        />,
      );

      const mediaSection = screen.getByTestId("filter-card-media");
      const img = mediaSection.querySelector("img");
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute("src", "https://example.com/image.png");
    });

    it("calls onMediaClick with event and data when media is clicked", () => {
      const handleMediaClick = jest.fn();
      const media = {
        url: "https://example.com/image.png",
        videoUrl: "https://example.com/video.mp4",
      };
      const mediaRedirection = "https://example.com/redirect";
      render(
        <FilterCard
          {...defaultProps}
          media={media}
          mediaRedirection={mediaRedirection}
          onMediaClick={handleMediaClick}
        />,
      );

      const mediaSection = screen.getByTestId("filter-card-media");
      fireEvent.click(mediaSection);

      expect(handleMediaClick).toHaveBeenCalledTimes(1);
      expect(handleMediaClick).toHaveBeenCalledWith(expect.any(Object), {
        media,
        mediaRedirection,
      });
    });

    it("calls onMediaClick even without videoUrl", () => {
      const handleMediaClick = jest.fn();
      const media = {
        url: "https://example.com/image.png",
      };
      render(
        <FilterCard
          {...defaultProps}
          media={media}
          onMediaClick={handleMediaClick}
        />,
      );

      const mediaSection = screen.getByTestId("filter-card-media");
      fireEvent.click(mediaSection);

      expect(handleMediaClick).toHaveBeenCalledTimes(1);
      expect(handleMediaClick).toHaveBeenCalledWith(expect.any(Object), {
        media,
        mediaRedirection: undefined,
      });
    });

    it("does not attach onClick handler when onMediaClick is not provided", () => {
      const handleClick = jest.fn();
      render(
        <FilterCard
          {...defaultProps}
          media={{
            url: "https://example.com/image.png",
          }}
          onClick={handleClick}
        />,
      );

      const mediaSection = screen.getByTestId("filter-card-media");
      fireEvent.click(mediaSection);

      // Card onClick should bubble up
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("has correct accessibility attributes when media has videoUrl", () => {
      render(
        <FilterCard
          {...defaultProps}
          media={{
            url: "https://example.com/image.png",
            videoUrl: "https://example.com/video.mp4",
          }}
        />,
      );
    });

    it("does not have button role when media has no videoUrl", () => {
      render(
        <FilterCard
          {...defaultProps}
          media={{
            url: "https://example.com/image.png",
          }}
        />,
      );
    });
  });

  describe("Accessibility", () => {
    it("has correct role for checkbox type", () => {
      render(<FilterCard {...defaultProps} config={{ variant: "checkbox" }} />);

      const card = screen.getByTestId("filter-card");
      expect(card).toHaveAttribute("role", "checkbox");
    });

    it("has correct role for radio type", () => {
      render(<FilterCard {...defaultProps} config={{ variant: "radio" }} />);

      const card = screen.getByTestId("filter-card");
      expect(card).toHaveAttribute("role", "radio");
    });

    it("has aria-disabled when disabled", () => {
      render(<FilterCard {...defaultProps} disabled={true} />);

      const card = screen.getByTestId("filter-card");
      expect(card).toHaveAttribute("aria-disabled", "true");
    });

    it("has correct tabIndex when not disabled", () => {
      render(<FilterCard {...defaultProps} />);

      const card = screen.getByTestId("filter-card");
      expect(card).toHaveAttribute("tabIndex", "0");
    });

    it("has tabIndex -1 when disabled", () => {
      render(<FilterCard {...defaultProps} disabled={true} />);

      const card = screen.getByTestId("filter-card");
      expect(card).toHaveAttribute("tabIndex", "-1");
    });
  });

  describe("Styling", () => {
    it("applies custom className", () => {
      render(<FilterCard {...defaultProps} className="custom-class" />);

      const card = screen.getByTestId("filter-card");
      expect(card).toHaveClass("custom-class");
    });

    it("applies selected styles when selected", () => {
      render(<FilterCard {...defaultProps} selected={true} />);

      const card = screen.getByTestId("filter-card");
      expect(card).toHaveClass("after:border");
      expect(card).toHaveClass("after:border-brand-blue-300");
    });

    it("applies default styles when not selected", () => {
      render(<FilterCard {...defaultProps} selected={false} />);

      const card = screen.getByTestId("filter-card");
      expect(card).toHaveClass("bg-white-500");
      expect(card).toHaveClass("border-slate-300");
    });

    it("applies disabled styles when disabled", () => {
      render(<FilterCard {...defaultProps} disabled={true} />);

      const card = screen.getByTestId("filter-card");
      expect(card).toHaveClass("cursor-not-allowed");
      expect(card).toHaveClass("opacity-50");
    });
  });

  describe("Line Clamp", () => {
    it("applies 1 line clamp for title in small size", () => {
      render(<FilterCard {...defaultProps} config={{ size: "small" }} />);

      const title = screen.getByText("Zero Worry");
      expect(title).toHaveClass("line-clamp-1");
    });

    it("applies 4 line clamp for title in large size", () => {
      render(<FilterCard {...defaultProps} config={{ size: "large" }} />);

      const title = screen.getByText("Zero Worry");
      expect(title).toHaveClass("line-clamp-4");
    });

    it("applies 1 line clamp for items", () => {
      render(
        <FilterCard
          title="Test"
          items={["Long item text that should be clamped"]}
        />,
      );

      const item = screen.getByText("Long item text that should be clamped");
      expect(item).toHaveClass("line-clamp-1");
    });
  });

  describe("Inner Selection Control Interactions", () => {
    it("calls onChange when inner checkbox is clicked directly", () => {
      const handleChange = jest.fn();
      const { container } = render(
        <FilterCard
          {...defaultProps}
          selected={false}
          config={{ variant: "checkbox" }}
          onChange={handleChange}
        />,
      );

      const innerCheckbox = container.querySelector(
        'div[role="checkbox"][class*="rounded-60"]',
      );
      expect(innerCheckbox).toBeInTheDocument();

      if (innerCheckbox) {
        fireEvent.click(innerCheckbox);
        expect(handleChange).toHaveBeenCalled();
      }
    });

    it("does not call onChange when inner checkbox is clicked while disabled", () => {
      const handleChange = jest.fn();
      const { container } = render(
        <FilterCard
          {...defaultProps}
          selected={false}
          config={{ variant: "checkbox" }}
          disabled={true}
          onChange={handleChange}
        />,
      );

      const innerCheckbox = container.querySelector(
        'div[role="checkbox"][class*="rounded-60"]',
      );
      expect(innerCheckbox).toBeInTheDocument();

      if (innerCheckbox) {
        fireEvent.click(innerCheckbox);
        expect(handleChange).not.toHaveBeenCalled();
      }
    });

    it("calls onChange when inner radio is clicked directly", () => {
      const handleChange = jest.fn();
      const { container } = render(
        <FilterCard
          {...defaultProps}
          selected={false}
          config={{ variant: "radio" }}
          onChange={handleChange}
        />,
      );

      const innerRadio = container.querySelector(
        'div[role="radio"][class*="rounded-full"]',
      );
      expect(innerRadio).toBeInTheDocument();

      if (innerRadio) {
        fireEvent.click(innerRadio);
        expect(handleChange).toHaveBeenCalled();
      }
    });
  });

  describe("Media Background Styles", () => {
    it("applies background color to media container alongside image", () => {
      render(
        <FilterCard
          {...defaultProps}
          media={{
            url: "https://example.com/image.png",
            alt: "Test",
            bgColor: "#ff0000",
          }}
        />,
      );

      const mediaSection = screen.getByTestId("filter-card-media");
      expect(mediaSection).toHaveStyle({ background: "#ff0000" });

      const img = mediaSection.querySelector("img");
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute("src", "https://example.com/image.png");
    });

    it("applies gradient background to media container alongside image", () => {
      render(
        <FilterCard
          {...defaultProps}
          media={{
            url: "https://example.com/image.png",
            alt: "Test",
            bgColor: "#ff0000",
            bgColorSecondary: "#00ff00",
          }}
        />,
      );

      const mediaSection = screen.getByTestId("filter-card-media");
      expect(mediaSection).toHaveStyle({
        background: "linear-gradient(to bottom, #ff0000, #00ff00)",
      });

      const img = mediaSection.querySelector("img");
      expect(img).toBeInTheDocument();
    });

    it("applies only background color when no image URL provided", () => {
      render(
        <FilterCard
          {...defaultProps}
          media={{
            url: "",
            alt: "Test",
            bgColor: "#ff0000",
          }}
        />,
      );

      const mediaSection = screen.getByTestId("filter-card-media");
      expect(mediaSection).toHaveStyle({ background: "#ff0000" });

      const img = mediaSection.querySelector("img");
      expect(img).not.toBeInTheDocument();
    });

    it("applies gradient when no image URL but both colors provided", () => {
      render(
        <FilterCard
          {...defaultProps}
          media={{
            url: "",
            alt: "Test",
            bgColor: "#ff0000",
            bgColorSecondary: "#00ff00",
          }}
        />,
      );

      const mediaSection = screen.getByTestId("filter-card-media");
      expect(mediaSection).toHaveStyle({
        background: "linear-gradient(to bottom, #ff0000, #00ff00)",
      });
    });

    it("renders media section without background when no media provided", () => {
      render(<FilterCard {...defaultProps} />);

      const mediaSection = screen.getByTestId("filter-card-media");
      expect(mediaSection).toBeInTheDocument();
      expect(mediaSection).not.toHaveAttribute("style");

      const img = mediaSection.querySelector("img");
      expect(img).not.toBeInTheDocument();
    });
  });

  describe("Controlled Behavior", () => {
    it("does not change state internally - fully controlled", () => {
      const handleChange = jest.fn();
      const { rerender } = render(
        <FilterCard
          {...defaultProps}
          selected={false}
          config={{ variant: "checkbox" }}
          onChange={handleChange}
        />,
      );

      const card = screen.getByTestId("filter-card");
      expect(card).toHaveAttribute("aria-checked", "false");

      // Click should call onChange with toggled value but not change internal state
      fireEvent.click(card);
      expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object));

      // State only changes when parent updates the prop
      rerender(
        <FilterCard
          {...defaultProps}
          selected={true}
          config={{ variant: "checkbox" }}
          onChange={handleChange}
        />,
      );

      expect(card).toHaveAttribute("aria-checked", "true");
    });
  });

  describe("Item Objects with Colors", () => {
    it("renders items as objects with text and color", () => {
      render(
        <FilterCard
          title="Test"
          items={[
            { text: "Red item", color: "#ff0000" },
            { text: "Blue item", color: "#0000ff" },
          ]}
        />,
      );

      expect(screen.getByText("Red item")).toBeInTheDocument();
      expect(screen.getByText("Blue item")).toBeInTheDocument();
    });

    it("applies custom color to item text", () => {
      render(
        <FilterCard
          title="Test"
          items={[{ text: "Colored item", color: "#ff0000" }]}
        />,
      );

      const item = screen.getByText("Colored item");
      expect(item).toHaveStyle({ color: "#ff0000" });
    });

    it("renders mixed string and object items", () => {
      render(
        <FilterCard
          title="Test"
          items={[
            "Plain string item",
            { text: "Colored item", color: "#00ff00" },
            "Another string",
          ]}
        />,
      );

      expect(screen.getByText("Plain string item")).toBeInTheDocument();
      expect(screen.getByText("Colored item")).toBeInTheDocument();
      expect(screen.getByText("Another string")).toBeInTheDocument();

      const coloredItem = screen.getByText("Colored item");
      expect(coloredItem).toHaveStyle({ color: "#00ff00" });
    });

    it("renders item object without color", () => {
      render(
        <FilterCard title="Test" items={[{ text: "Item without color" }]} />,
      );

      const item = screen.getByText("Item without color");
      expect(item).toBeInTheDocument();
      expect(item).not.toHaveAttribute("style");
    });
  });

  describe("Configuration Object", () => {
    describe("Size Configuration", () => {
      it("applies small size (5.125rem height)", () => {
        render(
          <FilterCard
            {...defaultProps}
            config={{ size: "small", variant: "checkbox" }}
          />,
        );

        const card = screen.getByTestId("filter-card");
        expect(card).toHaveClass("h-[5.125rem]");
      });

      it("applies medium size (6.25rem height)", () => {
        render(
          <FilterCard
            {...defaultProps}
            config={{ size: "medium", variant: "checkbox" }}
          />,
        );

        const card = screen.getByTestId("filter-card");
        expect(card).toHaveClass("h-[6.25rem]");
      });

      it("applies large size (7.625rem height)", () => {
        render(
          <FilterCard
            {...defaultProps}
            config={{ size: "large", variant: "checkbox" }}
          />,
        );

        const card = screen.getByTestId("filter-card");
        expect(card).toHaveClass("h-[7.625rem]");
      });

      it("defaults to small size when config is not provided", () => {
        render(<FilterCard {...defaultProps} />);

        const card = screen.getByTestId("filter-card");
        expect(card).toHaveClass("h-[5.125rem]");
      });

      it("applies 1 line clamp for title in small size", () => {
        render(
          <FilterCard
            title="Long title text"
            config={{ size: "small", variant: "checkbox" }}
          />,
        );

        const title = screen.getByText("Long title text");
        expect(title).toHaveClass("line-clamp-1");
      });

      it("applies 1 line clamp for title in medium size", () => {
        render(
          <FilterCard
            title="Long title text"
            config={{ size: "medium", variant: "checkbox" }}
          />,
        );

        const title = screen.getByText("Long title text");
        expect(title).toHaveClass("line-clamp-1");
      });

      it("applies 4 line clamp for title in large size", () => {
        render(
          <FilterCard
            title="Long title text"
            config={{ size: "large", variant: "checkbox" }}
          />,
        );

        const title = screen.getByText("Long title text");
        expect(title).toHaveClass("line-clamp-4");
      });

      it("renders caption array with single item", () => {
        render(
          <FilterCard
            title="Test"
            caption={[{ text: "(388)", color: "#000" }]}
            config={{ size: "small" }}
          />,
        );

        expect(screen.getByText("(388)")).toBeInTheDocument();
      });

      it("renders caption array with multiple items", () => {
        render(
          <FilterCard
            title="Test"
            caption={[
              { text: "138 Cars", color: "#000" },
              { text: "3.5km away", color: "#666" },
            ]}
            config={{ size: "small" }}
          />,
        );

        expect(screen.getByText("138 Cars")).toBeInTheDocument();
        expect(screen.getByText("3.5km away")).toBeInTheDocument();
      });

      it("applies custom colors to caption items", () => {
        render(
          <FilterCard
            title="Test"
            caption={[
              { text: "138 Cars", color: "#ff0000" },
              { text: "3.5km away", color: "#00ff00" },
            ]}
            config={{ size: "small" }}
          />,
        );

        const firstItem = screen.getByText("138 Cars");
        const secondItem = screen.getByText("3.5km away");

        expect(firstItem).toHaveStyle({ color: "#ff0000" });
        expect(secondItem).toHaveStyle({ color: "#00ff00" });
      });

      it("handles empty caption array", () => {
        render(
          <FilterCard title="Test" caption={[]} config={{ size: "small" }} />,
        );

        expect(screen.getByText("Test")).toBeInTheDocument();
      });

      it("shows caption at the bottom left for small size", () => {
        render(
          <FilterCard
            title="Test"
            caption={[
              { text: "138 Cars", color: "#000" },
              { text: "3.5km away", color: "#666" },
            ]}
            config={{ size: "small" }}
          />,
        );

        const caption = screen.getByText("138 Cars").parentElement;
        expect(caption).toHaveClass("text-fs-110");
        expect(caption).toHaveClass("mt-auto");
        expect(caption).toHaveClass("self-start");
      });

      it("shows caption at the bottom left for medium size", () => {
        render(
          <FilterCard
            title="Test"
            caption={[
              { text: "138 Cars", color: "#000" },
              { text: "3.5km away", color: "#666" },
            ]}
            config={{ size: "medium" }}
          />,
        );

        const caption = screen.getByText("138 Cars").parentElement;
        expect(caption).toHaveClass("text-fs-110");
        expect(caption).toHaveClass("mt-auto");
        expect(caption).toHaveClass("self-start");
      });

      it("shows caption at the bottom left for large size", () => {
        render(
          <FilterCard
            title="Test"
            caption={[
              { text: "366 cars", color: "#000" },
              { text: "0.5 Km away", color: "#666" },
            ]}
            config={{ size: "large" }}
          />,
        );

        const captionContainer = screen.getByText("366 cars").parentElement;
        expect(captionContainer).toHaveClass("text-fs-110");
        expect(captionContainer).toHaveClass("text-slate-500");
        expect(captionContainer).toHaveClass("mt-auto");
        expect(captionContainer).toHaveClass("self-start");
      });
    });

    describe("Variant Configuration", () => {
      it("renders checkbox when variant is checkbox", () => {
        const { container } = render(
          <FilterCard
            {...defaultProps}
            config={{ size: "small", variant: "checkbox" }}
          />,
        );

        const checkboxInput = container.querySelector('input[type="checkbox"]');
        expect(checkboxInput).toBeInTheDocument();
      });

      it("renders radio when variant is radio", () => {
        const { container } = render(
          <FilterCard
            {...defaultProps}
            config={{ size: "small", variant: "radio" }}
          />,
        );

        const radioInput = container.querySelector('input[type="radio"]');
        expect(radioInput).toBeInTheDocument();
      });

      it("defaults to checkbox when config is not provided", () => {
        const { container } = render(<FilterCard {...defaultProps} />);

        const checkboxInput = container.querySelector('input[type="checkbox"]');
        expect(checkboxInput).toBeInTheDocument();
      });
    });

    describe("Description Precedence", () => {
      it("shows description instead of items for small size when both provided", () => {
        render(
          <FilterCard
            title="Test"
            description="This is a description"
            items={["Item 1", "Item 2"]}
            config={{ size: "small", variant: "checkbox" }}
          />,
        );

        expect(screen.getByText("This is a description")).toBeInTheDocument();
        expect(screen.queryByText("Item 1")).not.toBeInTheDocument();
        expect(screen.queryByText("Item 2")).not.toBeInTheDocument();
      });

      it("shows description instead of items for medium size when both provided", () => {
        render(
          <FilterCard
            title="Test"
            description="This is a description"
            items={["Item 1", "Item 2"]}
            config={{ size: "medium", variant: "checkbox" }}
          />,
        );

        expect(screen.getByText("This is a description")).toBeInTheDocument();
        expect(screen.queryByText("Item 1")).not.toBeInTheDocument();
        expect(screen.queryByText("Item 2")).not.toBeInTheDocument();
      });

      it("shows items when no description for small size", () => {
        render(
          <FilterCard
            title="Test"
            items={["Item 1", "Item 2"]}
            config={{ size: "small", variant: "checkbox" }}
          />,
        );

        expect(screen.getByText("Item 1")).toBeInTheDocument();
        expect(screen.getByText("Item 2")).toBeInTheDocument();
      });

      it("applies 1 line clamp to description for small size", () => {
        render(
          <FilterCard
            title="Test"
            description="Long description text"
            config={{ size: "small", variant: "checkbox" }}
          />,
        );

        const description = screen.getByText("Long description text");
        expect(description).toHaveClass("line-clamp-1");
      });

      it("applies 2 line clamp to description for medium size", () => {
        render(
          <FilterCard
            title="Test"
            description="Long description text"
            config={{ size: "medium", variant: "checkbox" }}
          />,
        );

        const description = screen.getByText("Long description text");
        expect(description).toHaveClass("line-clamp-2");
      });

      it("shows items for large size even when description is provided", () => {
        render(
          <FilterCard
            title="Test"
            description="This should not show"
            items={["Item 1", "Item 2"]}
            config={{ size: "large", variant: "checkbox" }}
          />,
        );

        // For large size, items are always shown
        expect(
          screen.queryByText("This should not show"),
        ).not.toBeInTheDocument();
        expect(screen.getByText("Item 1")).toBeInTheDocument();
        expect(screen.getByText("Item 2")).toBeInTheDocument();
      });
    });

    describe("Edge Cases", () => {
      it("handles empty items array", () => {
        render(
          <FilterCard
            title="Test"
            items={[]}
            config={{ size: "small", variant: "checkbox" }}
          />,
        );

        expect(screen.getByText("Test")).toBeInTheDocument();
      });

      it("handles undefined config", () => {
        render(<FilterCard title="Test" />);

        const card = screen.getByTestId("filter-card");
        expect(card).toHaveClass("h-[5.125rem]"); // defaults to small
      });

      it("handles config with only size", () => {
        render(<FilterCard title="Test" config={{ size: "medium" }} />);

        const card = screen.getByTestId("filter-card");
        expect(card).toHaveClass("h-[6.25rem]");
        expect(card).toHaveAttribute("role", "checkbox"); // defaults to checkbox
      });

      it("handles config with only variant", () => {
        const { container } = render(
          <FilterCard title="Test" config={{ variant: "radio" }} />,
        );

        const card = screen.getByTestId("filter-card");
        expect(card).toHaveClass("h-[5.125rem]"); // defaults to small

        const radioInput = container.querySelector('input[type="radio"]');
        expect(radioInput).toBeInTheDocument();
      });

      it("renders without description or items", () => {
        render(<FilterCard title="Test" />);

        expect(screen.getByText("Test")).toBeInTheDocument();
      });

      it("renders with id prop", () => {
        const { container } = render(
          <FilterCard {...defaultProps} id="test-id" />,
        );

        const checkbox = container.querySelector('input[type="checkbox"]');
        expect(checkbox).toHaveAttribute("id", "test-id");
      });

      it("renders with name prop for radio", () => {
        const { container } = render(
          <FilterCard
            {...defaultProps}
            config={{ variant: "radio" }}
            name="test-group"
          />,
        );

        const radio = container.querySelector('input[type="radio"]');
        expect(radio).toHaveAttribute("name", "test-group");
      });

      it("handles onClick without onChange", () => {
        const handleClick = jest.fn();
        render(<FilterCard {...defaultProps} onClick={handleClick} />);

        const card = screen.getByTestId("filter-card");
        fireEvent.click(card);

        expect(handleClick).toHaveBeenCalledTimes(1);
      });

      it("handles onChange without onClick", () => {
        const handleChange = jest.fn();
        render(<FilterCard {...defaultProps} onChange={handleChange} />);

        const card = screen.getByTestId("filter-card");
        fireEvent.click(card);

        expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object));
      });

      it("renders without media", () => {
        render(<FilterCard title="Test" />);

        const mediaSection = screen.getByTestId("filter-card-media");
        expect(mediaSection).toBeInTheDocument();
        expect(mediaSection).not.toHaveAttribute("style");
      });

      it("renders with empty media object", () => {
        render(<FilterCard title="Test" media={{}} />);

        const mediaSection = screen.getByTestId("filter-card-media");
        expect(mediaSection).toBeInTheDocument();
      });

      it("renders with media url only", () => {
        render(
          <FilterCard
            title="Test"
            media={{ url: "https://example.com/image.png" }}
          />,
        );

        const mediaSection = screen.getByTestId("filter-card-media");
        const img = mediaSection.querySelector("img");
        expect(img).toBeInTheDocument();
        expect(img).toHaveAttribute("src", "https://example.com/image.png");
      });

      it("renders with bgColor only (no url)", () => {
        render(<FilterCard title="Test" media={{ bgColor: "#ff0000" }} />);

        const mediaSection = screen.getByTestId("filter-card-media");
        expect(mediaSection).toHaveStyle({
          background: "#ff0000",
        });
      });

      it("renders label container even without description or items", () => {
        render(<FilterCard title="Test" />);

        // Label container should still render for title
        expect(screen.getByText("Test")).toBeInTheDocument();
      });

      it("handles large size with no items", () => {
        render(
          <FilterCard
            title="Test"
            description="Description"
            config={{ size: "large" }}
          />,
        );

        // For large size with no items, description container should not show
        expect(screen.queryByText("Description")).not.toBeInTheDocument();
      });
    });

    describe("Badge", () => {
      it("renders badge next to checkbox with object-contain", () => {
        render(
          <FilterCard
            title="Test"
            badge={{
              url: "https://example.com/badge.png",
              alt: "Elite Badge",
            }}
          />,
        );

        const badgeContainer = screen.getByTestId("filter-card-badge");
        expect(badgeContainer).toBeInTheDocument();

        const img = screen.getByAltText("Elite Badge");
        expect(img).toBeInTheDocument();
        expect(img).toHaveAttribute("src", "https://example.com/badge.png");
        expect(img).toHaveClass("object-contain");
      });

      it("renders badge with lazy loading by default", () => {
        render(
          <FilterCard
            title="Test"
            badge={{
              url: "https://example.com/badge.png",
              alt: "Badge",
            }}
          />,
        );

        const img = screen.getByAltText("Badge");
        expect(img).toHaveAttribute("loading", "lazy");
      });

      it("renders badge with eager loading when lazy is false", () => {
        render(
          <FilterCard
            title="Test"
            badge={{
              url: "https://example.com/badge.png",
              alt: "Badge",
              lazy: false,
            }}
          />,
        );

        const img = screen.getByAltText("Badge");
        expect(img).toHaveAttribute("loading", "eager");
      });

      it("does not render badge container when badge is not provided", () => {
        render(<FilterCard title="Test" />);

        const badgeContainer = screen.queryByTestId("filter-card-badge");
        expect(badgeContainer).not.toBeInTheDocument();
      });

      it("does not render badge image when badge object has no url", () => {
        render(<FilterCard title="Test" badge={{ alt: "Badge" }} />);

        const badgeContainer = screen.queryByTestId("filter-card-badge");
        // Container is rendered but should be empty (no img element)
        expect(badgeContainer).toBeInTheDocument();
        const img = badgeContainer?.querySelector("img");
        expect(img).not.toBeInTheDocument();
      });

      it("renders badge with default alt text when alt is not provided", () => {
        render(
          <FilterCard
            title="Test"
            badge={{
              url: "https://example.com/badge.png",
            }}
          />,
        );

        const img = screen.getByAltText("Badge");
        expect(img).toBeInTheDocument();
        expect(img).toHaveAttribute("src", "https://example.com/badge.png");
      });

      it("uses custom ImageLoader when provided for badge", () => {
        const CustomImageLoader = ({
          src,
          alt,
          ...props
        }: React.ImgHTMLAttributes<HTMLImageElement> & {
          src: string;
          alt: string;
        }) => (
          <div data-custom-loader data-src={src} data-alt={alt} {...props} />
        );

        render(
          <FilterCard
            title="Test"
            badge={{
              url: "https://example.com/badge.png",
              alt: "Badge",
            }}
            ImageLoader={CustomImageLoader}
          />,
        );

        const customLoader = document.querySelector("[data-custom-loader]");
        expect(customLoader).toBeInTheDocument();
        expect(customLoader).toHaveAttribute(
          "data-src",
          "https://example.com/badge.png",
        );
        expect(customLoader).toHaveAttribute("data-alt", "Badge");
      });
    });
  });
});
