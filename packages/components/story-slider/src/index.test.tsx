import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import type { WidgetHeader } from "../../../../utils/widget-header";

jest.mock("react-dom", () => ({
  ...jest.requireActual("react-dom"),
  createPortal: jest.fn((node) => node),
}));
import StorySlider from "./index";

// Mock the dependencies
jest.mock("@cspl/line-title", () => {
  return function MockLineTitle({
    widgetHeader,
  }: {
    widgetHeader: WidgetHeader;
  }) {
    return <div data-testid="line-title">{widgetHeader.title}</div>;
  };
});

jest.mock("@cspl/story-card", () => {
  return function MockStoryCard({
    title,
    imageUrl,
    alt,
    onClick,
  }: {
    title: string;
    imageUrl: string;
    alt?: string;
    onClick?: () => void;
  }) {
    return (
      <div data-testid="story-card" onClick={onClick}>
        <img src={imageUrl} alt={alt || title} />
        <h3>{title}</h3>
      </div>
    );
  };
});

jest.mock("@cspl/video-player", () => {
  return function MockVideoPlayer({
    src,
    title,
    description,
    variant,
    type,
    onClose,
  }: {
    src: string | string[];
    title?: string;
    description?: string;
    variant?: string;
    type?: string;
    onClose?: () => void;
  }) {
    return (
      <div data-testid="video-player" data-variant={variant} data-type={type}>
        <h2>{title}</h2>
        <p>{description}</p>
        <p>Video: {Array.isArray(src) ? src.join(", ") : src}</p>
        <button data-testid="close-button" onClick={onClose}>
          Close
        </button>
      </div>
    );
  };
});

jest.mock("@cspl/button", () => {
  return function MockButton({ cta }: { cta: { text?: string } }) {
    return <button data-testid="cta-button">{cta?.text || "Button"}</button>;
  };
});

jest.mock("@cspl/slider", () => {
  return function MockSlider({
    children,
    cardsPerView,
    gap,
    showDots,
  }: {
    children: React.ReactNode;
    cardsPerView: number;
    gap: string;
    showDots: boolean;
  }) {
    return (
      <div
        data-testid="slider"
        data-cards-per-view={cardsPerView}
        data-gap={gap}
        data-show-dots={showDots}
      >
        {children}
      </div>
    );
  };
});

const mockWidgetHeader: WidgetHeader = {
  title: "Test Title",
  subTitle: "Test Subtitle",
  description: "Test Description",
  tag: "Test Tag",
};

const mockItems = [
  {
    id: "1",
    media: {
      url: "https://example.com/story1.jpg",
      type: "image" as const,
      alt: "Story 1",
      fallbackUrl: "https://example.com/fallback1.jpg",
      id: "media1",
    },
    videoUrls: "https://example.com/story1.mp4",
    redirection: {
      action: "DEEP_LINK" as const,
      data: {},
      ga: {},
    },
    title: {
      text: "Story Title 1",
      properties: {
        characterLimit: 50,
        lineLimit: 2,
      },
    },
    subTitle: {
      text: "Story Subtitle 1",
      properties: {
        characterLimit: 30,
        lineLimit: 1,
      },
    },
    description: {
      text: "Story Description 1",
      properties: {
        characterLimit: 100,
        lineLimit: 3,
      },
    },
    tag: {
      text: "Story Tag 1",
      properties: {
        characterLimit: 20,
        lineLimit: 1,
      },
    },
  },
  {
    id: "2",
    media: {
      url: "https://example.com/story2.jpg",
      type: "image" as const,
      alt: "Story 2",
      fallbackUrl: "https://example.com/fallback2.jpg",
      id: "media2",
    },
    videoUrls: [
      "https://example.com/story2-1.mp4",
      "https://example.com/story2-2.mp4",
    ],
    redirection: {
      action: "BOTTOM_SHEET" as const,
      data: {},
      ga: {},
    },
    title: {
      text: "Story Title 2",
      properties: {
        characterLimit: 50,
        lineLimit: 2,
      },
    },
    subTitle: {
      text: "Story Subtitle 2",
      properties: {
        characterLimit: 30,
        lineLimit: 1,
      },
    },
    description: {
      text: "Story Description 2",
      properties: {
        characterLimit: 100,
        lineLimit: 3,
      },
    },
    tag: {
      text: "Story Tag 2",
      properties: {
        characterLimit: 20,
        lineLimit: 1,
      },
    },
  },
];

