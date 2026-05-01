import "@testing-library/jest-dom";
import React from "react";
import { render, screen } from "@testing-library/react";
import ServiceCard from "./index";

describe("ServiceCard - default variant", () => {
  it("renders title, subtitle and description", () => {
    render(
      <ServiceCard
        variant="default"
        title="Title T1 15px 1 line only"
        subTitle="Title T2 13px 1 line only"
        description="Description line 11px will truncate after 3 lines"
        strip={{
          text: "Highlighted information",
          media: {
            url: "https://example.com/image.jpg",
            alt: "Strip background",
          },
          icon: "location-outline",
        }}
      />,
    );

    expect(screen.getByTestId("service-card-title")).toHaveTextContent(
      "Title T1 15px 1 line only",
    );
    expect(screen.getByTestId("service-card-subtitle")).toHaveTextContent(
      "Title T2 13px 1 line only",
    );
    expect(screen.getByTestId("service-card-description")).toBeInTheDocument();
    expect(screen.getByTestId("highlight-row")).toBeInTheDocument();
    expect(screen.getByTestId("chevron-right")).toBeInTheDocument();
  });

  it("hides chevron when strip button icon is provided", () => {
    render(
      <ServiceCard
        variant="default"
        title="With Strip Button"
        strip={{
          text: "Open in Maps",
          icon: "location-outline",
          media: {
            url: "https://example.com/strip-bg.jpg",
            alt: "Strip background",
          },
          button: {
            icon: "arrow-right-outline",
            theme: "brand",
          },
        }}
      />,
    );

    expect(screen.getByTestId("highlight-row")).toBeInTheDocument();
    expect(screen.queryByTestId("chevron-right")).not.toBeInTheDocument();
  });

  it("renders with media and left badge", () => {
    render(
      <ServiceCard
        variant="default"
        title="Service with Media"
        media={{
          url: "https://example.com/service-image.jpg",
          alt: "Service image",
        }}
        leftBadge={{
          text: "Featured",
          variant: "success",
        }}
        strip={{
          text: "Location info",
          media: {
            url: "https://example.com/strip-bg.jpg",
            alt: "Strip background",
          },
        }}
      />,
    );

    expect(screen.getByTestId("service-card-media")).toBeInTheDocument();
    expect(screen.getByTestId("status-corner")).toBeInTheDocument();
    expect(screen.getByTestId("highlight-row")).toBeInTheDocument();
  });

  it("renders without optional elements when not provided", () => {
    render(<ServiceCard variant="default" title="Minimal Service Card" />);

    expect(screen.getByTestId("service-card-title")).toHaveTextContent(
      "Minimal Service Card",
    );
    expect(
      screen.queryByTestId("service-card-subtitle"),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByTestId("service-card-description"),
    ).not.toBeInTheDocument();
    expect(screen.queryByTestId("service-card-media")).not.toBeInTheDocument();
    expect(screen.queryByTestId("status-corner")).not.toBeInTheDocument();
    expect(screen.queryByTestId("highlight-row")).not.toBeInTheDocument();
  });
});

describe("ServiceCard - pointer variant", () => {
  it("renders pointer items with badges", () => {
    render(
      <ServiceCard
        variant="pointer"
        title="Pointer Service Card"
        bullets={[
          {
            title: "Pointer 1",
            tag: {
              text: "Premium",
              variant: "warning",
            },
          },
          {
            title: "Pointer 2",
            tag: {
              text: "Verified",
              variant: "success",
            },
          },
        ]}
        strip={{
          text: "Service location",
          media: {
            url: "https://example.com/strip-bg.jpg",
            alt: "Strip background",
          },
          icon: "location-outline",
        }}
      />,
    );

    expect(screen.getByTestId("service-card-title")).toHaveTextContent(
      "Pointer Service Card",
    );
    expect(screen.getByTestId("pointer-list")).toBeInTheDocument();
    expect(screen.getByTestId("highlight-row")).toBeInTheDocument();

    // Check that pointer items are rendered
    expect(screen.getByText("Pointer 1")).toBeInTheDocument();
    expect(screen.getByText("Pointer 2")).toBeInTheDocument();
    expect(screen.getByText("Premium")).toBeInTheDocument();
    expect(screen.getByText("Verified")).toBeInTheDocument();
  });

  it("renders pointer items without badges", () => {
    render(
      <ServiceCard
        variant="pointer"
        title="Simple Pointer Card"
        bullets={[{ title: "Simple pointer 1" }, { title: "Simple pointer 2" }]}
      />,
    );

    expect(screen.getByTestId("pointer-list")).toBeInTheDocument();
    expect(screen.getByText("Simple pointer 1")).toBeInTheDocument();
    expect(screen.getByText("Simple pointer 2")).toBeInTheDocument();
  });

  it("renders with media in pointer variant", () => {
    render(
      <ServiceCard
        variant="pointer"
        title="Pointer with Media"
        media={{
          url: "https://example.com/pointer-image.jpg",
          alt: "Pointer service image",
        }}
        bullets={[{ title: "Feature 1" }]}
      />,
    );

    expect(screen.getByTestId("service-card-media")).toBeInTheDocument();
    expect(screen.getByTestId("pointer-list")).toBeInTheDocument();
  });
});

