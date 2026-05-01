import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import InternalListCard, { InternalListCardWidget } from "./index";
import type { InternalListCardData } from "./types";

// Mock LineTitle component
jest.mock("@cspl/line-title", () => {
  return function MockLineTitle({
    widgetHeader,
  }: {
    widgetHeader?: { title?: string };
  }) {
    return <div data-testid="line-title">{widgetHeader?.title}</div>;
  };
});

const mockCardData: InternalListCardData = {
  id: "test-card-1",
  media: {
    url: "https://example.com/image.jpg",
    type: "image",
    alt: "Test image",
    tag: "Test Tag",
    id: "media-1",
  },
  mediaConfiguration: {
    aspectRatio: 0.6341,
    theme: "light",
  },
  configuration: {
    theme: "light",
  },
  title: {
    text: "Test Card Title",
    properties: {
      lineLimit: 1,
    },
  },
  pointers: [
    {
      id: "pointer-1",
      text: "Pointer 1",
      properties: {
        leftIcon: "check-round-filled",
      },
      badge: {
        badgeText: "Badge",
        properties: {
          bgColor: "#DCFCE7",
          color: "#16A34A",
        },
      },
    },
    {
      id: "pointer-2",
      text: "Pointer 2",
      properties: {
        leftIcon: "check-round-filled",
      },
    },
  ],
  linkCta: {
    text: "Link Button",
    redirection: {
      url: "#link",
      action: "DEEP_LINK",
    },
  },
  cta: {
    redirection: {
      url: "#action",
      action: "DEEP_LINK",
    },
  },
};

