import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import CarContextCard from "./index";

describe("CarContextCard", () => {
  it("renders container and inner wrapper with expected base classes", () => {
    const { container } = render(<CarContextCard />);
    const outer = container.firstElementChild as HTMLElement;
    expect(outer).toBeInTheDocument();
    // Container has rounded border
    expect(outer).toHaveClass(
      "relative",
      "rounded-2xl",
      "border-solid",
      "border-[0.5px]",
    );
    // Inner wrapper has layout classes
    const inner = outer.querySelector("div.flex.gap-120.px-120.py-80");
    expect(inner).not.toBeNull();
    expect(inner).toHaveClass("rounded-bl-2xl", "rounded-br-2xl");
    // No strip => no top border on inner
    expect(inner).not.toHaveClass("border-t-[0.5px]");
  });

  it("renders title and subtitle text when provided", () => {
    render(
      <CarContextCard
        title={{ text: "Title", color: "#111827" }}
        subTitle={{ text: "Sub", color: "#6b7280" }}
      />,
    );
    expect(screen.getByText("Title")).toBeInTheDocument();
    expect(screen.getByText("Sub")).toBeInTheDocument();
  });

  it("applies strip styles and adds top border when strip is present", () => {
    const { container } = render(
      <CarContextCard
        strip={{
          text: "Highlighted",
          background: "#eee",
          borderColor: "#ddd",
          color: "#111",
        }}
      />,
    );
    const stripEl = screen.getByText("Highlighted");
    expect(stripEl).toBeInTheDocument();
    expect(stripEl).toHaveClass("rounded-tl-2xl", "rounded-tr-2xl");
    const outer = container.firstElementChild as HTMLElement;
    const inner = outer.querySelector(
      "div.flex.gap-120.px-120.py-80",
    ) as HTMLElement;
    expect(inner).toHaveClass("border-t-[0.5px]");
  });

  it("renders media image with defaults and sized media wrapper", () => {
    render(
      <CarContextCard
        media={{
          url: "https://example.com/img.jpg",
          overlayImage: "https://example.com/overlay.jpg",
          type: "image",
        }}
      />,
    );
    const img = screen.getByTestId("car-context-card-media");
    expect(img).toHaveAttribute("src", "https://example.com/overlay.jpg");
    expect(img).toHaveAttribute("alt", "Image");
    const mediaWrapper = img.parentElement as HTMLElement;
    expect(mediaWrapper).toHaveClass("h-600", "w-1000", "object-cover");
    // base image (url) should also render with alt "tag"
    expect(screen.getByAltText("tag")).toHaveAttribute(
      "src",
      "https://example.com/img.jpg",
    );
  });

  it("supports custom ImageLoader component", () => {
    const CustomImage = (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
      <img data-custom="1" {...props} />
    );
    render(
      <CarContextCard
        media={{
          url: "https://example.com/loader-base.jpg",
          overlayImage: "https://example.com/loader.jpg",
          alt: "Alt",
          type: "image",
        }}
        ImageLoader={CustomImage}
      />,
    );
    const img = screen.getByTestId("car-context-card-media");
    expect(img).toHaveAttribute("src", "https://example.com/loader.jpg");
    expect(img).toHaveAttribute("alt", "Alt");
    expect(img).toHaveAttribute("data-custom", "1");
  });

  it("renders only overlay image when overlayImage is present without url", () => {
    render(
      <CarContextCard
        media={{
          overlayImage: "https://example.com/only-overlay.jpg",
          alt: "Alt",
        }}
      />,
    );
    const img = screen.getByTestId("car-context-card-media");
    expect(img).toHaveAttribute("src", "https://example.com/only-overlay.jpg");
    // base url image with alt="tag" should not exist
    expect(screen.queryByAltText("tag")).not.toBeInTheDocument();
  });

  it("applies container background and borderColor styles", () => {
    const { container } = render(
      <CarContextCard background="#ffffff" borderColor="#000000" />,
    );
    const outer = container.firstElementChild as HTMLElement;
    expect(outer).toHaveStyle({
      background: "#ffffff",
      borderColor: "#000000",
    });
  });

  it("uses strip.background to override container background when provided", () => {
    const { container } = render(
      <CarContextCard
        background="#ffffff"
        strip={{ text: "Strip", background: "#eeeeee" }}
      />,
    );
    const outer = container.firstElementChild as HTMLElement;
    expect(outer).toHaveStyle({ background: "#eeeeee" });
  });

  it("does not render media when url is missing", () => {
    render(<CarContextCard media={{ alt: "No URL" }} />);
    expect(
      screen.queryByTestId("car-context-card-media"),
    ).not.toBeInTheDocument();
  });

  it("applies default container background and borderColor when not provided", () => {
    const { container } = render(<CarContextCard />);
    const outer = container.firstElementChild as HTMLElement;
    expect(outer).toHaveStyle({
      background: "bg-slate-100",
      borderColor: "border-slate-200",
    });
  });

  it("uses strip.borderColor to override container borderColor", () => {
    const { container } = render(
      <CarContextCard
        borderColor="#000"
        strip={{ text: "Strip", borderColor: "#f00" }}
      />,
    );
    const outer = container.firstElementChild as HTMLElement;
    expect(outer).toHaveStyle({ borderColor: "#f00" });
  });

  it("falls back to default title/subTitle colors when not provided", () => {
    render(
      <CarContextCard
        title={{ text: "Only Title" }}
        subTitle={{ text: "Only Sub" }}
      />,
    );
    expect(screen.getByText("Only Title")).toBeInTheDocument();
    expect(screen.getByText("Only Sub")).toBeInTheDocument();
  });

  it("does not render media when only url is provided without overlayImage", () => {
    render(
      <CarContextCard media={{ url: "https://example.com/only-url.jpg" }} />,
    );
    expect(
      screen.queryByTestId("car-context-card-media"),
    ).not.toBeInTheDocument();
    expect(screen.queryByAltText("tag")).not.toBeInTheDocument();
  });

  it("does not apply top border when strip is provided without text", () => {
    const { container } = render(
      <CarContextCard strip={{ text: "", background: "#eee" }} />,
    );
    const outer = container.firstElementChild as HTMLElement;
    const inner = outer.querySelector(
      "div.flex.gap-120.px-120.py-80",
    ) as HTMLElement;
    expect(inner).not.toHaveClass("border-t-[0.5px]");
    const noStrip = outer.querySelector(".text-fs-130");
    expect(noStrip).toBeNull();
  });

  it("applies strip.text color when provided", () => {
    const { getByText } = render(
      <CarContextCard strip={{ text: "Colored Strip", color: "#abc" }} />,
    );
    expect(getByText("Colored Strip")).toHaveStyle({ color: "#abc" });
  });

  it("applies title and subtitle custom colors when provided", () => {
    const { getByText, container } = render(
      <CarContextCard
        title={{ text: "T", color: "#111827" }}
        subTitle={{ text: "S", color: "#6b7280" }}
      />,
    );
    expect(getByText("T")).toHaveStyle({ color: "#111827" });
    expect(getByText("S")).toHaveStyle({ color: "#6b7280" });
    // inner wrapper background respects background prop, not strip.background
    const outer = container.firstElementChild as HTMLElement;
    const inner = outer.querySelector(
      "div.flex.gap-120.px-120.py-80",
    ) as HTMLElement;
    expect(inner).toHaveStyle({ background: "bg-white-100" });
  });

  it("inner wrapper uses background prop even if strip.background is present", () => {
    const { container } = render(
      <CarContextCard
        background="#ffffff"
        strip={{ text: "S", background: "#eeeeee" }}
      />,
    );
    const outer = container.firstElementChild as HTMLElement;
    // Container should take strip.background
    expect(outer).toHaveStyle({ background: "#eeeeee" });
    // Inner should take component background prop
    const inner = outer.querySelector(
      "div.flex.gap-120.px-120.py-80",
    ) as HTMLElement;
    expect(inner).toHaveStyle({ background: "#ffffff" });
  });

  it("renders CTA when provided (no strip => inverse tone path)", () => {
    render(<CarContextCard cta={{ text: "Buy now" }} />);
    expect(screen.getByText("Buy now")).toBeInTheDocument();
  });

  it("renders CTA when strip present (strip => neutral tone path)", () => {
    render(<CarContextCard strip={{ text: "S" }} cta={{ text: "Book" }} />);
    expect(screen.getByText("Book")).toBeInTheDocument();
  });

  it("does not render CTA when cta provided without text", () => {
    render(<CarContextCard cta={{}} />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("calls onClick when CTA link is clicked", () => {
    const handleClick = jest.fn();
    render(<CarContextCard cta={{ text: "Buy now" }} onClick={handleClick} />);
    fireEvent.click(screen.getByText("Buy now"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("applies base classes to overlay image", () => {
    render(
      <CarContextCard
        media={{
          overlayImage: "https://example.com/overlay.jpg",
          alt: "Overlay",
        }}
      />,
    );
    const img = screen.getByTestId("car-context-card-media");
    expect(img).toHaveClass("absolute", "top-0");
  });

  it("sets subtitle opacity to 1 when strip is present", () => {
    render(<CarContextCard strip={{ text: "S" }} subTitle={{ text: "Sub" }} />);
    expect(screen.getByText("Sub")).toHaveStyle({ opacity: 1 });
  });

  describe("tone prop", () => {
    it("uses provided tone prop when specified, overriding default condition", () => {
      // Without strip, default would be "inverse", but we provide "brand"
      render(<CarContextCard cta={{ text: "CTA" }} tone="brand" />);
      const link = screen.getByText("CTA").closest("a");
      expect(link).toHaveClass("text-lego-color-text-brand-primary-rest");
    });

    it("uses provided tone prop even when strip is present", () => {
      // With strip, default would be "neutral", but we provide "error"
      render(
        <CarContextCard
          strip={{ text: "Strip" }}
          cta={{ text: "CTA" }}
          tone="error"
        />,
      );
      const link = screen.getByText("CTA").closest("a");
      expect(link).toHaveClass("text-red-700");
    });

    it("falls back to inverse tone when no strip and no tone prop", () => {
      render(<CarContextCard cta={{ text: "CTA" }} />);
      const link = screen.getByText("CTA").closest("a");
      expect(link).toHaveClass("text-white");
    });

    it("falls back to neutral tone when strip present and no tone prop", () => {
      render(
        <CarContextCard strip={{ text: "Strip" }} cta={{ text: "CTA" }} />,
      );
      const link = screen.getByText("CTA").closest("a");
      expect(link).toHaveClass("text-slate-900");
    });
  });
});
