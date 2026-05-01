import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import CarStateCard from "./index";
import type { MediaProps } from "./types";
import type { CTAProps } from "./types";
describe("CarStateCard", () => {
  it("renders titles and image with custom ImageLoader", () => {
    const CustomImage = (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
      <img data-custom="1" {...props} />
    );
    render(
      <CarStateCard
        primaryTitle={{ text: "Vehicle Status" }}
        subTitle={{ text: "Ready for test drive" }}
        media={{ url: "https://example.com/image.jpg", type: "image" }}
        ImageLoader={CustomImage}
      />,
    );
    expect(screen.getByText("Vehicle Status")).toBeInTheDocument();
    expect(screen.getByText("Ready for test drive")).toBeInTheDocument();
    const image = screen.getByTestId("card-media-image");
    expect(image).toHaveAttribute("data-custom", "1");
  });

  it("renders a video element when media.type is video", () => {
    const { container } = render(
      <CarStateCard
        media={{ url: "https://example.com/video.mp4", type: "video" }}
      />,
    );
    const video = container.querySelector("video");
    expect(video).toBeInTheDocument();
  });

  it("falls back to default alt when media.alt is missing", () => {
    render(
      <CarStateCard
        media={{ url: "https://example.com/image.jpg", type: "image" }}
      />,
    );
    const img = screen.getByTestId("card-media-image");
    expect(img).toHaveAttribute("alt", "Image");
  });

  it("does not render media when media.url is missing", () => {
    const { queryByTestId } = render(
      <CarStateCard media={{ type: "image" } as MediaProps} />,
    );
    expect(queryByTestId("card-media-image")).not.toBeInTheDocument();
  });

  it("renders corner badge when provided", () => {
    render(
      <CarStateCard cornerBadge={{ url: "https://example.com/badge.png" }} />,
    );
    expect(screen.getByAltText("badge")).toBeInTheDocument();
  });

  it("renders CTA buttons when footer.cta is provided", () => {
    render(
      <CarStateCard
        footer={{
          cta: [
            { text: "Book now", variant: "primary" },
            { text: "Details", variant: "secondary" },
          ],
        }}
      />,
    );
    expect(screen.getByText("Book now")).toBeInTheDocument();
    expect(screen.getByText("Details")).toBeInTheDocument();
  });

  it("does not render CTA wrapper when footer is undefined", () => {
    render(<CarStateCard />);
    expect(screen.queryByText("Book now")).not.toBeInTheDocument();
    expect(screen.queryByText("Details")).not.toBeInTheDocument();
  });

  it("does not render CTA wrapper when footer.cta is empty", () => {
    render(<CarStateCard footer={{ cta: [] }} />);
    expect(screen.queryByText("Book now")).not.toBeInTheDocument();
    expect(screen.queryByText("Details")).not.toBeInTheDocument();
  });

  it("invokes onCTAClick with event and item when a CTA is clicked", () => {
    const handleClick = jest.fn();
    const ctaItems = [
      { text: "Book now", variant: "primary" },
      { text: "Details", variant: "secondary" },
    ];
    render(
      <CarStateCard
        footer={{ cta: ctaItems as CTAProps[] }}
        onCTAClick={handleClick}
      />,
    );
    fireEvent.click(screen.getByText("Book now"));
    expect(handleClick).toHaveBeenCalledTimes(1);
    const [evt, item] = handleClick.mock.calls[0];
    expect(evt).toBeDefined();
    expect(item).toEqual(ctaItems[0]);
  });

  it("disables CTA button when footer.cta item has disabled=true", () => {
    render(
      <CarStateCard
        footer={{
          cta: [
            { text: "Disabled CTA", variant: "primary", disabled: true },
            { text: "Enabled CTA", variant: "secondary", disabled: false },
          ],
        }}
      />,
    );
    const disabledButton = screen.getByRole("button", { name: "Disabled CTA" });
    const enabledButton = screen.getByRole("button", { name: "Enabled CTA" });
    expect(disabledButton).toBeDisabled();
    expect(enabledButton).not.toBeDisabled();
  });

  it("handles CTA click safely when onCTAClick is not provided (default noop)", () => {
    const ctaItems = [{ text: "Book now", variant: "primary" }];
    render(<CarStateCard footer={{ cta: ctaItems as CTAProps[] }} />);
    expect(() => {
      fireEvent.click(screen.getByText("Book now"));
    }).not.toThrow();
  });

  it("applies ellipsis classes on title and subtitle", () => {
    render(
      <CarStateCard
        primaryTitle={{ text: "Ellipsis Title" }}
        subTitle={{ text: "Ellipsis Subtitle" }}
      />,
    );
    const title = screen.getByText("Ellipsis Title");
    const subtitle = screen.getByText("Ellipsis Subtitle");
    expect(title).toHaveClass("text-ellipsis", "overflow-hidden");
    expect(subtitle).toHaveClass("text-ellipsis", "overflow-hidden");
  });

  it("always renders the separator", () => {
    const { container } = render(<CarStateCard />);
    // Separator now uses a dashed-top pseudo-element via commonBorderStyles
    // Detect by its size classes applied on the separator container
    const divider = container.querySelector(
      'div[class*="w-full"][class*="h-0.5"]',
    );
    expect(divider).toBeInTheDocument();
  });

  it("renders secondaryTitle when provided", () => {
    render(<CarStateCard secondaryTitle={{ text: "Inspection Complete" }} />);
    expect(screen.getByText("Inspection Complete")).toBeInTheDocument();
  });

  it("applies default borderColor when not provided", () => {
    const { container } = render(<CarStateCard />);
    const outer = container.firstElementChild as HTMLElement;
    expect(outer).toHaveStyle({ borderColor: "var(--color-slate-200)" });
  });

  it("applies custom borderColor when provided", () => {
    const { container } = render(<CarStateCard borderColor="#ff0000" />);
    const outer = container.firstElementChild as HTMLElement;
    expect(outer).toHaveStyle({ borderColor: "#ff0000" });
  });
});
