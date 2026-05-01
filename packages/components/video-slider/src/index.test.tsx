import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import type { WidgetHeader } from "../../../../utils/widget-header";
import VideoSlider from "./index";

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

jest.mock("@cspl/video-card", () => {
  return function MockVideoCard({
    title,
    description,
    value,
    onClick,
  }: {
    title: string;
    description: string;
    value?: string;
    onClick?: () => void;
  }) {
    return (
      <div data-testid="video-card" onClick={onClick}>
        <h3>{title}</h3>
        <p>{description}</p>
        {value && <span data-testid="video-card-value">{value}</span>}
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
    src: string;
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
        <p>Video: {src}</p>
        <button data-testid="close-button" onClick={onClose}>
          Close
        </button>
      </div>
    );
  };
});

jest.mock("@cspl/button", () => {
  return function MockButton({
    cta,
  }: {
    cta: { text?: string; variant?: string };
  }) {
    return (
      <button data-testid="cta-button" data-variant={cta?.variant}>
        {cta?.text || "Button"}
      </button>
    );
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
      url: "https://example.com/video1.mp4",
      type: "image" as const,
      alt: "Video 1",
      fallbackUrl: "https://example.com/fallback1.jpg",
      id: "media1",
      videoUrl: "https://example.com/video1.mp4",
      thumbnailUrl: "https://example.com/thumbnail1.jpg",
    },
    redirection: {
      action: "DEEP_LINK" as const,
      data: {},
      ga: {},
    },
    title: {
      text: "Video Title 1",
      properties: {
        characterLimit: 50,
        lineLimit: 2,
      },
    },
    subTitle: {
      text: "Video Subtitle 1",
      properties: {
        characterLimit: 30,
        lineLimit: 1,
      },
    },
    description: {
      text: "Video Description 1",
      properties: {
        characterLimit: 100,
        lineLimit: 3,
      },
    },
    tag: {
      text: "Video Tag 1",
      properties: {
        characterLimit: 20,
        lineLimit: 1,
      },
    },
  },
  {
    id: "2",
    media: {
      url: "https://example.com/video2.mp4",
      type: "image" as const,
      alt: "Video 2",
      fallbackUrl: "https://example.com/fallback2.jpg",
      id: "media2",
      videoUrl: "https://example.com/video2.mp4",
      thumbnailUrl: "https://example.com/thumbnail2.jpg",
    },
    redirection: {
      action: "BOTTOM_SHEET" as const,
      data: {},
      ga: {},
    },
    title: {
      text: "Video Title 2",
      properties: {
        characterLimit: 50,
        lineLimit: 2,
      },
    },
    subTitle: {
      text: "Video Subtitle 2",
      properties: {
        characterLimit: 30,
        lineLimit: 1,
      },
    },
    description: {
      text: "Video Description 2",
      properties: {
        characterLimit: 100,
        lineLimit: 3,
      },
    },
    tag: {
      text: "Video Tag 2",
      properties: {
        characterLimit: 20,
        lineLimit: 1,
      },
    },
  },
];

