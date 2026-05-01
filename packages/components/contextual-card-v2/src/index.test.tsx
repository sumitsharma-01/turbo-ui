import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ContextualCardV2 from "./index";

const defaultProps = {
  highlightText: "HIGHLIGHT TEXT",
  title: "Title - Heading 6",
  subText: "Sub text - Body 3",
  badges: ["Badge", "Badge", "Badge"],
  buttonText: "Button",
};

describe("ContextualCardV2", () => {
  it("renders highlight text, title, sub text, badges, and button", () => {
    render(<ContextualCardV2 {...defaultProps} />);

    expect(screen.getByText("HIGHLIGHT TEXT")).toBeInTheDocument();
    expect(screen.getByText("Title - Heading 6")).toBeInTheDocument();
    expect(screen.getByText("Sub text - Body 3")).toBeInTheDocument();
    expect(screen.getAllByText("Badge")).toHaveLength(3);
    expect(screen.getByRole("button", { name: "Button" })).toBeInTheDocument();
  });

  it("renders identifier tag when provided", () => {
    render(<ContextualCardV2 {...defaultProps} identifierTag="DL2CBF2212" />);
    expect(screen.getByText(/DL2CBF2212/)).toBeInTheDocument();
  });

  it("does not render identifier tag when not provided", () => {
    render(<ContextualCardV2 {...defaultProps} />);
    expect(screen.queryByText("DL2CBF2212")).not.toBeInTheDocument();
  });

  it("renders with empty badges", () => {
    render(<ContextualCardV2 {...defaultProps} badges={[]} />);
    expect(screen.queryByText("Badge")).not.toBeInTheDocument();
  });

  it("renders image when imageUrl is provided", () => {
    render(
      <ContextualCardV2
        {...defaultProps}
        imageUrl="https://example.com/image.jpg"
      />,
    );
    const img = document.querySelector(
      'img[src="https://example.com/image.jpg"]',
    );
    expect(img).toBeInTheDocument();
  });

  it("calls onCardClick when card is clicked", () => {
    const onCardClick = jest.fn();
    render(<ContextualCardV2 {...defaultProps} onCardClick={onCardClick} />);
    fireEvent.click(screen.getByText("HIGHLIGHT TEXT"));
    expect(onCardClick).toHaveBeenCalledTimes(1);
  });

  it("calls onCtaClick when button is clicked", () => {
    const onCtaClick = jest.fn();
    render(<ContextualCardV2 {...defaultProps} onCtaClick={onCtaClick} />);
    fireEvent.click(screen.getByRole("button", { name: "Button" }));
    expect(onCtaClick).toHaveBeenCalledTimes(1);
  });

  it("applies custom className", () => {
    render(<ContextualCardV2 {...defaultProps} className="custom-class" />);
    const card = screen.getByText("HIGHLIGHT TEXT").closest(".custom-class");
    expect(card).toBeInTheDocument();
  });

  it("uses ImageLoader when provided", () => {
    const ImageLoader = ({ src, alt }: { src: string; alt: string }) => (
      <div data-testid="image-loader" data-src={src} data-alt={alt} />
    );
    render(
      <ContextualCardV2
        {...defaultProps}
        imageUrl="https://example.com/image.jpg"
        ImageLoader={ImageLoader}
      />,
    );
    const loader = screen.getByTestId("image-loader");
    expect(loader).toHaveAttribute("data-src", "https://example.com/image.jpg");
    expect(loader).toHaveAttribute("data-alt", "Title - Heading 6");
  });

  it("renders button with default config when buttonConfig is not provided", () => {
    render(<ContextualCardV2 {...defaultProps} />);
    const button = screen.getByRole("button", { name: "Button" });
    expect(button).toBeInTheDocument();
  });

  it("renders button with custom buttonConfig variant", () => {
    render(
      <ContextualCardV2
        {...defaultProps}
        buttonConfig={{ variant: "primary" }}
      />,
    );
    const button = screen.getByRole("button", { name: "Button" });
    expect(button).toBeInTheDocument();
  });

  it("renders button with custom buttonConfig size", () => {
    render(
      <ContextualCardV2 {...defaultProps} buttonConfig={{ size: "medium" }} />,
    );
    const button = screen.getByRole("button", { name: "Button" });
    expect(button).toBeInTheDocument();
  });

  it("renders button with custom buttonConfig trailingIcon", () => {
    render(
      <ContextualCardV2
        {...defaultProps}
        buttonConfig={{ trailingIcon: "chevron-right-outline" }}
      />,
    );
    const button = screen.getByRole("button", { name: "Button" });
    expect(button).toBeInTheDocument();
  });

  it("renders button with full custom buttonConfig", () => {
    render(
      <ContextualCardV2
        {...defaultProps}
        buttonConfig={{
          variant: "tertiary",
          size: "xsmall",
          trailingIcon: "chevron-right-outline",
        }}
      />,
    );
    const button = screen.getByRole("button", { name: "Button" });
    expect(button).toBeInTheDocument();
  });

  it("renders showBorder false correctly", () => {
    render(<ContextualCardV2 {...defaultProps} showBorder={false} />);
    const card = screen.getByTestId("contextual-card-v2");
    expect(card).toBeInTheDocument();
  });

  it("renders isSingleCard false correctly", () => {
    render(<ContextualCardV2 {...defaultProps} isSingleCard={false} />);
    const card = screen.getByTestId("contextual-card-v2");
    expect(card).toBeInTheDocument();
  });
});
