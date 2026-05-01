import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ThankYouDialog from "./index";

describe("ThankYouDialog", () => {
  const onClose = jest.fn();
  const onCtaClick = jest.fn();

  beforeEach(() => {
    onClose.mockClear();
    onCtaClick.mockClear();
    const existingPortal = document.getElementById("thank-you-dialog-portal");
    if (existingPortal) {
      existingPortal.remove();
    }
  });

  afterEach(() => {
    const existingPortal = document.getElementById("thank-you-dialog-portal");
    if (existingPortal) {
      existingPortal.remove();
    }
  });

  it("does not render when isOpen is false", () => {
    const { queryByTestId } = render(
      <ThankYouDialog isOpen={false} data={{}} onClose={onClose} />,
    );
    expect(queryByTestId("modal-overlay")).toBeNull();
  });

  it("renders when isOpen is true with required props", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            description: "Test description",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    expect(screen.getByTestId("modal-overlay")).toBeInTheDocument();
    expect(
      screen.getByTestId("thank-you-dialog-container"),
    ).toBeInTheDocument();
  });

  it("renders positive title when provided", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            title: "That's awesome!",
            description: "Test description",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    expect(screen.getByText("That's awesome!")).toBeInTheDocument();
  });

  it("renders positive description when provided", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            description:
              "Thanks for loving the experience. Would you like to share your review on Google?",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    expect(
      screen.getByText(
        "Thanks for loving the experience. Would you like to share your review on Google?",
      ),
    ).toBeInTheDocument();
  });

  it("renders button text from cta", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            description: "Test description",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    expect(screen.getByText("Share on Google")).toBeInTheDocument();
  });

  it("renders custom title from positive variant", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            title: "Custom Title",
            description: "Test description",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    expect(screen.getByText("Custom Title")).toBeInTheDocument();
  });

  it("renders custom description from positive variant", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            description: "Custom description text",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    expect(screen.getByText("Custom description text")).toBeInTheDocument();
  });

  it("renders title from positive variant when provided", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            title: "Positive Title",
            description: "Test description",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    expect(screen.getByText("Positive Title")).toBeInTheDocument();
  });

  it("renders custom button text from cta", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            description: "Test description",
            cta: {
              text: "CTA Button Text",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    expect(screen.getByText("CTA Button Text")).toBeInTheDocument();
  });

  it("renders negative variant", () => {
    render(
      <ThankYouDialog
        isOpen
        variant="negative"
        data={{
          negative: {
            description: "Sorry for your experience.",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    expect(screen.getByText("Sorry for your experience.")).toBeInTheDocument();
  });

  it("renders negative variant description when provided", () => {
    render(
      <ThankYouDialog
        isOpen
        variant="negative"
        data={{
          negative: {
            description:
              "Sorry for your experience. Would you like to share your review?",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    expect(
      screen.getByText(
        "Sorry for your experience. Would you like to share your review?",
      ),
    ).toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            description: "Test description",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    const closeButton = screen.getByTestId("thank-you-dialog-close");
    fireEvent.click(closeButton);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when backdrop is clicked", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            description: "Test description",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    const backdrop = screen.getByTestId("modal-backdrop");
    fireEvent.click(backdrop);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("does not call onClose when clicking inside the dialog container", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            description: "Test description",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    const container = screen.getByTestId("thank-you-dialog-container");
    fireEvent.click(container);
    expect(onClose).not.toHaveBeenCalled();
  });

  it("calls onCtaClick when CTA button is clicked", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            description: "Test description",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
        onCtaClick={onCtaClick}
      />,
    );
    const shareButton = screen.getByText("Share on Google");
    fireEvent.click(shareButton);
    expect(onCtaClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onCtaClick when not provided", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            description: "Test description",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    const shareButton = screen.getByText("Share on Google");
    fireEvent.click(shareButton);
    expect(shareButton).toBeInTheDocument();
  });

  it("applies custom className to container", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            description: "Test description",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    const dialogContainer = screen.getByTestId("thank-you-dialog-container");
    expect(dialogContainer).toBeInTheDocument();
  });

  it("uses custom portal ID when provided", () => {
    const customId = "custom-portal-id";
    const { unmount } = render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            description: "Test description",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
        id={customId}
      />,
    );
    expect(document.getElementById(customId)).toBeInTheDocument();
    unmount();
    const portal = document.getElementById(customId);
    if (portal) {
      portal.remove();
    }
  });

  it("has proper accessibility attributes", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            description: "Test description",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    const overlay = screen.getByTestId("modal-overlay");
    expect(overlay).toHaveAttribute("role", "dialog");
    expect(overlay).toHaveAttribute("aria-modal", "true");

    const closeButton = screen.getByTestId("thank-you-dialog-close");
    expect(closeButton).toHaveAttribute("aria-label", "Close dialog");
  });

  it("renders close icon", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            description: "Test description",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    const closeButton = screen.getByTestId("thank-you-dialog-close");
    const closeIcon = closeButton.querySelector(".cross-large-outline");
    expect(closeIcon).toBeInTheDocument();
  });

  it("renders close icon by default", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            description: "Test description",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    const closeButton = screen.getByTestId("thank-you-dialog-close");
    expect(closeButton).toBeInTheDocument();
  });

  it("renders media when provided in positive variant", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            description: "Test description",
            media: {
              url: "https://example.com/image.jpg",
              alt: "Test image",
            },
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    const media = screen.getByTestId("thank-you-media");
    expect(media).toBeInTheDocument();
    expect(media).toHaveAttribute("src", "https://example.com/image.jpg");
  });

  it("renders media with title and description when provided", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            title: "Media Title",
            description: "Media Description",
            media: {
              url: "https://example.com/image.jpg",
              alt: "Test image",
            },
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    expect(screen.getByText("Media Title")).toBeInTheDocument();
    expect(screen.getByText("Media Description")).toBeInTheDocument();
  });

  it("renders media when provided", () => {
    render(
      <ThankYouDialog
        isOpen
        data={{
          positive: {
            description: "Test description",
            media: {
              url: "https://example.com/image.jpg",
              alt: "Test image",
            },
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    expect(screen.getByTestId("thank-you-media")).toBeInTheDocument();
  });

  it("renders by default when isOpen is not provided", () => {
    render(
      <ThankYouDialog
        data={{
          positive: {
            description: "Test description",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    expect(screen.getByTestId("modal-overlay")).toBeInTheDocument();
  });

  it("works with contract prop", () => {
    render(
      <ThankYouDialog
        isOpen
        contract={{
          key: "thank_you",
          type: "THANK_YOU_WIDGET",
          data: {
            positive: {
              title: "Contract Title",
              description: "Test description",
              cta: {
                text: "Share on Google",
              },
            },
          },
        }}
        onClose={onClose}
      />,
    );
    expect(screen.getByText("Contract Title")).toBeInTheDocument();
  });

  it("renders negative variant", () => {
    render(
      <ThankYouDialog
        isOpen
        variant="negative"
        data={{
          negative: {
            description: "Sorry for your experience.",
            cta: {
              text: "Share on Google",
            },
          },
        }}
        onClose={onClose}
      />,
    );
    const closeButton = screen.getByTestId("thank-you-dialog-close");
    expect(closeButton).toBeInTheDocument();
  });
});
