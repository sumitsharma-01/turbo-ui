import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import BottomActionBar from "./index";

// Define types for testing
interface CTA {
  text: string;
}

// Interface is now flattened into the main component props

describe("BottomActionBar", () => {
  const mockCta: CTA = {
    text: "Book inspection",
  };

  describe("Basic Rendering", () => {
    it("renders action button correctly", () => {
      render(<BottomActionBar cta={mockCta} />);
      expect(screen.getByText("Book inspection")).toBeInTheDocument();
      expect(screen.getByRole("button")).toBeInTheDocument();
    });

    it("renders with price display and action button", () => {
      render(<BottomActionBar discountedPrice={199} cta={mockCta} />);
      // When no widgetHeader is provided, the title span is empty
      expect(screen.getByText("₹199")).toBeInTheDocument();
      expect(screen.getByText("Book inspection")).toBeInTheDocument();
    });

    it("renders action-only layout correctly", () => {
      render(<BottomActionBar cta={mockCta} layout="action-only" />);
      // Action-only layout doesn't show price section at all
      expect(screen.getByText("Book inspection")).toBeInTheDocument();
    });

    it("renders with custom widget header", () => {
      render(
        <BottomActionBar
          discountedPrice={199}
          widgetHeader={{
            title: "Inspection Fee",
          }}
          cta={mockCta}
        />,
      );

      expect(screen.getByText("Inspection Fee")).toBeInTheDocument();
    });

    it("renders with default empty widget header when none provided", () => {
      render(<BottomActionBar discountedPrice={199} cta={mockCta} />);

      // The widget header span exists but is empty when no widgetHeader is provided
      const priceSection = screen
        .getByText("₹199")
        .closest(".flex.flex-col.items-start");
      expect(priceSection).toBeInTheDocument();

      // Verify the price is displayed
      expect(screen.getByText("₹199")).toBeInTheDocument();
    });
  });

  describe("Price Display Variants", () => {
    it("renders with FREE tag and hides amount when discountedPrice is 0", () => {
      render(
        <BottomActionBar
          discountedPrice={0}
          tag={{
            text: "FREE",
            properties: {
              characterLimit: 8,
            },
          }}
          cta={mockCta}
        />,
      );

      expect(screen.getByText("FREE")).toBeInTheDocument();
      expect(screen.queryByText("₹0")).not.toBeInTheDocument();
    });

    it("renders with tag and discountedPrice when discountedPrice is greater than 0", () => {
      render(
        <BottomActionBar
          discountedPrice={199}
          tag={{
            text: "DISCOUNTED",
          }}
          cta={mockCta}
        />,
      );

      expect(screen.getByText("DISCOUNTED")).toBeInTheDocument();
      expect(screen.getByText("₹199")).toBeInTheDocument();
    });

    it("renders with original price (strikethrough)", () => {
      render(
        <BottomActionBar
          discountedPrice={99}
          originalPrice={199}
          cta={mockCta}
        />,
      );

      expect(screen.getByText("₹99")).toBeInTheDocument();
      expect(screen.getByText("₹199")).toBeInTheDocument();
    });
  });

  describe("Layout and Styling", () => {
    it("applies sticky positioning", () => {
      render(<BottomActionBar cta={mockCta} sticky={true} />);

      const container = screen.getByRole("complementary");
      expect(container).toHaveClass("fixed", "bottom-0");
    });

    it("uses design system styling", () => {
      render(<BottomActionBar cta={mockCta} />);

      const container = screen.getByRole("complementary");
      expect(container).toHaveClass("bg-white", "text-slate-900");
      // p-120 lives on the inner bar row
      expect(container.querySelector(".p-120")).toBeInTheDocument();
    });

    it("automatically determines layout when discountedPrice is provided", () => {
      render(<BottomActionBar discountedPrice={199} cta={mockCta} />);

      // justify-between lives on the inner bar row
      const container = screen.getByRole("complementary");
      expect(container.querySelector(".justify-between")).toBeInTheDocument();
    });

    it("automatically determines layout when no discountedPrice is provided", () => {
      render(<BottomActionBar cta={mockCta} />);

      // justify-center lives on the inner bar row
      const container = screen.getByRole("complementary");
      expect(container.querySelector(".justify-center")).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("has proper ARIA labels", () => {
      render(<BottomActionBar discountedPrice={199} cta={mockCta} />);

      expect(screen.getByRole("complementary")).toHaveAttribute(
        "aria-label",
        "Bottom action bar",
      );
      expect(screen.getByRole("button")).toBeInTheDocument();
    });
  });

  describe("Info Strip", () => {
    it("renders info strip with title text", () => {
      render(
        <BottomActionBar
          cta={mockCta}
          infoStrip={{ title: { text: "100% RTO verified data" } }}
        />,
      );
      expect(
        screen.getByTestId("bottom-action-bar-info-strip"),
      ).toBeInTheDocument();
      expect(screen.getByText("100% RTO verified data")).toBeInTheDocument();
    });

    it("renders info strip icon when provided", () => {
      render(
        <BottomActionBar
          cta={mockCta}
          infoStrip={{ icon: "check-badge-fill", title: { text: "Verified" } }}
        />,
      );
      expect(
        screen.getByTestId("bottom-action-bar-info-strip-icon"),
      ).toBeInTheDocument();
    });

    it("applies iconColor to the icon", () => {
      render(
        <BottomActionBar
          cta={mockCta}
          infoStrip={{
            icon: "check-badge-fill",
            iconColor: "#2A6B4A",
            title: { text: "Verified" },
          }}
        />,
      );
      expect(
        screen.getByTestId("bottom-action-bar-info-strip-icon"),
      ).toHaveStyle({ color: "#2A6B4A" });
    });

    it("does not render info strip icon when absent", () => {
      render(
        <BottomActionBar
          cta={mockCta}
          infoStrip={{ title: { text: "No icon" } }}
        />,
      );
      expect(
        screen.queryByTestId("bottom-action-bar-info-strip-icon"),
      ).not.toBeInTheDocument();
    });

    it("applies color from title", () => {
      render(
        <BottomActionBar
          cta={mockCta}
          infoStrip={{ title: { text: "Verified", color: "#90A1B9" } }}
        />,
      );
      expect(
        screen.getByTestId("bottom-action-bar-info-strip-text"),
      ).toHaveStyle({ color: "#90A1B9" });
    });

    it("aligns info strip to center when alignment is center", () => {
      render(
        <BottomActionBar
          cta={mockCta}
          infoStrip={{ alignment: "center", title: { text: "Centered" } }}
        />,
      );
      expect(screen.getByTestId("bottom-action-bar-info-strip")).toHaveClass(
        "justify-center",
      );
    });

    it("aligns info strip to right when alignment is right", () => {
      render(
        <BottomActionBar
          cta={mockCta}
          infoStrip={{ alignment: "right", title: { text: "Right aligned" } }}
        />,
      );
      expect(screen.getByTestId("bottom-action-bar-info-strip")).toHaveClass(
        "justify-end",
      );
    });

    it("defaults to left alignment when alignment is not provided", () => {
      render(
        <BottomActionBar
          cta={mockCta}
          infoStrip={{ title: { text: "Left aligned" } }}
        />,
      );
      const strip = screen.getByTestId("bottom-action-bar-info-strip");
      expect(strip).not.toHaveClass("justify-center");
      expect(strip).not.toHaveClass("justify-end");
    });

    it("does not render info strip when not provided", () => {
      render(<BottomActionBar cta={mockCta} />);
      expect(
        screen.queryByTestId("bottom-action-bar-info-strip"),
      ).not.toBeInTheDocument();
    });
  });

  describe("Icons", () => {
    it("renders button with leadingIcon", () => {
      render(
        <BottomActionBar
          cta={{
            text: "Book inspection",
            leadingIcon: "icon-calendar-outline",
          }}
        />,
      );
      const button = screen.getByRole("button");
      expect(
        button.querySelector(".icon-calendar-outline"),
      ).toBeInTheDocument();
    });

    it("renders button with trailingIcon", () => {
      render(
        <BottomActionBar
          cta={{ text: "Continue", trailingIcon: "icon-arrow-right-outline" }}
        />,
      );
      const button = screen.getByRole("button");
      expect(
        button.querySelector(".icon-arrow-right-outline"),
      ).toBeInTheDocument();
    });

    it("renders button with both leadingIcon and trailingIcon", () => {
      render(
        <BottomActionBar
          cta={{
            text: "Get started",
            leadingIcon: "icon-rocket-outline",
            trailingIcon: "icon-arrow-right-outline",
          }}
        />,
      );
      const button = screen.getByRole("button");
      expect(button.querySelector(".icon-rocket-outline")).toBeInTheDocument();
      expect(
        button.querySelector(".icon-arrow-right-outline"),
      ).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("handles missing price display gracefully", () => {
      render(<BottomActionBar cta={mockCta} />);
      // When no discountedPrice is provided, no price section is rendered
      expect(screen.getByText("Book inspection")).toBeInTheDocument();
    });

    it("handles zero price discountedPrice correctly", () => {
      render(<BottomActionBar discountedPrice={0} cta={mockCta} />);

      expect(screen.queryByText("₹0")).not.toBeInTheDocument();
    });

    it("uses default rupee currency", () => {
      render(<BottomActionBar discountedPrice={199} cta={mockCta} />);

      expect(screen.getByText("₹199")).toBeInTheDocument();
    });
  });
});
