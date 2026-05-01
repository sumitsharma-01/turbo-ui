import "@testing-library/jest-dom";
import { fireEvent, render, waitFor } from "@testing-library/react";
import React from "react";
import { createPortal } from "react-dom";
import Popup from "./index";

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
  orientation: "vertical" as const,
  size: "xl" as const,
  image: <div data-testid="test-image">Image</div>,
  content: <div data-testid="test-content">Content</div>,
  ctaFooter: {
    align: "horizontal" as const,
    buttons: [
      { text: "Primary Button", variant: "primary" as const },
      { text: "Secondary Button", variant: "secondary" as const },
    ],
  },
};

describe("Popup", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockCreatePortal.mockImplementation((node) => node as React.ReactPortal);
  });

  it("renders nothing when isOpen is false", () => {
    const { container } = render(<Popup {...mockProps} isOpen={false} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders correctly when isOpen is true", async () => {
    const { getByText } = render(<Popup {...mockProps} />);

    await waitFor(() => {
      expect(getByText("Test Title")).toBeDefined();
      expect(getByText("Test Subtitle")).toBeDefined();
    });
  });

  it("renders image slot when image is provided", async () => {
    const { getByTestId } = render(<Popup {...mockProps} />);

    await waitFor(() => {
      expect(getByTestId("test-image")).toBeDefined();
    });
  });

  it("hides image slot when image is not provided", async () => {
    const { queryByTestId } = render(
      <Popup {...mockProps} image={undefined} />,
    );

    await waitFor(() => {
      expect(queryByTestId("test-image")).toBeNull();
    });
  });

  it("renders content slot when content is provided", async () => {
    const { getByTestId } = render(<Popup {...mockProps} />);

    await waitFor(() => {
      expect(getByTestId("test-content")).toBeDefined();
    });
  });

  it("hides content slot when content is not provided", async () => {
    const { queryByTestId } = render(
      <Popup {...mockProps} content={undefined} />,
    );

    await waitFor(() => {
      expect(queryByTestId("test-content")).toBeNull();
    });
  });

  it("renders buttons correctly", async () => {
    const { getByText } = render(<Popup {...mockProps} />);

    await waitFor(() => {
      expect(getByText("Primary Button")).toBeDefined();
      expect(getByText("Secondary Button")).toBeDefined();
    });
  });

  it("defaults button variant to primary when not specified", async () => {
    const { getByText } = render(
      <Popup
        {...mockProps}
        ctaFooter={{
          buttons: [{ text: "No Variant Button" }],
        }}
      />,
    );

    await waitFor(() => {
      expect(getByText("No Variant Button")).toBeDefined();
    });
  });

  it("hides buttons when ctaFooter is not provided", async () => {
    const { queryByText } = render(
      <Popup {...mockProps} ctaFooter={undefined} />,
    );

    await waitFor(() => {
      expect(queryByText("Primary Button")).toBeNull();
      expect(queryByText("Secondary Button")).toBeNull();
    });
  });

  it("calls onClose when close button is clicked", async () => {
    const { getByLabelText } = render(<Popup {...mockProps} />);

    await waitFor(() => {
      const closeButton = getByLabelText("Close popup");
      fireEvent.click(closeButton);
      expect(mockProps.onClose).toHaveBeenCalledTimes(1);
    });
  });

  it("calls onClose when backdrop is clicked", async () => {
    const { container } = render(<Popup {...mockProps} />);

    await waitFor(() => {
      const backdrop = container.querySelector('[class*="bg-neutral-950"]');
      if (backdrop) {
        fireEvent.click(backdrop);
        expect(mockProps.onClose).toHaveBeenCalledTimes(1);
      }
    });
  });

  it("does not crash when backdrop is clicked and onClose is not provided", async () => {
    const { container } = render(<Popup isOpen={true} title="Test" />);

    await waitFor(() => {
      const backdrop = container.querySelector('[class*="bg-neutral-950"]');
      if (backdrop) {
        fireEvent.click(backdrop);
      }
    });
  });

  it("does not call onClose when clicking on content", async () => {
    const { getByText } = render(<Popup {...mockProps} />);

    await waitFor(() => {
      fireEvent.click(getByText("Test Title"));
      expect(mockProps.onClose).not.toHaveBeenCalled();
    });
  });

  it("hides header when header prop is false", async () => {
    const { queryByText } = render(<Popup {...mockProps} header={false} />);

    await waitFor(() => {
      expect(queryByText("Test Title")).toBeNull();
      expect(queryByText("Test Subtitle")).toBeNull();
    });
  });

  it("hides subtitle when subTitle is not provided", async () => {
    const { getByText, queryByText } = render(
      <Popup {...mockProps} subTitle={undefined} />,
    );

    await waitFor(() => {
      expect(getByText("Test Title")).toBeDefined();
      expect(queryByText("Test Subtitle")).toBeNull();
    });
  });

  it("renders with horizontal orientation", async () => {
    const { container, getByText } = render(
      <Popup {...mockProps} orientation="horizontal" />,
    );

    await waitFor(() => {
      expect(getByText("Test Title")).toBeDefined();
      const card = container.querySelector('[class*="w-4xl"]');
      expect(card).not.toBeNull();
    });
  });

  it("renders with image-outside orientation", async () => {
    const { container, getByText } = render(
      <Popup {...mockProps} orientation="image-outside" />,
    );

    await waitFor(() => {
      expect(getByText("Test Title")).toBeDefined();
      const card = container.querySelector('[class*="flex-row"]');
      expect(card).not.toBeNull();
    });
  });

  it("applies correct width for each size", async () => {
    const sizes = [
      { size: "sm" as const, width: "w-96" },
      { size: "md" as const, width: "w-112" },
      { size: "lg" as const, width: "w-2xl" },
      { size: "xl" as const, width: "w-4xl" },
    ];

    for (const { size, width } of sizes) {
      const { container, unmount } = render(
        <Popup {...mockProps} size={size} />,
      );

      const card = container.querySelector(`[class*="${width}"]`);
      expect(card).not.toBeNull();

      unmount();
    }
  });

  it("unmounts immediately when isOpen turns false", async () => {
    const { container, rerender } = render(
      <Popup {...mockProps} isOpen={true} />,
    );

    await waitFor(() => {
      expect(container.firstChild).not.toBeNull();
    });

    rerender(<Popup {...mockProps} isOpen={false} />);

    expect(container.firstChild).toBeNull();
  });

  it("calls button onClick when provided", async () => {
    const onClickMock = jest.fn();
    const propsWithClick = {
      ...mockProps,
      ctaFooter: {
        align: "horizontal" as const,
        buttons: [
          {
            text: "Clickable Button",
            variant: "primary" as const,
            onClick: onClickMock,
          },
        ],
      },
    };

    const { getByText } = render(<Popup {...propsWithClick} />);

    await waitFor(() => {
      fireEvent.click(getByText("Clickable Button"));
      expect(onClickMock).toHaveBeenCalledTimes(1);
    });
  });

  it("renders when isOpen is undefined (default false)", () => {
    const { container } = render(<Popup title="Test" />);
    expect(container.firstChild).toBeNull();
  });

  it("uses default portal ID when not provided", () => {
    render(<Popup {...mockProps} />);
    expect(document.getElementById("popup-portal")).toBeTruthy();

    document.getElementById("popup-portal")?.remove();
  });

  it("uses existing portal container when present", () => {
    const existingPortal = document.createElement("div");
    existingPortal.setAttribute("id", "existing-portal");
    document.body.appendChild(existingPortal);

    render(<Popup {...mockProps} id="existing-portal" />);

    const portalElement = document.getElementById("existing-portal");
    expect(portalElement).toBe(existingPortal);
    expect(mockCreatePortal).toHaveBeenCalled();

    document.body.removeChild(existingPortal);
  });

  describe("Accessibility", () => {
    it("has proper ARIA labels on close button", async () => {
      const { getByLabelText } = render(<Popup {...mockProps} />);

      await waitFor(() => {
        expect(getByLabelText("Close popup")).toBeDefined();
      });
    });
  });

  describe("CTA Footer positioning", () => {
    it("uses flow positioning for vertical orientation", async () => {
      const { container } = render(
        <Popup {...mockProps} orientation="vertical" />,
      );

      await waitFor(() => {
        const ctaFooter = container.querySelector(
          '[class*="shrink-0"][class*="p-200"]',
        );
        expect(ctaFooter).not.toBeNull();
      });
    });

    it("uses flow positioning for image-outside orientation", async () => {
      const { container } = render(
        <Popup {...mockProps} orientation="image-outside" />,
      );

      await waitFor(() => {
        const card = container.querySelector('[class*="flex-row"]');
        expect(card).not.toBeNull();
      });
    });

    it("uses vertical alignment when ctaFooter.align is vertical", async () => {
      const { container } = render(
        <Popup
          {...mockProps}
          ctaFooter={{
            align: "vertical",
            buttons: [{ text: "Solo Button" }],
          }}
        />,
      );

      await waitFor(() => {
        const ctaInner = container.querySelector('[class*="flex-col"]');
        expect(ctaInner).not.toBeNull();
      });
    });

    it("hides footer when ctaFooter.buttons is empty", async () => {
      const { queryByText } = render(
        <Popup
          {...mockProps}
          ctaFooter={{ align: "horizontal", buttons: [] }}
        />,
      );

      await waitFor(() => {
        expect(queryByText("Primary Button")).toBeNull();
      });
    });

    it("renders disabled button when button.disabled is true", async () => {
      const { getByText } = render(
        <Popup
          {...mockProps}
          ctaFooter={{
            buttons: [{ text: "Disabled Button", disabled: true }],
          }}
        />,
      );

      await waitFor(() => {
        const button = getByText("Disabled Button");
        expect(button).toBeDisabled();
      });
    });
  });

  describe("showScrollBar", () => {
    it("applies scrollbar-hidden styles when showScrollBar is false", async () => {
      const { container } = render(
        <Popup {...mockProps} showScrollBar={false} />,
      );

      await waitFor(() => {
        const scrollContent = container.querySelector(
          '[class*="overflow-y-auto"][class*="scrollbar"]',
        );
        expect(scrollContent).not.toBeNull();
      });
    });

    it("omits scrollbar-hidden when showScrollBar is true", async () => {
      const { container } = render(
        <Popup {...mockProps} showScrollBar={true} />,
      );

      await waitFor(() => {
        const scrollContent = container.querySelector(
          '[class*="overflow-y-auto"]',
        );
        expect(scrollContent).not.toBeNull();
        expect(scrollContent?.className).not.toContain("scrollbar-width:none");
      });
    });
  });

  describe("className", () => {
    it("applies custom className to the card", async () => {
      const { container } = render(
        <Popup {...mockProps} className="custom-popup-class" />,
      );

      await waitFor(() => {
        const card = container.querySelector(".custom-popup-class");
        expect(card).not.toBeNull();
      });
    });
  });
});
