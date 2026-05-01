import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import SocialButton from "./index";
import { socialButtonVariants } from "./styles";

describe("SocialButton", () => {
  it("renders text correctly", () => {
    render(<SocialButton cta={{ text: "Test Content" }} />);
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("applies default variant styling", () => {
    render(<SocialButton cta={{ text: "Default" }} />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("bg-white-500", "text-slate-900");
  });

  it("applies primary variant styling", () => {
    render(<SocialButton cta={{ text: "Primary", variant: "primary" }} />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("bg-brand-blue-300", "text-white-500");
  });

  it("applies secondary variant styling", () => {
    render(<SocialButton cta={{ text: "Secondary", variant: "secondary" }} />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("bg-brand-blue-100", "text-slate-900");
  });

  it("applies size classes correctly", () => {
    render(<SocialButton cta={{ text: "Large", size: "large" }} />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("py-3.5", "px-4", "text-base");
  });

  it("applies small size classes correctly", () => {
    render(<SocialButton cta={{ text: "Small", size: "small" }} />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("h-8", "px-3", "text-xs");
  });

  it("applies disabled styling when disabled", () => {
    render(<SocialButton cta={{ text: "Disabled" }} disabled />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("cursor-not-allowed", "pointer-events-none");
    expect(button).toBeDisabled();
  });

  it("applies custom className", () => {
    render(<SocialButton cta={{ text: "Custom" }} className="custom-class" />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("custom-class");
  });

  it("handles click events", () => {
    const handleClick = jest.fn();
    render(<SocialButton cta={{ text: "Clickable" }} onClick={handleClick} />);
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders loading state", () => {
    render(
      <SocialButton
        cta={{ text: "Loading" }}
        isLoading
        loadingText="Please wait..."
      />,
    );
    expect(screen.getByText("Please wait...")).toBeInTheDocument();
    const button = screen.getByRole("button");
    expect(button).toHaveClass("cursor-wait", "pointer-events-none");
  });

  it("renders leading icon", () => {
    const { container } = render(
      <SocialButton cta={{ text: "With Icon", leadingIcon: "icon-url.png" }} />,
    );
    const icon = container.querySelector('img[src="icon-url.png"]');
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveAttribute("src", "icon-url.png");
  });

  it("renders trailing icon", () => {
    const { container } = render(
      <SocialButton
        cta={{ text: "With Icon", trailingIcon: "icon-url.png" }}
      />,
    );
    const icon = container.querySelector('img[src="icon-url.png"]');
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveAttribute("src", "icon-url.png");
  });

  it("does not render without text or icons", () => {
    const { container } = render(<SocialButton cta={{ text: "" }} />);
    expect(container.firstChild).toBeNull();
  });
});

describe("socialButtonVariants", () => {
  it("generates correct classes for different variants", () => {
    expect(socialButtonVariants({ variant: "primary" })).toContain(
      "bg-brand-blue-300",
    );
    expect(socialButtonVariants({ variant: "secondary" })).toContain(
      "bg-brand-blue-100",
    );
    expect(socialButtonVariants({ variant: "default" })).toContain(
      "bg-white-500",
    );
  });

  it("generates correct classes for different sizes", () => {
    expect(socialButtonVariants({ size: "small" })).toContain("px-3");
    expect(socialButtonVariants({ size: "medium" })).toContain("px-3.5");
    expect(socialButtonVariants({ size: "large" })).toContain("px-4");
    expect(socialButtonVariants({ size: "xsmall" })).toContain("px-3");
  });

  it("generates correct classes for disabled state", () => {
    expect(socialButtonVariants({ disabled: true })).toContain(
      "cursor-not-allowed",
    );
    expect(socialButtonVariants({ disabled: false })).not.toContain(
      "cursor-not-allowed",
    );
  });

  it("generates correct classes for loading state", () => {
    expect(socialButtonVariants({ loading: true })).toContain("cursor-wait");
    expect(socialButtonVariants({ loading: false })).not.toContain(
      "cursor-wait",
    );
  });
});
