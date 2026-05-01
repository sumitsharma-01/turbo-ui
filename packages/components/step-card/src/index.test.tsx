import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import StepCard from "./index";

describe("StepCard", () => {
  // ==========================================
  // Basic Rendering Tests
  // ==========================================

  describe("Basic Rendering", () => {
    it("renders with required props only", () => {
      render(<StepCard title="Test Title" />);

      expect(screen.getByTestId("step-card")).toBeInTheDocument();
      expect(screen.getByTestId("step-card-title")).toHaveTextContent(
        "Test Title",
      );
    });

    it("renders with title and description", () => {
      render(
        <StepCard
          title="Upload Documents"
          description="Please upload your documents"
        />,
      );

      expect(screen.getByTestId("step-card-title")).toHaveTextContent(
        "Upload Documents",
      );
      expect(screen.getByTestId("step-card-description")).toHaveTextContent(
        "Please upload your documents",
      );
    });

    it("does not render description when not provided", () => {
      render(<StepCard title="Test Title" />);

      expect(
        screen.queryByTestId("step-card-description"),
      ).not.toBeInTheDocument();
    });

    it("applies custom className", () => {
      render(<StepCard title="Test" className="custom-class" />);

      expect(screen.getByTestId("step-card")).toHaveClass("custom-class");
    });

    it("has correct accessibility attributes", () => {
      render(<StepCard title="Test Title" />);

      const card = screen.getByTestId("step-card");
      expect(card).toHaveAttribute("role", "article");
      expect(card).toHaveAttribute("aria-label", "Step card: Test Title");
    });
  });

  // ==========================================
  // Pre-Title Bar Tests
  // ==========================================

  describe("Pre-Title Bar", () => {
    it("renders pre-title bar with text", () => {
      render(
        <StepCard
          title="Test"
          preTitle={{
            text: "Step 1 of 3",
          }}
        />,
      );

      expect(screen.getByTestId("step-card-pre-title")).toBeInTheDocument();
      expect(screen.getByText("Step 1 of 3")).toBeInTheDocument();
    });

    it("renders pre-title bar with icon", () => {
      render(
        <StepCard
          title="Test"
          preTitle={{
            icon: "clock-outline",
            text: "Step 1",
          }}
        />,
      );

      const preTitleBar = screen.getByTestId("step-card-pre-title");
      expect(preTitleBar.querySelector(".icon")).toBeInTheDocument();
    });

    it("renders pre-title link button when provided", () => {
      render(
        <StepCard
          title="Test"
          preTitle={{
            text: "Step 1",
            linkButton: { cta: { text: "Skip" } },
          }}
        />,
      );

      expect(screen.getByText("Skip")).toBeInTheDocument();
    });

    it("does not render pre-title bar when not provided", () => {
      render(<StepCard title="Test" />);

      expect(
        screen.queryByTestId("step-card-pre-title"),
      ).not.toBeInTheDocument();
    });

    it("applies custom background color to pre-title bar", () => {
      render(
        <StepCard
          title="Test"
          preTitle={{
            text: "Step 1",
            backgroundColor: "#ff0000",
          }}
        />,
      );

      const preTitleBar = screen.getByTestId("step-card-pre-title");
      expect(preTitleBar).toHaveStyle({ backgroundColor: "#ff0000" });
    });

    it("applies custom text color to pre-title text", () => {
      render(
        <StepCard
          title="Test"
          preTitle={{
            text: "Step 1",
            textColor: "#0000ff",
          }}
        />,
      );

      expect(screen.getByText("Step 1")).toHaveStyle({ color: "#0000ff" });
    });
  });

  // ==========================================
  // Image Slot Tests
  // ==========================================

  describe("Media Slot", () => {
    it("renders image when url is provided", () => {
      render(
        <StepCard
          title="Test"
          media={{
            url: "https://example.com/test.jpg",
            alt: "Test image",
            fallbackUrl: "",
          }}
        />,
      );

      const img = screen.getByAltText("Test image");
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute("src", "https://example.com/test.jpg");
    });

    it("does not render media slot when no media is provided", () => {
      render(<StepCard title="Test" />);

      expect(screen.queryByTestId("step-card-image")).not.toBeInTheDocument();
    });

    it("uses fallbackUrl when url is not provided", () => {
      render(
        <StepCard
          title="Test"
          media={{
            alt: "Fallback image",
            fallbackUrl: "https://example.com/fallback.jpg",
          }}
        />,
      );

      const img = screen.getByAltText("Fallback image");
      expect(img).toHaveAttribute("src", "https://example.com/fallback.jpg");
    });

    it("uses ImageLoader when provided", () => {
      const MockImageLoader = ({
        src,
        alt,
        className,
      }: {
        src: string;
        alt: string;
        className?: string;
      }) => (
        <img
          src={src}
          alt={alt}
          className={className}
          data-testid="custom-loader"
        />
      );

      render(
        <StepCard
          title="Test"
          media={{
            url: "https://example.com/test.jpg",
            alt: "Custom",
            fallbackUrl: "",
          }}
          ImageLoader={MockImageLoader}
        />,
      );

      expect(screen.getByTestId("custom-loader")).toBeInTheDocument();
    });

    it("uses ImageLoader with fallbackUrl when url is not provided", () => {
      const MockImageLoader = ({
        src,
        alt,
        className,
      }: {
        src: string;
        alt: string;
        className?: string;
      }) => (
        <img
          src={src}
          alt={alt}
          className={className}
          data-testid="custom-loader-fallback"
        />
      );

      render(
        <StepCard
          title="Test"
          media={{
            alt: "Fallback with loader",
            fallbackUrl: "https://example.com/fallback.jpg",
          }}
          ImageLoader={MockImageLoader}
        />,
      );

      const img = screen.getByTestId("custom-loader-fallback");
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute("src", "https://example.com/fallback.jpg");
    });
  });

  // ==========================================
  // Badge Tests
  // ==========================================

  describe("Badge", () => {
    it("does not render badge when not provided", () => {
      render(<StepCard title="Test" />);

      expect(screen.queryByText(/badge/i)).not.toBeInTheDocument();
    });

    it("renders badge with text", () => {
      render(
        <StepCard
          title="Test"
          badge={{
            text: "Required",
          }}
        />,
      );

      expect(screen.getByText("Required")).toBeInTheDocument();
    });

    it("renders badge with different variants", () => {
      const { rerender } = render(
        <StepCard
          title="Test"
          badge={{
            text: "Warning",
            variant: "warning",
          }}
        />,
      );

      expect(screen.getByText("Warning")).toBeInTheDocument();

      rerender(
        <StepCard
          title="Test"
          badge={{
            text: "Success",
            variant: "success",
          }}
        />,
      );

      expect(screen.getByText("Success")).toBeInTheDocument();
    });

    it("renders badge with leadingIcon as string (icon class)", () => {
      render(
        <StepCard
          title="Test"
          badge={{
            text: "Express",
            leadingIcon: "thunder-zap-flash-filled",
          }}
        />,
      );

      expect(screen.getByText("Express")).toBeInTheDocument();
      const badgeContainer = screen.getByText("Express").closest("div");
      const leadingSpan = badgeContainer?.querySelector("span.text-inherit");
      expect(leadingSpan).toHaveClass("thunder-zap-flash-filled");
      expect(leadingSpan).toHaveClass("text-inherit");
    });

    it("renders badge with trailingIcon as string (icon class)", () => {
      render(
        <StepCard
          title="Test"
          badge={{
            text: "Next",
            trailingIcon: "chevron-right-outline",
          }}
        />,
      );

      expect(screen.getByText("Next")).toBeInTheDocument();
      const badgeContainer = screen.getByText("Next").closest("div");
      const trailingSpan = badgeContainer?.querySelector(
        "span.chevron-right-outline",
      );
      expect(trailingSpan).toBeInTheDocument();
      expect(trailingSpan).toHaveClass("text-inherit");
    });

    it("renders badge with leadingIcon as React element", () => {
      const LeadingIcon = () => <span data-testid="badge-leading-icon">L</span>;

      render(
        <StepCard
          title="Test"
          badge={{
            text: "With leading",
            leadingIcon: <LeadingIcon />,
          }}
        />,
      );

      expect(screen.getByText("With leading")).toBeInTheDocument();
      expect(screen.getByTestId("badge-leading-icon")).toBeInTheDocument();
      expect(screen.getByTestId("badge-leading-icon")).toHaveTextContent("L");
    });

    it("renders badge with trailingIcon as React element", () => {
      const TrailingIcon = () => (
        <span data-testid="badge-trailing-icon">T</span>
      );

      render(
        <StepCard
          title="Test"
          badge={{
            text: "With trailing",
            trailingIcon: <TrailingIcon />,
          }}
        />,
      );

      expect(screen.getByText("With trailing")).toBeInTheDocument();
      expect(screen.getByTestId("badge-trailing-icon")).toBeInTheDocument();
      expect(screen.getByTestId("badge-trailing-icon")).toHaveTextContent("T");
    });
  });

  // ==========================================
  // Chevron Tests
  // ==========================================

  describe("Chevron", () => {
    it("does not render chevron by default", () => {
      render(<StepCard title="Test" />);

      expect(screen.queryByTestId("step-card-chevron")).not.toBeInTheDocument();
    });

    it("renders chevron when showChevron is true", () => {
      render(<StepCard title="Test" showChevron />);

      expect(screen.getByTestId("step-card-chevron")).toBeInTheDocument();
      expect(screen.getByLabelText("Navigate")).toBeInTheDocument();
    });

    it("calls onChevronClick when chevron is clicked", () => {
      const handleChevronClick = jest.fn();

      render(
        <StepCard
          title="Test"
          showChevron
          onChevronClick={handleChevronClick}
        />,
      );

      fireEvent.click(screen.getByLabelText("Navigate"));

      expect(handleChevronClick).toHaveBeenCalledTimes(1);
    });
  });

  // ==========================================
  // Shadow Tests
  // ==========================================

  describe("Shadow", () => {
    it("shows shadow by default", () => {
      render(<StepCard title="Test" />);

      const card = screen.getByTestId("step-card");
      expect(card).toHaveClass(
        "shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]",
      );
    });

    it("hides shadow when showShadow is false", () => {
      render(<StepCard title="Test" showShadow={false} />);

      const card = screen.getByTestId("step-card");
      expect(card).toHaveClass("shadow-none");
    });

    it("shows shadow when showShadow is true", () => {
      render(<StepCard title="Test" showShadow />);

      const card = screen.getByTestId("step-card");
      expect(card).toHaveClass(
        "shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]",
      );
    });
  });

  // ==========================================
  // Banner Tests
  // ==========================================

  describe("Banner", () => {
    it("does not render banner when not provided", () => {
      render(<StepCard title="Test" />);

      expect(screen.queryByTestId("step-card-banner")).not.toBeInTheDocument();
    });

    it("renders banner with custom content", () => {
      render(
        <StepCard
          title="Test"
          banner={{
            content: <div data-testid="banner-content">Banner</div>,
          }}
        />,
      );

      expect(screen.getByTestId("step-card-banner")).toBeInTheDocument();
      expect(screen.getByTestId("banner-content")).toBeInTheDocument();
    });

    it("applies small size by default", () => {
      render(
        <StepCard
          title="Test"
          banner={{
            content: <div>Banner</div>,
          }}
        />,
      );

      const banner = screen.getByTestId("step-card-banner");
      expect(banner).toHaveClass("h-[40px]");
    });

    it("applies different banner sizes", () => {
      const sizes = [
        { size: "small" as const, expectedClass: "h-[40px]" },
        { size: "medium" as const, expectedClass: "h-[60px]" },
        { size: "large" as const, expectedClass: "h-[80px]" },
      ];

      sizes.forEach(({ size, expectedClass }) => {
        const { unmount } = render(
          <StepCard
            title="Test"
            banner={{
              size,
              content: <div>Banner</div>,
            }}
          />,
        );

        expect(screen.getByTestId("step-card-banner")).toHaveClass(
          expectedClass,
        );
        unmount();
      });
    });
  });

  // ==========================================
  // CTA Tests
  // ==========================================

  describe("CTA", () => {
    it("does not render CTA when not provided", () => {
      render(<StepCard title="Test" />);

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("renders CTA with text", () => {
      render(
        <StepCard
          title="Test"
          cta={{
            text: "Click Me",
          }}
        />,
      );

      expect(
        screen.getByRole("button", { name: "Click Me" }),
      ).toBeInTheDocument();
    });

    it("calls onClick when CTA is clicked", () => {
      const handleClick = jest.fn();

      render(
        <StepCard title="Test" cta={{ text: "Click", onClick: handleClick }} />,
      );

      fireEvent.click(screen.getByRole("button", { name: "Click" }));

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("renders CTA with leading icon", () => {
      render(
        <StepCard
          title="Test"
          cta={{
            text: "Upload",
            leadingIcon: "upload-outline",
          }}
        />,
      );

      const button = screen.getByRole("button", { name: "Upload" });
      expect(button.querySelector(".upload-outline")).toBeInTheDocument();
    });

    it("renders CTA with trailing icon", () => {
      render(
        <StepCard
          title="Test"
          cta={{
            text: "Next",
            trailingIcon: "arrow-right-outline",
          }}
        />,
      );

      const button = screen.getByRole("button", { name: "Next" });
      expect(button.querySelector(".arrow-right-outline")).toBeInTheDocument();
    });

    it("uses primary variant by default", () => {
      render(
        <StepCard
          title="Test"
          cta={{
            text: "Default",
          }}
        />,
      );

      const button = screen.getByRole("button", { name: "Default" });
      expect(button).toHaveClass("bg-lego-color-surface-brand-primary-rest");
    });

    it("applies different CTA variants", () => {
      render(
        <StepCard
          title="Test"
          cta={{
            text: "Secondary",
            variant: "secondary",
          }}
        />,
      );

      const button = screen.getByRole("button", { name: "Secondary" });
      expect(button).toHaveClass("text-lego-color-text-brand-primary-rest");
    });

    it("renders disabled CTA", () => {
      const handleClick = jest.fn();
      render(
        <StepCard
          title="Test"
          cta={{ text: "Disabled", disabled: true, onClick: handleClick }}
        />,
      );

      const button = screen.getByRole("button", { name: "Disabled" });
      expect(button).toBeDisabled();
      fireEvent.click(button);
      expect(handleClick).not.toHaveBeenCalled();
    });

    it("renders loading CTA with default loading text", () => {
      render(
        <StepCard title="Test" cta={{ text: "Submit", isLoading: true }} />,
      );

      expect(screen.getByText("Loading...")).toBeInTheDocument();
    });

    it("renders loading CTA with custom loading text", () => {
      render(
        <StepCard
          title="Test"
          cta={{
            text: "Submit",
            isLoading: true,
            loadingText: "Processing...",
          }}
        />,
      );

      expect(screen.getByText("Processing...")).toBeInTheDocument();
    });
  });

  // ==========================================
  // Combined Features Tests
  // ==========================================

  describe("Combined Features", () => {
    it("renders all features together", () => {
      render(
        <StepCard
          title="Full Featured Card"
          description="This card has all features enabled"
          preTitle={{
            icon: "star-outline",
            text: "Step 1 of 5",
            linkButton: { cta: { text: "Help" } },
          }}
          badge={{
            text: "New",
            variant: "success",
          }}
          media={{
            url: "https://example.com/car.jpg",
            alt: "Car",
            fallbackUrl: "",
          }}
          showChevron
          showShadow
          banner={{
            size: "medium",
            content: <div>Banner</div>,
          }}
          cta={{
            text: "Continue",
            variant: "primary",
          }}
        />,
      );

      // All elements should be present
      expect(screen.getByTestId("step-card")).toBeInTheDocument();
      expect(screen.getByTestId("step-card-pre-title")).toBeInTheDocument();
      expect(screen.getByText("Step 1 of 5")).toBeInTheDocument();
      expect(screen.getByText("Help")).toBeInTheDocument();
      expect(screen.getByTestId("step-card-title")).toHaveTextContent(
        "Full Featured Card",
      );
      expect(screen.getByTestId("step-card-description")).toHaveTextContent(
        "This card has all features enabled",
      );
      expect(screen.getByText("New")).toBeInTheDocument();
      expect(screen.getByTestId("step-card-chevron")).toBeInTheDocument();
      expect(screen.getByAltText("Car")).toBeInTheDocument();
      expect(screen.getByLabelText("Navigate")).toBeInTheDocument();
      expect(screen.getByTestId("step-card-banner")).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Continue" }),
      ).toBeInTheDocument();
    });

    it("handles multiple click handlers correctly", () => {
      const handleChevron = jest.fn();
      const handleCta = jest.fn();

      render(
        <StepCard
          title="Test"
          showChevron
          onChevronClick={handleChevron}
          cta={{ text: "Action", onClick: handleCta }}
        />,
      );

      fireEvent.click(screen.getByLabelText("Navigate"));
      expect(handleChevron).toHaveBeenCalledTimes(1);
      expect(handleCta).not.toHaveBeenCalled();

      fireEvent.click(screen.getByRole("button", { name: "Action" }));
      expect(handleCta).toHaveBeenCalledTimes(1);
      expect(handleChevron).toHaveBeenCalledTimes(1);
    });
  });

  // ==========================================
  // Edge Cases
  // ==========================================

  describe("Edge Cases", () => {
    it("handles empty title gracefully", () => {
      render(<StepCard title="" />);

      expect(screen.getByTestId("step-card")).toBeInTheDocument();
    });

    it("handles very long title", () => {
      const longTitle =
        "This is a very long title that exceeds the recommended character limit";

      render(<StepCard title={longTitle} />);

      expect(screen.getByTestId("step-card-title")).toHaveTextContent(
        longTitle,
      );
    });

    it("handles very long description", () => {
      const longDescription =
        "This is a very long description that exceeds the recommended character limit and should be truncated to two lines maximum to maintain the card layout consistency across the application.";

      render(<StepCard title="Test" description={longDescription} />);

      const description = screen.getByTestId("step-card-description");
      expect(description).toHaveClass("line-clamp-2");
    });

    it("handles undefined optional props", () => {
      render(
        <StepCard
          title="Test"
          description={undefined}
          preTitle={undefined}
          badge={undefined}
          media={undefined}
          showChevron={undefined}
          showShadow={undefined}
          banner={undefined}
          cta={undefined}
        />,
      );

      expect(screen.getByTestId("step-card")).toBeInTheDocument();
    });
  });
});
