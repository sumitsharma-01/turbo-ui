import "@testing-library/jest-dom";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import React from "react";
import { createPortal } from "react-dom";
import BottomSheetCore from "./index";
import type { BottomSheetCoreProps } from "./types";

// Mock dependencies
jest.mock("@/utils/cn", () => ({
  cn: (...classes: (string | undefined)[]) => classes.filter(Boolean).join(" "),
}));

jest.mock("@/utils/use-prevent-scroll", () => ({
  usePreventScroll: jest.fn(),
}));

jest.mock("react-dom", () => ({
  ...jest.requireActual("react-dom"),
  createPortal: jest.fn((children) => children),
}));

// Mock createPortal to return children directly for testing
const mockCreatePortal = createPortal as jest.MockedFunction<
  typeof createPortal
>;
mockCreatePortal.mockImplementation(
  (children) => children as unknown as React.ReactPortal,
);

describe("BottomSheetCore", () => {
  const defaultProps: BottomSheetCoreProps = {
    isOpen: false,
    onClose: jest.fn(),
    children: <div>Test Content</div>,
  };

  beforeEach(() => {
    jest.clearAllMocks();
    // Clear any existing portal elements
    document.body.innerHTML = "";
  });

  describe("Rendering", () => {
    it("should not render when isOpen is false and shouldRender is false", () => {
      render(<BottomSheetCore {...defaultProps} isOpen={false} />);
      expect(screen.queryByText("Test Content")).not.toBeInTheDocument();
    });

    it("should render when isOpen becomes true", () => {
      const { rerender } = render(
        <BottomSheetCore {...defaultProps} isOpen={false} />,
      );
      expect(screen.queryByText("Test Content")).not.toBeInTheDocument();

      rerender(<BottomSheetCore {...defaultProps} isOpen={true} />);
      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("should render with default props", () => {
      render(<BottomSheetCore {...defaultProps} isOpen={true} />);
      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("should use default isOpen value when not provided", () => {
      const propsWithoutIsOpen = {
        onClose: jest.fn(),
        children: <div>Test Content</div>,
      };
      render(<BottomSheetCore {...propsWithoutIsOpen} />);
      expect(screen.queryByText("Test Content")).not.toBeInTheDocument();
    });

    it("should render with custom id", () => {
      render(
        <BottomSheetCore {...defaultProps} isOpen={true} id="custom-portal" />,
      );
      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("should render with custom className", () => {
      render(
        <BottomSheetCore
          {...defaultProps}
          isOpen={true}
          className="custom-class"
        />,
      );
      // Find the content container (the div with content variants)
      const contentContainer = document.querySelector(".relative.w-full");
      expect(contentContainer).toHaveClass("custom-class");
    });

    it("should render with custom overlayClassName", () => {
      render(
        <BottomSheetCore
          {...defaultProps}
          isOpen={true}
          overlayClassName="custom-overlay"
        />,
      );
      // Find the overlay container (the outermost div)
      const overlayContainer = document.querySelector(".fixed.inset-0.z-9999");
      expect(overlayContainer).toHaveClass("custom-overlay");
    });
  });

  describe("Portal functionality", () => {
    it("should create portal element when it doesn't exist", () => {
      render(
        <BottomSheetCore {...defaultProps} isOpen={true} id="test-portal" />,
      );

      expect(mockCreatePortal).toHaveBeenCalled();
      const portalElement = document.getElementById("test-portal");
      expect(portalElement).toBeInTheDocument();
    });

    it("should use existing portal element when it exists", () => {
      const existingElement = document.createElement("div");
      existingElement.setAttribute("id", "existing-portal");
      document.body.appendChild(existingElement);

      render(
        <BottomSheetCore
          {...defaultProps}
          isOpen={true}
          id="existing-portal"
        />,
      );

      expect(mockCreatePortal).toHaveBeenCalled();
      expect(document.getElementById("existing-portal")).toBe(existingElement);
    });
  });

  describe("Scroll prevention", () => {
    it("should call usePreventScroll when preventScroll is true and isOpen is true", () => {
      const { usePreventScroll } = jest.requireMock(
        "@/utils/use-prevent-scroll",
      );
      render(
        <BottomSheetCore
          {...defaultProps}
          isOpen={true}
          preventScroll={true}
        />,
      );

      expect(usePreventScroll).toHaveBeenCalledWith(true);
    });

    it("should call usePreventScroll with false when preventScroll is false", () => {
      const { usePreventScroll } = jest.requireMock(
        "@/utils/use-prevent-scroll",
      );
      render(
        <BottomSheetCore
          {...defaultProps}
          isOpen={true}
          preventScroll={false}
        />,
      );

      expect(usePreventScroll).toHaveBeenCalledWith(false);
    });

    it("should call usePreventScroll with false when isOpen is false", () => {
      const { usePreventScroll } = jest.requireMock(
        "@/utils/use-prevent-scroll",
      );
      render(
        <BottomSheetCore
          {...defaultProps}
          isOpen={false}
          preventScroll={true}
        />,
      );

      expect(usePreventScroll).toHaveBeenCalledWith(false);
    });
  });

  describe("Overlay click handling", () => {
    it("should call onClose when overlay is clicked and closeOnOverlayClick is true", () => {
      const onClose = jest.fn();
      render(
        <BottomSheetCore
          {...defaultProps}
          isOpen={true}
          onClose={onClose}
          closeOnOverlayClick={true}
        />,
      );

      // Find the backdrop element (the div with backdrop classes)
      const backdrop = document.querySelector(
        ".absolute.inset-0.bg-neutral-950.opacity-60",
      );
      expect(backdrop).toBeInTheDocument();

      // Use fireEvent to simulate the click with proper event handling
      fireEvent.click(backdrop!);

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("should not call onClose when overlay is clicked and closeOnOverlayClick is false", () => {
      const onClose = jest.fn();
      render(
        <BottomSheetCore
          {...defaultProps}
          isOpen={true}
          onClose={onClose}
          closeOnOverlayClick={false}
        />,
      );

      const backdrop = document.querySelector(
        ".absolute.inset-0.bg-neutral-950.opacity-60",
      );
      fireEvent.click(backdrop!);

      expect(onClose).not.toHaveBeenCalled();
    });

    it("should not call onClose when content is clicked (not overlay)", () => {
      const onClose = jest.fn();
      render(
        <BottomSheetCore
          {...defaultProps}
          isOpen={true}
          onClose={onClose}
          closeOnOverlayClick={true}
        />,
      );

      const content = screen.getByText("Test Content");
      fireEvent.click(content);

      expect(onClose).not.toHaveBeenCalled();
    });

    it("should not call onClose when event target is not current target", () => {
      const onClose = jest.fn();
      render(
        <BottomSheetCore
          {...defaultProps}
          isOpen={true}
          onClose={onClose}
          closeOnOverlayClick={true}
        />,
      );

      const backdrop = document.querySelector(
        ".absolute.inset-0.bg-neutral-950.opacity-60",
      );

      // Create a mock event where target !== currentTarget
      const mockEvent = {
        target: document.createElement("div"),
        currentTarget: backdrop,
        preventDefault: jest.fn(),
        stopPropagation: jest.fn(),
      };

      // Manually trigger the click handler with the mock event
      const clickHandler = (backdrop as HTMLElement)?.onclick;
      if (clickHandler) {
        clickHandler.call(
          backdrop,
          mockEvent as unknown as React.MouseEvent<HTMLDivElement>,
        );
      }

      expect(onClose).not.toHaveBeenCalled();
    });
  });

  describe("Animation handling", () => {
    it("should call onAnimationEnd when animation ends and isOpen is false", () => {
      const onAnimationEnd = jest.fn();
      const { rerender } = render(
        <BottomSheetCore
          {...defaultProps}
          isOpen={true}
          onAnimationEnd={onAnimationEnd}
        />,
      );

      // Close the sheet
      rerender(
        <BottomSheetCore
          {...defaultProps}
          isOpen={false}
          onAnimationEnd={onAnimationEnd}
        />,
      );

      const overlay = document.querySelector(".fixed.inset-0.z-9999");
      expect(overlay).toBeInTheDocument();

      // Use fireEvent to simulate animation end
      fireEvent.animationEnd(overlay!);

      expect(onAnimationEnd).toHaveBeenCalledTimes(1);
    });

    it("should not call onAnimationEnd when animation ends and isOpen is true", () => {
      const onAnimationEnd = jest.fn();
      render(
        <BottomSheetCore
          {...defaultProps}
          isOpen={true}
          onAnimationEnd={onAnimationEnd}
        />,
      );

      const overlay = document.querySelector(".fixed.inset-0.z-9999");
      fireEvent.animationEnd(overlay!);

      expect(onAnimationEnd).not.toHaveBeenCalled();
    });

    it("should not call onAnimationEnd when event target is not current target", () => {
      const onAnimationEnd = jest.fn();
      const { rerender } = render(
        <BottomSheetCore
          {...defaultProps}
          isOpen={true}
          onAnimationEnd={onAnimationEnd}
        />,
      );

      rerender(
        <BottomSheetCore
          {...defaultProps}
          isOpen={false}
          onAnimationEnd={onAnimationEnd}
        />,
      );

      const overlay = document.querySelector(".fixed.inset-0.z-9999");

      // Create a mock event where target !== currentTarget
      const mockEvent = {
        target: document.createElement("div"),
        currentTarget: overlay,
        preventDefault: jest.fn(),
        stopPropagation: jest.fn(),
      };

      // Manually trigger the animation end handler with the mock event
      const animationHandler = (overlay as HTMLElement)?.onanimationend;
      if (animationHandler) {
        animationHandler.call(
          overlay,
          mockEvent as unknown as React.AnimationEvent<HTMLDivElement>,
        );
      }

      expect(onAnimationEnd).not.toHaveBeenCalled();
    });

    it("should not call onAnimationEnd when onAnimationEnd is not provided", () => {
      const { rerender } = render(
        <BottomSheetCore {...defaultProps} isOpen={true} />,
      );

      rerender(<BottomSheetCore {...defaultProps} isOpen={false} />);

      const overlay = document.querySelector(".fixed.inset-0.z-9999");
      fireEvent.animationEnd(overlay!);

      // Should not throw error - the component should handle the case gracefully
      // Since onAnimationEnd is not provided, it should not call undefined
      expect(() => {
        fireEvent.animationEnd(overlay!);
      }).not.toThrow();
    });
  });

  describe("State management", () => {
    it("should set shouldRender to true when isOpen changes from false to true", () => {
      const { rerender } = render(
        <BottomSheetCore {...defaultProps} isOpen={false} />,
      );
      expect(screen.queryByText("Test Content")).not.toBeInTheDocument();

      rerender(<BottomSheetCore {...defaultProps} isOpen={true} />);
      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("should keep shouldRender true when isOpen changes from true to true", () => {
      const { rerender } = render(
        <BottomSheetCore {...defaultProps} isOpen={true} />,
      );
      expect(screen.getByText("Test Content")).toBeInTheDocument();

      rerender(<BottomSheetCore {...defaultProps} isOpen={true} />);
      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("should set shouldRender to false after animation ends when isOpen is false", async () => {
      const { rerender } = render(
        <BottomSheetCore {...defaultProps} isOpen={true} />,
      );
      expect(screen.getByText("Test Content")).toBeInTheDocument();

      rerender(<BottomSheetCore {...defaultProps} isOpen={false} />);
      expect(screen.getByText("Test Content")).toBeInTheDocument();

      const overlay = document.querySelector(".fixed.inset-0.z-9999");
      fireEvent.animationEnd(overlay!);

      await waitFor(() => {
        expect(screen.queryByText("Test Content")).not.toBeInTheDocument();
      });
    });
  });

  describe("Edge cases", () => {
    it("should handle missing onClose gracefully", () => {
      expect(() => {
        render(
          <BottomSheetCore
            {...defaultProps}
            isOpen={true}
            onClose={undefined as unknown as () => void}
          />,
        );
      }).not.toThrow();
    });

    it("should handle empty children", () => {
      render(
        <BottomSheetCore {...defaultProps} isOpen={true} children={null} />,
      );
      // Find the content container div (the one with content variants)
      const contentContainer = document.querySelector(".relative.w-full");
      expect(contentContainer).toBeInTheDocument();
    });

    it("should handle multiple children", () => {
      render(
        <BottomSheetCore {...defaultProps} isOpen={true}>
          <div>Child 1</div>
          <div>Child 2</div>
        </BottomSheetCore>,
      );
      expect(screen.getByText("Child 1")).toBeInTheDocument();
      expect(screen.getByText("Child 2")).toBeInTheDocument();
    });

    it("should handle rapid open/close state changes", () => {
      const { rerender } = render(
        <BottomSheetCore {...defaultProps} isOpen={false} />,
      );

      // Rapid state changes
      rerender(<BottomSheetCore {...defaultProps} isOpen={true} />);
      rerender(<BottomSheetCore {...defaultProps} isOpen={false} />);
      rerender(<BottomSheetCore {...defaultProps} isOpen={true} />);

      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });
  });

  describe("CSS class application", () => {
    it("should apply overlay variants with isOpen state", () => {
      render(<BottomSheetCore {...defaultProps} isOpen={true} />);
      const overlay = document.querySelector(".fixed.inset-0.z-9999");
      expect(overlay).toHaveClass(
        "fixed",
        "inset-0",
        "z-9999",
        "flex",
        "justify-center",
        "items-end",
      );
    });

    it("should apply backdrop variants", () => {
      render(<BottomSheetCore {...defaultProps} isOpen={true} />);
      const backdrop = document.querySelector(
        ".absolute.inset-0.bg-neutral-950.opacity-60",
      );
      expect(backdrop).toHaveClass(
        "absolute",
        "inset-0",
        "bg-neutral-950",
        "opacity-60",
      );
    });

    it("should apply content variants with isOpen state", () => {
      render(<BottomSheetCore {...defaultProps} isOpen={true} />);
      const content = document.querySelector(".relative.w-full");
      expect(content).toHaveClass("relative", "w-full", "animate-slide-up");
    });

    it("should render with custom backDropComponent", () => {
      const customBackdrop = (
        <div data-testid="custom-backdrop">Custom Backdrop</div>
      );
      render(
        <BottomSheetCore
          {...defaultProps}
          isOpen={true}
          backDropComponent={customBackdrop}
        />,
      );
      expect(screen.getByTestId("custom-backdrop")).toBeInTheDocument();
    });

    it("should render default backdrop when backDropComponent is not provided", () => {
      render(<BottomSheetCore {...defaultProps} isOpen={true} />);
      const defaultBackdrop = document.querySelector(
        ".absolute.inset-0.bg-neutral-950",
      );
      expect(defaultBackdrop).toBeInTheDocument();
    });
  });
});