describe("ServiceCard - strip functionality", () => {
  it("renders strip with text and icon", () => {
    render(
      <ServiceCard
        title="Strip Test"
        strip={{
          text: "Custom strip text",
          media: {
            url: "https://example.com/strip-bg.jpg",
            alt: "Strip background",
          },
          icon: "star-outline",
        }}
      />,
    );

    const stripElement = screen.getByTestId("highlight-row");
    expect(stripElement).toBeInTheDocument();
    expect(screen.getByText("Custom strip text")).toBeInTheDocument();
  });

  it("renders strip button icon when provided", () => {
    render(
      <ServiceCard
        title="Strip Button Test"
        strip={{
          text: "Action strip",
          icon: "location-outline",
          media: {
            url: "https://example.com/strip-bg.jpg",
            alt: "Strip background",
          },
          button: {
            icon: "share",
            theme: "brand",
          },
        }}
      />,
    );

    const stripElement = screen.getByTestId("highlight-row");
    expect(stripElement).toBeInTheDocument();
    // IconButton should render as a button inside the strip row
    const buttons = stripElement.querySelectorAll("button");
    expect(buttons.length).toBeGreaterThan(0);
  });

  it("renders strip without icon", () => {
    render(
      <ServiceCard
        title="Strip Without Icon"
        strip={{
          text: "Strip text only",
          media: {
            url: "https://example.com/strip-bg.jpg",
            alt: "Strip background",
          },
        }}
      />,
    );

    expect(screen.getByTestId("highlight-row")).toBeInTheDocument();
    expect(screen.getByText("Strip text only")).toBeInTheDocument();
  });

  it("does not render strip when not provided", () => {
    render(<ServiceCard title="No Strip" />);

    expect(screen.queryByTestId("highlight-row")).not.toBeInTheDocument();
  });
});

describe("ServiceCard - media functionality", () => {
  it("renders media with proper attributes", () => {
    render(
      <ServiceCard
        title="Media Test"
        media={{
          url: "https://example.com/test-image.jpg",
          alt: "Test image",
          lazy: true,
        }}
      />,
    );

    const mediaElement = screen.getByTestId("service-card-media");
    expect(mediaElement).toBeInTheDocument();
    expect(mediaElement).toHaveAttribute(
      "src",
      "https://example.com/test-image.jpg",
    );
    expect(mediaElement).toHaveAttribute("alt", "Test image");
    expect(mediaElement).toHaveAttribute("loading", "lazy");
  });

  it("uses default alt text when not provided", () => {
    render(
      <ServiceCard
        title="Media Default Alt"
        media={{
          url: "https://example.com/test-image.jpg",
        }}
      />,
    );

    const mediaElement = screen.getByTestId("service-card-media");
    expect(mediaElement).toHaveAttribute("alt", "Image");
  });

  it("does not render media when URL not provided", () => {
    render(<ServiceCard title="No Media" />);

    expect(screen.queryByTestId("service-card-media")).not.toBeInTheDocument();
  });

  it("renders overlay image when provided", () => {
    render(
      <ServiceCard
        title="Overlay Test"
        media={{
          url: "https://example.com/base.jpg",
          alt: "Base image",
          lazy: false,
        }}
        overlayImage={{
          url: "https://example.com/overlay.png",
          alt: "Overlay",
          lazy: true,
        }}
      />,
    );

    const overlay = screen.getByTestId("service-card-overlay-image");
    expect(overlay).toBeInTheDocument();
    expect(overlay).toHaveAttribute("src", "https://example.com/overlay.png");
    expect(overlay).toHaveAttribute("alt", "Overlay");
    expect(overlay).toHaveAttribute("loading", "lazy");
  });
});

