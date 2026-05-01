import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import ExpertCard from "./index";
import type { CTAProps } from "./types";

jest.mock("../../line-title/src", () => () => (
  <div data-testid="line-title">LineTitle</div>
));

describe("ExpertCard", () => {
  it("renders title, subtitle and images when provided", () => {
    const CustomImage = (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
      <img data-custom="1" {...props} />
    );
    render(
      <ExpertCard
        title={{ text: "Jane Doe" }}
        subtitle={{ text: "Senior Mechanic" }}
        leftImage={{ url: "https://example.com/left.jpg", alt: "Left" }}
        rightImage={{ url: "https://example.com/right.jpg", alt: "Right" }}
        ImageLoader={CustomImage}
      />,
    );
    expect(screen.getByText("Jane Doe")).toBeInTheDocument();
    expect(screen.getByText("Senior Mechanic")).toBeInTheDocument();
    const images = screen.getAllByTestId("card-media");
    expect(images.length).toBeGreaterThanOrEqual(1);
    images.forEach((img) => expect(img).toHaveAttribute("data-custom", "1"));
  });

  it("renders details list when provided", () => {
    render(
      <ExpertCard
        title={{ text: "Expert" }}
        details={[
          {
            title: { text: "Detail A" },
            subtitle: { text: "Sub A" },
            leftIcon: { icon: "map-outline" },
          },
          {
            title: { text: "Detail B" },
            leftIcon: { icon: "user-outline" },
          },
        ]}
      />,
    );
    expect(screen.getByText("Detail A")).toBeInTheDocument();
    expect(screen.getByText("Sub A")).toBeInTheDocument();
    expect(screen.getByText("Detail B")).toBeInTheDocument();
    // icon spans should render with provided classes
    expect(document.querySelector(".map-outline")).toBeTruthy();
    expect(document.querySelector(".user-outline")).toBeTruthy();
  });

  it("renders images with native <img> when ImageLoader is not provided", () => {
    render(
      <ExpertCard
        leftImage={{ url: "https://example.com/native-left.jpg", alt: "Left" }}
        rightImage={{
          url: "https://example.com/native-right.jpg",
          alt: "Right",
        }}
      />,
    );
    const imgs = screen.getAllByTestId("card-media");
    expect(imgs.length).toBeGreaterThanOrEqual(1);
    imgs.forEach((img) => {
      expect(img.tagName.toLowerCase()).toBe("img");
      expect(img).not.toHaveAttribute("data-custom");
    });
  });

  it("falls back to default alt when media.alt is missing", () => {
    render(
      <ExpertCard leftImage={{ url: "https://example.com/no-alt-left.jpg" }} />,
    );
    const img = screen.getByTestId("card-media");
    expect(img).toHaveAttribute("alt", "Image");
  });

  it("renders a dashed divider when no details provided", () => {
    const { container } = render(<ExpertCard />);
    const divider = container.querySelector(".border-dashed") as HTMLElement;
    expect(divider).toBeInTheDocument();
    expect(divider).toHaveClass(
      "border-b",
      "border-dashed",
      "border-slate-200",
    );
  });

  it("renders CTA buttons when provided", () => {
    render(
      <ExpertCard
        cta={[
          { text: "Book now", variant: "primary" },
          { text: "Details", variant: "secondary" },
        ]}
      />,
    );
    expect(screen.getByText("Book now")).toBeInTheDocument();
    expect(screen.getByText("Details")).toBeInTheDocument();
  });

  it("invokes onCTAClick with event and CTA item when a CTA is clicked", () => {
    const handleClick = jest.fn();
    const ctaItems = [
      { text: "Book now", variant: "primary" },
      { text: "Details", variant: "secondary" },
    ];
    render(
      <ExpertCard cta={ctaItems as CTAProps[]} onCTAClick={handleClick} />,
    );
    fireEvent.click(screen.getByText("Book now"));
    expect(handleClick).toHaveBeenCalledTimes(1);
    const [evt, item] = handleClick.mock.calls[0];
    expect(evt).toBeDefined();
    expect(item).toEqual(ctaItems[0]);
  });

  it("disables CTA button when the CTA item has disabled=true", () => {
    render(
      <ExpertCard
        cta={[
          { text: "Disabled CTA", variant: "primary", disabled: true },
          { text: "Enabled CTA", variant: "secondary", disabled: false },
        ]}
      />,
    );
    const disabledButton = screen.getByRole("button", { name: "Disabled CTA" });
    const enabledButton = screen.getByRole("button", { name: "Enabled CTA" });
    expect(disabledButton).toBeDisabled();
    expect(enabledButton).not.toBeDisabled();
  });

  it("handles CTA click safely when onCTAClick is not provided (default noop)", () => {
    const ctaItems = [{ text: "Book now", variant: "primary" }];
    render(<ExpertCard cta={ctaItems as CTAProps[]} />);
    expect(() => {
      fireEvent.click(screen.getByText("Book now"));
    }).not.toThrow();
  });

  it("renders only title when subtitle is missing", () => {
    render(<ExpertCard title={{ text: "Only Title" }} />);
    expect(screen.getByText("Only Title")).toBeInTheDocument();
    expect(screen.queryByText("Only Subtitle")).not.toBeInTheDocument();
  });

  it("renders only subtitle when title is missing", () => {
    render(<ExpertCard subtitle={{ text: "Only Subtitle" }} />);
    expect(screen.getByText("Only Subtitle")).toBeInTheDocument();
    expect(screen.queryByText("Only Title")).not.toBeInTheDocument();
  });

  it("renders left image only", () => {
    render(
      <ExpertCard leftImage={{ url: "https://example.com/left-only.jpg" }} />,
    );
    const imgs = screen.getAllByTestId("card-media");
    expect(imgs.length).toBe(1);
  });

  it("renders right image only", () => {
    render(
      <ExpertCard rightImage={{ url: "https://example.com/right-only.jpg" }} />,
    );
    const imgs = screen.getAllByTestId("card-media");
    expect(imgs.length).toBe(1);
  });

  it("renders a badge on the right when provided and no rightImage", () => {
    render(<ExpertCard badge={{ text: "Expert" }} />);
    expect(screen.getByText("Expert")).toBeInTheDocument();
    expect(screen.queryByTestId("card-media")).not.toBeInTheDocument();
  });

  it("renders rightImage but not badge when both are provided (rightImage takes priority)", () => {
    render(
      <ExpertCard
        rightImage={{ url: "https://example.com/right.jpg" }}
        badge={{ text: "Expert" }}
      />,
    );
    expect(screen.getByTestId("card-media")).toBeInTheDocument();
    // Badge should NOT render when rightImage is provided
    expect(screen.queryByText("Expert")).not.toBeInTheDocument();
  });

  it("renders dashed divider when details is an empty array", () => {
    const { container } = render(<ExpertCard details={[]} />);
    const divider = container.querySelector(".border-dashed");
    expect(divider).toBeInTheDocument();
  });

  it("renders dashed divider even when details are provided", () => {
    const { container } = render(
      <ExpertCard details={[{ title: { text: "A" } }]} />,
    );
    const divider = container.querySelector(".border-dashed");
    expect(divider).toBeInTheDocument();
  });

  it("does not render image when leftImage has no url", () => {
    render(<ExpertCard leftImage={{ alt: "No URL" }} />);
    expect(screen.queryByTestId("card-media")).not.toBeInTheDocument();
  });

  it("applies ellipsis classes on title and subtitle", () => {
    render(
      <ExpertCard
        title={{ text: "Ellipsis Title" }}
        subtitle={{ text: "Ellipsis Subtitle" }}
      />,
    );
    const title = screen.getByText("Ellipsis Title");
    const subtitle = screen.getByText("Ellipsis Subtitle");
    expect(title).toHaveClass("text-ellipsis", "overflow-hidden");
    expect(subtitle).toHaveClass("text-ellipsis", "overflow-hidden");
  });

  it("does not render CTA wrapper when cta is empty", () => {
    render(<ExpertCard cta={[]} />);
    expect(screen.queryByText("Book now")).not.toBeInTheDocument();
  });

  it("applies leftIcon color and background styles", () => {
    const { container } = render(
      <ExpertCard
        details={[
          {
            leftIcon: {
              icon: "map-outline",
              color: "#aabbcc",
              background: "#ddeeff",
            },
          },
        ]}
      />,
    );
    const iconWrapper = container.querySelector(
      ".w-320.h-320.rounded-lg",
    ) as HTMLElement;
    expect(iconWrapper).toBeInTheDocument();
    expect(iconWrapper).toHaveStyle({
      color: "#aabbcc",
      backgroundColor: "#ddeeff",
    });
  });

  it("renders widget header wrapper when widgetHeader is provided", () => {
    const { container } = render(
      <ExpertCard widgetHeader={{ title: "Header Title" }} />,
    );
    const headerWrapper = container.querySelector(".mb-160");
    expect(headerWrapper).toBeInTheDocument();
    expect(screen.getByTestId("line-title")).toBeInTheDocument();
  });

  it("applies custom borderColor when provided", () => {
    const { container } = render(<ExpertCard borderColor="#ff0000" />);
    const card = container.querySelector(".bg-white-500") as HTMLElement;
    expect(card).toBeInTheDocument();
    expect(card).toHaveStyle({ borderColor: "#ff0000" });
  });
});
