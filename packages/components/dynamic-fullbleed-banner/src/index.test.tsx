import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import DynamicFullbleedBanner from ".";

describe("DynamicFullbleedBanner", () => {
  it("renders title correctly", () => {
    render(<DynamicFullbleedBanner title="Test Title" />);
    expect(
      screen.getByTestId("dynamic-fullbleed-banner-title"),
    ).toHaveTextContent("Test Title");
  });

  it("renders subtitle when provided", () => {
    render(
      <DynamicFullbleedBanner title="Test Title" subTitle="Test Subtitle" />,
    );
    expect(
      screen.getByTestId("dynamic-fullbleed-banner-subtitle"),
    ).toHaveTextContent("Test Subtitle");
  });

  it("does not render subtitle when not provided", () => {
    render(<DynamicFullbleedBanner title="Test Title" />);
    expect(
      screen.queryByTestId("dynamic-fullbleed-banner-subtitle"),
    ).not.toBeInTheDocument();
  });

  it("does not render title when not provided", () => {
    render(<DynamicFullbleedBanner />);
    expect(
      screen.queryByTestId("dynamic-fullbleed-banner-title"),
    ).not.toBeInTheDocument();
  });

  it("renders subtitle with icon when subTitleIcon is provided", () => {
    render(
      <DynamicFullbleedBanner
        title="Test Title"
        subTitle="Test Subtitle"
        subTitleIcon="location-outline"
      />,
    );

    const subtitleElement = screen.getByTestId(
      "dynamic-fullbleed-banner-subtitle",
    );
    expect(subtitleElement).toHaveTextContent("Test Subtitle");

    const iconElement = screen.getByTestId(
      "dynamic-fullbleed-banner-subtitle-icon",
    );
    expect(iconElement).toBeInTheDocument();
    expect(iconElement).toHaveClass("location-outline");
  });

  it("renders subtitle without icon when subTitleIcon is not provided", () => {
    render(
      <DynamicFullbleedBanner title="Test Title" subTitle="Test Subtitle" />,
    );

    const subtitleElement = screen.getByTestId(
      "dynamic-fullbleed-banner-subtitle",
    );
    expect(subtitleElement).toHaveTextContent("Test Subtitle");

    expect(
      screen.queryByTestId("dynamic-fullbleed-banner-subtitle-icon"),
    ).not.toBeInTheDocument();
  });

  it("does not render subtitle icon when subtitle is not provided", () => {
    render(
      <DynamicFullbleedBanner
        title="Test Title"
        subTitleIcon="location-outline"
      />,
    );

    expect(
      screen.queryByTestId("dynamic-fullbleed-banner-subtitle"),
    ).not.toBeInTheDocument();

    expect(
      screen.queryByTestId("dynamic-fullbleed-banner-subtitle-icon"),
    ).not.toBeInTheDocument();
  });

  it("applies background image when provided", () => {
    const { container } = render(
      <DynamicFullbleedBanner
        title="Test Title"
        bgMedia={{
          url: "https://example.com/image.jpg",
          alt: "Test image",
        }}
      />,
    );

    const element = container.firstChild as HTMLElement;
    expect(element.style.backgroundImage).toBe(
      'url("https://example.com/image.jpg")',
    );
  });

  it("renders media image when provided", () => {
    render(
      <DynamicFullbleedBanner
        title="Test Title"
        media={{ url: "https://example.com/media.jpg", alt: "Media image" }}
      />,
    );

    const mediaImage = screen.getByTestId("dynamic-fullbleed-banner-media");
    expect(mediaImage).toBeInTheDocument();
    expect(mediaImage).toHaveAttribute("src", "https://example.com/media.jpg");
    expect(mediaImage).toHaveAttribute("alt", "Media image");
  });

  it("renders CTA button when provided", () => {
    render(
      <DynamicFullbleedBanner
        title="Test Title"
        cta={{ text: "Click me", variant: "black" }}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Click me" }),
    ).toBeInTheDocument();
  });

  it("calls onCtaClick when CTA button is clicked", () => {
    const mockOnCtaClick = jest.fn();
    const cta = { text: "Click me", variant: "black" as const };
    render(
      <DynamicFullbleedBanner
        title="Test Title"
        cta={cta}
        onCtaClick={mockOnCtaClick}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Click me" }));
    expect(mockOnCtaClick).toHaveBeenCalledWith(expect.any(Object), cta);
  });

  it("renders with left icon in CTA", () => {
    render(
      <DynamicFullbleedBanner
        title="Test Title"
        cta={{
          text: "Click me",
          variant: "black",
          leftIcon: "arrow-left",
        }}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Click me" }),
    ).toBeInTheDocument();
  });

  it("renders with right icon in CTA", () => {
    render(
      <DynamicFullbleedBanner
        title="Test Title"
        cta={{
          text: "Click me",
          variant: "black",
          rightIcon: "arrow-right",
        }}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Click me" }),
    ).toBeInTheDocument();
  });

  it("uses default variant when not specified in CTA", () => {
    render(
      <DynamicFullbleedBanner title="Test Title" cta={{ text: "Click me" }} />,
    );

    expect(
      screen.getByRole("button", { name: "Click me" }),
    ).toBeInTheDocument();
  });

  it("renders container with correct test id", () => {
    render(<DynamicFullbleedBanner title="Test Title" />);
    expect(
      screen.getByTestId("dynamic-fullbleed-banner-container"),
    ).toBeInTheDocument();
  });

  it("sets lazy loading on media image when specified", () => {
    render(
      <DynamicFullbleedBanner
        title="Test Title"
        media={{
          url: "https://example.com/media.jpg",
          alt: "Media image",
          lazy: true,
        }}
      />,
    );

    const mediaImage = screen.getByTestId("dynamic-fullbleed-banner-media");
    expect(mediaImage).toHaveAttribute("loading", "lazy");
  });

  it("sets eager loading on media image when lazy is false", () => {
    render(
      <DynamicFullbleedBanner
        title="Test Title"
        media={{
          url: "https://example.com/media.jpg",
          alt: "Media image",
          lazy: false,
        }}
      />,
    );

    const mediaImage = screen.getByTestId("dynamic-fullbleed-banner-media");
    expect(mediaImage).toHaveAttribute("loading", "eager");
  });
});