describe("ServiceCard - badge functionality", () => {
  it("renders corner badge with computed dimensions", () => {
    render(
      <ServiceCard
        title="Corner Badge Test"
        media={{
          url: "https://example.com/image.jpg",
          alt: "Test image",
        }}
        cornerBadge={{
          aspectRatio: 2,
          badgeUrl: "https://example.com/corner.png",
          width: 100,
        }}
      />,
    );

    // data-testid is now applied to the <img> directly (no wrapper div)
    const img = screen.getByTestId("status-corner-badge") as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.tagName.toLowerCase()).toBe("img");
    expect(img.getAttribute("src")).toBe("https://example.com/corner.png");
    expect(img.style.maxWidth).toBe("95px");
    expect(img.style.maxHeight).toBe("30px");
    expect(img.style.height).toBe("auto");
  });

  it("renders left badge when media is present", () => {
    render(
      <ServiceCard
        title="Badge Test"
        media={{
          url: "https://example.com/image.jpg",
          alt: "Test image",
        }}
        leftBadge={{
          text: "New",
          variant: "success",
        }}
      />,
    );

    expect(screen.getByTestId("status-corner")).toBeInTheDocument();
    expect(screen.getByText("New")).toBeInTheDocument();
  });

  it("does not render left badge when media is not present", () => {
    render(
      <ServiceCard
        title="No Media Badge Test"
        leftBadge={{
          text: "New",
          variant: "success",
        }}
      />,
    );

    expect(screen.queryByTestId("status-corner")).not.toBeInTheDocument();
  });
});

describe("ServiceCard - interaction", () => {
  it("calls onClick handler when clicked", () => {
    const handleClick = jest.fn();

    render(<ServiceCard title="Clickable Card" onClick={handleClick} />);

    const cardElement = screen.getByTestId("service-card");
    cardElement.click();

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});

describe("ServiceCard - pointer details", () => {
  it("renders pointer item iconUrl as image and icon span when only icon provided", () => {
    render(
      <ServiceCard
        variant="pointer"
        title="Pointer Icons Test"
        bullets={[
          { title: "With image icon", iconUrl: "https://example.com/icon.png" },
          { title: "With font icon", icon: "play-filled" },
        ]}
      />,
    );

    const list = screen.getByTestId("pointer-list");
    expect(list).toBeInTheDocument();
    const img = list.querySelector("img") as HTMLImageElement;
    expect(img).toBeTruthy();
    expect(img.getAttribute("src")).toBe("https://example.com/icon.png");
    const spanIcon = list.querySelector("span.play-filled");
    expect(spanIcon).toBeTruthy();
  });

  it("renders offer with strike-through and tag", () => {
    render(
      <ServiceCard
        variant="pointer"
        title="Offer Test"
        bullets={[{ title: "Feature" }]}
        offer={{
          price: "₹199",
          strikeThroughPrice: true,
          tag: { text: "FREE" },
        }}
      />,
    );

    expect(screen.getByText("₹199")).toBeInTheDocument();
    expect(screen.getByText("FREE")).toBeInTheDocument();
    const priceEl = screen.getByText("₹199") as HTMLElement;
    expect(priceEl.style.textDecoration).toContain("line-through");
  });
});

describe("ServiceCard - styles", () => {
  it("applies default border color when not provided", () => {
    render(<ServiceCard title="Default Border" />);
    const card = screen.getByTestId("service-card");
    expect(card).toHaveStyle("border-color: var(--color-slate-200)");
  });

  it("applies custom border color when provided", () => {
    render(<ServiceCard title="Custom Border" borderColor="#ff0000" />);
    const card = screen.getByTestId("service-card");
    expect(card).toHaveStyle("border-color: #ff0000");
  });
});
