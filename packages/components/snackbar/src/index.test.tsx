import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import Snackbar from "./index";

describe("Snackbar", () => {
  const DESCRIPTION = "Price dropped on 3 cars you checked out";
  const TITLE = { text: "Orbit", color: "rgba(163, 154, 255, 1)" };

  test("renders default (CTA) variant with defaults and accessibility attrs", () => {
    render(<Snackbar title={TITLE} description={DESCRIPTION} />);
    // container role + aria-live
    const container = screen.getByRole("status");
    expect(container).toHaveAttribute("aria-live", "polite");

    // provided title
    expect(screen.getByText(TITLE.text)).toBeInTheDocument();

    // message
    expect(screen.getByText(DESCRIPTION)).toBeInTheDocument();

    // CTA button default text
    const ctaBtn = screen.getByRole("button", { name: "View" });
    expect(ctaBtn).toBeInTheDocument();

    // Close button (by aria-label)
    expect(screen.getByRole("button", { name: /close/i })).toBeInTheDocument();

    // No accessible <img> when carImage not provided (fallback block instead)
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  test("calls onAction when CTA button is clicked", () => {
    const onAction = jest.fn();
    render(
      <Snackbar
        title={TITLE}
        description={DESCRIPTION}
        onAction={onAction}
        cta={{ text: "Open" }}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Open" }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  test("calls onClose when Close button is clicked (CTA variant)", () => {
    const onClose = jest.fn();
    render(
      <Snackbar title={TITLE} description={DESCRIPTION} onClose={onClose} />,
    );
    fireEvent.click(screen.getByRole("button", { name: /close/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test("renders image when carImage provided with alt text", () => {
    render(
      <Snackbar
        title={TITLE}
        description={DESCRIPTION}
        carImage="https://example.com/thumb.jpg"
        imageAlt="Car thumbnail"
      />,
    );
    const img = screen.getByRole("img", { name: "Car thumbnail" });
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "https://example.com/thumb.jpg");
    expect(img).toHaveAttribute("alt", "Car thumbnail");
  });

  test("renders image with empty alt when imageAlt not provided", () => {
    const { container } = render(
      <Snackbar
        title={TITLE}
        description={DESCRIPTION}
        carImage="https://example.com/thumb.jpg"
      />,
    );
    const img = container.querySelector("img");
    expect(img).not.toBeNull();
    expect(img?.getAttribute("src")).toBe("https://example.com/thumb.jpg");
    expect(img?.getAttribute("alt")).toBe("");
  });

  test("renders fallback rail block when imageSrc is falsy", () => {
    render(<Snackbar title={TITLE} description={DESCRIPTION} carImage="" />);
    // No accessible <img>
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  test("respects custom title and actionText (CTA variant)", () => {
    render(
      <Snackbar
        title={{ text: "INFO", color: "#ffffff" }}
        description="Your preferences have been saved successfully"
        cta={{ text: "Okay" }}
      />,
    );
    expect(screen.getByText("INFO")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Okay" })).toBeInTheDocument();
  });

  test("renders with custom linear gradient background", () => {
    const customGradient: [string, string] = ["#FF5733", "#33C3FF"];
    const { container } = render(
      <Snackbar
        title={TITLE}
        description={DESCRIPTION}
        linearGradient={customGradient}
      />,
    );

    const gradientElement = container.querySelector(
      ".pointer-events-none.absolute.bottom-0",
    );
    expect(gradientElement).toBeTruthy();
    expect(gradientElement).toHaveAttribute("aria-hidden");

    // Check the style attribute directly
    const styleAttr =
      (gradientElement as HTMLElement)?.getAttribute("style") || "";
    expect(styleAttr).toContain("#FF5733");
    expect(styleAttr).toContain("#33C3FF");
    expect(styleAttr).toContain("linear-gradient");
    expect(styleAttr).toContain("25.96%");
  });

  test("renders with default linear gradient when not provided", () => {
    const { container } = render(
      <Snackbar title={TITLE} description={DESCRIPTION} />,
    );

    const gradientElement = container.querySelector(
      ".pointer-events-none.absolute.bottom-0",
    );
    expect(gradientElement).toBeTruthy();
    expect(gradientElement).toHaveAttribute("aria-hidden");

    // Check the style attribute directly
    const styleAttr =
      (gradientElement as HTMLElement)?.getAttribute("style") || "";
    expect(styleAttr).toContain("linear-gradient");
    expect(styleAttr).toContain("25.96%");
    expect(styleAttr).toContain("100%");
  });

  test("renders snackbar rail with proper test id", () => {
    render(<Snackbar title={TITLE} description={DESCRIPTION} />);
    const railElement = screen.getByTestId("snackbar-rail");
    expect(railElement).toBeInTheDocument();
    expect(railElement).toHaveClass(
      "grid",
      "h-800",
      "w-600",
      "shrink-0",
      "place-items-center",
      "rounded-s-160",
      "bg-white",
    );
  });

  test("renders with proper bottom accent rail styling", () => {
    const { container } = render(
      <Snackbar title={TITLE} description={DESCRIPTION} />,
    );

    const gradientElement = container.querySelector(
      ".pointer-events-none.left-600.h-80.absolute.bottom-0",
    );
    expect(gradientElement).toBeTruthy();
    expect(gradientElement).toHaveAttribute("aria-hidden", "true");
  });
});
