import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import CarStateCardV2 from "./index";
import type { MediaProps } from "./types";
import type { CTAProps } from "./types";
describe("CarStateCardV2", () => {
  it("renders titles and image with custom ImageLoader", () => {
    const CustomImage = (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
      <img data-custom="1" {...props} />
    );
    render(
      <CarStateCardV2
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
      <CarStateCardV2
        media={{ url: "https://example.com/video.mp4", type: "video" }}
      />,
    );
    const video = container.querySelector("video");
    expect(video).toBeInTheDocument();
  });

  it("falls back to default alt when media.alt is missing", () => {
    render(
      <CarStateCardV2
        media={{ url: "https://example.com/image.jpg", type: "image" }}
      />,
    );
    const img = screen.getByTestId("card-media-image");
    expect(img).toHaveAttribute("alt", "Image");
  });

  it("does not render media when media.url is missing", () => {
    const { queryByTestId } = render(
      <CarStateCardV2 media={{ type: "image" } as MediaProps} />,
    );
    expect(queryByTestId("card-media-image")).not.toBeInTheDocument();
  });

  it("renders corner badge when provided", () => {
    render(
      <CarStateCardV2 cornerBadge={{ url: "https://example.com/badge.png" }} />,
    );
    expect(screen.getByAltText("badge")).toBeInTheDocument();
  });

  it("renders CTA buttons when footer.cta is provided", () => {
    render(
      <CarStateCardV2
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
    render(<CarStateCardV2 />);
    expect(screen.queryByText("Book now")).not.toBeInTheDocument();
    expect(screen.queryByText("Details")).not.toBeInTheDocument();
  });

  it("does not render CTA wrapper when footer.cta is empty", () => {
    render(<CarStateCardV2 footer={{ cta: [] }} />);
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
      <CarStateCardV2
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
      <CarStateCardV2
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
    render(<CarStateCardV2 footer={{ cta: ctaItems as CTAProps[] }} />);
    expect(() => {
      fireEvent.click(screen.getByText("Book now"));
    }).not.toThrow();
  });

  it("applies ellipsis classes on title and subtitle", () => {
    render(
      <CarStateCardV2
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
    const { container } = render(<CarStateCardV2 />);
    // Separator now uses a dashed-top pseudo-element via commonBorderStyles
    // Detect by its size classes applied on the separator container
    const divider = container.querySelector(
      'div[class*="w-full"][class*="h-0.5"]',
    );
    expect(divider).toBeInTheDocument();
  });

  it("renders secondaryTitle when provided", () => {
    render(<CarStateCardV2 secondaryTitle={{ text: "Inspection Complete" }} />);
    expect(screen.getByText("Inspection Complete")).toBeInTheDocument();
  });

  it("applies default borderColor when not provided", () => {
    const { container } = render(<CarStateCardV2 />);
    const outer = container.firstElementChild as HTMLElement;
    expect(outer).toHaveStyle({ borderColor: "var(--color-slate-200)" });
  });

  it("applies custom borderColor when provided", () => {
    const { container } = render(<CarStateCardV2 borderColor="#ff0000" />);
    const outer = container.firstElementChild as HTMLElement;
    expect(outer).toHaveStyle({ borderColor: "#ff0000" });
  });

  it("renders footer.info section when provided", () => {
    render(
      <CarStateCardV2
        footer={{
          info: [
            {
              icon: {
                name: "zap-line",
                color: "#4031E5",
                background: "#F6F5FF",
              },
              title: { text: "4 years", color: "#4031E5" },
              subtitle: { text: "of experience", color: "#0A172F" },
            },
            {
              icon: {
                name: "star-line",
                color: "#4031E5",
                background: "#F6F5FF",
              },
              title: { text: "50+ demos", color: "#4031E5" },
              subtitle: { text: "delivered", color: "#0A172F" },
            },
          ],
        }}
      />,
    );
    expect(screen.getByText("4 years")).toBeInTheDocument();
    expect(screen.getByText("of experience")).toBeInTheDocument();
    expect(screen.getByText("50+ demos")).toBeInTheDocument();
    expect(screen.getByText("delivered")).toBeInTheDocument();
  });

  it("renders info icon with correct styles", () => {
    const { container } = render(
      <CarStateCardV2
        footer={{
          info: [
            {
              icon: {
                name: "zap-line",
                color: "#FF0000",
                background: "#00FF00",
              },
              title: { text: "Test", color: "#000" },
              subtitle: { text: "Test Sub", color: "#000" },
            },
          ],
        }}
      />,
    );
    const iconWrapper = container.querySelector(".w-400.h-400") as HTMLElement;
    expect(iconWrapper).toHaveStyle({ backgroundColor: "#00FF00" });
    const icon = container.querySelector(".zap-line") as HTMLElement;
    expect(icon).toHaveStyle({ color: "#FF0000" });
  });

  it("applies justify-end class to second info item", () => {
    render(
      <CarStateCardV2
        footer={{
          info: [
            {
              icon: {
                name: "zap-line",
                color: "#4031E5",
                background: "#F6F5FF",
              },
              title: { text: "First", color: "#4031E5" },
              subtitle: { text: "Item", color: "#0A172F" },
            },
            {
              icon: {
                name: "star-line",
                color: "#4031E5",
                background: "#F6F5FF",
              },
              title: { text: "Second", color: "#4031E5" },
              subtitle: { text: "Item", color: "#0A172F" },
            },
          ],
        }}
      />,
    );
    // Second info item should have justify-end class
    expect(screen.getByText("Second").closest(".flex-1")).toHaveClass(
      "justify-end",
    );
  });

  it("renders vertical divider between info items", () => {
    const { container } = render(
      <CarStateCardV2
        footer={{
          info: [
            {
              icon: {
                name: "zap-line",
                color: "#4031E5",
                background: "#F6F5FF",
              },
              title: { text: "First", color: "#4031E5" },
              subtitle: { text: "Item", color: "#0A172F" },
            },
            {
              icon: {
                name: "star-line",
                color: "#4031E5",
                background: "#F6F5FF",
              },
              title: { text: "Second", color: "#4031E5" },
              subtitle: { text: "Item", color: "#0A172F" },
            },
          ],
        }}
      />,
    );
    const divider = container.querySelector(".w-px.h-320");
    expect(divider).toBeInTheDocument();
  });

  it("does not render vertical divider when only one info item", () => {
    const { container } = render(
      <CarStateCardV2
        footer={{
          info: [
            {
              icon: {
                name: "zap-line",
                color: "#4031E5",
                background: "#F6F5FF",
              },
              title: { text: "Single", color: "#4031E5" },
              subtitle: { text: "Item", color: "#0A172F" },
            },
          ],
        }}
      />,
    );
    const divider = container.querySelector(".w-px.h-320");
    expect(divider).not.toBeInTheDocument();
  });

  it("renders footer.otp section when provided", () => {
    render(
      <CarStateCardV2
        footer={{
          otp: {
            value: "1234",
            title: "Pin for this test drive",
            length: 4,
          },
        }}
      />,
    );
    expect(screen.getByText("Pin for this test drive")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("4")).toBeInTheDocument();
  });

  it("does not render otp section when footer.otp.value is missing", () => {
    render(
      <CarStateCardV2
        footer={{
          otp: {
            value: "",
            title: "Pin for this test drive",
            length: 4,
          },
        }}
      />,
    );
    expect(
      screen.queryByText("Pin for this test drive"),
    ).not.toBeInTheDocument();
  });

  it("renders footer.amount section when provided", () => {
    render(
      <CarStateCardV2
        footer={{
          amount: {
            title: "Total Amount",
            subTitle: "₹5,000",
            cta: {
              text: "Pay token",
              variant: "primary",
              size: "medium",
            },
          },
        }}
      />,
    );
    expect(screen.getByText("₹5,000")).toBeInTheDocument();
    expect(screen.getByText("Total Amount")).toBeInTheDocument();
    expect(screen.getByText("Pay token")).toBeInTheDocument();
  });

  it("renders footer.amount without CTA", () => {
    render(
      <CarStateCardV2
        footer={{
          amount: {
            title: "Total Amount",
            subTitle: "₹5,000",
          },
        }}
      />,
    );
    expect(screen.getByText("₹5,000")).toBeInTheDocument();
    expect(screen.getByText("Total Amount")).toBeInTheDocument();
  });

  it("calls onCTAClick when footer.amount.cta is clicked", () => {
    const handleClick = jest.fn();
    render(
      <CarStateCardV2
        footer={{
          amount: {
            title: "Total Amount",
            subTitle: "₹5,000",
            cta: {
              text: "Pay token",
              variant: "primary",
              size: "medium",
            },
          },
        }}
        onCTAClick={handleClick}
      />,
    );
    fireEvent.click(screen.getByText("Pay token"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("disables footer.amount.cta when disabled is true", () => {
    render(
      <CarStateCardV2
        footer={{
          amount: {
            title: "Total Amount",
            subTitle: "₹5,000",
            cta: {
              text: "Pay token",
              variant: "primary",
              size: "medium",
              disabled: true,
            },
          },
        }}
      />,
    );
    const button = screen.getByRole("button", { name: "Pay token" });
    expect(button).toBeDisabled();
  });

  it("applies default variant to footer.amount.cta when not provided", () => {
    render(
      <CarStateCardV2
        footer={{
          amount: {
            title: "Total Amount",
            subTitle: "₹5,000",
            cta: {
              text: "Pay token",
              size: "medium",
            },
          },
        }}
      />,
    );
    expect(screen.getByText("Pay token")).toBeInTheDocument();
  });
});