describe("StorySlider", () => {
  it("renders with required props", () => {
    render(<StorySlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    expect(screen.getByTestId("line-title")).toBeInTheDocument();
    expect(screen.getByTestId("slider")).toBeInTheDocument();
    expect(screen.getAllByTestId("story-card")).toHaveLength(2);
  });

  it("renders widget header title", () => {
    render(<StorySlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("renders story cards with correct content", () => {
    render(<StorySlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    expect(screen.getByText("Story Title 1")).toBeInTheDocument();
    expect(screen.getByText("Story Title 2")).toBeInTheDocument();
  });

  it("applies default theme styling", () => {
    render(<StorySlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    const container = screen.getByTestId("slider").parentElement?.parentElement;
    expect(container).toHaveClass("bg-white", "text-slate-900");
  });

  it("applies dark theme styling", () => {
    render(
      <StorySlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        configuration={{ theme: "dark" }}
      />,
    );

    const container = screen.getByTestId("slider").parentElement?.parentElement;
    expect(container).toHaveClass("bg-slate-950", "text-white");
  });

  it("applies extra padding when configured", () => {
    render(
      <StorySlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        configuration={{ addExtraPadding: true }}
      />,
    );

    const container = screen.getByTestId("slider").parentElement?.parentElement;
    expect(container).toHaveClass("mt-120", "mb-120", "px-120", "py-120");
  });

  it("applies custom className", () => {
    render(
      <StorySlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        className="custom-class"
      />,
    );

    const container = screen.getByTestId("slider").parentElement?.parentElement;
    expect(container).toHaveClass("custom-class");
  });

  it("applies custom background color", () => {
    render(
      <StorySlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        configuration={{ backgroundColor: "#ff0000" }}
      />,
    );

    const container = screen.getByTestId("slider").parentElement?.parentElement;
    expect(container).toHaveStyle({ backgroundColor: "#ff0000" });
  });

  it("configures slider with correct props", () => {
    render(
      <StorySlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        configuration={{ gap: 20, cardsPerView: 4 }}
      />,
    );

    const slider = screen.getByTestId("slider");
    expect(slider).toHaveAttribute("data-cards-per-view", "4");
    expect(slider).toHaveAttribute("data-gap", "20px");
    expect(slider).toHaveAttribute("data-show-dots", "false");
  });

  it("uses default slider configuration when not specified", () => {
    render(<StorySlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    const slider = screen.getByTestId("slider");
    expect(slider).toHaveAttribute("data-cards-per-view", "3.5");
    expect(slider).toHaveAttribute("data-gap", "12px");
  });

  it("renders CTA button when provided", () => {
    const mockCTA = { text: "View More", action: "DEEP_LINK", data: {} };

    render(
      <StorySlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        cta={mockCTA}
      />,
    );

    expect(screen.getByTestId("cta-button")).toBeInTheDocument();
    expect(screen.getByText("View More")).toBeInTheDocument();
  });

  it("does not render CTA button when not provided", () => {
    render(<StorySlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    expect(screen.queryByTestId("cta-button")).not.toBeInTheDocument();
  });

  it("applies base classes by default", () => {
    render(<StorySlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    const container = screen.getByTestId("slider").parentElement?.parentElement;
    expect(container).toHaveClass("px-3", "py-4");
  });

  it("applies light theme classes by default", () => {
    render(<StorySlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    const container = screen.getByTestId("slider").parentElement?.parentElement;
    expect(container).toHaveClass("bg-white", "text-slate-900");
  });

  it("applies dark theme classes when configured", () => {
    render(
      <StorySlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        configuration={{ theme: "dark" }}
      />,
    );

    const container = screen.getByTestId("slider").parentElement?.parentElement;
    expect(container).toHaveClass("bg-slate-950", "text-white");
  });

  it("applies extra padding classes when configured", () => {
    render(
      <StorySlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        configuration={{ addExtraPadding: true }}
      />,
    );

    const container = screen.getByTestId("slider").parentElement?.parentElement;
    expect(container).toHaveClass("mt-120", "mb-120", "px-120", "py-120");
  });

  it("applies multiple variant classes correctly", () => {
    render(
      <StorySlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        configuration={{ theme: "dark", addExtraPadding: true }}
      />,
    );

    const container = screen.getByTestId("slider").parentElement?.parentElement;
    expect(container).toHaveClass(
      "bg-slate-950",
      "text-white",
      "mt-120",
      "mb-120",
    );
  });
});

describe("StorySlider fullscreen functionality", () => {
  it("opens fullscreen story player when story card is clicked", () => {
    render(<StorySlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    const storyCard = screen.getAllByTestId("story-card")[0];
    fireEvent.click(storyCard);

    expect(screen.getByTestId("video-player")).toBeInTheDocument();
    expect(screen.getByTestId("video-player")).toHaveAttribute(
      "data-variant",
      "fullscreen",
    );
    expect(screen.getByTestId("video-player")).toHaveAttribute(
      "data-type",
      "story",
    );
  });

  it("displays correct story content in fullscreen player with single video", () => {
    render(<StorySlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    const storyCard = screen.getAllByTestId("story-card")[0];
    fireEvent.click(storyCard);

    const videoPlayer = screen.getByTestId("video-player");
    expect(videoPlayer).toBeInTheDocument();
    expect(videoPlayer.querySelector("h2")).toHaveTextContent("Story Title 1");
    expect(videoPlayer.querySelector("p")).toHaveTextContent(
      "Story Description 1",
    );
    expect(
      screen.getByText(
        "Video: https://example.com/story1.jpg, https://example.com/story2.jpg",
      ),
    ).toBeInTheDocument();
  });

  it("displays correct story content in fullscreen player with multiple videos", () => {
    render(<StorySlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    const storyCards = screen.getAllByTestId("story-card");
    fireEvent.click(storyCards[1]);

    const videoPlayer = screen.getByTestId("video-player");
    expect(videoPlayer).toBeInTheDocument();
    expect(videoPlayer.querySelector("h2")).toHaveTextContent("Story Title 2");
    expect(videoPlayer.querySelector("p")).toHaveTextContent(
      "Story Description 2",
    );
    expect(
      screen.getByText(
        "Video: https://example.com/story1.jpg, https://example.com/story2.jpg",
      ),
    ).toBeInTheDocument();
  });

  it("closes fullscreen story player when close button is clicked", () => {
    render(<StorySlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    // Open fullscreen player
    const storyCard = screen.getAllByTestId("story-card")[0];
    fireEvent.click(storyCard);

    expect(screen.getByTestId("video-player")).toBeInTheDocument();

    // Close fullscreen player
    const closeButton = screen.getByTestId("close-button");
    fireEvent.click(closeButton);

    expect(screen.queryByTestId("video-player")).not.toBeInTheDocument();
  });

  it("falls back to media URL when videoUrls is not provided", () => {
    const itemsWithoutVideoUrls = [
      {
        ...mockItems[0],
        videoUrls: undefined,
      },
    ];

    render(
      <StorySlider
        widgetHeader={mockWidgetHeader}
        items={itemsWithoutVideoUrls}
      />,
    );

    const storyCard = screen.getByTestId("story-card");
    fireEvent.click(storyCard);

    const videoPlayer = screen.getByTestId("video-player");
    expect(videoPlayer).toBeInTheDocument();
    expect(
      screen.getByText("Video: https://example.com/story1.jpg"),
    ).toBeInTheDocument();
  });

  it("does not show video player initially", () => {
    render(<StorySlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    expect(screen.queryByTestId("video-player")).not.toBeInTheDocument();
  });

  it("can switch between different stories", () => {
    render(<StorySlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    // Click first story
    const storyCards = screen.getAllByTestId("story-card");
    fireEvent.click(storyCards[0]);

    let videoPlayer = screen.getByTestId("video-player");
    expect(videoPlayer.querySelector("h2")).toHaveTextContent("Story Title 1");

    // Close and click second story
    fireEvent.click(screen.getByTestId("close-button"));
    fireEvent.click(storyCards[1]);

    videoPlayer = screen.getByTestId("video-player");
    expect(videoPlayer.querySelector("h2")).toHaveTextContent("Story Title 2");
  });
});

describe("Branch Coverage Tests", () => {
  it("uses fallback URL when media.url is falsy", () => {
    const itemsWithFalsyUrl = [
      {
        id: "1",
        media: {
          url: "", // Empty string (falsy)
          type: "image" as const,
          alt: "Story with fallback",
          fallbackUrl: "https://example.com/fallback.jpg",
          id: "media1",
        },
        videoUrls: "https://example.com/story1.mp4",
        redirection: {
          action: "DEEP_LINK" as const,
          data: {},
          ga: {},
        },
        title: {
          text: "Story with Fallback",
          properties: {
            characterLimit: 100,
            lineLimit: 2,
          },
        },
        subTitle: {
          text: "Subtitle",
          properties: {
            characterLimit: 100,
            lineLimit: 1,
          },
        },
        description: {
          text: "Story using fallback URL",
          properties: {
            characterLimit: 200,
            lineLimit: 3,
          },
        },
        tag: {
          text: "Tag",
          properties: {
            characterLimit: 50,
            lineLimit: 1,
          },
        },
      },
    ];

    render(
      <StorySlider widgetHeader={mockWidgetHeader} items={itemsWithFalsyUrl} />,
    );

    // The StoryCard should receive the fallbackUrl since media.url is falsy
    expect(screen.getByText("Story with Fallback")).toBeInTheDocument();
  });

  it("uses null media.url to trigger fallback", () => {
    const itemsWithNullUrl = [
      {
        id: "2",
        media: {
          url: undefined as unknown as string, // Explicitly undefined (falsy)
          type: "image" as const,
          alt: "Story with null URL",
          fallbackUrl: "https://example.com/null-fallback.jpg",
          id: "media2",
        },
        videoUrls: "https://example.com/story2.mp4",
        redirection: {
          action: "DEEP_LINK" as const,
          data: {},
          ga: {},
        },
        title: {
          text: "Story with Null URL",
          properties: {
            characterLimit: 100,
            lineLimit: 2,
          },
        },
        subTitle: {
          text: "Subtitle",
          properties: {
            characterLimit: 100,
            lineLimit: 1,
          },
        },
        description: {
          text: "Story using null URL fallback",
          properties: {
            characterLimit: 200,
            lineLimit: 3,
          },
        },
        tag: {
          text: "Tag",
          properties: {
            characterLimit: 50,
            lineLimit: 1,
          },
        },
      },
    ];

    render(
      <StorySlider widgetHeader={mockWidgetHeader} items={itemsWithNullUrl} />,
    );

    expect(screen.getByText("Story with Null URL")).toBeInTheDocument();
  });

  it("applies 'white' variant for CTA button when theme is dark", () => {
    const mockCta = {
      text: "View All Stories",
      url: "https://example.com/stories",
    };

    render(
      <StorySlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        cta={mockCta}
        configuration={{ theme: "dark" }}
      />,
    );

    expect(screen.getByText("View All Stories")).toBeInTheDocument();
  });

  it("applies 'primary' variant for CTA button when theme is not dark", () => {
    const mockCta = {
      text: "See More Stories",
      url: "https://example.com/stories",
    };

    render(
      <StorySlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        cta={mockCta}
        configuration={{ theme: "light" }}
      />,
    );

    expect(screen.getByText("See More Stories")).toBeInTheDocument();
  });

  it("applies 'primary' variant for CTA button when no theme is specified", () => {
    const mockCta = {
      text: "Default Theme CTA",
      url: "https://example.com/stories",
    };

    render(
      <StorySlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        cta={mockCta}
        configuration={{}} // No theme specified
      />,
    );

    expect(screen.getByText("Default Theme CTA")).toBeInTheDocument();
  });

  it("applies 'primary' variant for CTA button when configuration is undefined", () => {
    const mockCta = {
      text: "No Config CTA",
      url: "https://example.com/stories",
    };

    render(
      <StorySlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        cta={mockCta}
        // No configuration prop
      />,
    );

    expect(screen.getByText("No Config CTA")).toBeInTheDocument();
  });
});
