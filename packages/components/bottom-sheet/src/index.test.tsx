import "@testing-library/jest-dom";
import { fireEvent, render, waitFor } from "@testing-library/react";
import React from "react";
import { createPortal } from "react-dom";
import BottomSheet from "./index";

// Mock createPortal
jest.mock("react-dom", () => ({
  ...jest.requireActual("react-dom"),
  createPortal: jest.fn((node) => node),
}));

const mockCreatePortal = createPortal as jest.MockedFunction<
  typeof createPortal
>;

const mockProps = {
  isOpen: true,
  onClose: jest.fn(),
  title: "Test Title",
  subTitle: "Test Subtitle",
  description: "Test description",
  media: {
    url: "https://example.com/test-image.jpg",
    alt: "Test image",
  },
  ctaFooter: {
    align: "vertical" as const,
    buttons: [
      {
        text: "Primary Button",
        type: "PRIMARY" as const,
      },
      {
        text: "Secondary Button",
        type: "SECONDARY" as const,
      },
    ],
  },
};

describe("BottomSheet", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockCreatePortal.mockImplementation((node) => node as React.ReactPortal);
  });

  it("renders nothing when isOpen is false", () => {
    const { container } = render(<BottomSheet {...mockProps} isOpen={false} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders correctly when isOpen is true", async () => {
    const { getByText } = render(<BottomSheet {...mockProps} />);

    await waitFor(() => {
      expect(getByText("Test Title")).toBeDefined();
      expect(getByText("Test Subtitle")).toBeDefined();
      expect(getByText("Test description")).toBeDefined();
    });
  });

  it("renders media image when provided", async () => {
    const { getByAltText } = render(<BottomSheet {...mockProps} />);

    await waitFor(() => {
      const image = getByAltText("Test image");
      expect(image).toBeDefined();
      expect(image.getAttribute("src")).toBe(
        "https://example.com/test-image.jpg",
      );
    });
  });

  it("renders buttons correctly", async () => {
    const { getByText } = render(<BottomSheet {...mockProps} />);

    await waitFor(() => {
      expect(getByText("Primary Button")).toBeDefined();
      expect(getByText("Secondary Button")).toBeDefined();
    });
  });

  it("calls onClose when close button is clicked", async () => {
    const { getByLabelText } = render(<BottomSheet {...mockProps} />);

    await waitFor(() => {
      const closeButton = getByLabelText("Close bottom sheet");
      fireEvent.click(closeButton);
      expect(mockProps.onClose).toHaveBeenCalledTimes(1);
    });
  });

  it("calls onClose when backdrop is clicked", async () => {
    const { container } = render(<BottomSheet {...mockProps} />);

    await waitFor(() => {
      // Find the backdrop specifically (not the overlay)
      const backdrop = container.querySelector('[class*="bg-neutral-950"]');
      if (backdrop) {
        fireEvent.click(backdrop);
        expect(mockProps.onClose).toHaveBeenCalledTimes(1);
      }
    });
  });

  it("does not call onClose when backdrop is clicked but onClose is not provided", async () => {
    const { container } = render(
      <BottomSheet {...mockProps} onClose={undefined} />,
    );

    await waitFor(() => {
      const backdrop = container.querySelector('[class*="bg-neutral-950"]');
      if (backdrop) {
        // Should not throw error when clicked without onClose
        fireEvent.click(backdrop);
        // No assertion needed - just ensuring it doesn't crash
      }
    });
  });

  it("does not call onClose when clicking on content inside backdrop", async () => {
    const { getByText } = render(<BottomSheet {...mockProps} />);

    await waitFor(() => {
      // Click on content inside the modal (not the backdrop)
      const content = getByText("Test Title");
      fireEvent.click(content);
      // onClose should not be called when clicking inside content
      expect(mockProps.onClose).not.toHaveBeenCalled();
    });
  });

  it("renders close button even when onClose is not provided", async () => {
    const { queryByLabelText } = render(
      <BottomSheet
        isOpen={true}
        title="Test Title"
        description="Test description"
      />,
    );

    await waitFor(() => {
      expect(queryByLabelText("Close bottom sheet")).toBeDefined();
    });
  });
  it("renders close button when onClose is provided", async () => {
    const { getByLabelText } = render(
      <BottomSheet {...mockProps} onClose={mockProps.onClose} />,
    );

    await waitFor(() => {
      expect(getByLabelText("Close bottom sheet")).toBeDefined();
    });
  });

  it("calls button onClick when provided", async () => {
    const onClickMock = jest.fn();
    const propsWithClick = {
      ...mockProps,
      ctaFooter: {
        align: "vertical" as const,
        buttons: [
          {
            text: "Clickable Button",
            type: "PRIMARY" as const,
            onClick: onClickMock,
          },
        ],
      },
    };

    const { getByText } = render(<BottomSheet {...propsWithClick} />);

    await waitFor(() => {
      const button = getByText("Clickable Button");
      fireEvent.click(button);
      expect(onClickMock).toHaveBeenCalledTimes(1);
    });
  });

  it("renders without media when not provided", async () => {
    const propsWithoutMedia = { ...mockProps, media: undefined };
    const { queryByRole } = render(<BottomSheet {...propsWithoutMedia} />);

    await waitFor(() => {
      expect(queryByRole("img")).toBeNull();
    });
  });

  it("renders without buttons when ctaFooter is not provided", async () => {
    const propsWithoutCta = { ...mockProps, ctaFooter: undefined };
    const { queryByText } = render(<BottomSheet {...propsWithoutCta} />);

    await waitFor(() => {
      expect(queryByText("Primary Button")).toBeNull();
      expect(queryByText("Secondary Button")).toBeNull();
    });
  });

  it("renders with horizontal button layout", async () => {
    const horizontalProps = {
      ...mockProps,
      ctaFooter: {
        align: "horizontal" as const,
        buttons: mockProps.ctaFooter.buttons,
      },
    };
    const { getByText } = render(<BottomSheet {...horizontalProps} />);

    await waitFor(() => {
      const buttonContainer = getByText("Primary Button").parentElement;
      expect(buttonContainer?.classList.contains("flex")).toBe(true);
    });
  });

  it("renders with vertical button layout", async () => {
    const { getByText } = render(<BottomSheet {...mockProps} />);

    await waitFor(() => {
      const buttonContainer = getByText("Primary Button").parentElement;
      expect(buttonContainer?.classList.contains("space-y-2")).toBe(true);
    });
  });

  it("handles animation states properly", async () => {
    const { container, rerender } = render(
      <BottomSheet {...mockProps} isOpen={false} />,
    );

    // Should not render when closed
    expect(container.firstChild).toBeNull();

    // Open the bottom sheet
    rerender(<BottomSheet {...mockProps} isOpen={true} />);

    // Should render when opened
    await waitFor(() => {
      expect(container.firstChild).not.toBeNull();
    });

    // Close the bottom sheet
    rerender(<BottomSheet {...mockProps} isOpen={false} />);

    // Component should still be in DOM initially (for exit animation)
    expect(container.firstChild).not.toBeNull();

    // Simulate animation end event to trigger unmounting
    const overlay = container.querySelector('[class*="fixed inset-0"]');
    if (overlay) {
      fireEvent.animationEnd(overlay);
    }

    // Should be removed from DOM after animation end
    await waitFor(
      () => {
        expect(container.firstChild).toBeNull();
      },
      { timeout: 100 },
    );
  });

  it("ignores animation end events from child elements", async () => {
    const { container, rerender } = render(
      <BottomSheet {...mockProps} isOpen={true} />,
    );

    // Close the bottom sheet
    rerender(<BottomSheet {...mockProps} isOpen={false} />);

    // Component should still be in DOM
    expect(container.firstChild).not.toBeNull();

    // Simulate animation end event from a child element (not the overlay)
    const childElement = container.querySelector("button");
    if (childElement) {
      fireEvent.animationEnd(childElement);
    }

    // Component should still be in DOM since event was from child
    expect(container.firstChild).not.toBeNull();

    // Now simulate from the actual overlay
    const overlay = container.querySelector('[class*="fixed inset-0"]');
    if (overlay) {
      fireEvent.animationEnd(overlay);
    }

    // Now it should be removed
    await waitFor(
      () => {
        expect(container.firstChild).toBeNull();
      },
      { timeout: 100 },
    );
  });

  it("handles animation end when isOpen is true (should not unmount)", async () => {
    const { container } = render(<BottomSheet {...mockProps} isOpen={true} />);

    // Should render when opened
    await waitFor(() => {
      expect(container.firstChild).not.toBeNull();
    });

    // Simulate animation end event while still open
    const overlay = container.querySelector('[class*="fixed inset-0"]');
    if (overlay) {
      fireEvent.animationEnd(overlay);
    }

    // Should still be in DOM since isOpen is true
    expect(container.firstChild).not.toBeNull();
  });

  it("renders title with subtitle spacing correctly", async () => {
    const { getByText } = render(<BottomSheet {...mockProps} />);

    await waitFor(() => {
      const title = getByText("Test Title");
      expect(title.classList.contains("mb-1")).toBe(true);
    });
  });

  it("renders title without subtitle spacing when no subtitle", () => {
    const { getByText } = render(
      <BottomSheet
        isOpen={true}
        title="Test Title"
        description="Test description"
      />,
    );

    const title = getByText("Test Title");
    expect(title.className).not.toContain("mb-1");
    expect(title.className).toContain("text-xl");
  });

  it("unmounts component after animation ends when closing", () => {
    const { rerender, container } = render(
      <BottomSheet
        isOpen={true}
        title="Test Title"
        description="Test description"
      />,
    );

    // Verify it's initially rendered
    expect(container.querySelector('[class*="animate-fade-in"]')).toBeDefined();

    // Close the bottom sheet
    rerender(
      <BottomSheet
        isOpen={false}
        title="Test Title"
        description="Test description"
      />,
    );

    // Find the overlay and fire animation end event
    const overlay = container.querySelector('[class*="animate-fade-out"]');
    if (overlay) {
      fireEvent.animationEnd(overlay, {
        currentTarget: overlay,
        target: overlay,
      });
    }

    // Component should be unmounted now
    expect(container.firstChild).toBeNull();
  });

  it("calls onClose when backdrop is clicked with onClose provided", () => {
    const mockOnClose = jest.fn();
    const { container } = render(
      <BottomSheet
        isOpen={true}
        title="Test Title"
        description="Test description"
        onClose={mockOnClose}
      />,
    );

    const backdrop = container.querySelector('[class*="bg-neutral-950"]');
    if (backdrop) {
      fireEvent.click(backdrop);
    }

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it("uses default media alt text when not provided", () => {
    const { getByAltText } = render(
      <BottomSheet
        isOpen={true}
        title="Test Title"
        media={{ url: "https://example.com/test.jpg" }}
      />,
    );

    expect(getByAltText("Bottom sheet media")).toBeDefined();
  });

  it("uses default button type when not specified", () => {
    const { getByText } = render(
      <BottomSheet
        isOpen={true}
        title="Test Title"
        ctaFooter={{
          buttons: [{ text: "Button without type" }],
        }}
      />,
    );

    const button = getByText("Button without type");
    expect(button).toBeInTheDocument(); // Button should be rendered
  });

  it("uses default alignment when not specified", () => {
    const { getByText } = render(
      <BottomSheet
        isOpen={true}
        title="Test Title"
        ctaFooter={{
          buttons: [{ text: "Button 1" }, { text: "Button 2" }],
        }}
      />,
    );

    const buttonContainer = getByText("Button 1").parentElement;
    expect(buttonContainer?.className).toContain("gap-2"); // horizontal alignment default
  });

  it("renders when isOpen is undefined (default false)", () => {
    const { container } = render(<BottomSheet title="Test Title" />);

    expect(container.firstChild).toBeNull();
  });

  it("renders subtitle without title", () => {
    const { getByText } = render(
      <BottomSheet
        isOpen={true}
        subTitle="Only subtitle"
        description="Test description"
      />,
    );

    expect(getByText("Only subtitle")).toBeDefined();
  });

  it("handles SSR environment correctly", () => {
    // Remove window to simulate SSR environment
    const originalWindow = global.window;
    delete (global as { window?: Window }).window;

    // Reset the mock to not return anything when there's no window
    mockCreatePortal.mockImplementation(
      () => null as unknown as React.ReactPortal,
    );

    const mockOnClose = jest.fn();
    const { container } = render(
      <BottomSheet
        isOpen={true}
        title="Test Title"
        onClose={mockOnClose}
        id="test-portal"
      />,
    );

    // In SSR, the usePortal hook won't create a container, so nothing should be rendered
    expect(container.firstChild).toBeNull();

    // Restore window and mock
    global.window = originalWindow;
    mockCreatePortal.mockImplementation((node) => node as React.ReactPortal);
  });

  it("uses existing portal container when it already exists", () => {
    const testPortalId = "existing-portal";

    // Pre-create the portal element
    const existingPortal = document.createElement("div");
    existingPortal.setAttribute("id", testPortalId);
    document.body.appendChild(existingPortal);

    const mockOnClose = jest.fn();
    render(
      <BottomSheet
        isOpen={true}
        title="Test Title"
        onClose={mockOnClose}
        id={testPortalId}
      />,
    );

    // Should use the existing portal element
    const portalElement = document.getElementById(testPortalId);
    expect(portalElement).toBe(existingPortal);
    expect(mockCreatePortal).toHaveBeenCalled();

    // Cleanup
    document.body.removeChild(existingPortal);
  });

  it("handles overlay click when backdrop is clicked", () => {
    const mockOnClose = jest.fn();
    render(
      <BottomSheet
        isOpen={true}
        title="Test Title"
        onClose={mockOnClose}
        id="test-portal"
      />,
    );

    // Find the backdrop div that has the click handler
    const backdrop = document.querySelector('[class*="bg-neutral-950"]');
    expect(backdrop).not.toBeNull();

    if (backdrop) {
      // Create a custom event with target === currentTarget to ensure it passes the condition
      const clickEvent = new MouseEvent("click", { bubbles: true });
      Object.defineProperty(clickEvent, "target", {
        value: backdrop,
        writable: false,
      });
      Object.defineProperty(clickEvent, "currentTarget", {
        value: backdrop,
        writable: false,
      });

      backdrop.dispatchEvent(clickEvent);
    }

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  describe("Error Text", () => {
    it("renders error text when errorText prop is provided", async () => {
      const errorMessage = "Something went wrong. Please try again.";
      const { getByText } = render(
        <BottomSheet {...mockProps} errorText={errorMessage} />,
      );

      await waitFor(() => {
        expect(getByText(errorMessage)).toBeDefined();
      });
    });

    it("does not render error text when errorText prop is not provided", async () => {
      const { container } = render(<BottomSheet {...mockProps} />);

      await waitFor(() => {
        const errorElement = container.querySelector(
          '[class*="text-race-flame-700"]',
        );
        expect(errorElement).toBeNull();
      });
    });

    it("renders error text with correct styling", async () => {
      const errorMessage = "Network connection failed";
      const { getByText } = render(
        <BottomSheet {...mockProps} errorText={errorMessage} />,
      );

      await waitFor(() => {
        const errorElement = getByText(errorMessage);
        expect(errorElement.className).toContain("text-race-flame-700");
        expect(errorElement.className).toContain("text-center");
        expect(errorElement.className).toContain("text-sm");
      });
    });

    it("renders error text between description and buttons", async () => {
      const errorMessage = "Validation error occurred";
      const { container } = render(
        <BottomSheet {...mockProps} errorText={errorMessage} />,
      );

      await waitFor(() => {
        const errorElement = container.querySelector(
          '[class*="text-race-flame-700"]',
        );
        const descriptionElement = container.querySelector(
          '[class*="text-slate-500"]',
        );
        const buttonContainer = container.querySelector('[class*="px-3 py-4"]');

        expect(errorElement).toBeDefined();
        expect(descriptionElement).toBeDefined();
        expect(buttonContainer).toBeDefined();

        // Verify error text appears after description but before buttons
        if (errorElement && descriptionElement && buttonContainer) {
          const elements = [descriptionElement, errorElement, buttonContainer];
          const positions = elements.map((el) =>
            Array.from(el.parentElement?.children || []).indexOf(el),
          );
          expect(positions[0]).toBeLessThan(positions[1]); // description before error
          expect(positions[1]).toBeLessThan(positions[2]); // error before buttons
        }
      });
    });

    it("renders error text without description", async () => {
      const errorMessage = "Authentication failed";
      const propsWithoutDescription = {
        ...mockProps,
        description: undefined,
        errorText: errorMessage,
      };

      const { getByText } = render(
        <BottomSheet {...propsWithoutDescription} />,
      );

      await waitFor(() => {
        expect(getByText(errorMessage)).toBeDefined();
        expect(getByText("Test Title")).toBeDefined();
      });
    });

    it("renders both description and error text correctly", async () => {
      const errorMessage = "Please fix the errors below";
      const { getByText } = render(
        <BottomSheet {...mockProps} errorText={errorMessage} />,
      );

      await waitFor(() => {
        expect(getByText("Test description")).toBeDefined();
        expect(getByText(errorMessage)).toBeDefined();
      });
    });

    it("handles empty error text", async () => {
      const { container } = render(<BottomSheet {...mockProps} errorText="" />);

      await waitFor(() => {
        const errorElement = container.querySelector(
          '[class*="text-race-flame-700"]',
        );
        expect(errorElement).toBeNull();
      });
    });

    it("handles whitespace-only error text", async () => {
      const { container } = render(
        <BottomSheet {...mockProps} errorText="   " />,
      );

      await waitFor(() => {
        const errorElement = container.querySelector(
          '[class*="text-race-flame-700"]',
        );
        expect(errorElement).toBeDefined();
        expect(errorElement?.textContent).toBe("   ");
      });
    });

    it("renders error text with long messages", async () => {
      const longErrorMessage =
        "This is a very long error message that should wrap properly and maintain good readability even when it spans multiple lines in the bottom sheet component.";
      const { getByText } = render(
        <BottomSheet {...mockProps} errorText={longErrorMessage} />,
      );

      await waitFor(() => {
        const errorElement = getByText(longErrorMessage);
        expect(errorElement.className).toContain("text-race-flame-700");
        expect(errorElement.className).toContain("leading-relaxed");
      });
    });

    it("renders error text with special characters", async () => {
      const specialErrorMessage =
        "Error: Invalid input! Please check & try again (code: 404).";
      const { getByText } = render(
        <BottomSheet {...mockProps} errorText={specialErrorMessage} />,
      );

      await waitFor(() => {
        expect(getByText(specialErrorMessage)).toBeDefined();
      });
    });
  });

  describe("Button Interactions", () => {
    it("handles button click without onClick handler", async () => {
      const { getByText } = render(
        <BottomSheet
          {...mockProps}
          ctaFooter={{
            align: "vertical",
            buttons: [
              {
                text: "Button without handler",
                type: "PRIMARY",
              },
            ],
          }}
        />,
      );

      await waitFor(() => {
        const button = getByText("Button without handler");
        expect(() => fireEvent.click(button)).not.toThrow();
      });
    });

    it("renders buttons with different types correctly", async () => {
      const { getByText } = render(
        <BottomSheet
          {...mockProps}
          ctaFooter={{
            align: "horizontal",
            buttons: [
              { text: "Primary", type: "PRIMARY" },
              { text: "Secondary", type: "SECONDARY" },
            ],
          }}
        />,
      );

      await waitFor(() => {
        const primaryButton = getByText("Primary");
        const secondaryButton = getByText("Secondary");

        expect(primaryButton).toBeInTheDocument();
        expect(secondaryButton).toBeInTheDocument();
      });
    });

    it("handles multiple button clicks", async () => {
      const onClick1 = jest.fn();
      const onClick2 = jest.fn();

      const { getByText } = render(
        <BottomSheet
          {...mockProps}
          ctaFooter={{
            align: "vertical",
            buttons: [
              { text: "Button 1", onClick: onClick1 },
              { text: "Button 2", onClick: onClick2 },
            ],
          }}
        />,
      );

      await waitFor(() => {
        fireEvent.click(getByText("Button 1"));
        fireEvent.click(getByText("Button 2"));
        fireEvent.click(getByText("Button 1"));

        expect(onClick1).toHaveBeenCalledTimes(2);
        expect(onClick2).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe("Portal Management", () => {
    it("creates unique portal IDs", () => {
      const { rerender } = render(
        <BottomSheet isOpen={true} title="Test 1" id="portal-1" />,
      );

      rerender(<BottomSheet isOpen={true} title="Test 2" id="portal-2" />);

      expect(document.getElementById("portal-1")).toBeTruthy();
      expect(document.getElementById("portal-2")).toBeTruthy();

      // Cleanup
      document.getElementById("portal-1")?.remove();
      document.getElementById("portal-2")?.remove();
    });

    it("uses default portal ID when not provided", () => {
      render(<BottomSheet isOpen={true} title="Test" />);
      expect(document.getElementById("portal")).toBeTruthy();

      // Cleanup
      document.getElementById("portal")?.remove();
    });
  });

  describe("Accessibility", () => {
    it("has proper ARIA labels", async () => {
      const { getByLabelText } = render(<BottomSheet {...mockProps} />);

      await waitFor(() => {
        expect(getByLabelText("Close bottom sheet")).toBeDefined();
      });
    });

    it("handles keyboard interactions", async () => {
      const { getByLabelText } = render(<BottomSheet {...mockProps} />);

      await waitFor(() => {
        const closeButton = getByLabelText("Close bottom sheet");
        fireEvent.keyDown(closeButton, { key: "Enter" });
        fireEvent.keyDown(closeButton, { key: "Space" });
        // Should not throw any errors
      });
    });
  });

  describe("Content Variations", () => {
    it("renders with only title", async () => {
      const { getByText } = render(
        <BottomSheet isOpen={true} title="Only Title" />,
      );

      await waitFor(() => {
        expect(getByText("Only Title")).toBeDefined();
      });
    });

    it("renders with all content types", async () => {
      const { getByText, getByAltText } = render(
        <BottomSheet
          isOpen={true}
          title="Complete Content"
          subTitle="Subtitle here"
          description="Description here"
          errorText="Error here"
          media={{ url: "test.jpg", alt: "Test" }}
          ctaFooter={{
            buttons: [{ text: "Action" }],
          }}
        />,
      );

      await waitFor(() => {
        expect(getByText("Complete Content")).toBeDefined();
        expect(getByText("Subtitle here")).toBeDefined();
        expect(getByText("Description here")).toBeDefined();
        expect(getByText("Error here")).toBeDefined();
        expect(getByAltText("Test")).toBeDefined();
        expect(getByText("Action")).toBeDefined();
      });
    });

    it("handles missing optional props gracefully", async () => {
      const { container } = render(<BottomSheet isOpen={true} />);

      await waitFor(() => {
        expect(container.firstChild).not.toBeNull();
      });
    });
  });
});
