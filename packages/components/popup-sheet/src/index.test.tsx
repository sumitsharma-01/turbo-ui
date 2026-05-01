import "@testing-library/jest-dom";
import { fireEvent, render, waitFor } from "@testing-library/react";
import React from "react";
import { createPortal } from "react-dom";
import PopupSheet from "./index";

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
  widgetHeader: { title: "Test Title", subTitle: "Test Subtitle" },
  configuration: {
    orientation: "Vertical" as const,
    size: "XL" as const,
  },
  media: {
    url: "https://example.com/popup-sheet.jpg",
    alt: "Popup sheet image",
  },
  iframeUrl: "https://example.com/embed",
  primaryCta: { text: "Primary Button" },
  secondaryCta: { text: "Secondary Button" },
  primaryCtaClick: jest.fn(),
  secondaryCtaClick: jest.fn(),
};

describe("PopupSheet", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockCreatePortal.mockImplementation((node) => node as React.ReactPortal);
  });

  it("renders nothing when isOpen is false", () => {
    const { container } = render(<PopupSheet {...mockProps} isOpen={false} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders correctly when isOpen is true", async () => {
    const { getByText } = render(<PopupSheet {...mockProps} />);

    await waitFor(() => {
      expect(getByText("Test Title")).toBeDefined();
      expect(getByText("Test Subtitle")).toBeDefined();
    });
  });

  it("renders image slot when showImage is true and media is provided", async () => {
    const { getByAltText } = render(<PopupSheet {...mockProps} />);

    await waitFor(() => {
      expect(getByAltText("Popup sheet image")).toBeDefined();
    });
  });

  it("hides image slot when showImage is false", async () => {
    const { queryByAltText } = render(
      <PopupSheet
        {...mockProps}
        configuration={{ ...mockProps.configuration, showImage: false }}
      />,
    );

    await waitFor(() => {
      expect(queryByAltText("Popup sheet image")).toBeNull();
    });
  });

  it("renders iframe when showContent is true and iframeUrl is provided", async () => {
    const { getByTitle } = render(<PopupSheet {...mockProps} />);

    await waitFor(() => {
      const iframe = getByTitle("Test Title") as HTMLIFrameElement;
      expect(iframe).toBeDefined();
      expect(iframe.src).toBe("https://example.com/embed");
    });
  });

  it("hides content slot when showContent is false", async () => {
    const { queryByTitle } = render(
      <PopupSheet
        {...mockProps}
        configuration={{ ...mockProps.configuration, showContent: false }}
      />,
    );

    await waitFor(() => {
      expect(queryByTitle("Test Title")).toBeNull();
    });
  });

  it("renders buttons correctly", async () => {
    const { getByText } = render(<PopupSheet {...mockProps} />);

    await waitFor(() => {
      expect(getByText("Primary Button")).toBeDefined();
      expect(getByText("Secondary Button")).toBeDefined();
    });
  });

  it("hides buttons when bottomCta is false", async () => {
    const { queryByText } = render(
      <PopupSheet
        {...mockProps}
        configuration={{ ...mockProps.configuration, bottomCta: false }}
      />,
    );

    await waitFor(() => {
      expect(queryByText("Primary Button")).toBeNull();
      expect(queryByText("Secondary Button")).toBeNull();
    });
  });

  it("calls onClose when close button is clicked", async () => {
    const { getByLabelText } = render(<PopupSheet {...mockProps} />);

    await waitFor(() => {
      const closeButton = getByLabelText("Close popup sheet");
      fireEvent.click(closeButton);
      expect(mockProps.onClose).toHaveBeenCalledTimes(1);
    });
  });

  it("calls onClose when backdrop is clicked", async () => {
    const { container } = render(<PopupSheet {...mockProps} />);

    await waitFor(() => {
      const backdrop = container.querySelector('[class*="bg-neutral-950"]');
      if (backdrop) {
        fireEvent.click(backdrop);
        expect(mockProps.onClose).toHaveBeenCalledTimes(1);
      }
    });
  });

  it("does not crash when backdrop is clicked and onClose is not provided", async () => {
    const { container } = render(
      <PopupSheet isOpen={true} widgetHeader={{ title: "Test" }} />,
    );

    await waitFor(() => {
      const backdrop = container.querySelector('[class*="bg-neutral-950"]');
      if (backdrop) {
        fireEvent.click(backdrop);
      }
    });
  });

  it("does not call onClose when clicking on content", async () => {
    const { getByText } = render(<PopupSheet {...mockProps} />);

    await waitFor(() => {
      fireEvent.click(getByText("Test Title"));
      expect(mockProps.onClose).not.toHaveBeenCalled();
    });
  });

  it("hides header when widgetHeader is undefined", async () => {
    const { queryByText } = render(
      <PopupSheet {...mockProps} widgetHeader={undefined} />,
    );

    await waitFor(() => {
      expect(queryByText("Test Title")).toBeNull();
      expect(queryByText("Test Subtitle")).toBeNull();
    });
  });

  it("renders with Horizontal orientation", async () => {
    const { container, getByText } = render(
      <PopupSheet
        {...mockProps}
        configuration={{
          ...mockProps.configuration,
          orientation: "Horizontal",
        }}
      />,
    );

    await waitFor(() => {
      expect(getByText("Test Title")).toBeDefined();
      const card = container.querySelector('[class*="w-4xl"]');
      expect(card).not.toBeNull();
    });
  });

  it("renders with Image outside orientation", async () => {
    const { container, getByText } = render(
      <PopupSheet
        {...mockProps}
        configuration={{
          ...mockProps.configuration,
          orientation: "Image outside",
        }}
      />,
    );

    await waitFor(() => {
      expect(getByText("Test Title")).toBeDefined();
      const card = container.querySelector('[class*="flex-row"]');
      expect(card).not.toBeNull();
    });
  });

  it("applies correct width for each size", async () => {
    const sizes = [
      { size: "S" as const, width: "w-96" },
      { size: "M" as const, width: "w-112" },
      { size: "L" as const, width: "w-2xl" },
      { size: "XL" as const, width: "w-4xl" },
    ];

    for (const { size, width } of sizes) {
      const { container, unmount } = render(
        <PopupSheet
          {...mockProps}
          configuration={{ ...mockProps.configuration, size }}
        />,
      );

      const card = container.querySelector(`[class*="${width}"]`);
      expect(card).not.toBeNull();

      unmount();
    }
  });

  it("handles animation states properly", async () => {
    const { container, rerender } = render(
      <PopupSheet {...mockProps} isOpen={false} />,
    );

    expect(container.firstChild).toBeNull();

    rerender(<PopupSheet {...mockProps} isOpen={true} />);

    await waitFor(() => {
      expect(container.firstChild).not.toBeNull();
    });

    rerender(<PopupSheet {...mockProps} isOpen={false} />);

    // Component should still be in DOM for exit animation
    expect(container.firstChild).not.toBeNull();

    const overlay = container.querySelector('[class*="fixed inset-0"]');
    if (overlay) {
      fireEvent.animationEnd(overlay);
    }

    await waitFor(
      () => {
        expect(container.firstChild).toBeNull();
      },
      { timeout: 100 },
    );
  });

  it("does not unmount when animationEnd fires while still open", async () => {
    const { container } = render(<PopupSheet {...mockProps} isOpen={true} />);

    await waitFor(() => {
      expect(container.firstChild).not.toBeNull();
    });

    const overlay = container.querySelector('[class*="fixed inset-0"]');
    if (overlay) {
      fireEvent.animationEnd(overlay);
    }

    expect(container.firstChild).not.toBeNull();
  });

  it("ignores animation end events from child elements", async () => {
    const { container, rerender } = render(
      <PopupSheet {...mockProps} isOpen={true} />,
    );

    rerender(<PopupSheet {...mockProps} isOpen={false} />);

    expect(container.firstChild).not.toBeNull();

    const childElement = container.querySelector("button");
    if (childElement) {
      fireEvent.animationEnd(childElement);
    }

    // Should still be in DOM since event was from child
    expect(container.firstChild).not.toBeNull();
  });

  it("calls primaryCtaClick when primary button is clicked", async () => {
    const { getByText } = render(<PopupSheet {...mockProps} />);

    await waitFor(() => {
      fireEvent.click(getByText("Primary Button"));
      expect(mockProps.primaryCtaClick).toHaveBeenCalledTimes(1);
    });
  });

  it("calls secondaryCtaClick when secondary button is clicked", async () => {
    const { getByText } = render(<PopupSheet {...mockProps} />);

    await waitFor(() => {
      fireEvent.click(getByText("Secondary Button"));
      expect(mockProps.secondaryCtaClick).toHaveBeenCalledTimes(1);
    });
  });

  it("renders with only primaryCta (no secondary)", async () => {
    const { getByText, queryByText } = render(
      <PopupSheet {...mockProps} secondaryCta={undefined} />,
    );

    await waitFor(() => {
      expect(getByText("Primary Button")).toBeDefined();
      expect(queryByText("Secondary Button")).toBeNull();
    });
  });

  it("renders without buttons when neither CTA is provided", async () => {
    const { queryByText } = render(
      <PopupSheet
        {...mockProps}
        primaryCta={undefined}
        secondaryCta={undefined}
      />,
    );

    await waitFor(() => {
      expect(queryByText("Primary Button")).toBeNull();
    });
  });

  it("renders when isOpen is undefined (default false)", () => {
    const { container } = render(
      <PopupSheet widgetHeader={{ title: "Test" }} />,
    );
    expect(container.firstChild).toBeNull();
  });

  it("uses default portal ID when not provided", () => {
    render(<PopupSheet {...mockProps} />);
    expect(document.getElementById("popup-sheet-portal")).toBeTruthy();

    document.getElementById("popup-sheet-portal")?.remove();
  });

  it("uses existing portal container when present", () => {
    const existingPortal = document.createElement("div");
    existingPortal.setAttribute("id", "existing-portal");
    document.body.appendChild(existingPortal);

    render(<PopupSheet {...mockProps} id="existing-portal" />);

    const portalElement = document.getElementById("existing-portal");
    expect(portalElement).toBe(existingPortal);
    expect(mockCreatePortal).toHaveBeenCalled();

    document.body.removeChild(existingPortal);
  });

  describe("Accessibility", () => {
    it("has proper ARIA labels on close button", async () => {
      const { getByLabelText } = render(<PopupSheet {...mockProps} />);

      await waitFor(() => {
        expect(getByLabelText("Close popup sheet")).toBeDefined();
      });
    });
  });

  describe("CTA Footer positioning", () => {
    it("uses absolute positioning for Vertical orientation", async () => {
      const { container } = render(
        <PopupSheet
          {...mockProps}
          configuration={{
            ...mockProps.configuration,
            orientation: "Vertical",
          }}
        />,
      );

      await waitFor(() => {
        const ctaFooter = container.querySelector(
          '[class*="absolute"][class*="bottom-0"]',
        );
        expect(ctaFooter).not.toBeNull();
      });
    });

    it("uses flow positioning for Image outside orientation", async () => {
      const { container } = render(
        <PopupSheet
          {...mockProps}
          configuration={{
            ...mockProps.configuration,
            orientation: "Image outside",
          }}
        />,
      );

      await waitFor(() => {
        // In Image outside mode, CTA is NOT absolute positioned
        const card = container.querySelector('[class*="flex-row"]');
        expect(card).not.toBeNull();
      });
    });
  });

  it("uses fallback alt text when media.alt is not provided", async () => {
    const { getByAltText } = render(
      <PopupSheet
        {...mockProps}
        media={{ url: "https://example.com/image.jpg" }}
      />,
    );

    await waitFor(() => {
      expect(getByAltText("Popup sheet media")).toBeDefined();
    });
  });

  it("sets loading='lazy' on image when media.lazy is true", async () => {
    const { getByAltText } = render(
      <PopupSheet {...mockProps} media={{ ...mockProps.media, lazy: true }} />,
    );

    await waitFor(() => {
      const img = getByAltText("Popup sheet image") as HTMLImageElement;
      expect(img.getAttribute("loading")).toBe("lazy");
    });
  });
});