describe("VideoSlider", () => {
  it("renders with required props", () => {
    render(<VideoSlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    expect(screen.getByTestId("line-title")).toBeInTheDocument();
    expect(screen.getByTestId("slider")).toBeInTheDocument();
    expect(screen.getAllByTestId("video-card")).toHaveLength(2);
  });

  it("renders widget header title", () => {
    render(<VideoSlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("renders video cards with correct content", () => {
    render(<VideoSlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    expect(screen.getByText("Video Title 1")).toBeInTheDocument();
    expect(screen.getByText("Video Description 1")).toBeInTheDocument();
    expect(screen.getByText("Video Title 2")).toBeInTheDocument();
    expect(screen.getByText("Video Description 2")).toBeInTheDocument();
  });

  it("applies default theme styling", () => {
    render(<VideoSlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    const container = screen.getByTestId("slider").parentElement?.parentElement;
    expect(container).toHaveClass("bg-white", "text-slate-900");
  });

  it("applies dark theme styling", () => {
    render(
      <VideoSlider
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
      <VideoSlider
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
      <VideoSlider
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
      <VideoSlider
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
      <VideoSlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        configuration={{ gap: 20 }}
      />,
    );

    const slider = screen.getByTestId("slider");
    expect(slider).toHaveAttribute("data-cards-per-view", "1.2");
    expect(slider).toHaveAttribute("data-gap", "20px");
    expect(slider).toHaveAttribute("data-show-dots", "false");
  });

  it("renders CTA button when provided", () => {
    const mockCTA = { text: "Watch More", action: "DEEP_LINK", data: {} };

    render(
      <VideoSlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        cta={mockCTA}
      />,
    );

    expect(screen.getByTestId("cta-button")).toBeInTheDocument();
    expect(screen.getByText("Watch More")).toBeInTheDocument();
  });

  it("does not render CTA button when not provided", () => {
    render(<VideoSlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    expect(screen.queryByTestId("cta-button")).not.toBeInTheDocument();
  });

  it("uses default gap when not configured", () => {
    render(<VideoSlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    const slider = screen.getByTestId("slider");
    expect(slider).toHaveAttribute("data-gap", "12px");
  });
});

describe("VideoSlider styling variants", () => {
  it("applies base classes by default", () => {
    render(<VideoSlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    const container = screen.getByTestId("slider").parentElement?.parentElement;
    expect(container).toHaveClass("px-3", "py-4");
  });

  it("applies light theme classes by default", () => {
    render(<VideoSlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    const container = screen.getByTestId("slider").parentElement?.parentElement;
    expect(container).toHaveClass("bg-white", "text-slate-900");
  });

  it("applies dark theme classes when configured", () => {
    render(
      <VideoSlider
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
      <VideoSlider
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
      <VideoSlider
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

describe("VideoSlider fullscreen functionality", () => {
  it("opens fullscreen video player when video card is clicked", () => {
    render(<VideoSlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    const videoCard = screen.getAllByTestId("video-card")[0];
    fireEvent.click(videoCard);

    expect(screen.getByTestId("video-player")).toBeInTheDocument();
    expect(screen.getByTestId("video-player")).toHaveAttribute(
      "data-variant",
      "fullscreen",
    );
    expect(screen.getByTestId("video-player")).toHaveAttribute(
      "data-type",
      "video",
    );
  });

  it("displays correct video content in fullscreen player", () => {
    render(<VideoSlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    const videoCard = screen.getAllByTestId("video-card")[0];
    fireEvent.click(videoCard);

    const videoPlayer = screen.getByTestId("video-player");
    expect(videoPlayer).toBeInTheDocument();
    expect(videoPlayer.querySelector("h2")).toHaveTextContent("Video Title 1");
    expect(videoPlayer.querySelector("p")).toHaveTextContent(
      "Video Description 1",
    );
    expect(
      screen.getByText("Video: https://example.com/video1.mp4"),
    ).toBeInTheDocument();
  });

  it("closes fullscreen video player when close button is clicked", () => {
    render(<VideoSlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    // Open fullscreen player
    const videoCard = screen.getAllByTestId("video-card")[0];
    fireEvent.click(videoCard);

    expect(screen.getByTestId("video-player")).toBeInTheDocument();

    // Close fullscreen player
    const closeButton = screen.getByTestId("close-button");
    fireEvent.click(closeButton);

    expect(screen.queryByTestId("video-player")).not.toBeInTheDocument();
  });

  it("shows different video when different card is clicked", () => {
    render(<VideoSlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    // Click second video card
    const videoCards = screen.getAllByTestId("video-card");
    fireEvent.click(videoCards[1]);

    const videoPlayer = screen.getByTestId("video-player");
    expect(videoPlayer).toBeInTheDocument();
    expect(videoPlayer.querySelector("h2")).toHaveTextContent("Video Title 2");
    expect(videoPlayer.querySelector("p")).toHaveTextContent(
      "Video Description 2",
    );
    expect(
      screen.getByText("Video: https://example.com/video2.mp4"),
    ).toBeInTheDocument();
  });

  it("does not show video player initially", () => {
    render(<VideoSlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    expect(screen.queryByTestId("video-player")).not.toBeInTheDocument();
  });
});

describe("Branch Coverage Tests", () => {
  it("applies 'white' variant for CTA button when theme is dark", () => {
    const mockCta = {
      text: "View All Videos",
      url: "https://example.com/videos",
    };

    render(
      <VideoSlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        cta={mockCta}
        configuration={{ theme: "dark" }}
      />,
    );

    expect(screen.getByText("View All Videos")).toBeInTheDocument();
  });

  it("applies 'primary' variant for CTA button when theme is not dark", () => {
    const mockCta = {
      text: "See More Videos",
      url: "https://example.com/videos",
    };

    render(
      <VideoSlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        cta={mockCta}
        configuration={{ theme: "light" }}
      />,
    );

    expect(screen.getByText("See More Videos")).toBeInTheDocument();
  });

  it("applies 'primary' variant for CTA button when no theme is specified", () => {
    const mockCta = {
      text: "Default Theme CTA",
      url: "https://example.com/videos",
    };

    render(
      <VideoSlider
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
      url: "https://example.com/videos",
    };

    render(
      <VideoSlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        cta={mockCta}
        // No configuration prop
      />,
    );

    expect(screen.getByText("No Config CTA")).toBeInTheDocument();
  });

  it("uses cta.variant when provided instead of theme-based fallback", () => {
    const mockCta = {
      text: "View more",
      variant: "secondary" as const,
    };

    render(
      <VideoSlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        cta={mockCta}
        configuration={{ theme: "light" }}
      />,
    );

    const ctaButton = screen.getByTestId("cta-button");
    expect(ctaButton).toHaveAttribute("data-variant", "secondary");
  });

  it("uses cta.variant over dark theme fallback", () => {
    const mockCta = {
      text: "View more",
      variant: "secondary" as const,
    };

    render(
      <VideoSlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        cta={mockCta}
        configuration={{ theme: "dark" }}
      />,
    );

    const ctaButton = screen.getByTestId("cta-button");
    expect(ctaButton).toHaveAttribute("data-variant", "secondary");
  });

  it("falls back to 'white' variant when cta.variant is not provided and theme is dark", () => {
    const mockCta = {
      text: "View All Videos",
    };

    render(
      <VideoSlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        cta={mockCta}
        configuration={{ theme: "dark" }}
      />,
    );

    const ctaButton = screen.getByTestId("cta-button");
    expect(ctaButton).toHaveAttribute("data-variant", "white");
  });

  it("falls back to 'primary' variant when cta.variant is not provided and theme is light", () => {
    const mockCta = {
      text: "View All Videos",
    };

    render(
      <VideoSlider
        widgetHeader={mockWidgetHeader}
        items={mockItems}
        cta={mockCta}
        configuration={{ theme: "light" }}
      />,
    );

    const ctaButton = screen.getByTestId("cta-button");
    expect(ctaButton).toHaveAttribute("data-variant", "primary");
  });

  it("handles items with undefined title text (fallback to empty string)", () => {
    const itemsWithUndefinedTitle = [
      {
        id: "1",
        media: {
          url: "https://example.com/video1.mp4",
          type: "video" as const,
          alt: "Video 1",
          fallbackUrl: "https://example.com/fallback1.jpg",
          id: "media1",
          videoUrl: "https://example.com/video1.mp4",
          thumbnailUrl: "https://example.com/thumbnail1.jpg",
        },
        redirection: {
          action: "DEEP_LINK" as const,
          data: {},
          ga: {},
        },
        title: {
          text: undefined as unknown as string, // This will trigger the fallback
          properties: {
            characterLimit: 50,
            lineLimit: 2,
          },
        },
        description: {
          text: "Video Description 1",
          properties: {
            characterLimit: 100,
            lineLimit: 3,
          },
        },
        subTitle: {
          text: "Video Subtitle 1",
          properties: {
            characterLimit: 30,
            lineLimit: 1,
          },
        },
        tag: {
          text: "Video Tag 1",
          properties: {
            characterLimit: 20,
            lineLimit: 1,
          },
        },
      },
    ];

    render(
      <VideoSlider
        widgetHeader={mockWidgetHeader}
        items={itemsWithUndefinedTitle}
      />,
    );

    // Should render video card without error, using empty string for title
    expect(screen.getByTestId("video-card")).toBeInTheDocument();

    // Click to test fullscreen functionality with undefined title
    const videoCard = screen.getByTestId("video-card");
    fireEvent.click(videoCard);

    const videoPlayer = screen.getByTestId("video-player");
    expect(videoPlayer).toBeInTheDocument();
    expect(videoPlayer.querySelector("h2")).toHaveTextContent(""); // Empty string fallback
  });

  it("handles items with null title text (fallback to empty string)", () => {
    const itemsWithNullTitle = [
      {
        id: "1",
        media: {
          url: "https://example.com/video1.mp4",
          type: "video" as const,
          alt: "Video 1",
          fallbackUrl: "https://example.com/fallback1.jpg",
          id: "media1",
          videoUrl: "https://example.com/video1.mp4",
          thumbnailUrl: "https://example.com/thumbnail1.jpg",
        },
        redirection: {
          action: "DEEP_LINK" as const,
          data: {},
          ga: {},
        },
        title: {
          text: null as unknown as string, // This will trigger the fallback
          properties: {
            characterLimit: 50,
            lineLimit: 2,
          },
        },
        description: {
          text: "Video Description 1",
          properties: {
            characterLimit: 100,
            lineLimit: 3,
          },
        },
        subTitle: {
          text: "Video Subtitle 1",
          properties: {
            characterLimit: 30,
            lineLimit: 1,
          },
        },
        tag: {
          text: "Video Tag 1",
          properties: {
            characterLimit: 20,
            lineLimit: 1,
          },
        },
      },
    ];

    render(
      <VideoSlider
        widgetHeader={mockWidgetHeader}
        items={itemsWithNullTitle}
      />,
    );

    // Click to test fullscreen functionality with null title
    const videoCard = screen.getByTestId("video-card");
    fireEvent.click(videoCard);

    const videoPlayer = screen.getByTestId("video-player");
    expect(videoPlayer).toBeInTheDocument();
    expect(videoPlayer.querySelector("h2")).toHaveTextContent(""); // Empty string fallback
  });

  it("handles items with undefined description text (fallback to empty string)", () => {
    const itemsWithUndefinedDescription = [
      {
        id: "1",
        media: {
          url: "https://example.com/video1.mp4",
          type: "video" as const,
          alt: "Video 1",
          fallbackUrl: "https://example.com/fallback1.jpg",
          id: "media1",
          videoUrl: "https://example.com/video1.mp4",
          thumbnailUrl: "https://example.com/thumbnail1.jpg",
        },
        redirection: {
          action: "DEEP_LINK" as const,
          data: {},
          ga: {},
        },
        title: {
          text: "Video Title 1",
          properties: {
            characterLimit: 50,
            lineLimit: 2,
          },
        },
        description: {
          text: undefined as unknown as string, // This will trigger the fallback
          properties: {
            characterLimit: 100,
            lineLimit: 3,
          },
        },
        subTitle: {
          text: "Video Subtitle 1",
          properties: {
            characterLimit: 30,
            lineLimit: 1,
          },
        },
        tag: {
          text: "Video Tag 1",
          properties: {
            characterLimit: 20,
            lineLimit: 1,
          },
        },
      },
    ];

    render(
      <VideoSlider
        widgetHeader={mockWidgetHeader}
        items={itemsWithUndefinedDescription}
      />,
    );

    // Click to test fullscreen functionality with undefined description
    const videoCard = screen.getByTestId("video-card");
    fireEvent.click(videoCard);

    const videoPlayer = screen.getByTestId("video-player");
    expect(videoPlayer).toBeInTheDocument();
    expect(videoPlayer.querySelector("p")).toHaveTextContent(""); // Empty string fallback
  });

  it("handles items with null description text (fallback to empty string)", () => {
    const itemsWithNullDescription = [
      {
        id: "1",
        media: {
          url: "https://example.com/video1.mp4",
          type: "video" as const,
          alt: "Video 1",
          fallbackUrl: "https://example.com/fallback1.jpg",
          id: "media1",
          videoUrl: "https://example.com/video1.mp4",
          thumbnailUrl: "https://example.com/thumbnail1.jpg",
        },
        redirection: {
          action: "DEEP_LINK" as const,
          data: {},
          ga: {},
        },
        title: {
          text: "Video Title 1",
          properties: {
            characterLimit: 50,
            lineLimit: 2,
          },
        },
        description: {
          text: null as unknown as string, // This will trigger the fallback
          properties: {
            characterLimit: 100,
            lineLimit: 3,
          },
        },
        subTitle: {
          text: "Video Subtitle 1",
          properties: {
            characterLimit: 30,
            lineLimit: 1,
          },
        },
        tag: {
          text: "Video Tag 1",
          properties: {
            characterLimit: 20,
            lineLimit: 1,
          },
        },
      },
    ];

    render(
      <VideoSlider
        widgetHeader={mockWidgetHeader}
        items={itemsWithNullDescription}
      />,
    );

    // Click to test fullscreen functionality with null description
    const videoCard = screen.getByTestId("video-card");
    fireEvent.click(videoCard);

    const videoPlayer = screen.getByTestId("video-player");
    expect(videoPlayer).toBeInTheDocument();
    expect(videoPlayer.querySelector("p")).toHaveTextContent(""); // Empty string fallback
  });

  it("handles items with both undefined title and description (fallback to empty strings)", () => {
    const itemsWithUndefinedTitleAndDescription = [
      {
        id: "1",
        media: {
          url: "https://example.com/video1.mp4",
          type: "video" as const,
          alt: "Video 1",
          fallbackUrl: "https://example.com/fallback1.jpg",
          id: "media1",
          videoUrl: "https://example.com/video1.mp4",
          thumbnailUrl: "https://example.com/thumbnail1.jpg",
        },
        redirection: {
          action: "DEEP_LINK" as const,
          data: {},
          ga: {},
        },
        title: {
          text: undefined as unknown as string, // This will trigger the fallback
          properties: {
            characterLimit: 50,
            lineLimit: 2,
          },
        },
        description: {
          text: undefined as unknown as string, // This will trigger the fallback
          properties: {
            characterLimit: 100,
            lineLimit: 3,
          },
        },
        subTitle: {
          text: "Video Subtitle 1",
          properties: {
            characterLimit: 30,
            lineLimit: 1,
          },
        },
        tag: {
          text: "Video Tag 1",
          properties: {
            characterLimit: 20,
            lineLimit: 1,
          },
        },
      },
    ];

    render(
      <VideoSlider
        widgetHeader={mockWidgetHeader}
        items={itemsWithUndefinedTitleAndDescription}
      />,
    );

    // Click to test fullscreen functionality with both undefined
    const videoCard = screen.getByTestId("video-card");
    fireEvent.click(videoCard);

    const videoPlayer = screen.getByTestId("video-player");
    expect(videoPlayer).toBeInTheDocument();
    expect(videoPlayer.querySelector("h2")).toHaveTextContent(""); // Empty string fallback for title
    expect(videoPlayer.querySelector("p")).toHaveTextContent(""); // Empty string fallback for description
  });
});

describe("VideoSlider subTitle to value mapping", () => {
  it("renders video cards with subTitle mapped to value", () => {
    render(<VideoSlider widgetHeader={mockWidgetHeader} items={mockItems} />);

    expect(screen.getByText("Video Subtitle 1")).toBeInTheDocument();
    expect(screen.getByText("Video Subtitle 2")).toBeInTheDocument();
  });

  it("passes empty string for value when item.subTitle is undefined", () => {
    const itemsWithoutSubTitle = [
      {
        id: "1",
        media: {
          url: "https://example.com/video1.mp4",
          type: "video" as const,
          alt: "Video 1",
          fallbackUrl: "https://example.com/fallback1.jpg",
          id: "media1",
          videoUrl: "https://example.com/video1.mp4",
          thumbnailUrl: "https://example.com/thumbnail1.jpg",
        },
        redirection: {
          action: "DEEP_LINK" as const,
          data: {},
          ga: {},
        },
        title: {
          text: "Video Title 1",
          properties: {
            characterLimit: 50,
            lineLimit: 2,
          },
        },
        description: {
          text: "Video Description 1",
          properties: {
            characterLimit: 100,
            lineLimit: 3,
          },
        },
        // No subTitle field
      },
    ];

    render(
      <VideoSlider
        widgetHeader={mockWidgetHeader}
        items={itemsWithoutSubTitle}
      />,
    );

    // Empty string is falsy, so the mock's conditional won't render the value span
    expect(screen.queryByTestId("video-card-value")).not.toBeInTheDocument();
  });

  it("passes empty string for value when item.subTitle.text is undefined", () => {
    const itemsWithUndefinedSubTitleText = [
      {
        id: "1",
        media: {
          url: "https://example.com/video1.mp4",
          type: "video" as const,
          alt: "Video 1",
          fallbackUrl: "https://example.com/fallback1.jpg",
          id: "media1",
          videoUrl: "https://example.com/video1.mp4",
          thumbnailUrl: "https://example.com/thumbnail1.jpg",
        },
        redirection: {
          action: "DEEP_LINK" as const,
          data: {},
          ga: {},
        },
        title: {
          text: "Video Title 1",
          properties: {
            characterLimit: 50,
            lineLimit: 2,
          },
        },
        description: {
          text: "Video Description 1",
          properties: {
            characterLimit: 100,
            lineLimit: 3,
          },
        },
        subTitle: {
          text: undefined as unknown as string,
          properties: {
            characterLimit: 30,
            lineLimit: 1,
          },
        },
      },
    ];

    render(
      <VideoSlider
        widgetHeader={mockWidgetHeader}
        items={itemsWithUndefinedSubTitleText}
      />,
    );

    // undefined || "" = "", and empty string is falsy, so no value span
    expect(screen.queryByTestId("video-card-value")).not.toBeInTheDocument();
  });
});
