import "@testing-library/jest-dom";
import { fireEvent, render, waitFor } from "@testing-library/react";
import React from "react";
import { createPortal } from "react-dom";
import SemiModal from "./index";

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

describe("SemiModal", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockCreatePortal.mockImplementation((node) => node as React.ReactPortal);
  });

  it("renders nothing when isOpen is false", () => {
    const { container } = render(<SemiModal {...mockProps} isOpen={false} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders nothing when isOpen is undefined (uses default false)", () => {
    const { container } = render(
      <SemiModal {...mockProps} isOpen={undefined} />,
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders correctly when isOpen is true", async () => {
    const { getByText } = render(<SemiModal {...mockProps} />);

    await waitFor(() => {
      expect(getByText("Test Title")).toBeDefined();
      expect(getByText("Test description")).toBeDefined();
    });
  });

  it("renders media image when provided", async () => {
    const { getByAltText } = render(<SemiModal {...mockProps} />);

    await waitFor(() => {
      const image = getByAltText("Test image");
      expect(image).toBeDefined();
      expect(image.getAttribute("src")).toBe(
        "https://example.com/test-image.jpg",
      );
    });
  });

  it("uses default alt text when media.alt is not provided", async () => {
    const mediaWithoutAlt = {
      url: "https://example.com/test-image.jpg",
    };
    const { getByAltText } = render(
      <SemiModal {...mockProps} media={mediaWithoutAlt} />,
    );

    await waitFor(() => {
      const image = getByAltText("Semi modal media");
      expect(image).toBeDefined();
      expect(image.getAttribute("src")).toBe(
        "https://example.com/test-image.jpg",
      );
    });
  });

  it("media does not have rounded-t-3xl when text is present above", async () => {
    const { getByAltText } = render(<SemiModal {...mockProps} />);

    await waitFor(() => {
      const image = getByAltText("Test image");
      const mediaContainer = image.parentElement;
      expect(mediaContainer).not.toHaveClass("rounded-t-3xl");
    });
  });

  it("media has rounded-t-3xl when no text is present above", async () => {
    const propsWithoutText = {
      ...mockProps,
      title: undefined,
      description: undefined,
    };
    const { getByAltText } = render(<SemiModal {...propsWithoutText} />);

    await waitFor(() => {
      const image = getByAltText("Test image");
      const mediaContainer = image.parentElement;
      expect(mediaContainer).toHaveClass("rounded-t-3xl");
    });
  });

  it("renders buttons correctly", async () => {
    const { getByText } = render(<SemiModal {...mockProps} />);

    await waitFor(() => {
      expect(getByText("Primary Button")).toBeDefined();
      expect(getByText("Secondary Button")).toBeDefined();
    });
  });

  it("calls onClose when close button is clicked", async () => {
    const { getByLabelText } = render(<SemiModal {...mockProps} />);

    await waitFor(() => {
      const closeButton = getByLabelText("Close semi modal");
      fireEvent.click(closeButton);
      expect(mockProps.onClose).toHaveBeenCalledTimes(1);
    });
  });

  it("positions close button at top-4 when showDragHandle is false", async () => {
    const { getByLabelText } = render(
      <SemiModal {...mockProps} showDragHandle={false} />,
    );

    await waitFor(() => {
      const closeButton = getByLabelText("Close semi modal");
      expect(closeButton).toHaveClass("top-4");
      expect(closeButton).not.toHaveClass("top-[1.875rem]");
    });
  });

  it("positions close button at top-[1.875rem] when showDragHandle is true", async () => {
    const { getByLabelText } = render(
      <SemiModal {...mockProps} showDragHandle={true} />,
    );

    await waitFor(() => {
      const closeButton = getByLabelText("Close semi modal");
      expect(closeButton).toHaveClass("top-[1.875rem]");
      expect(closeButton).not.toHaveClass("top-4");
    });
  });

  it("renders drag handle when showDragHandle is true", () => {
    const { container } = render(
      <SemiModal {...mockProps} showDragHandle={true} />,
    );
    const dragHandle = container.querySelector(".bg-slate-300.rounded-full");
    expect(dragHandle).toBeInTheDocument();
  });

  it("does not render drag handle when showDragHandle is false", () => {
    const { container } = render(
      <SemiModal {...mockProps} showDragHandle={false} />,
    );
    const dragHandle = container.querySelector(".bg-slate-300.rounded-full");
    expect(dragHandle).not.toBeInTheDocument();
  });

  describe("ContentSlot", () => {
    it("renders contentSlot when provided", async () => {
      const customContent = (
        <div data-testid="custom-content">Custom Content</div>
      );
      const { getByTestId } = render(
        <SemiModal {...mockProps} contentSlot={customContent} />,
      );

      await waitFor(() => {
        expect(getByTestId("custom-content")).toBeDefined();
        expect(getByTestId("custom-content")).toHaveTextContent(
          "Custom Content",
        );
      });
    });

    it("accepts deprecated contentSlotMaxHeight prop without breaking (backward compatibility)", async () => {
      const customContent = (
        <div data-testid="custom-content">Custom Content</div>
      );
      const consoleSpy = jest.spyOn(console, "warn").mockImplementation();

      // Should not throw error and should render normally
      const { getByTestId } = render(
        <SemiModal
          {...mockProps}
          contentSlot={customContent}
          contentSlotMaxHeight={150}
        />,
      );

      await waitFor(() => {
        expect(getByTestId("custom-content")).toBeDefined();
        // Component should render normally with new behavior (flex-1)
        const wrapper = getByTestId("custom-content").parentElement;
        expect(wrapper?.className).toContain("flex-1");
        expect(wrapper?.className).toContain("overflow-y-auto");
      });

      consoleSpy.mockRestore();
    });

    it("accepts deprecated contentSlotMaxHeight with string value (backward compatibility)", async () => {
      const customContent = (
        <div data-testid="custom-content">Custom Content</div>
      );

      // Should not throw error with string value
      const { getByTestId } = render(
        <SemiModal
          {...mockProps}
          contentSlot={customContent}
          contentSlotMaxHeight="10rem"
        />,
      );

      await waitFor(() => {
        expect(getByTestId("custom-content")).toBeDefined();
        const wrapper = getByTestId("custom-content").parentElement;
        // Should use new automatic behavior
        expect(wrapper?.className).toContain("flex-1");
      });
    });

    it("does not render contentSlot when not provided", async () => {
      const { queryByTestId } = render(<SemiModal {...mockProps} />);

      await waitFor(() => {
        expect(queryByTestId("custom-content")).toBeNull();
      });
    });

    it("wraps contentSlot in scrollable container", async () => {
      const customContent = (
        <div data-testid="scroll-content">Scrollable Content</div>
      );
      const { getByTestId } = render(
        <SemiModal {...mockProps} contentSlot={customContent} />,
      );

      await waitFor(() => {
        const contentElement = getByTestId("scroll-content");
        const wrapper = contentElement.parentElement;

        expect(wrapper).toBeDefined();
        expect(wrapper?.className).toContain("overflow-y-auto");
        expect(wrapper?.className).toContain("flex-1");
        expect(wrapper?.className).toContain("min-h-0");
      });
    });

    it("contentSlot is always scrollable and flexible", async () => {
      const customContent = (
        <div data-testid="scroll-content" style={{ height: "300px" }}>
          Long scrollable content
        </div>
      );
      const { getByTestId } = render(
        <SemiModal {...mockProps} contentSlot={customContent} />,
      );

      await waitFor(() => {
        const contentElement = getByTestId("scroll-content");
        const wrapper = contentElement.parentElement;

        expect(wrapper).toBeDefined();
        expect(wrapper?.className).toContain("flex-1");
        expect(wrapper?.className).toContain("min-h-0");
        expect(wrapper?.className).toContain("overflow-y-auto");
      });
    });

    it("contentSlot can be scrolled", async () => {
      const customContent = (
        <div data-testid="scroll-content" style={{ height: "1000px" }}>
          Very long scrollable content
        </div>
      );
      const { getByTestId } = render(
        <SemiModal {...mockProps} contentSlot={customContent} />,
      );

      await waitFor(() => {
        const wrapper = getByTestId("scroll-content").parentElement;

        if (wrapper) {
          Object.defineProperty(wrapper, "scrollTop", {
            value: 100,
            writable: true,
          });
          fireEvent.scroll(wrapper);

          // The wrapper should still maintain its scrollable classes
          expect(wrapper.className).toContain("overflow-y-auto");
          expect(wrapper.className).toContain("flex-1");
        }
      });
    });
  });

  describe("Error Text", () => {
    it("renders error text when provided", async () => {
      const errorMessage = "Something went wrong";
      const { getByText } = render(
        <SemiModal {...mockProps} errorText={errorMessage} />,
      );

      await waitFor(() => {
        expect(getByText(errorMessage)).toBeDefined();
      });
    });

    it("does not render error text when not provided", async () => {
      const { container } = render(<SemiModal {...mockProps} />);

      await waitFor(() => {
        const errorElement = container.querySelector(
          '[class*="text-race-flame-700"]',
        );
        expect(errorElement).toBeNull();
      });
    });
  });

  describe("Button Interactions", () => {
    it("handles button click with onClick handler", async () => {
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

      const { getByText } = render(<SemiModal {...propsWithClick} />);

      await waitFor(() => {
        const button = getByText("Clickable Button");
        fireEvent.click(button);
        expect(onClickMock).toHaveBeenCalledTimes(1);
      });
    });

    it("renders without buttons when ctaFooter is not provided", async () => {
      const propsWithoutCta = { ...mockProps, ctaFooter: undefined };
      const { queryByText } = render(<SemiModal {...propsWithoutCta} />);

      await waitFor(() => {
        expect(queryByText("Primary Button")).toBeNull();
        expect(queryByText("Secondary Button")).toBeNull();
      });
    });

    it("footer buttons are in normal flow when contentSlot is present", async () => {
      const propsWithContentSlot = {
        ...mockProps,
        contentSlot: <div data-testid="content-slot">Test Content</div>,
      };
      const { getByText } = render(<SemiModal {...propsWithContentSlot} />);

      await waitFor(() => {
        const button = getByText("Primary Button");
        const buttonContainer = button.closest("div");
        expect(buttonContainer).toHaveClass("flex-shrink-0");
        expect(buttonContainer).not.toHaveClass("fixed");
      });
    });

    it("footer buttons are in normal flow when contentSlot is not present", async () => {
      const propsWithoutContentSlot = {
        ...mockProps,
        contentSlot: undefined,
      };
      const { getByText } = render(<SemiModal {...propsWithoutContentSlot} />);

      await waitFor(() => {
        const button = getByText("Primary Button");
        const buttonContainer = button.closest("div");
        expect(buttonContainer).toHaveClass("flex-shrink-0");
        expect(buttonContainer).not.toHaveClass("fixed");
      });
    });
  });
});
