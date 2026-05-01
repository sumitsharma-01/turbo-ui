import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Badge from "./index";

describe("Badge", () => {
  it("renders text correctly", () => {
    render(<Badge text="Test Content" />);
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("applies default variant styling (information/subtle)", () => {
    render(<Badge text="Default" />);
    const element = screen.getByText("Default").parentElement;
    expect(element).toHaveClass(
      "bg-lego-color-surface-brand-tertairy-rest",
      "text-lego-color-text-brand-primary-rest",
    );
  });

  it("applies neutral variant styling", () => {
    render(<Badge variant="neutral" text="Neutral" />);
    const element = screen.getByText("Neutral").parentElement;
    expect(element).toHaveClass("bg-slate-50", "text-slate-500");
  });

  it("applies success variant styling", () => {
    render(<Badge variant="success" text="Success" />);
    const element = screen.getByText("Success").parentElement;
    expect(element).toHaveClass("bg-mint-green-50", "text-mint-green-900");
  });

  it("applies error variant styling", () => {
    render(<Badge variant="error" text="Error" />);
    const element = screen.getByText("Error").parentElement;
    expect(element).toHaveClass("bg-red-50", "text-red-700");
  });

  it("applies 2xs size classes correctly", () => {
    render(<Badge size="2xs" text="2XS" />);
    const element = screen.getByText("2XS").parentElement;
    expect(element).toHaveClass("h-190", "px-40");
  });

  it("applies xs size classes correctly", () => {
    render(<Badge size="xs" text="XS" />);
    const element = screen.getByText("XS").parentElement;
    expect(element).toHaveClass("h-240", "px-60");
  });

  it("applies md size classes correctly", () => {
    render(<Badge size="md" text="MD" />);
    const element = screen.getByText("MD").parentElement;
    expect(element).toHaveClass("h-360", "px-120");
  });

  it("applies curve radius correctly", () => {
    render(<Badge borderRadius="curve" text="Curve Radius" />);
    const element = screen.getByText("Curve Radius").parentElement;
    expect(element).toHaveClass("rounded-lego-badge-sm");
  });

  it("applies full radius correctly", () => {
    render(<Badge borderRadius="full" text="Full" />);
    const element = screen.getByText("Full").parentElement;
    expect(element).toHaveClass("rounded-lego-badge-full");
  });

  it("applies solid styling correctly", () => {
    render(<Badge appearance="solid" variant="information" text="Solid" />);
    const element = screen.getByText("Solid").parentElement;
    expect(element).toHaveClass(
      "bg-lego-color-surface-brand-primary-rest",
      "text-white-500",
    );
  });

  it("solid appearance does not show border", () => {
    render(
      <Badge appearance="solid" variant="information" text="Solid No Border" />,
    );
    const element = screen.getByText("Solid No Border").parentElement;
    expect(element).toHaveClass(
      "bg-lego-color-surface-brand-primary-rest",
      "text-white-500",
    );
    expect(element).not.toHaveClass("border");
  });

  it("applies border when stroke appearance is used", () => {
    render(<Badge appearance="stroke" variant="information" text="Stroked" />);
    const element = screen.getByText("Stroked").parentElement;
    expect(element).toHaveClass(
      "border",
      "border-lego-color-border-brand-primary-focus",
    );
  });

  // className prop removed

  it("renders with leading icon correctly", () => {
    const leadingIcon = <span data-testid="leading-icon">🎉</span>;
    render(<Badge text="With Icon" leadingIcon={leadingIcon} />);
    expect(screen.getByText("With Icon")).toBeInTheDocument();
    expect(screen.getByTestId("leading-icon")).toBeInTheDocument();
  });

  it("renders with trailing icon correctly", () => {
    const trailingIcon = <span data-testid="trailing-icon">✨</span>;
    render(<Badge text="With Icon" trailingIcon={trailingIcon} />);
    expect(screen.getByText("With Icon")).toBeInTheDocument();
    expect(screen.getByTestId("trailing-icon")).toBeInTheDocument();
  });

  it("renders with both icons correctly", () => {
    const leadingIcon = <span data-testid="leading-icon">🎉</span>;
    const trailingIcon = <span data-testid="trailing-icon">✨</span>;
    render(
      <Badge
        text="With Icons"
        leadingIcon={leadingIcon}
        trailingIcon={trailingIcon}
      />,
    );
    expect(screen.getByText("With Icons")).toBeInTheDocument();
    expect(screen.getByTestId("leading-icon")).toBeInTheDocument();
    expect(screen.getByTestId("trailing-icon")).toBeInTheDocument();
  });

  it("renders with multiple complex props correctly", () => {
    render(
      <Badge
        appearance="solid"
        variant="success"
        size="md"
        borderRadius="full"
        text="Complex Badge"
      />,
    );
    const element = screen.getByText("Complex Badge").parentElement;
    expect(element).toHaveClass(
      "bg-green-600",
      "text-white-500",
      "h-360",
      "rounded-lego-badge-full",
    );
  });

  it("handles all tone types", () => {
    const variants = [
      "neutral",
      "information",
      "feature",
      "success",
      "warning",
      "error",
      "sky-surge",
      "drive-pink",
    ] as const;

    variants.forEach((variant) => {
      const { unmount } = render(<Badge variant={variant} text={variant} />);
      expect(screen.getByText(variant)).toBeInTheDocument();
      unmount();
    });
  });

  it("handles all size types", () => {
    const sizes = ["2xs", "xs", "md"] as const;

    sizes.forEach((size) => {
      const { unmount } = render(<Badge size={size} text={size} />);
      expect(screen.getByText(size)).toBeInTheDocument();
      unmount();
    });
  });

  it("applies correct font size based on size prop", () => {
    // Test 2xs size
    render(<Badge size="2xs" text="2XS Text" />);
    const text2xs = screen.getByText("2XS Text");
    expect(text2xs).toHaveClass("text-fs-110");

    // Test xs size
    render(<Badge size="xs" text="XS Text" />);
    const textXs = screen.getByText("XS Text");
    expect(textXs).toHaveClass("text-fs-130");

    // Test md size
    render(<Badge size="md" text="MD Text" />);
    const textMd = screen.getByText("MD Text");
    expect(textMd).toHaveClass("text-fs-130");
  });
});
