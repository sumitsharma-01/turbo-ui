import "@testing-library/jest-dom";
import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import icons from "@/packages/theme/src/icons";
import ExpertDetailsCard from "./index";

describe("ExpertDetailsCard", () => {
  let openSpy: jest.SpyInstance;

  beforeEach(() => {
    openSpy = jest.spyOn(window, "open").mockImplementation(() => null);
  });

  afterEach(() => {
    openSpy.mockRestore();
  });

  it("renders widget header text and color", () => {
    render(
      <ExpertDetailsCard
        widgetHeader={{ text: "Meet your expert", color: "#123456" }}
      />,
    );

    const headerWrap = screen.getByTestId("expert-details-widget-header");
    const headerTitle = within(headerWrap).getByTestId("line-title-title");

    expect(headerTitle).toHaveTextContent("Meet your expert");
    expect(headerTitle).toHaveStyle({ color: "#123456" });
  });

  it("does not render widget header when text is missing", () => {
    render(<ExpertDetailsCard />);

    expect(
      screen.queryByTestId("expert-details-widget-header"),
    ).not.toBeInTheDocument();
  });

  it("renders media image with provided alt text", () => {
    render(
      <ExpertDetailsCard
        media={{ url: "https://example.com/expert.png", alt: "Expert image" }}
      />,
    );

    expect(screen.getByTestId("expert-details-slot-image")).toHaveAttribute(
      "src",
      "https://example.com/expert.png",
    );
    expect(screen.getByTestId("expert-details-slot-image")).toHaveAttribute(
      "alt",
      "Expert image",
    );
  });

  it("falls back to title for media alt and to default when title is missing", () => {
    const { rerender } = render(
      <ExpertDetailsCard
        media={{ url: "https://example.com/expert.png" }}
        title={{ text: "Rajesh Kumar" }}
      />,
    );

    expect(screen.getByTestId("expert-details-slot-image")).toHaveAttribute(
      "alt",
      "Rajesh Kumar",
    );

    rerender(
      <ExpertDetailsCard media={{ url: "https://example.com/expert.png" }} />,
    );

    expect(screen.getByTestId("expert-details-slot-image")).toHaveAttribute(
      "alt",
      "expert-image",
    );
  });

  it("renders placeholder icon slot when media is missing", () => {
    render(<ExpertDetailsCard />);

    const iconWrap = screen.getByTestId("expert-details-slot-icon");
    const icon = iconWrap.querySelector("i");

    expect(icon).toHaveClass("sparkle-filled");
    expect(icon).toHaveClass("icon-xl");
  });

  it("renders badgeMedia and supports custom ImageLoader", () => {
    const CustomImage = (
      props: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
      },
    ) => <img data-custom-image="yes" {...props} />;

    render(
      <ExpertDetailsCard
        media={{ url: "https://example.com/expert.png", alt: "Expert image" }}
        badgeMedia={{ url: "https://example.com/badge.png", alt: "Certified" }}
        ImageLoader={CustomImage}
      />,
    );

    expect(screen.getByTestId("expert-details-slot-image")).toHaveAttribute(
      "data-custom-image",
      "yes",
    );
    expect(screen.getByTestId("expert-details-badge-media")).toHaveAttribute(
      "data-custom-image",
      "yes",
    );
    expect(screen.getByTestId("expert-details-badge-media")).toHaveAttribute(
      "alt",
      "",
    );
    expect(screen.getByText("Certified")).toBeInTheDocument();
  });

  it("falls back to badge icon when badge image is missing", () => {
    render(<ExpertDetailsCard badgeMedia={{ alt: "Certified expert" }} />);

    expect(screen.getByTestId("expert-details-badge-icon")).toHaveClass(
      "shield-check-filled",
    );
    expect(screen.getByText("Certified expert")).toBeInTheDocument();
  });

  it("renders badge image without label when badge alt is missing", () => {
    render(
      <ExpertDetailsCard
        badgeMedia={{ url: "https://example.com/badge-without-alt.png" }}
      />,
    );

    expect(
      screen.getByTestId("expert-details-badge-media"),
    ).toBeInTheDocument();
    expect(
      screen.queryByTestId("expert-details-badge-icon"),
    ).not.toBeInTheDocument();
  });

  it("falls back to badge icon when badge image fails to load", () => {
    render(
      <ExpertDetailsCard
        badgeMedia={{
          url: "https://example.com/broken-badge.png",
          alt: "Certified expert",
        }}
      />,
    );

    const badgeImage = screen.getByTestId("expert-details-badge-media");
    fireEvent.error(badgeImage);

    expect(screen.getByTestId("expert-details-badge-icon")).toHaveClass(
      "shield-check-filled",
    );
    expect(screen.getByText("Certified expert")).toBeInTheDocument();
  });

  it("renders title and description with custom colors", () => {
    render(
      <ExpertDetailsCard
        title={{ text: "Anshu Saini", color: "rgb(10, 20, 30)" }}
        description={{
          text: "1,000+ inspections done so far",
          color: "rgb(40, 50, 60)",
        }}
      />,
    );

    expect(screen.getByText("Anshu Saini")).toHaveStyle({
      color: "rgb(10, 20, 30)",
    });
    expect(screen.getByText("1,000+ inspections done so far")).toHaveStyle({
      color: "rgb(40, 50, 60)",
    });
  });

  it("renders info strip icon/text and applies custom colors", () => {
    render(
      <ExpertDetailsCard
        infoStrip={{
          icon: { name: "info-filled", color: "rgb(1, 2, 3)" },
          stripText: {
            text: "Call will be available 1 hour before slot",
            color: "rgb(4, 5, 6)",
          },
        }}
      />,
    );

    expect(screen.getByTestId("expert-details-info-strip-icon")).toHaveClass(
      "info-filled",
    );
    expect(screen.getByTestId("expert-details-info-strip-icon")).toHaveStyle({
      color: "rgb(1, 2, 3)",
    });
    expect(
      screen.getByText("Call will be available 1 hour before slot"),
    ).toHaveStyle({
      color: "rgb(4, 5, 6)",
    });
  });

  it("falls back to default info strip icon when invalid icon is provided", () => {
    render(
      <ExpertDetailsCard
        infoStrip={{
          icon: { name: "not-a-valid-icon" },
          stripText: { text: "Call will be available 1 hour before slot" },
        }}
      />,
    );

    expect(screen.getByTestId("expert-details-info-strip-icon")).toHaveClass(
      "info-filled",
    );
  });

  it("renders bottom section only when infoStrip or cta is present", () => {
    const { rerender } = render(<ExpertDetailsCard />);

    expect(
      screen.queryByTestId("expert-details-bottom-section"),
    ).not.toBeInTheDocument();

    rerender(
      <ExpertDetailsCard
        infoStrip={{ stripText: { text: "Call will be available soon" } }}
      />,
    );

    expect(
      screen.getByTestId("expert-details-bottom-section"),
    ).toBeInTheDocument();
  });

  it("uses single cta object from contract", () => {
    render(
      <ExpertDetailsCard
        cta={{
          text: "Call expert",
        }}
      />,
    );

    expect(
      screen.getByRole("button", { name: /Call expert/i }),
    ).toBeInTheDocument();
  });

  it("uses primary CTA variant by default when variant is not provided", () => {
    render(
      <ExpertDetailsCard
        cta={{
          text: "Call expert",
        }}
      />,
    );

    const button = screen.getByRole("button", { name: /Call expert/i });
    expect(button).toHaveClass("bg-lego-color-surface-brand-primary-rest");
    expect(button).toHaveClass("text-white");
    expect(button).toHaveClass("h-400");
  });

  it("respects CTA variant and size from contract", () => {
    render(
      <ExpertDetailsCard
        cta={{
          text: "Call expert",
          variant: "secondary",
          size: "small",
        }}
      />,
    );

    const button = screen.getByRole("button", { name: /Call expert/i });
    expect(button).toHaveClass("border-lego-color-surface-brand-primary-rest");
    expect(button).toHaveClass("h-320");
  });

  it("prefers ctas array over single cta object and keeps only first", () => {
    render(
      <ExpertDetailsCard
        cta={{ text: "Single CTA" }}
        ctas={[{ text: "First" }, { text: "Second" }]}
      />,
    );

    expect(screen.getByRole("button", { name: /First/i })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Second/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Single CTA/i }),
    ).not.toBeInTheDocument();
  });

  it("respects cta disabled state", () => {
    render(
      <ExpertDetailsCard
        cta={{
          text: "Call expert",
          disabled: true,
        }}
      />,
    );

    expect(screen.getByRole("button", { name: /Call expert/i })).toBeDisabled();
  });

  it("renders cta icons only when valid icons are provided", () => {
    const { container, rerender } = render(
      <ExpertDetailsCard
        cta={{
          text: "Call expert",
          leadingIcon: "sparkle-filled",
          trailingIcon: "arrow-right-outline",
        }}
      />,
    );

    expect(container.querySelector(".sparkle-filled")).toBeInTheDocument();
    expect(container.querySelector(".arrow-right-outline")).toBeInTheDocument();

    rerender(
      <ExpertDetailsCard
        cta={{
          text: "Call expert",
          leadingIcon: "not-valid-leading",
          trailingIcon: "not-valid-trailing",
        }}
      />,
    );

    expect(
      container.querySelector(".not-valid-leading"),
    ).not.toBeInTheDocument();
    expect(
      container.querySelector(".not-valid-trailing"),
    ).not.toBeInTheDocument();
  });

  it("handles icon validation false branch safely", () => {
    const isValidIconSpy = jest
      .spyOn(icons, "isValidIconName")
      .mockReturnValue(false);

    render(
      <ExpertDetailsCard
        infoStrip={{ stripText: { text: "Call will be available soon" } }}
      />,
    );

    expect(screen.getByTestId("expert-details-slot-icon")).toBeInTheDocument();
    expect(
      screen.getByTestId("expert-details-info-strip-icon"),
    ).toBeInTheDocument();

    isValidIconSpy.mockRestore();
  });

  it("opens deep link with default target for cta click", () => {
    render(
      <ExpertDetailsCard
        cta={{
          text: "Open",
          redirection: {
            action: "DEEP_LINK",
            data: { url: "https://example.com" },
          },
        }}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Open/i }));

    expect(openSpy).toHaveBeenCalledWith("https://example.com", "_self");
  });

  it("opens deep link with provided target for cta click", () => {
    render(
      <ExpertDetailsCard
        cta={{
          text: "Open Blank",
          redirection: {
            action: "DEEP_LINK",
            data: { url: "https://example.com/blank", target: "_blank" },
          },
        }}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Open Blank/i }));

    expect(openSpy).toHaveBeenCalledWith("https://example.com/blank", "_blank");
  });

  it("opens phone call action using appRedirection", () => {
    render(
      <ExpertDetailsCard
        cta={{
          text: "Call expert",
          redirection: {
            action: "PHONE_CALL",
            data: { appRedirection: "9898989898" },
          },
        }}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Call expert/i }));

    expect(openSpy).toHaveBeenCalledWith("tel:9898989898", "_self");
  });

  it("renders safely when cta text is missing (button returns null)", () => {
    const { container } = render(
      <ExpertDetailsCard
        cta={{
          redirection: {
            action: "PHONE_CALL",
          },
        }}
      />,
    );

    expect(container.querySelector("button")).not.toBeInTheDocument();
  });

  it("does not open when phone call redirection exists but phone data is missing", () => {
    render(
      <ExpertDetailsCard
        cta={{
          text: "Call expert",
          redirection: {
            action: "PHONE_CALL",
          },
        }}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Call expert/i }));

    expect(openSpy).not.toHaveBeenCalled();
  });

  it("does not open when deep link url is missing", () => {
    render(
      <ExpertDetailsCard
        cta={{
          text: "No URL",
          redirection: { action: "DEEP_LINK" },
        }}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /No URL/i }));

    expect(openSpy).not.toHaveBeenCalled();
  });

  it("prefers callback over navigation for cta click", () => {
    const onCTAButtonClick = jest.fn();

    render(
      <ExpertDetailsCard
        cta={{
          text: "Callback CTA",
          redirection: {
            action: "DEEP_LINK",
            data: { url: "https://example.com/should-not-open" },
          },
        }}
        onCTAButtonClick={onCTAButtonClick}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Callback CTA/i }));

    expect(onCTAButtonClick).toHaveBeenCalledTimes(1);
    expect(openSpy).not.toHaveBeenCalled();
  });
});
