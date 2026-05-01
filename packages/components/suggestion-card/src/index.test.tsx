import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import SuggestionCard from "./index";

jest.mock("@cspl/badge", () => {
  return ({
    text,
    variant,
  }: {
    text: string;
    variant: string;
    size?: string;
  }) => (
    <span data-testid="badge-content" data-variant={variant}>
      {text}
    </span>
  );
});

describe("SuggestionCard", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("basic rendering", () => {
    it("renders with default props", () => {
      render(<SuggestionCard title="Reg number" />);
      expect(screen.getByTestId("suggestion-card")).toBeInTheDocument();
      expect(screen.getByText("Reg number")).toBeInTheDocument();
    });

    it("renders title correctly", () => {
      render(<SuggestionCard title="Test Title" />);
      expect(screen.getByText("Test Title")).toBeInTheDocument();
    });

    it("applies line-clamp-1 class to title by default (single line truncation)", () => {
      render(<SuggestionCard title="Test Title" />);
      const titleElement = screen.getByTestId("title");
      expect(titleElement.className).toContain("line-clamp-1");
    });

    it("renders as div element", () => {
      render(<SuggestionCard title="Test" />);
      const cardElement = screen.getByTestId("suggestion-card");
      expect(cardElement.tagName).toBe("DIV");
    });
  });

  describe("supporting text", () => {
    it("renders supporting text when provided", () => {
      render(<SuggestionCard title="Reg number" supportingText="2019-2022" />);
      expect(screen.getByText("2019-2022")).toBeInTheDocument();
    });

    it("does not render supporting text when not provided", () => {
      render(<SuggestionCard title="Reg number" />);
      expect(screen.queryByTestId("supporting-text")).not.toBeInTheDocument();
    });

    it("handles empty supporting text gracefully", () => {
      render(<SuggestionCard title="Reg number" supportingText="" />);
      expect(screen.queryByTestId("supporting-text")).not.toBeInTheDocument();
    });
  });

  describe("badge", () => {
    it("renders badge when badgeText is provided", () => {
      render(<SuggestionCard title="Reg number" badgeText="Top model" />);
      expect(screen.getByText("Top model")).toBeInTheDocument();
      expect(screen.getByTestId("badge")).toBeInTheDocument();
    });

    it("does not render badge when badgeText is not provided", () => {
      render(<SuggestionCard title="Reg number" />);
      expect(screen.queryByTestId("badge")).not.toBeInTheDocument();
    });

    it("handles empty badge text gracefully", () => {
      render(<SuggestionCard title="Reg number" badgeText="" />);
      expect(screen.queryByTestId("badge")).not.toBeInTheDocument();
    });

    it("uses neutral variant by default", () => {
      render(<SuggestionCard title="Reg number" badgeText="Top model" />);
      expect(screen.getByTestId("badge-content")).toHaveAttribute(
        "data-variant",
        "neutral",
      );
    });

    it("uses information variant when selected", () => {
      render(
        <SuggestionCard title="Reg number" badgeText="Top model" isSelected />,
      );
      expect(screen.getByTestId("badge-content")).toHaveAttribute(
        "data-variant",
        "information",
      );
    });
  });

  describe("image media support", () => {
    it("renders image when media is provided", () => {
      render(
        <SuggestionCard
          title="Reg number"
          media={{
            url: "https://example.com/image.jpg",
            alt: "Car image",
          }}
        />,
      );
      const image = screen.getByRole("img");
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute("src", "https://example.com/image.jpg");
      expect(image).toHaveAttribute("alt", "Car image");
      expect(screen.getByTestId("image-container")).toBeInTheDocument();
    });

    it("does not render image container when media is not provided", () => {
      render(<SuggestionCard title="Reg number" />);
      expect(screen.queryByTestId("image-container")).not.toBeInTheDocument();
    });

    it("renders with ImageLoader when provided", () => {
      const MockImageLoader: React.FC<
        React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
      > = ({ src, alt, className, loading }) => (
        <div data-testid="image-loader" className={className}>
          <span data-testid="loader-src">{src}</span>
          <span data-testid="loader-alt">{alt}</span>
          <span data-testid="loader-loading">{loading}</span>
        </div>
      );

      render(
        <SuggestionCard
          title="Reg number"
          media={{
            url: "https://example.com/image.jpg",
            alt: "Car image",
          }}
          ImageLoader={MockImageLoader}
        />,
      );

      expect(screen.getByTestId("image-loader")).toBeInTheDocument();
      expect(screen.getByTestId("loader-src")).toHaveTextContent(
        "https://example.com/image.jpg",
      );
      expect(screen.getByTestId("loader-alt")).toHaveTextContent("Car image");
      expect(screen.getByTestId("loader-loading")).toHaveTextContent("lazy");
    });

    it("renders image with eager loading when lazy is false", () => {
      render(
        <SuggestionCard
          title="Reg number"
          media={{
            url: "https://example.com/image.jpg",
            alt: "Car image",
            lazy: false,
          }}
        />,
      );
      const image = screen.getByRole("img");
      expect(image).toHaveAttribute("loading", "eager");
    });

    it("renders image with lazy loading by default", () => {
      render(
        <SuggestionCard
          title="Reg number"
          media={{
            url: "https://example.com/image.jpg",
            alt: "Car image",
          }}
        />,
      );
      const image = screen.getByRole("img");
      expect(image).toHaveAttribute("loading", "lazy");
    });

    it("renders image with lazy loading when lazy is true", () => {
      render(
        <SuggestionCard
          title="Reg number"
          media={{
            url: "https://example.com/image.jpg",
            alt: "Car image",
            lazy: true,
          }}
        />,
      );
      const image = screen.getByRole("img");
      expect(image).toHaveAttribute("loading", "lazy");
    });

    it("applies custom className to image", () => {
      render(
        <SuggestionCard
          title="Reg number"
          media={{
            url: "https://example.com/image.jpg",
            alt: "Car image",
            className: "custom-image-class",
          }}
        />,
      );
      const image = screen.getByRole("img");
      expect(image).toHaveClass("custom-image-class");
    });
  });

  describe("leading icon", () => {
    it("renders leading icon when provided as string", () => {
      render(
        <SuggestionCard title="Reg number" leadingIcon="location-outline" />,
      );
      const iconContainer = screen.getByTestId("leading-icon");
      expect(iconContainer).toBeInTheDocument();
      // leadingIcon is rendered as children content inside the container
      expect(iconContainer).toHaveTextContent("location-outline");
    });

    it("does not render leading icon container when not provided", () => {
      render(<SuggestionCard title="Reg number" />);
      expect(screen.queryByTestId("leading-icon")).not.toBeInTheDocument();
    });

    it("renders both leading icon and image when both are provided", () => {
      render(
        <SuggestionCard
          title="Reg number"
          leadingIcon="location-outline"
          media={{
            url: "https://example.com/image.jpg",
            alt: "Car image",
          }}
        />,
      );
      // Both leading icon and media are rendered
      expect(screen.getByTestId("leading-icon")).toBeInTheDocument();
      expect(screen.getByTestId("image-container")).toBeInTheDocument();
    });

    it("renders leading icon content correctly", () => {
      render(<SuggestionCard title="Reg number" leadingIcon="car-outline" />);
      const iconContainer = screen.getByTestId("leading-icon");
      expect(iconContainer).toHaveTextContent("car-outline");
    });

    it("renders complex leading icon content", () => {
      render(
        <SuggestionCard
          title="Reg number"
          leadingIcon="car-outline icon-2xl text-brand-blue-500"
        />,
      );
      const iconContainer = screen.getByTestId("leading-icon");
      expect(iconContainer).toHaveTextContent(
        "car-outline icon-2xl text-brand-blue-500",
      );
    });
  });

  describe("trailing icon", () => {
    it("renders default chevron icon when trailingIcon is not provided", () => {
      render(<SuggestionCard title="Reg number" />);
      expect(screen.getByTestId("chevron-icon")).toBeInTheDocument();
      expect(screen.getByTestId("trailing-icon")).toBeInTheDocument();
    });

    it("chevron has correct default icon class", () => {
      render(<SuggestionCard title="Reg number" />);
      const chevron = screen.getByTestId("chevron-icon");
      expect(chevron).toHaveClass("chevron-right-outline");
    });

    it("renders custom icon class when trailingIcon is provided", () => {
      render(
        <SuggestionCard
          title="Reg number"
          trailingIcon="arrow-right-outline"
        />,
      );
      const icon = screen.getByTestId("chevron-icon");
      expect(icon).toHaveClass("arrow-right-outline");
      expect(icon).not.toHaveClass("chevron-right-outline");
    });

    it("always renders the icon element", () => {
      render(<SuggestionCard title="Reg number" trailingIcon="custom-icon" />);
      expect(screen.getByTestId("chevron-icon")).toBeInTheDocument();
      expect(screen.getByTestId("trailing-icon")).toBeInTheDocument();
    });

    it("applies trailingIconColor as inline style when provided", () => {
      render(<SuggestionCard title="Reg number" trailingIconColor="#FF5733" />);
      const icon = screen.getByTestId("chevron-icon");
      expect(icon).toHaveStyle({ color: "#FF5733" });
    });

    it("does not apply inline color style when trailingIconColor is not provided", () => {
      render(<SuggestionCard title="Reg number" />);
      const icon = screen.getByTestId("chevron-icon");
      expect(icon.style.color).toBe("");
    });

    it("applies both custom icon class and chevron class", () => {
      render(<SuggestionCard title="Reg number" trailingIcon="arrow-left" />);
      const icon = screen.getByTestId("chevron-icon");
      expect(icon).toHaveClass("arrow-left");
      // Should also have the chevron styling class from chevronClass()
      expect(icon.className).toContain("w-160");
    });

    it("calls trailing icon callback and prevents bubbling", () => {
      const handleCardClick = jest.fn();
      const handleTrailingClick = jest.fn();

      render(
        <SuggestionCard
          title="Reg number"
          trailingIconOnClick={handleTrailingClick}
          onClick={handleCardClick}
        />,
      );

      fireEvent.click(screen.getByTestId("trailing-icon"));

      expect(handleTrailingClick).toHaveBeenCalledTimes(1);
      expect(handleCardClick).not.toHaveBeenCalled();
    });

    it("bubbles click to card when trailing icon callback is absent", () => {
      const handleCardClick = jest.fn();

      render(<SuggestionCard title="Reg number" onClick={handleCardClick} />);

      fireEvent.click(screen.getByTestId("trailing-icon"));

      expect(handleCardClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("click interactions", () => {
    it("calls onClick handler when clicked", () => {
      const handleClick = jest.fn();
      render(<SuggestionCard title="Reg number" onClick={handleClick} />);

      fireEvent.click(screen.getByTestId("suggestion-card"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("does not call onClick when not provided", () => {
      render(<SuggestionCard title="Reg number" />);
      const card = screen.getByTestId("suggestion-card");

      // Should not throw error when clicking
      expect(() => {
        fireEvent.click(card);
      }).not.toThrow();
    });
  });

  describe("complete composition", () => {
    it("renders with all props combined", () => {
      render(
        <SuggestionCard
          title="Reg number"
          supportingText="2019-2022"
          badgeText="Top model"
          media={{
            url: "https://example.com/image.jpg",
            alt: "Car image",
          }}
        />,
      );

      expect(screen.getByText("Reg number")).toBeInTheDocument();
      expect(screen.getByText("2019-2022")).toBeInTheDocument();
      expect(screen.getByText("Top model")).toBeInTheDocument();
      expect(screen.getByTestId("image-container")).toBeInTheDocument();
      expect(screen.getByTestId("trailing-icon")).toBeInTheDocument();
    });

    it("renders minimal configuration", () => {
      render(<SuggestionCard title="Reg number" />);

      expect(screen.getByText("Reg number")).toBeInTheDocument();
      expect(screen.queryByTestId("badge")).not.toBeInTheDocument();
      expect(screen.queryByTestId("supporting-text")).not.toBeInTheDocument();
      expect(screen.queryByTestId("image-container")).not.toBeInTheDocument();
      expect(screen.getByTestId("trailing-icon")).toBeInTheDocument();
    });
  });

  describe("borderColor", () => {
    it("applies borderColor as inline style when provided", () => {
      render(<SuggestionCard title="Reg number" borderColor="#FF0000" />);
      const card = screen.getByTestId("suggestion-card");
      const innerContent = card.firstChild as HTMLElement;
      expect(innerContent).toHaveStyle({ borderColor: "#FF0000" });
    });

    it("does not apply inline style when borderColor is not provided", () => {
      render(<SuggestionCard title="Reg number" />);
      const card = screen.getByTestId("suggestion-card");
      const innerContent = card.firstChild as HTMLElement;
      expect(innerContent).not.toHaveStyle({ borderColor: "#FF0000" });
    });
  });

  describe("backgroundColor", () => {
    it("applies backgroundColor to the outer wrapper when provided", () => {
      render(<SuggestionCard title="Reg number" backgroundColor="#123456" />);
      const card = screen.getByTestId("suggestion-card");
      expect(card).toHaveStyle({ backgroundColor: "#123456" });
    });

    it("applies backgroundColor to the inner content when provided", () => {
      render(<SuggestionCard title="Reg number" backgroundColor="#123456" />);
      const card = screen.getByTestId("suggestion-card");
      const innerContent = card.firstChild as HTMLElement;
      expect(innerContent).toHaveStyle({ backgroundColor: "#123456" });
    });

    it("does not apply inline backgroundColor style when not provided", () => {
      render(<SuggestionCard title="Reg number" />);
      const card = screen.getByTestId("suggestion-card");
      expect(card).not.toHaveStyle({ backgroundColor: "#123456" });
      const innerContent = card.firstChild as HTMLElement;
      expect(innerContent).not.toHaveStyle({ backgroundColor: "#123456" });
    });

    it("applies both backgroundColor and borderColor together", () => {
      render(
        <SuggestionCard
          title="Reg number"
          backgroundColor="#ABCDEF"
          borderColor="#FF0000"
        />,
      );
      const card = screen.getByTestId("suggestion-card");
      const innerContent = card.firstChild as HTMLElement;
      expect(card).toHaveStyle({ backgroundColor: "#ABCDEF" });
      expect(innerContent).toHaveStyle({ backgroundColor: "#ABCDEF" });
      expect(innerContent).toHaveStyle({ borderColor: "#FF0000" });
    });
  });

  describe("selection state", () => {
    it("uses default background when not selected", () => {
      render(<SuggestionCard title="Reg number" />);
      const card = screen.getByTestId("suggestion-card");

      expect(card.className).toContain("bg-white-500");
      expect(card.className).not.toContain(
        "bg-lego-color-surface-brand-subtle-rest",
      );
    });

    it("applies brand background when selected", () => {
      render(<SuggestionCard title="Reg number" isSelected />);
      const card = screen.getByTestId("suggestion-card");

      expect(card.className).toContain(
        "bg-lego-color-surface-brand-subtle-rest",
      );
      expect(card.className).not.toContain("bg-white-500");
    });
  });

  describe("accessibility", () => {
    it("has proper data-testid attributes", () => {
      render(
        <SuggestionCard
          title="Reg number"
          supportingText="2019-2022"
          badgeText="Top model"
          media={{
            url: "https://example.com/image.jpg",
            alt: "Car image",
          }}
        />,
      );

      expect(screen.getByTestId("suggestion-card")).toBeInTheDocument();
      expect(screen.getByTestId("title")).toBeInTheDocument();
      expect(screen.getByTestId("badge")).toBeInTheDocument();
      expect(screen.getByTestId("supporting-text")).toBeInTheDocument();
      expect(screen.getByTestId("image-container")).toBeInTheDocument();
      expect(screen.getByTestId("trailing-icon")).toBeInTheDocument();
    });

    it("maintains semantic HTML structure", () => {
      render(<SuggestionCard title="Reg number" />);
      const titleElement = screen.getByTestId("title");
      expect(titleElement.tagName).toBe("P");
    });
  });

  describe("multiLine support", () => {
    it("applies line-clamp-1 class by default (multiLine=false)", () => {
      render(<SuggestionCard title="Test Title" />);
      const titleElement = screen.getByTestId("title");
      expect(titleElement.className).toContain("line-clamp-1");
      expect(titleElement.className).not.toContain("line-clamp-2");
    });

    it("applies line-clamp-2 class when multiLine is true", () => {
      render(<SuggestionCard title="Test Title" multiLine />);
      const titleElement = screen.getByTestId("title");
      expect(titleElement.className).toContain("line-clamp-2");
      expect(titleElement.className).not.toContain("line-clamp-1");
    });

    it("applies min-height and max-height per spec (56px - 68px)", () => {
      render(<SuggestionCard title="Test Title" />);
      const card = screen.getByTestId("suggestion-card");
      const innerContent = card.firstChild as HTMLElement;
      // Card should have min-h-560 (56px) and max-h-680 (68px) per spec
      expect(innerContent.className).toMatch(/\bmin-h-560\b/);
      expect(innerContent.className).toMatch(/\bmax-h-680\b/);
    });

    it("applies border-bottom on inner content", () => {
      render(<SuggestionCard title="Test Title" />);
      const card = screen.getByTestId("suggestion-card");
      const innerContent = card.firstChild as HTMLElement;
      expect(innerContent.className).toContain("border-b");
      expect(innerContent.className).toContain("border-slate-200");
    });

    it("renders with multiLine and all other props combined", () => {
      render(
        <SuggestionCard
          title="Very long title that should wrap to multiple lines"
          supportingText="2019-2022"
          badgeText="Popular"
          multiLine
        />,
      );

      const titleElement = screen.getByTestId("title");
      expect(titleElement.className).toContain("line-clamp-2");
      expect(screen.getByText("2019-2022")).toBeInTheDocument();
      expect(screen.getByText("Popular")).toBeInTheDocument();
    });

    it("explicitly setting multiLine to false behaves same as default", () => {
      render(<SuggestionCard title="Test Title" multiLine={false} />);
      const titleElement = screen.getByTestId("title");
      expect(titleElement.className).toContain("line-clamp-1");
    });
  });
});
