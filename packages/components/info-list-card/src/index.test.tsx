import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import InfoListCard from "./index";

const baseItems = [
  {
    id: "1",
    icon: { name: "placeholder-generate-outline" },
    title: { text: "Title 13px medium" },
    subTitle: { text: "Body 15px medium" },
    ctas: [
      { text: "Link button", rightIcon: "arrow-right-outline" },
      { text: "Link button", rightIcon: "arrow-right-outline" },
    ],
  },
  {
    id: "2",
    title: { text: "Title 2" },
    subTitle: { text: "Body 2" },
    ctas: [{ text: "Link button", rightIcon: "arrow-right-outline" }],
  },
];

describe("InfoListCard", () => {
  it("renders rows, header, text and ctas", () => {
    render(
      <InfoListCard
        widgetHeader={{ title: "Inspection details" }}
        configuration={{ theme: "light" }}
        items={baseItems}
      />,
    );

    expect(screen.getByTestId("info-list-card-container")).toBeInTheDocument();
    expect(screen.getByText("Inspection details")).toBeInTheDocument();
    expect(screen.getAllByTestId("info-list-card-row")).toHaveLength(2);
    expect(screen.getByText("Body 15px medium")).toBeInTheDocument();
    expect(screen.getAllByText("Link button")).toHaveLength(3);
  });

  it("renders widget header outside bordered card container", () => {
    render(
      <InfoListCard
        widgetHeader={{ title: "Inspection details" }}
        configuration={{ theme: "light" }}
        items={baseItems}
      />,
    );

    const cardContainer = screen.getByTestId("info-list-card-container");
    expect(cardContainer).not.toContainElement(
      screen.getByText("Inspection details"),
    );
  });

  it("renders dotted divider between rows", () => {
    const { container } = render(<InfoListCard items={baseItems} />);
    expect(container.querySelectorAll(".border-dashed")).toHaveLength(1);
  });

  it("applies dark theme classes", () => {
    render(
      <InfoListCard items={[baseItems[0]]} configuration={{ theme: "dark" }} />,
    );

    expect(screen.getByTestId("info-list-card-container")).toHaveClass(
      "bg-slate-900",
    );
    expect(screen.getByText("Title 13px medium")).toHaveClass("text-slate-300");
    expect(screen.getByText("Body 15px medium")).toHaveClass("text-white");
  });

  it("uses default slot icon when no icon/slotIcon is provided", () => {
    const { container } = render(
      <InfoListCard
        items={[
          {
            id: "default-slot",
            title: { text: "Default slot" },
          },
        ]}
      />,
    );

    expect(
      container.querySelector(".placeholder-generate-outline"),
    ).toBeInTheDocument();
  });

  it("renders icon with custom slot and icon colors", () => {
    render(
      <InfoListCard
        items={[
          {
            id: "icon-colors",
            title: { text: "Styled icon" },
            icon: {
              name: "arrow-right-outline",
              color: "#ff00aa",
              bgColor: "#ffeeff",
            },
          },
        ]}
      />,
    );

    const slot = screen.getByTestId("info-list-card-slot");
    const icon = document.querySelector(".arrow-right-outline");

    expect(slot).toHaveStyle("background-color: #ffeeff");
    expect(slot).toHaveStyle("border-color: #ffeeff");
    expect(icon).toHaveStyle("color: #ff00aa");
  });

  it("applies title and subtitle colors when provided", () => {
    render(
      <InfoListCard
        items={[
          {
            id: "text-colors",
            title: { text: "Colored title", color: "rgb(17, 34, 51)" },
            subTitle: { text: "Colored subtitle", color: "rgb(68, 85, 102)" },
          },
        ]}
      />,
    );

    expect(screen.getByText("Colored title")).toHaveStyle({
      color: "rgb(17, 34, 51)",
    });
    expect(screen.getByText("Colored subtitle")).toHaveStyle({
      color: "rgb(68, 85, 102)",
    });
  });

  it("renders media image from new contract with alt text", () => {
    const { container } = render(
      <InfoListCard
        items={[
          {
            id: "slot-image",
            title: { text: "Has slot image" },
            media: {
              url: " https://example.com/slot.png ",
              alt: "inspection image",
            },
          },
        ]}
      />,
    );

    const slotImage = screen.getByRole("img", { name: "inspection image" });
    const slotContainer = slotImage.closest("div");

    expect(slotImage).toHaveAttribute("src", "https://example.com/slot.png");
    expect(slotContainer).not.toHaveClass("border-dashed");
    expect(slotContainer).not.toHaveClass("rounded-full");
    expect(
      container.querySelector(".placeholder-generate-outline"),
    ).not.toBeInTheDocument();
  });

  it("prioritizes media image over icon", () => {
    render(
      <InfoListCard
        items={[
          {
            id: "slot-image-priority",
            title: { text: "Has image and icon" },
            media: { url: "https://example.com/slot-priority.png" },
            icon: { name: "placeholder-generate-outline" },
          },
        ]}
      />,
    );

    expect(screen.getByRole("img", { name: "slot image" })).toBeInTheDocument();
    expect(
      document.querySelector(".placeholder-generate-outline"),
    ).not.toBeInTheDocument();
  });

  it("supports legacy description/links/slotImage fields", () => {
    render(
      <InfoListCard
        items={[
          {
            id: "legacy",
            title: { text: "Legacy title" },
            description: { text: "Legacy body" },
            links: [{ text: "Legacy link", rightIcon: "arrow-right-outline" }],
            slotImage: "https://example.com/legacy-slot.png",
          },
        ]}
      />,
    );

    expect(screen.getByText("Legacy body")).toBeInTheDocument();
    expect(screen.getByText("Legacy link")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "slot image" })).toHaveAttribute(
      "src",
      "https://example.com/legacy-slot.png",
    );
  });

  it("honors maxLinksPerRow", () => {
    render(<InfoListCard items={baseItems} maxLinksPerRow={1} />);
    expect(screen.getAllByText("Link button")).toHaveLength(2);
  });

  it("fires onItemClick when a row is clicked", () => {
    const onItemClick = jest.fn();
    render(<InfoListCard items={baseItems} onItemClick={onItemClick} />);

    fireEvent.click(screen.getByText("Title 13px medium"));
    expect(onItemClick).toHaveBeenCalledTimes(1);
    expect(onItemClick).toHaveBeenCalledWith(
      expect.objectContaining({ id: "1" }),
      0,
      expect.any(Object),
    );
  });

  it("does not set button role when row is non-interactive", () => {
    render(
      <InfoListCard
        items={[
          {
            id: "non-interactive",
            title: { text: "Static row" },
          },
        ]}
      />,
    );

    expect(screen.getByTestId("info-list-card-row")).not.toHaveAttribute(
      "role",
    );
  });

  it("applies custom className on root container", () => {
    render(<InfoListCard items={baseItems} className="custom-root-class" />);
    expect(screen.getByTestId("info-list-card-container")).toHaveClass(
      "custom-root-class",
    );
  });

  it("handles DEEP_LINK action without data as non-navigable link", () => {
    render(
      <InfoListCard
        items={[
          {
            id: "no-data-link",
            title: { text: "No data title" },
            subTitle: { text: "No data body" },
            ctas: [
              {
                text: "Link button",
                rightIcon: "arrow-right-outline",
                redirection: { action: "DEEP_LINK" },
              },
            ],
          },
        ]}
      />,
    );

    expect(screen.getByText("Link button")).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Link button" }),
    ).not.toBeInTheDocument();
  });

  it("does not trigger row onItemClick when link action is clicked", () => {
    const onItemClick = jest.fn();
    render(<InfoListCard items={baseItems} onItemClick={onItemClick} />);

    fireEvent.click(screen.getAllByText("Link button")[0]);
    expect(onItemClick).not.toHaveBeenCalled();
  });

  it("opens deep link on row click when onItemClick is not provided", () => {
    const windowOpenSpy = jest
      .spyOn(window, "open")
      .mockImplementation(() => null);

    render(
      <InfoListCard
        items={[
          {
            id: "deep-link-row",
            title: { text: "Open row" },
            subTitle: { text: "Opens link" },
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://example.com/details",
                target: "_blank",
              },
            },
          },
        ]}
      />,
    );

    fireEvent.click(screen.getByTestId("info-list-card-row"));
    expect(windowOpenSpy).toHaveBeenCalledWith(
      "https://example.com/details",
      "_blank",
    );

    windowOpenSpy.mockRestore();
  });

  it("uses _self when deep-link target is missing", () => {
    const windowOpenSpy = jest
      .spyOn(window, "open")
      .mockImplementation(() => null);

    render(
      <InfoListCard
        items={[
          {
            id: "deep-link-default-target",
            title: { text: "Open default target" },
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://example.com/default-target",
              },
            },
          },
        ]}
      />,
    );

    fireEvent.click(screen.getByTestId("info-list-card-row"));
    expect(windowOpenSpy).toHaveBeenCalledWith(
      "https://example.com/default-target",
      "_self",
    );

    windowOpenSpy.mockRestore();
  });

  it("prefers onItemClick over row deep-link navigation", () => {
    const onItemClick = jest.fn();
    const windowOpenSpy = jest
      .spyOn(window, "open")
      .mockImplementation(() => null);

    render(
      <InfoListCard
        onItemClick={onItemClick}
        items={[
          {
            id: "prefer-click-handler",
            title: { text: "Prefer callback" },
            redirection: {
              action: "DEEP_LINK",
              data: {
                url: "https://example.com/should-not-open",
                target: "_blank",
              },
            },
          },
        ]}
      />,
    );

    fireEvent.click(screen.getByText("Prefer callback"));

    expect(onItemClick).toHaveBeenCalledTimes(1);
    expect(windowOpenSpy).not.toHaveBeenCalled();

    windowOpenSpy.mockRestore();
  });

  it("uses fallback label/icon and supports underline in cta", () => {
    render(
      <InfoListCard
        items={[
          {
            title: { text: "Fallback cta" },
            ctas: [
              {
                rightIcon: "not-a-valid-icon",
                underline: true,
                redirection: {
                  action: "DEEP_LINK",
                  data: {
                    url: "https://example.com/cta-link",
                  },
                },
              },
            ],
          },
        ]}
      />,
    );

    const deepLink = screen.getByRole("link", { name: "Link button" });

    expect(deepLink).toHaveAttribute("href", "https://example.com/cta-link");
    expect(deepLink).toHaveClass("border-b-[1px]");
    expect(deepLink).toHaveClass("border-dashed");
    expect(deepLink.querySelector(".arrow-right-outline")).toBeInTheDocument();
  });

  it("does not prevent default when cta has a valid deep-link url", () => {
    render(
      <InfoListCard
        items={[
          {
            id: "link-default-allowed",
            title: { text: "Has deep link" },
            ctas: [
              {
                text: "Visit details",
                rightIcon: "arrow-right-outline",
                redirection: {
                  action: "DEEP_LINK",
                  data: { url: "https://example.com/details" },
                },
              },
            ],
          },
        ]}
      />,
    );

    const link = screen.getByRole("link", { name: "Visit details" });
    expect(fireEvent.click(link)).toBe(true);
  });

  it("prevents default when cta deep-link url is missing", () => {
    render(
      <InfoListCard
        items={[
          {
            id: "link-default-blocked",
            title: { text: "Missing deep link url" },
            ctas: [
              {
                text: "Blocked link",
                redirection: { action: "DEEP_LINK" },
              },
            ],
          },
        ]}
      />,
    );

    expect(fireEvent.click(screen.getByText("Blocked link"))).toBe(false);
  });

  it("does not render slot when showSlot is false", () => {
    render(
      <InfoListCard
        items={[
          {
            id: "no-slot",
            title: { text: "No slot" },
            showSlot: false,
          },
        ]}
      />,
    );

    expect(screen.queryByTestId("info-list-card-slot")).not.toBeInTheDocument();
  });
});