describe("InternalListCard", () => {
  it("renders card title correctly", () => {
    render(<InternalListCard {...mockCardData} />);
    expect(screen.getByTestId("card-title")).toHaveTextContent(
      "Test Card Title",
    );
  });

  it("renders corner tag when showTag is true and media has tag", () => {
    render(<InternalListCard {...mockCardData} showTag={true} />);
    expect(screen.getByText("Test Tag")).toBeInTheDocument();
  });

  it("does not render corner tag when showTag is false", () => {
    render(<InternalListCard {...mockCardData} showTag={false} />);
    expect(screen.queryByText("Test Tag")).not.toBeInTheDocument();
  });

  it("does not render corner tag when media has no tag", () => {
    const dataWithoutTag = {
      ...mockCardData,
      media: {
        ...mockCardData.media,
        tag: undefined,
      },
    };
    render(<InternalListCard {...dataWithoutTag} showTag={true} />);
    expect(screen.queryByText("Test Tag")).not.toBeInTheDocument();
  });

  it("renders pointers correctly", () => {
    render(<InternalListCard {...mockCardData} />);
    expect(screen.getByText("Pointer 1")).toBeInTheDocument();
    expect(screen.getByText("Pointer 2")).toBeInTheDocument();
  });

  it("renders pointer badges when provided", () => {
    render(<InternalListCard {...mockCardData} />);
    expect(screen.getByText("Badge")).toBeInTheDocument();
  });

  it("renders link CTA in bottom bar", () => {
    render(<InternalListCard {...mockCardData} />);
    expect(screen.getByText("Link Button")).toBeInTheDocument();
  });

  it("renders primary CTA in bottom bar", () => {
    render(<InternalListCard {...mockCardData} />);
    expect(screen.getByRole("button", { name: "Action" })).toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(<InternalListCard {...mockCardData} className="custom-class" />);
    const card = screen.getByTestId("internal-list-card");
    expect(card).toHaveClass("custom-class");
  });

  it("calls onClick when card is clicked", () => {
    const onClick = jest.fn();
    const dataWithClick = { ...mockCardData, onClick };
    render(<InternalListCard {...dataWithClick} />);

    const card = screen.getByTestId("internal-list-card");
    fireEvent.click(card);
    expect(onClick).toHaveBeenCalled();
  });

  it("renders media slot placeholder when no image provided", () => {
    const dataWithoutMedia = {
      ...mockCardData,
      media: undefined,
    };
    render(<InternalListCard {...dataWithoutMedia} />);
    expect(screen.getByTestId("media-slot")).toBeInTheDocument();
    expect(screen.getByText("↳ Replace content")).toBeInTheDocument();
  });

  it("renders image when media.url is provided", () => {
    render(<InternalListCard {...mockCardData} />);

    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", "https://example.com/image.jpg");
    expect(image).toHaveAttribute("alt", "Test image");
  });

  it("uses custom ImageLoader when provided", () => {
    const CustomLoader = (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
      <img {...props} data-testid="custom-image" />
    );
    const dataWithLoader = {
      ...mockCardData,
      ImageLoader: CustomLoader,
    };
    render(<InternalListCard {...dataWithLoader} />);

    expect(screen.getByTestId("custom-image")).toBeInTheDocument();
  });

  it("renders custom mediaSlot when provided", () => {
    const customMedia = (
      <div data-testid="custom-media">Custom Media Content</div>
    );
    const dataWithMedia = {
      ...mockCardData,
      mediaSlot: customMedia,
    };
    render(<InternalListCard {...dataWithMedia} />);

    expect(screen.getByTestId("custom-media")).toBeInTheDocument();
    expect(screen.getByText("Custom Media Content")).toBeInTheDocument();
  });

  it("does not render bottom bar when no cta and linkCta provided", () => {
    const dataWithoutCtas = {
      ...mockCardData,
      cta: undefined,
      linkCta: undefined,
    };
    render(<InternalListCard {...dataWithoutCtas} />);

    expect(screen.queryByText("Link Button")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Action" }),
    ).not.toBeInTheDocument();
  });

  it("renders pointer with default icon when leftIcon is not provided", () => {
    const dataWithDefaultIcon = {
      ...mockCardData,
      pointers: [
        {
          id: "p1",
          text: "Pointer without icon",
        },
      ],
    };
    render(<InternalListCard {...dataWithDefaultIcon} />);
    expect(screen.getByText("Pointer without icon")).toBeInTheDocument();
  });

  it("renders pointer badge with custom colors", () => {
    const dataWithCustomBadge = {
      ...mockCardData,
      pointers: [
        {
          id: "p1",
          text: "Custom Badge Pointer",
          badge: {
            badgeText: "Custom Badge",
            properties: {
              bgColor: "#FF0000",
              color: "#FFFFFF",
            },
          },
        },
      ],
    };
    render(<InternalListCard {...dataWithCustomBadge} />);
    expect(screen.getByText("Custom Badge")).toBeInTheDocument();
  });

  it("renders linkCta with icons", () => {
    const dataWithIcons = {
      ...mockCardData,
      linkCta: {
        text: "Link With Icons",
        leftIcon: "arrow-left",
        rightIcon: "arrow-right",
        redirection: {
          url: "/test",
          action: "DEEP_LINK" as const,
        },
      },
    };
    render(<InternalListCard {...dataWithIcons} />);
    expect(screen.getByText("Link With Icons")).toBeInTheDocument();
  });

  it("renders linkCta with primaryIcon", () => {
    const dataWithPrimaryIcon = {
      ...mockCardData,
      linkCta: {
        text: "Link With Primary Icon",
        primaryIcon: "star",
        redirection: {
          url: "/test",
          action: "DEEP_LINK" as const,
        },
      },
    };
    render(<InternalListCard {...dataWithPrimaryIcon} />);
    expect(screen.getByText("Link With Primary Icon")).toBeInTheDocument();
  });

  it("renders cta with icons", () => {
    const dataWithCtaIcons = {
      ...mockCardData,
      cta: {
        leftIcon: "download",
        rightIcon: "chevron-right",
        redirection: {
          url: "/action",
          action: "DEEP_LINK" as const,
        },
      },
    };
    render(<InternalListCard {...dataWithCtaIcons} />);
    expect(screen.getByRole("button", { name: "Action" })).toBeInTheDocument();
  });

  it("renders card without pointers", () => {
    const dataWithoutPointers = {
      ...mockCardData,
      pointers: undefined,
    };
    render(<InternalListCard {...dataWithoutPointers} />);
    expect(screen.getByTestId("card-title")).toHaveTextContent(
      "Test Card Title",
    );
  });

  it("applies title lineLimit style", () => {
    const dataWithLineLimit = {
      ...mockCardData,
      title: {
        text: "Long title that should be clamped",
        properties: {
          lineLimit: 2,
        },
      },
    };
    render(<InternalListCard {...dataWithLineLimit} />);
    const title = screen.getByTestId("card-title");
    expect(title).toHaveStyle({ overflow: "hidden" });
  });

  it("uses media.alt as fallback for image alt when provided", () => {
    render(<InternalListCard {...mockCardData} />);
    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("alt", "Test image");
  });

  it("uses title.text as fallback for image alt when media.alt not provided", () => {
    const dataWithoutAlt = {
      ...mockCardData,
      media: {
        ...mockCardData.media,
        alt: undefined,
      },
    };
    render(<InternalListCard {...dataWithoutAlt} />);
    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("alt", "Test Card Title");
  });

  it("applies custom pointer text color", () => {
    const dataWithColor = {
      ...mockCardData,
      pointers: [
        {
          id: "p1",
          text: "Colored Pointer",
          properties: {
            color: "#FF0000",
            leftIcon: "check-round-filled",
          },
        },
      ],
    };
    render(<InternalListCard {...dataWithColor} />);
    expect(screen.getByText("Colored Pointer")).toBeInTheDocument();
  });

  it("uses default aspectRatio when mediaConfiguration.aspectRatio is not provided", () => {
    const dataWithoutAspectRatio = {
      ...mockCardData,
      mediaConfiguration: undefined,
    };
    render(<InternalListCard {...dataWithoutAspectRatio} />);
    const mediaSlot = screen.getByTestId("media-slot");
    expect(mediaSlot).toHaveStyle({ aspectRatio: "103/184" });
  });

  it("does not apply lineLimit style when title.properties.lineLimit is not provided", () => {
    const dataWithoutLineLimit = {
      ...mockCardData,
      title: {
        text: "Title without line limit",
      },
    };
    render(<InternalListCard {...dataWithoutLineLimit} />);
    const title = screen.getByTestId("card-title");
    expect(title).not.toHaveStyle({ overflow: "hidden" });
  });

  it("renders pointers without id using index as key", () => {
    const dataWithPointersNoId = {
      ...mockCardData,
      pointers: [
        {
          text: "Pointer without id 1",
          properties: { leftIcon: "check-round-filled" },
        },
        {
          text: "Pointer without id 2",
          properties: { leftIcon: "check-round-filled" },
        },
      ],
    };
    render(<InternalListCard {...dataWithPointersNoId} />);
    expect(screen.getByText("Pointer without id 1")).toBeInTheDocument();
    expect(screen.getByText("Pointer without id 2")).toBeInTheDocument();
  });

  it("renders corner tag with icon when tagIcon is provided", () => {
    const dataWithTagIcon = {
      ...mockCardData,
      media: {
        ...mockCardData.media,
        tag: "Confirmed",
        tagIcon: "check-round-filled",
        tagBgColor: "#22C55E",
        tagTextColor: "#FFFFFF",
      },
    };
    render(<InternalListCard {...dataWithTagIcon} showTag={true} />);
    expect(screen.getByText("Confirmed")).toBeInTheDocument();
  });

  it("renders corner tag with custom colors", () => {
    const dataWithTagColors = {
      ...mockCardData,
      media: {
        ...mockCardData.media,
        tag: "Custom Tag",
        tagBgColor: "#FF5500",
        tagTextColor: "#FFFFFF",
      },
    };
    render(<InternalListCard {...dataWithTagColors} showTag={true} />);
    expect(screen.getByText("Custom Tag")).toBeInTheDocument();
  });

  it("renders linkCta with only redirection url (no text)", () => {
    const dataWithUrlOnly = {
      ...mockCardData,
      linkCta: {
        redirection: {
          url: "/test-url",
          action: "DEEP_LINK" as const,
        },
      },
      cta: undefined,
    };
    render(<InternalListCard {...dataWithUrlOnly} />);
    const link = screen.getByRole("button");
    expect(link).toHaveAttribute("href", "/test-url");
  });

  it("renders cta with only redirection url (no text)", () => {
    const dataWithCtaUrlOnly = {
      ...mockCardData,
      cta: {
        redirection: {
          url: "/action-url",
          action: "DEEP_LINK" as const,
        },
      },
      linkCta: undefined,
    };
    render(<InternalListCard {...dataWithCtaUrlOnly} />);
    const link = screen.getByRole("button");
    expect(link).toHaveAttribute("href", "/action-url");
  });

  it("renders pointer badge without custom colors", () => {
    const dataWithDefaultBadge = {
      ...mockCardData,
      pointers: [
        {
          id: "p1",
          text: "Pointer with default badge",
          badge: {
            badgeText: "Default Badge",
          },
        },
      ],
    };
    render(<InternalListCard {...dataWithDefaultBadge} />);
    expect(screen.getByText("Default Badge")).toBeInTheDocument();
  });

  it("renders pointer without color property", () => {
    const dataWithoutColor = {
      ...mockCardData,
      pointers: [
        {
          id: "p1",
          text: "Pointer no color",
          properties: {
            leftIcon: "check-round-filled",
          },
        },
      ],
    };
    render(<InternalListCard {...dataWithoutColor} />);
    expect(screen.getByText("Pointer no color")).toBeInTheDocument();
  });

  it("uses fallback # when linkCta redirection url is undefined", () => {
    const dataWithNoUrl = {
      ...mockCardData,
      linkCta: {
        text: "Link No URL",
      },
      cta: undefined,
    };
    render(<InternalListCard {...dataWithNoUrl} />);
    const link = screen.getByText("Link No URL").closest("a");
    expect(link).toHaveAttribute("href", "#");
  });

  it("does not render cta when redirection url is undefined", () => {
    const dataWithNoCtaUrl = {
      ...mockCardData,
      cta: {},
      linkCta: undefined,
    };
    render(<InternalListCard {...dataWithNoCtaUrl} />);
    expect(
      screen.queryByRole("button", { name: "Action" }),
    ).not.toBeInTheDocument();
  });

  it("renders default SVG arrow when cta has no rightIcon", () => {
    const dataWithNoRightIcon = {
      ...mockCardData,
      cta: {
        leftIcon: "download",
        redirection: {
          url: "/action",
          action: "DEEP_LINK" as const,
        },
      },
      linkCta: undefined,
    };
    render(<InternalListCard {...dataWithNoRightIcon} />);
    // SVG should be present (default arrow)
    const ctaLink = screen.getByRole("button", { name: "Action" });
    expect(ctaLink.querySelector("svg")).toBeInTheDocument();
  });

  it("renders cta leftIcon without rightIcon", () => {
    const dataWithOnlyLeftIcon = {
      ...mockCardData,
      cta: {
        leftIcon: "download",
        redirection: {
          url: "/action",
          action: "DEEP_LINK" as const,
        },
      },
      linkCta: undefined,
    };
    render(<InternalListCard {...dataWithOnlyLeftIcon} />);
    const ctaLink = screen.getByRole("button", { name: "Action" });
    expect(ctaLink).toBeInTheDocument();
  });

  it("does not render linkCta text when text is not provided", () => {
    const dataWithNoLinkText = {
      ...mockCardData,
      linkCta: {
        leftIcon: "arrow-left",
        redirection: {
          url: "/test",
          action: "DEEP_LINK" as const,
        },
      },
      cta: undefined,
    };
    render(<InternalListCard {...dataWithNoLinkText} />);
    // Should still render the link button with icon
    expect(screen.getByRole("button")).toBeInTheDocument();
  });
});

