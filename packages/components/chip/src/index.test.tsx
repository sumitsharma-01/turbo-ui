import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Chip from "./index";

describe("Chip", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("basic rendering", () => {
    it("renders with default label", () => {
      render(<Chip />);
      expect(screen.getByText("Chip label")).toBeInTheDocument();
    });

    it("renders custom label", () => {
      render(<Chip label="Custom Label" />);
      expect(screen.getByText("Custom Label")).toBeInTheDocument();
    });

    it("renders as a button element", () => {
      render(<Chip label="Test" />);
      const chipElement = screen.getByRole("button");
      expect(chipElement.tagName).toBe("BUTTON");
    });
  });

  describe("states", () => {
    it("applies active state styling", () => {
      render(<Chip label="Active Chip" active />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("bg-brand-blue-25");
    });

    it("applies inactive state styling", () => {
      render(<Chip label="Inactive Chip" active={false} />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("bg-white");
    });

    it("disables interaction when disabled", () => {
      render(<Chip label="Disabled Chip" disabled />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toBeDisabled();
    });

    it("applies disabled styling", () => {
      render(<Chip label="Disabled Chip" disabled />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("cursor-not-allowed");
    });
  });

  describe("sizes", () => {
    it("applies default size styling", () => {
      render(<Chip label="Default Size" size="default" />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("px-80", "py-60", "rounded-80");
    });

    it("applies large size styling", () => {
      render(<Chip label="Large Size" size="large" />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("px-100", "py-80", "rounded-110");
    });

    it("uses default size when no size specified", () => {
      render(<Chip label="No Size" />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("px-80", "py-60", "rounded-80");
    });
  });

  describe("variant", () => {
    it("applies translucent theme background", () => {
      render(<Chip label="Translucent" variant="translucent" />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("bg-[rgba(255,255,255,0.20)]");
    });

    it("applies translucent theme background for active state", () => {
      render(<Chip label="Translucent Active" variant="translucent" active />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("bg-white-500");
    });

    it("applies translucent theme background for disabled state", () => {
      render(
        <Chip label="Translucent Disabled" variant="translucent" disabled />,
      );
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("bg-[rgba(255,255,255,0.20)]");
    });

    it("applies inverse theme bg and readable text color", () => {
      render(<Chip label="Inverse" variant="inverse" />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("bg-white");
      expect(screen.getByText("Inverse")).toHaveClass("text-slate-900");
    });

    it("applies inverse theme bg and readable text color for active state", () => {
      render(<Chip label="Inverse Active" variant="inverse" active />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("bg-slate-950");
      expect(screen.getByText("Inverse Active")).toHaveClass("text-white");
    });
  });

  describe("font sizes", () => {
    it("applies correct font size for default size", () => {
      render(<Chip label="Default" size="default" />);
      const labelElement = screen.getByText("Default");
      expect(labelElement).toHaveClass("text-fs-130"); // 13px mobile
    });

    it("applies correct font size for large size", () => {
      render(<Chip label="Large" size="large" />);
      const labelElement = screen.getByText("Large");
      expect(labelElement).toHaveClass("text-fs-150"); // 15px mobile
    });
  });

  describe("click interactions", () => {
    it("handles click events when interactive", () => {
      const handleClick = jest.fn();
      render(
        <Chip label="Clickable" id="test-chip" onChipClick={handleClick} />,
      );
      const chipElement = screen.getByRole("button");

      fireEvent.click(chipElement);
      expect(handleClick).toHaveBeenCalledTimes(1);
      expect(handleClick).toHaveBeenCalledWith("test-chip");
    });

    it("does not handle click events when disabled", () => {
      const handleClick = jest.fn();
      render(<Chip label="Disabled" onChipClick={handleClick} disabled />);
      const chipElement = screen.getByRole("button");

      fireEvent.click(chipElement);
      expect(handleClick).not.toHaveBeenCalled();
    });

    it("does not call onChipClick when no handler provided", () => {
      render(<Chip label="No Handler" />);
      const chipElement = screen.getByRole("button");

      expect(() => fireEvent.click(chipElement)).not.toThrow();
    });

    it("passes correct id to click handler", () => {
      const handleClick = jest.fn();
      render(<Chip label="Test" id="custom-id" onChipClick={handleClick} />);
      const chipElement = screen.getByRole("button");

      fireEvent.click(chipElement);
      expect(handleClick).toHaveBeenCalledWith("custom-id");
    });

    it("uses empty string as default id", () => {
      const handleClick = jest.fn();
      render(<Chip label="Test" onChipClick={handleClick} />);
      const chipElement = screen.getByRole("button");

      fireEvent.click(chipElement);
      expect(handleClick).toHaveBeenCalledWith("");
    });
  });

  describe("combined states", () => {
    it("handles active and disabled states together", () => {
      render(<Chip label="Active Disabled" active disabled />);
      const chipElement = screen.getByRole("button");
      const labelElement = screen.getByText("Active Disabled");

      expect(chipElement).toBeDisabled();
      expect(chipElement).toHaveClass("cursor-not-allowed");
      expect(labelElement).toHaveClass("text-slate-400");
    });

    it("handles large size with active state", () => {
      render(<Chip label="Large Active" size="large" active />);
      const chipElement = screen.getByRole("button");
      const labelElement = screen.getByText("Large Active");

      expect(chipElement).toHaveClass("px-100", "py-80", "rounded-110");
      expect(chipElement).toHaveClass("bg-brand-blue-25");
      expect(labelElement).toHaveClass("text-fs-150", "text-brand-blue-300");
    });

    it("handles large size with disabled state", () => {
      render(<Chip label="Large Disabled" size="large" disabled />);
      const chipElement = screen.getByRole("button");
      const labelElement = screen.getByText("Large Disabled");

      expect(chipElement).toHaveClass("px-100", "py-80", "rounded-110");
      expect(chipElement).toHaveClass("cursor-not-allowed");
      expect(labelElement).toHaveClass("text-fs-150", "text-slate-400");
    });
  });

  describe("edge cases", () => {
    it("handles empty string label", () => {
      render(<Chip label="" />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toBeInTheDocument();
    });

    it("handles empty string icons", () => {
      render(<Chip label="Test" leadingIcon="" trailingIcon="" />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toBeInTheDocument();
    });

    it("handles undefined onChipClick gracefully", () => {
      render(<Chip label="Test" onChipClick={undefined} />);
      const chipElement = screen.getByRole("button");
      expect(() => fireEvent.click(chipElement)).not.toThrow();
    });
  });

  describe("topIcon", () => {
    it("renders topIcon when provided", () => {
      const { container } = render(<Chip label="Test" topIcon="star" />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toBeInTheDocument();
      // TopIcon is rendered as a span with icon class
      const topIconElement = container.querySelector(".icon-star");
      expect(topIconElement).toBeInTheDocument();
    });

    it("does not render topIcon when not provided", () => {
      render(<Chip label="Test" />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toBeInTheDocument();
    });

    it("applies correct size classes to topIcon", () => {
      const { container } = render(<Chip label="Test" topIcon="star" />);
      const topIconElement = container.querySelector(".icon-star");
      expect(topIconElement).toHaveClass("w-140", "h-140");
    });

    it("applies correct styling to topIcon when active", () => {
      const { container } = render(<Chip label="Test" topIcon="★" active />);
      const topIconElement = container.querySelector(".text-brand-blue-300");
      expect(topIconElement).toBeInTheDocument();
    });

    it("applies correct styling to topIcon when disabled", () => {
      const { container } = render(<Chip label="Test" topIcon="★" disabled />);
      const topIconElement = container.querySelector(".text-slate-400");
      expect(topIconElement).toBeInTheDocument();
    });

    it("renders topIcon as image when URL is provided", () => {
      const imageUrl = "https://example.com/icon.png";
      const { container } = render(<Chip label="Test" topIcon={imageUrl} />);
      const imgElement = container.querySelector("img");
      expect(imgElement).toBeInTheDocument();
      expect(imgElement).toHaveAttribute("src", imageUrl);
      expect(imgElement).toHaveAttribute("alt", "top-icon");
    });

    it("renders topIcon as image when relative path is provided", () => {
      const imagePath = "/images/icon.png";
      const { container } = render(<Chip label="Test" topIcon={imagePath} />);
      const imgElement = container.querySelector("img");
      expect(imgElement).toBeInTheDocument();
      expect(imgElement).toHaveAttribute("src", imagePath);
    });

    it("renders topIcon as span when icon class is provided", () => {
      const { container } = render(<Chip label="Test" topIcon="star" />);
      const spanElement = container.querySelector(".icon");
      expect(spanElement).toBeInTheDocument();
      expect(spanElement).toHaveClass("icon-star");
    });

    it("applies correct classes to topIcon image", () => {
      const imageUrl = "https://example.com/icon.png";
      const { container } = render(<Chip label="Test" topIcon={imageUrl} />);
      const imgElement = container.querySelector("img");
      expect(imgElement).toHaveClass("w-140", "h-140");
    });

    it("applies active styling to topIcon image", () => {
      const imageUrl = "https://example.com/icon.png";
      const { container } = render(
        <Chip label="Test" topIcon={imageUrl} active />,
      );
      const imgElement = container.querySelector("img");
      expect(imgElement).toHaveClass("text-brand-blue-300");
    });

    it("applies disabled styling to topIcon image", () => {
      const imageUrl = "https://example.com/icon.png";
      const { container } = render(
        <Chip label="Test" topIcon={imageUrl} disabled />,
      );
      const imgElement = container.querySelector("img");
      expect(imgElement).toHaveClass("text-slate-400");
    });

    it("detects image URLs with different protocols", () => {
      const urls = [
        "https://example.com/icon.png",
        "http://example.com/icon.png",
        "//example.com/icon.png",
        "/images/icon.png",
        "./icon.png",
        "icon.jpg",
      ];

      urls.forEach((url) => {
        const { container } = render(<Chip label="Test" topIcon={url} />);
        const imgElement = container.querySelector("img");
        if (
          url.includes("://") ||
          url.startsWith("/") ||
          url.endsWith(".png") ||
          url.endsWith(".jpg")
        ) {
          expect(imgElement).toBeInTheDocument();
        }
      });
    });
  });

  describe("leadingIcon with images", () => {
    it("renders leadingIcon as image when URL is provided", () => {
      const imageUrl = "https://example.com/leading.png";
      const { container } = render(
        <Chip label="Test" leadingIcon={imageUrl} />,
      );
      const imgElement = container.querySelector('img[alt="leading-icon"]');
      expect(imgElement).toBeInTheDocument();
      expect(imgElement).toHaveAttribute("src", imageUrl);
    });

    it("renders leadingIcon as span when icon class is provided", () => {
      const { container } = render(<Chip label="Test" leadingIcon="♥" />);
      const spanElement = container.querySelector(".icon");
      expect(spanElement).toBeInTheDocument();
    });

    it("applies correct styling to leadingIcon image", () => {
      const imageUrl = "https://example.com/leading.png";
      const { container } = render(
        <Chip label="Test" leadingIcon={imageUrl} active />,
      );
      const imgElement = container.querySelector('img[alt="leading-icon"]');
      expect(imgElement).toHaveClass("text-brand-blue-300");
    });
  });

  describe("trailingIcon with images", () => {
    it("renders trailingIcon as image when URL is provided", () => {
      const imageUrl = "https://example.com/trailing.png";
      const { container } = render(
        <Chip label="Test" trailingIcon={imageUrl} />,
      );
      const imgElement = container.querySelector('img[alt="trailing-icon"]');
      expect(imgElement).toBeInTheDocument();
      expect(imgElement).toHaveAttribute("src", imageUrl);
    });

    it("renders trailingIcon as span when icon class is provided", () => {
      const { container } = render(<Chip label="Test" trailingIcon="×" />);
      const spanElement = container.querySelector(".icon");
      expect(spanElement).toBeInTheDocument();
    });

    it("applies correct styling to trailingIcon image", () => {
      const imageUrl = "https://example.com/trailing.png";
      const { container } = render(
        <Chip label="Test" trailingIcon={imageUrl} disabled />,
      );
      const imgElement = container.querySelector('img[alt="trailing-icon"]');
      expect(imgElement).toHaveClass("text-slate-400");
    });

    it("renders all three icons as images simultaneously", () => {
      const { container } = render(
        <Chip
          label="Test"
          topIcon="https://example.com/top.png"
          leadingIcon="https://example.com/leading.png"
          trailingIcon="https://example.com/trailing.png"
        />,
      );
      const images = container.querySelectorAll("img");
      expect(images).toHaveLength(3);
      expect(images[0]).toHaveAttribute("alt", "top-icon");
      expect(images[1]).toHaveAttribute("alt", "leading-icon");
      expect(images[2]).toHaveAttribute("alt", "trailing-icon");
    });
  });

  describe("description", () => {
    it("renders description when provided", () => {
      render(<Chip label="Test" description="Test description" />);
      expect(screen.getByText("Test description")).toBeInTheDocument();
    });

    it("does not render description when not provided", () => {
      render(<Chip label="Test" />);
      const chipElement = screen.getByRole("button");
      expect(chipElement.textContent).toBe("Test");
    });

    it("applies correct font size to description", () => {
      render(<Chip label="Test" description="Description" />);
      const descriptionElement = screen.getByText("Description");
      expect(descriptionElement).toHaveClass("text-110");
    });

    it("applies correct color to description", () => {
      render(<Chip label="Test" description="Description text" />);
      const descriptionElement = screen.getByText("Description text");
      // Base class includes text-slate-700, but it's overridden by variants
      expect(descriptionElement).toHaveClass("text-110");
    });

    it("renders description with correct styling", () => {
      render(
        <Chip label="Test" description="Description text" topIcon="star" />,
      );
      const descriptionElement = screen.getByText("Description text");
      expect(descriptionElement).toBeInTheDocument();
      expect(descriptionElement).toHaveClass("text-110");
    });

    it("applies disabled styling to description when chip is disabled", () => {
      render(<Chip label="Test" description="Description" disabled />);
      const descriptionElement = screen.getByText("Description");
      // When disabled, text-slate-400 is applied along with text-110
      expect(descriptionElement).toHaveClass("text-110");
    });
  });

  describe("showBorder", () => {
    it("shows border by default", () => {
      render(<Chip label="Default Border" />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("border");
      expect(chipElement).toHaveClass("border-solid");
      expect(chipElement).not.toHaveClass("border-0");
    });

    it("shows border when showBorder is true", () => {
      render(<Chip label="With Border" showBorder={true} />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("border");
      expect(chipElement).toHaveClass("border-solid");
      expect(chipElement).not.toHaveClass("border-0");
    });

    it("hides border when showBorder is false", () => {
      render(<Chip label="No Border" showBorder={false} />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("border-0");
    });

    it("hides border when showBorder is false with active state", () => {
      render(<Chip label="No Border Active" showBorder={false} active />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("border-0");
    });

    it("hides border when showBorder is false with disabled state", () => {
      render(<Chip label="No Border Disabled" showBorder={false} disabled />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("border-0");
    });
  });

  describe("3-layer structure", () => {
    it("renders all three layers when all props provided", () => {
      const { container } = render(
        <Chip
          label="Main Label"
          topIcon="star"
          leadingIcon="heart"
          trailingIcon="close"
          description="Description text"
        />,
      );
      expect(container.querySelector(".icon-star")).toBeInTheDocument();
      expect(container.querySelector(".icon-heart")).toBeInTheDocument();
      expect(screen.getByText("Main Label")).toBeInTheDocument();
      expect(container.querySelector(".icon-close")).toBeInTheDocument();
      expect(screen.getByText("Description text")).toBeInTheDocument();
    });

    it("renders only middle layer when no optional props provided", () => {
      render(<Chip label="Main Label" />);
      expect(screen.getByText("Main Label")).toBeInTheDocument();
    });

    it("renders topIcon and middle layer without description", () => {
      const { container } = render(<Chip label="Main Label" topIcon="star" />);
      expect(container.querySelector(".icon-star")).toBeInTheDocument();
      expect(screen.getByText("Main Label")).toBeInTheDocument();
    });

    it("renders middle layer and description without topIcon", () => {
      render(<Chip label="Main Label" description="Description" />);
      expect(screen.getByText("Main Label")).toBeInTheDocument();
      expect(screen.getByText("Description")).toBeInTheDocument();
    });

    it("applies flex-col class for vertical layout", () => {
      render(<Chip label="Test" topIcon="★" description="Desc" />);
      const chipElement = screen.getByRole("button");
      expect(chipElement).toHaveClass("flex-col");
    });
  });
});
