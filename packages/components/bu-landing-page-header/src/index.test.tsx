import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import BuLandingPageHeader from "./index";

const baseProps = () => ({
  media: {
    url: "https://example.com/image.jpg",
    type: "image" as const,
    alt: "Example Image",
    fallbackUrl: "https://example.com/fallback.jpg",
    id: "img-1",
  },
  redirection: {
    action: "BOTTOM_SHEET" as const,
    data: { url: "/noop" },
    ga: {},
  },
  configuration: {
    aspectRatio: 0.5,
    aspectRatioValue: "2/1",
  },
});

describe("BuLandingPageHeader", () => {
  it("renders image with media src and alt", () => {
    render(<BuLandingPageHeader {...baseProps()} />);
    const img = screen.getByRole("img", {
      name: "Example Image",
    }) as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.src).toContain("https://example.com/image.jpg");
    expect(img.alt).toBe("Example Image");
  });

  it("calls onClick with media when CTA is clicked", () => {
    const onClick = jest.fn();
    render(
      <BuLandingPageHeader
        {...baseProps()}
        onClick={onClick}
        title={{ text: "Title" }}
        cta={{ text: "Shop now" }}
      />,
    );
    const button = screen.getByRole("button", { name: /shop now/i });
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick.mock.calls[0][1]).toMatchObject({ id: "img-1" });
  });

  it("renders title and trustMarker with left icon", () => {
    render(
      <BuLandingPageHeader
        {...baseProps()}
        title={{ text: "Overlay Title" }}
        trustMarker={{
          text: "Trusted by millions",
          properties: { leftIcon: "people-filled" },
        }}
      />,
    );
    expect(screen.getByText("Overlay Title")).toBeInTheDocument();
    expect(screen.getByText("Trusted by millions")).toBeInTheDocument();
    // icon rendered as a span with the provided class
    const icon = document.querySelector("span.people-filled");
    expect(icon).toBeInTheDocument();
  });

  it("applies dark theme class to title when configuration.theme is dark", () => {
    render(
      <BuLandingPageHeader
        {...baseProps()}
        configuration={{ ...baseProps().configuration, theme: "dark" }}
        title={{ text: "Dark Title" }}
      />,
    );
    const titleEl = screen.getByText("Dark Title");
    expect(titleEl).toHaveClass("text-white-500");
  });

  it("sets image loading to eager by default and lazy when isPreload is false", () => {
    const { rerender } = render(<BuLandingPageHeader {...baseProps()} />);
    let img = screen.getByRole("img", {
      name: "Example Image",
    }) as HTMLImageElement;
    expect(img.getAttribute("loading")).toBe("eager");

    rerender(<BuLandingPageHeader {...baseProps()} isPreload={false} />);
    img = screen.getByRole("img", {
      name: "Example Image",
    }) as HTMLImageElement;
    expect(img.getAttribute("loading")).toBe("lazy");
  });

  it("does not change src on error when fallbackUrl is empty", () => {
    const props = baseProps();
    props.media.fallbackUrl = "";
    render(<BuLandingPageHeader {...props} />);
    const img = screen.getByRole("img", {
      name: "Example Image",
    }) as HTMLImageElement;
    const originalSrc = img.src;
    fireEvent.error(img);
    expect(img.src).toBe(originalSrc);
  });

  it("uses default onClick handler when no onClick prop is provided", () => {
    render(<BuLandingPageHeader {...baseProps()} cta={{ text: "Click me" }} />);
    const button = screen.getByRole("button", { name: /click me/i });
    // Should not throw when clicking without onClick prop
    expect(() => fireEvent.click(button)).not.toThrow();
  });
  it("uses fallbackUrl on image error", () => {
    render(<BuLandingPageHeader {...baseProps()} />);
    const img = screen.getByRole("img", {
      name: "Example Image",
    }) as HTMLImageElement;
    fireEvent.error(img);
    expect(img.src).toContain("https://example.com/fallback.jpg");
  });

  it("applies aspectRatio style to wrapper", () => {
    const { container } = render(<BuLandingPageHeader {...baseProps()} />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveStyle({ aspectRatio: "2/1" });
  });

  it("uses custom ImageLoader when provided", () => {
    // Custom loader that tags the image
    const CustomLoader: React.FC<
      React.ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }
    > = (props) => <img data-testid="custom-loader" {...props} />;
    render(<BuLandingPageHeader {...baseProps()} ImageLoader={CustomLoader} />);
    expect(screen.getByTestId("custom-loader")).toBeInTheDocument();
  });

  it("renders subheading points when provided", () => {
    const pointers = [
      {
        text: "Point 1",
        properties: { leftIcon: "check-circle" },
      },
      {
        text: "Point 2",
        properties: { leftIcon: "tag" },
      },
    ];
    render(<BuLandingPageHeader {...baseProps()} pointers={pointers} />);
    expect(screen.getByText("Point 1")).toBeInTheDocument();
    expect(screen.getByText("Point 2")).toBeInTheDocument();
  });

  it("renders subheading points with custom color", () => {
    const pointers = [
      {
        text: "Colored Point",
        properties: { leftIcon: "check", color: "#ff0000" },
      },
    ];
    render(<BuLandingPageHeader {...baseProps()} pointers={pointers} />);
    const parentDiv = screen.getByText("Colored Point").parentElement;
    expect(parentDiv).toHaveStyle({ color: "#ff0000" });
  });

  it("renders subheading points without icon", () => {
    const pointers = [{ text: "No icon point" }];
    render(<BuLandingPageHeader {...baseProps()} pointers={pointers} />);
    expect(screen.getByText("No icon point")).toBeInTheDocument();
  });

  it("renders subheading points between title and trust marker", () => {
    const pointers = [{ text: "Middle Point" }];
    render(
      <BuLandingPageHeader
        {...baseProps()}
        title={{ text: "Title" }}
        pointers={pointers}
        trustMarker={{
          text: "Trust",
          properties: {},
        }}
      />,
    );
    const title = screen.getByText("Title");
    const point = screen.getByText("Middle Point");
    const trust = screen.getByText("Trust");
    expect(title).toBeInTheDocument();
    expect(point).toBeInTheDocument();
    expect(trust).toBeInTheDocument();
  });

  it("does not render subheading section when array is empty", () => {
    const { container } = render(
      <BuLandingPageHeader {...baseProps()} pointers={[]} />,
    );
    const subheadingContainer = container.querySelector(".gap-60");
    expect(subheadingContainer).not.toBeInTheDocument();
  });

  it("removes min-h-780 from title wrapper when subheading points are present", () => {
    const pointers = [{ text: "Point 1" }];
    render(
      <BuLandingPageHeader
        {...baseProps()}
        title={{ text: "Title" }}
        pointers={pointers}
      />,
    );
    const titleWrapper = screen.getByText("Title").parentElement;
    expect(titleWrapper).not.toHaveClass("min-h-780");
    expect(titleWrapper).toHaveClass("overflow-hidden");
  });

  it("keeps min-h-780 on title wrapper when no subheading points", () => {
    render(<BuLandingPageHeader {...baseProps()} title={{ text: "Title" }} />);
    const titleWrapper = screen.getByText("Title").parentElement;
    expect(titleWrapper).toHaveClass("min-h-780");
  });

  it("applies line-clamp-2 to title when subheading points are present", () => {
    const pointers = [{ text: "Point 1" }];
    render(
      <BuLandingPageHeader
        {...baseProps()}
        title={{ text: "Title" }}
        pointers={pointers}
      />,
    );
    const title = screen.getByText("Title");
    expect(title).toHaveClass("line-clamp-2");
  });

  it("applies line-clamp-3 to title when no subheading points", () => {
    render(<BuLandingPageHeader {...baseProps()} title={{ text: "Title" }} />);
    const title = screen.getByText("Title");
    expect(title).toHaveClass("line-clamp-3");
    expect(title).not.toHaveClass("line-clamp-2");
  });

  describe("textAlignment: center", () => {
    const centerProps = () => ({
      ...baseProps(),
      configuration: {
        ...baseProps().configuration,
        textAlignment: "center" as const,
      },
    });

    it("applies w-full, items-center, px-120, gap-80, top-[56px] to overlay container", () => {
      const { container } = render(
        <BuLandingPageHeader
          {...centerProps()}
          title={{ text: "Center Title" }}
        />,
      );
      const overlay = container.querySelector(".w-full.items-center");
      expect(overlay).toBeInTheDocument();
      expect(overlay).toHaveClass("px-120");
      expect(overlay).toHaveClass("gap-80");
      expect(overlay).toHaveClass("top-[56px]");
      expect(overlay).not.toHaveClass("top-[28%]");
    });

    it("left variant retains top-[28%]", () => {
      const { container } = render(
        <BuLandingPageHeader {...baseProps()} title={{ text: "Left Title" }} />,
      );
      const overlay = container.querySelector(".top-\\[28\\%\\]");
      expect(overlay).toBeInTheDocument();
    });

    it("does not apply w-[65%] in center mode", () => {
      const { container } = render(
        <BuLandingPageHeader
          {...centerProps()}
          title={{ text: "Center Title" }}
        />,
      );
      const narrowOverlay = container.querySelector(".w-\\[65\\%\\]");
      expect(narrowOverlay).not.toBeInTheDocument();
    });

    it("applies text-center to title in center mode", () => {
      render(
        <BuLandingPageHeader
          {...centerProps()}
          title={{ text: "Center Title" }}
        />,
      );
      const title = screen.getByText("Center Title");
      expect(title).toHaveClass("text-center");
    });

    it("applies justify-center to pointer rows in center mode", () => {
      const pointers = [
        {
          text: "Centered Pointer",
          properties: { leftIcon: "check", color: "#fff" },
        },
      ];
      render(<BuLandingPageHeader {...centerProps()} pointers={pointers} />);
      const pointerRow = screen.getByText("Centered Pointer").closest("div");
      expect(pointerRow).toHaveClass("justify-center");
    });

    it("applies items-center and gap-80 to pointers container in center mode", () => {
      const pointers = [{ text: "Point A" }, { text: "Point B" }];
      render(<BuLandingPageHeader {...centerProps()} pointers={pointers} />);
      const pointersContainer = screen
        .getByText("Point A")
        .closest("div")?.parentElement;
      expect(pointersContainer).toHaveClass("items-center");
      expect(pointersContainer).toHaveClass("gap-80");
      expect(pointersContainer).not.toHaveClass("gap-60");
    });

    it("applies mx-auto to CTA wrapper in center mode", () => {
      const { container } = render(
        <BuLandingPageHeader {...centerProps()} cta={{ text: "Go" }} />,
      );
      const ctaWrapper = container.querySelector(".mx-auto.w-fit");
      expect(ctaWrapper).toBeInTheDocument();
    });
  });
});
