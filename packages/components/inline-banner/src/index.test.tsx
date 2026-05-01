import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import InlineBanner from "./index";

describe("InlineBanner", () => {
  // ============================================
  // Basic Rendering Tests
  // ============================================

  describe("Basic Rendering", () => {
    it("renders with default props", () => {
      render(<InlineBanner title="Test Alert" />);

      expect(screen.getByTestId("inline-banner")).toBeInTheDocument();
      expect(screen.getByTestId("inline-banner-title")).toHaveTextContent(
        "Test Alert",
      );
    });

    it("renders with title and description", () => {
      render(
        <InlineBanner title="Alert Title" description="Alert description" />,
      );

      expect(screen.getByTestId("inline-banner-title")).toHaveTextContent(
        "Alert Title",
      );
      expect(screen.getByTestId("inline-banner-description")).toHaveTextContent(
        "Alert description",
      );
    });

    it("renders without description when not provided", () => {
      render(<InlineBanner title="Title Only" />);

      expect(screen.getByTestId("inline-banner-title")).toBeInTheDocument();
      expect(
        screen.queryByTestId("inline-banner-description"),
      ).not.toBeInTheDocument();
    });

    it("renders with custom className", () => {
      render(<InlineBanner title="Test" className="custom-class" />);

      expect(screen.getByTestId("inline-banner")).toHaveClass("custom-class");
    });

    it("has correct accessibility attributes", () => {
      render(<InlineBanner title="Accessible Alert" />);

      const banner = screen.getByTestId("inline-banner");
      expect(banner).toHaveAttribute("role", "alert");
      expect(banner).toHaveAttribute("aria-live", "polite");
    });
  });

  // ============================================
  // State Variants Tests
  // ============================================

  describe("State Variants", () => {
    it("renders warning state with correct styling", () => {
      render(<InlineBanner title="Warning" state="warning" theme="light" />);

      const banner = screen.getByTestId("inline-banner");
      expect(banner).toHaveClass("bg-amber-50");
    });

    it("renders success state with correct styling", () => {
      render(<InlineBanner title="Success" state="success" theme="light" />);

      const banner = screen.getByTestId("inline-banner");
      expect(banner).toHaveClass("bg-mint-green-50");
    });

    it("renders error state with correct styling", () => {
      render(<InlineBanner title="Error" state="error" theme="light" />);

      const banner = screen.getByTestId("inline-banner");
      expect(banner).toHaveClass("bg-red-50");
    });

    it("renders info state with correct styling", () => {
      render(<InlineBanner title="Info" state="info" theme="light" />);

      const banner = screen.getByTestId("inline-banner");
      expect(banner).toHaveClass("bg-brand-blue-50");
    });

    it("renders brand state light with correct styling", () => {
      render(<InlineBanner title="Brand" state="brand" theme="light" />);

      const banner = screen.getByTestId("inline-banner");
      expect(banner).toHaveClass("bg-lego-color-surface-brand-subtle-rest");
    });

    it("renders brand state dark with correct styling", () => {
      render(<InlineBanner title="Brand" state="brand" theme="dark" />);

      const banner = screen.getByTestId("inline-banner");
      expect(banner).toHaveClass("bg-lego-color-surface-brand-primary-rest");
    });
  });

  // ============================================
  // Theme Variants Tests
  // ============================================

  describe("Theme Variants", () => {
    it("renders light theme with correct background", () => {
      render(<InlineBanner title="Light" state="warning" theme="light" />);

      const banner = screen.getByTestId("inline-banner");
      expect(banner).toHaveClass("bg-amber-50");
    });

    it("renders dark theme with correct background", () => {
      render(<InlineBanner title="Dark" state="warning" theme="dark" />);

      const banner = screen.getByTestId("inline-banner");
      expect(banner).toHaveClass("bg-amber-500");
    });

    it("renders dark success theme with correct background", () => {
      render(
        <InlineBanner title="Success Dark" state="success" theme="dark" />,
      );

      const banner = screen.getByTestId("inline-banner");
      expect(banner).toHaveClass("bg-green-600");
    });

    it("renders dark error theme with correct background", () => {
      render(<InlineBanner title="Error Dark" state="error" theme="dark" />);

      const banner = screen.getByTestId("inline-banner");
      expect(banner).toHaveClass("bg-red-700");
    });

    it("renders dark info theme with correct background", () => {
      render(<InlineBanner title="Info Dark" state="info" theme="dark" />);

      const banner = screen.getByTestId("inline-banner");
      expect(banner).toHaveClass("bg-brand-blue-300");
    });
  });

  // ============================================
  // Icon Tests
  // ============================================

  describe("Icon Rendering", () => {
    it("shows icon by default", () => {
      render(<InlineBanner title="With Icon" />);

      expect(screen.getByTestId("inline-banner-icon")).toBeInTheDocument();
    });

    it("hides icon when showIcon is false", () => {
      render(<InlineBanner title="No Icon" showIcon={false} />);

      expect(
        screen.queryByTestId("inline-banner-icon"),
      ).not.toBeInTheDocument();
    });

    it("renders correct icon for warning state", () => {
      render(<InlineBanner title="Warning" state="warning" />);

      const iconContainer = screen.getByTestId("inline-banner-icon");
      const icon = iconContainer.querySelector("span");
      expect(icon).toHaveClass("info-filled");
    });

    it("renders correct icon for success state", () => {
      render(<InlineBanner title="Success" state="success" />);

      const iconContainer = screen.getByTestId("inline-banner-icon");
      const icon = iconContainer.querySelector("span");
      expect(icon).toHaveClass("circle-check-filled");
    });

    it("renders correct icon for error state", () => {
      render(<InlineBanner title="Error" state="error" />);

      const iconContainer = screen.getByTestId("inline-banner-icon");
      const icon = iconContainer.querySelector("span");
      expect(icon).toHaveClass("info-filled");
    });

    it("renders correct icon for info state", () => {
      render(<InlineBanner title="Info" state="info" />);

      const iconContainer = screen.getByTestId("inline-banner-icon");
      const icon = iconContainer.querySelector("span");
      expect(icon).toHaveClass("info-filled");
    });

    it("renders correct icon for brand state", () => {
      render(<InlineBanner title="Brand" state="brand" />);

      const iconContainer = screen.getByTestId("inline-banner-icon");
      const icon = iconContainer.querySelector("span");
      expect(icon).toHaveClass("info-filled");
    });

    it("renders brand light icon with brand color token", () => {
      render(<InlineBanner title="Brand" state="brand" theme="light" />);

      const iconContainer = screen.getByTestId("inline-banner-icon");
      expect(iconContainer).toHaveClass(
        "text-lego-color-icon-brand-primary-rest",
      );
    });

    it("renders brand dark icon with white color", () => {
      render(<InlineBanner title="Brand" state="brand" theme="dark" />);

      const iconContainer = screen.getByTestId("inline-banner-icon");
      expect(iconContainer).toHaveClass("text-white-500");
    });

    it("icon has aria-hidden attribute", () => {
      render(<InlineBanner title="Hidden Icon" />);

      const iconContainer = screen.getByTestId("inline-banner-icon");
      const icon = iconContainer.querySelector("span");
      expect(icon).toHaveAttribute("aria-hidden", "true");
    });
  });

  // ============================================
  // Action Button Tests
  // ============================================

  describe("Action Button", () => {
    it("renders text button layout by default", () => {
      render(
        <InlineBanner
          title="With Action"
          action={{ text: "Undo", onClick: () => {} }}
        />,
      );

      const actionButton = screen.getByTestId("inline-banner-action");
      expect(actionButton).toBeInTheDocument();
      expect(actionButton).toHaveTextContent("Undo");
    });

    it("renders icon button layout when specified", () => {
      render(
        <InlineBanner
          title="With Close"
          layout="icon-button"
          action={{ onClick: () => {} }}
        />,
      );

      const closeButton = screen.getByTestId("inline-banner-close");
      expect(closeButton).toBeInTheDocument();
    });

    it("hides action when showAction is false", () => {
      render(
        <InlineBanner
          title="No Action"
          showAction={false}
          action={{ text: "Undo", onClick: () => {} }}
        />,
      );

      expect(
        screen.queryByTestId("inline-banner-action"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("inline-banner-close"),
      ).not.toBeInTheDocument();
    });

    it("hides action when action prop is not provided", () => {
      render(<InlineBanner title="No Action" />);

      expect(
        screen.queryByTestId("inline-banner-action"),
      ).not.toBeInTheDocument();
    });

    it("calls onClick handler when action button is clicked", () => {
      const handleClick = jest.fn();
      render(
        <InlineBanner
          title="Clickable"
          action={{ text: "Click Me", onClick: handleClick }}
        />,
      );

      fireEvent.click(screen.getByTestId("inline-banner-action"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("calls onClick handler when close button is clicked", () => {
      const handleClick = jest.fn();
      render(
        <InlineBanner
          title="Closable"
          layout="icon-button"
          action={{ onClick: handleClick }}
        />,
      );

      fireEvent.click(screen.getByTestId("inline-banner-close"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("renders default action text when not provided", () => {
      render(
        <InlineBanner title="Default Text" action={{ onClick: () => {} }} />,
      );

      const actionButton = screen.getByTestId("inline-banner-action");
      expect(actionButton).toHaveTextContent("Undo");
    });

    it("action button has correct aria-label", () => {
      render(
        <InlineBanner
          title="Accessible Action"
          action={{ text: "Dismiss", onClick: () => {} }}
        />,
      );

      const actionButton = screen.getByTestId("inline-banner-action");
      expect(actionButton).toHaveAttribute("aria-label", "Dismiss");
    });

    it("close button has correct aria-label", () => {
      render(
        <InlineBanner
          title="Accessible Close"
          layout="icon-button"
          action={{ onClick: () => {} }}
        />,
      );

      const closeButton = screen.getByTestId("inline-banner-close");
      expect(closeButton).toHaveAttribute("aria-label", "Close");
    });

    it("renders brand text-button using pill button with white style", () => {
      const handleClick = jest.fn();
      render(
        <InlineBanner
          title="Brand Action"
          state="brand"
          action={{ text: "Go", onClick: handleClick }}
        />,
      );

      const actionButton = screen.getByTestId("inline-banner-action");
      expect(actionButton).toBeInTheDocument();
      expect(actionButton).toHaveTextContent("Go");
      expect(actionButton.tagName).toBe("BUTTON");
      expect(actionButton.className).toContain("bg-white");
      fireEvent.click(actionButton);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("renders brand icon-button using same close button as other states", () => {
      const handleClick = jest.fn();
      render(
        <InlineBanner
          title="Brand Close"
          state="brand"
          layout="icon-button"
          action={{ onClick: handleClick }}
        />,
      );

      const closeButton = screen.getByTestId("inline-banner-close");
      expect(closeButton).toBeInTheDocument();
      expect(closeButton.tagName).toBe("BUTTON");
      fireEvent.click(closeButton);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("renders brand text-button with default text when not provided", () => {
      render(
        <InlineBanner
          title="Brand Default"
          state="brand"
          action={{ onClick: () => {} }}
        />,
      );

      const actionWrapper = screen.getByTestId("inline-banner-action");
      expect(actionWrapper).toHaveTextContent("Undo");
    });

    it("stops event propagation when action button is clicked", () => {
      const parentClick = jest.fn();
      const actionClick = jest.fn();

      render(
        <div onClick={parentClick}>
          <InlineBanner
            title="Propagation Test"
            action={{ text: "Click", onClick: actionClick }}
          />
        </div>,
      );

      fireEvent.click(screen.getByTestId("inline-banner-action"));
      expect(actionClick).toHaveBeenCalledTimes(1);
      expect(parentClick).not.toHaveBeenCalled();
    });
  });

  // ============================================
  // Layout Tests
  // ============================================

  describe("Layout Variants", () => {
    it("renders text-button layout correctly", () => {
      render(
        <InlineBanner
          title="Text Button"
          layout="text-button"
          action={{ text: "Action", onClick: () => {} }}
        />,
      );

      expect(screen.getByTestId("inline-banner-action")).toBeInTheDocument();
      expect(
        screen.queryByTestId("inline-banner-close"),
      ).not.toBeInTheDocument();
    });

    it("renders icon-button layout correctly", () => {
      render(
        <InlineBanner
          title="Icon Button"
          layout="icon-button"
          action={{ onClick: () => {} }}
        />,
      );

      expect(screen.getByTestId("inline-banner-close")).toBeInTheDocument();
      expect(
        screen.queryByTestId("inline-banner-action"),
      ).not.toBeInTheDocument();
    });
  });

  // ============================================
  // Compound Variants Tests
  // ============================================

  describe("Compound Variants", () => {
    const testCases = [
      { state: "warning", theme: "light", expectedClass: "bg-amber-50" },
      { state: "warning", theme: "dark", expectedClass: "bg-amber-500" },
      { state: "success", theme: "light", expectedClass: "bg-mint-green-50" },
      { state: "success", theme: "dark", expectedClass: "bg-green-600" },
      { state: "error", theme: "light", expectedClass: "bg-red-50" },
      { state: "error", theme: "dark", expectedClass: "bg-red-700" },
      { state: "info", theme: "light", expectedClass: "bg-brand-blue-50" },
      { state: "info", theme: "dark", expectedClass: "bg-brand-blue-300" },
      {
        state: "brand",
        theme: "light",
        expectedClass: "bg-lego-color-surface-brand-subtle-rest",
      },
      {
        state: "brand",
        theme: "dark",
        expectedClass: "bg-lego-color-surface-brand-primary-rest",
      },
    ] as const;

    testCases.forEach(({ state, theme, expectedClass }) => {
      it(`applies correct background for ${state} state with ${theme} theme`, () => {
        render(<InlineBanner title="Test" state={state} theme={theme} />);

        const banner = screen.getByTestId("inline-banner");
        expect(banner).toHaveClass(expectedClass);
      });
    });
  });

  // ============================================
  // Edge Cases Tests
  // ============================================

  describe("Edge Cases", () => {
    it("handles empty title gracefully", () => {
      render(<InlineBanner title="" />);

      expect(screen.getByTestId("inline-banner")).toBeInTheDocument();
      expect(screen.getByTestId("inline-banner-title")).toHaveTextContent("");
    });

    it("handles long title text", () => {
      const longTitle = "A".repeat(200);
      render(<InlineBanner title={longTitle} />);

      expect(screen.getByTestId("inline-banner-title")).toHaveTextContent(
        longTitle,
      );
    });

    it("handles long description text", () => {
      const longDescription = "B".repeat(500);
      render(<InlineBanner title="Title" description={longDescription} />);

      expect(screen.getByTestId("inline-banner-description")).toHaveTextContent(
        longDescription,
      );
    });

    it("handles undefined action onClick gracefully", () => {
      render(<InlineBanner title="No Handler" action={{ text: "Click" }} />);

      const actionButton = screen.getByTestId("inline-banner-action");
      // Should not throw when clicked
      expect(() => fireEvent.click(actionButton)).not.toThrow();
    });

    it("handles special characters in title", () => {
      const specialTitle = "<script>alert('xss')</script>";
      render(<InlineBanner title={specialTitle} />);

      expect(screen.getByTestId("inline-banner-title")).toHaveTextContent(
        specialTitle,
      );
    });
  });
});