describe("InternalListCardWidget", () => {
  const mockCards: InternalListCardData[] = [
    { ...mockCardData, id: "1" },
    { ...mockCardData, id: "2" },
    { ...mockCardData, id: "3" },
  ];

  it("renders section header when showHeader is true", () => {
    render(
      <InternalListCardWidget
        widgetHeader={{ title: "Widget Title" }}
        cards={mockCards}
        showHeader={true}
      />,
    );
    expect(screen.getByTestId("line-title")).toHaveTextContent("Widget Title");
  });

  it("does not render section header when showHeader is false", () => {
    render(
      <InternalListCardWidget
        widgetHeader={{ title: "Widget Title" }}
        cards={mockCards}
        showHeader={false}
      />,
    );
    expect(screen.queryByTestId("line-title")).not.toBeInTheDocument();
  });

  it("renders all cards", () => {
    render(<InternalListCardWidget cards={mockCards} />);
    const cards = screen.getAllByTestId("internal-list-card");
    expect(cards).toHaveLength(3);
  });

  it("renders correct number of cards in 2-column grid", () => {
    render(
      <InternalListCardWidget cards={mockCards.slice(0, 2)} columns={2} />,
    );
    const cards = screen.getAllByTestId("internal-list-card");
    expect(cards).toHaveLength(2);
  });

  it("renders correct number of cards in 3-column grid", () => {
    render(<InternalListCardWidget cards={mockCards} columns={3} />);
    const cards = screen.getAllByTestId("internal-list-card");
    expect(cards).toHaveLength(3);
  });

  it("applies custom className to widget container", () => {
    const { container } = render(
      <InternalListCardWidget
        cards={mockCards}
        className="custom-widget-class"
      />,
    );
    expect(container.firstChild).toHaveClass("custom-widget-class");
  });

  it("handles cards without id by using index", () => {
    const cardsWithoutId = [
      { ...mockCardData, id: undefined },
      { ...mockCardData, id: undefined },
    ];
    render(<InternalListCardWidget cards={cardsWithoutId} />);
    const cards = screen.getAllByTestId("internal-list-card");
    expect(cards).toHaveLength(2);
  });
});
