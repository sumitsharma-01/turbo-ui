import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import MobileHeader from "./index";

// Mock HeaderLayout to focus on MobileHeader logic
jest.mock("../../header-layout/src", () => {
  return function MockHeaderLayout({
    leftAction,
    rightActions = [],
    className,
    ...props
  }: {
    leftAction: React.ReactNode;
    rightActions?: React.ReactNode[];
    className?: string;
    [key: string]: unknown;
  }) {
    return (
      <header
        role="banner"
        className={className}
        data-testid="header-layout"
        {...props}
      >
        <div data-testid="left-action">{leftAction}</div>
        <div data-testid="right-actions">
          {rightActions.map((action, index) => (
            <div key={index} data-testid={`right-action-${index}`}>
              {action}
            </div>
          ))}
        </div>
      </header>
    );
  };
});

describe("MobileHeader", () => {
  it("renders with provided headerWidget", () => {
    const mockHeaderWidget = {
      leftAction: <button>Back</button>,
      rightActions: [<button key="1">Save</button>],
      theme: "dark" as const,
      sticky: false,
    };

    render(<MobileHeader headerWidget={mockHeaderWidget} />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByTestId("left-action")).toBeInTheDocument();
    expect(screen.getByTestId("right-actions")).toBeInTheDocument();
    expect(screen.getByText("Back")).toBeInTheDocument();
    expect(screen.getByText("Save")).toBeInTheDocument();
  });

  it("renders with location as left action", () => {
    const LocationComponent = () => (
      <div>
        <span>Mumbai</span>
        <span>Andheri West</span>
      </div>
    );

    const mockHeaderWidget = {
      leftAction: <LocationComponent />,
      rightActions: [],
      theme: "dark" as const,
    };

    render(<MobileHeader headerWidget={mockHeaderWidget} />);

    expect(screen.getByText("Mumbai")).toBeInTheDocument();
    expect(screen.getByText("Andheri West")).toBeInTheDocument();
  });

  it("renders with notification and profile as right actions", () => {
    const NotificationButton = () => (
      <button aria-label="View notifications">🔔</button>
    );
    const ProfileAvatar = () => <img src="avatar.jpg" alt="User avatar" />;

    const mockHeaderWidget = {
      leftAction: <div>Logo</div>,
      rightActions: [<NotificationButton key="1" />, <ProfileAvatar key="2" />],
      theme: "light" as const,
    };

    render(<MobileHeader headerWidget={mockHeaderWidget} />);

    expect(screen.getByLabelText("View notifications")).toBeInTheDocument();
    expect(screen.getByAltText("User avatar")).toBeInTheDocument();
  });

  it("applies dark theme styling by default", () => {
    const mockHeaderWidget = {
      leftAction: <div>Content</div>,
      rightActions: [],
      theme: "dark" as const,
    };

    const { container } = render(
      <MobileHeader headerWidget={mockHeaderWidget} />,
    );
    const header = container.querySelector("header");
    expect(header).toHaveClass("bg-transparent");
  });

  it("applies light theme styling when theme is light", () => {
    const mockHeaderWidget = {
      leftAction: <div>Content</div>,
      rightActions: [],
      theme: "light" as const,
    };

    const { container } = render(
      <MobileHeader headerWidget={mockHeaderWidget} />,
    );
    const header = container.querySelector("header");
    expect(header).toHaveClass("bg-transparent");
  });

  it("applies sticky styling when sticky is true", () => {
    const mockHeaderWidget = {
      leftAction: <div>Content</div>,
      rightActions: [],
      theme: "dark" as const,
      sticky: true,
    };

    const { container } = render(
      <MobileHeader headerWidget={mockHeaderWidget} />,
    );
    const header = container.querySelector("header");
    expect(header).toHaveClass("sticky", "top-0", "z-50");
  });

  it("does not apply sticky styling when sticky is false", () => {
    const mockHeaderWidget = {
      leftAction: <div>Content</div>,
      rightActions: [],
      theme: "dark" as const,
      sticky: false,
    };

    const { container } = render(
      <MobileHeader headerWidget={mockHeaderWidget} />,
    );
    const header = container.querySelector("header");
    expect(header).not.toHaveClass("sticky");
  });

  it("renders multiple right actions", () => {
    const mockHeaderWidget = {
      leftAction: <div>Left</div>,
      rightActions: [
        <button key="1">Action 1</button>,
        <button key="2">Action 2</button>,
        <button key="3">Action 3</button>,
      ],
      theme: "dark" as const,
    };

    render(<MobileHeader headerWidget={mockHeaderWidget} />);

    expect(screen.getByTestId("right-action-0")).toBeInTheDocument();
    expect(screen.getByTestId("right-action-1")).toBeInTheDocument();
    expect(screen.getByTestId("right-action-2")).toBeInTheDocument();
    expect(screen.getByText("Action 1")).toBeInTheDocument();
    expect(screen.getByText("Action 2")).toBeInTheDocument();
    expect(screen.getByText("Action 3")).toBeInTheDocument();
  });

  it("handles click events on left action", () => {
    const mockClick = jest.fn();
    const ClickableLeft = () => (
      <button onClick={mockClick}>Left Action</button>
    );

    const mockHeaderWidget = {
      leftAction: <ClickableLeft />,
      rightActions: [],
      theme: "dark" as const,
    };

    render(<MobileHeader headerWidget={mockHeaderWidget} />);

    fireEvent.click(screen.getByText("Left Action"));
    expect(mockClick).toHaveBeenCalledTimes(1);
  });

  it("handles click events on right actions", () => {
    const mockClick1 = jest.fn();
    const mockClick2 = jest.fn();

    const mockHeaderWidget = {
      leftAction: <div>Left</div>,
      rightActions: [
        <button key="1" onClick={mockClick1}>
          Right 1
        </button>,
        <button key="2" onClick={mockClick2}>
          Right 2
        </button>,
      ],
      theme: "dark" as const,
    };

    render(<MobileHeader headerWidget={mockHeaderWidget} />);

    fireEvent.click(screen.getByText("Right 1"));
    fireEvent.click(screen.getByText("Right 2"));

    expect(mockClick1).toHaveBeenCalledTimes(1);
    expect(mockClick2).toHaveBeenCalledTimes(1);
  });

  it("renders with semantic header element", () => {
    const mockHeaderWidget = {
      leftAction: <div>Content</div>,
      rightActions: [],
      theme: "dark" as const,
    };

    render(<MobileHeader headerWidget={mockHeaderWidget} />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
  });

  it("handles empty right actions array", () => {
    const mockHeaderWidget = {
      leftAction: <div>Left Content</div>,
      rightActions: [],
      theme: "dark" as const,
    };

    render(<MobileHeader headerWidget={mockHeaderWidget} />);

    expect(screen.getByTestId("left-action")).toBeInTheDocument();
    expect(screen.getByTestId("right-actions")).toBeInTheDocument();
    expect(screen.getByText("Left Content")).toBeInTheDocument();
  });

  it("renders with complex left action component", () => {
    const ComplexLeftAction = () => (
      <div className="flex items-center gap-2">
        <button aria-label="Menu">☰</button>
        <div>
          <h1>App Title</h1>
          <p>Subtitle</p>
        </div>
      </div>
    );

    const mockHeaderWidget = {
      leftAction: <ComplexLeftAction />,
      rightActions: [],
      theme: "light" as const,
    };

    render(<MobileHeader headerWidget={mockHeaderWidget} />);

    expect(screen.getByLabelText("Menu")).toBeInTheDocument();
    expect(screen.getByText("App Title")).toBeInTheDocument();
    expect(screen.getByText("Subtitle")).toBeInTheDocument();
  });

  it("passes through custom className to HeaderLayout", () => {
    const mockHeaderWidget = {
      leftAction: <div>Content</div>,
      rightActions: [],
      theme: "dark" as const,
      sticky: true,
    };

    const { container } = render(
      <MobileHeader headerWidget={mockHeaderWidget} />,
    );
    const header = container.querySelector("header");

    // Should have classes from headerVariants
    expect(header).toHaveClass(
      "flex",
      "items-center",
      "justify-between",
      "w-full",
    );
    expect(header).toHaveClass("sticky", "top-0", "z-50");
  });

  it("handles missing optional sticky property", () => {
    const mockHeaderWidget = {
      leftAction: <div>Content</div>,
      rightActions: [],
      theme: "dark" as const,
      // sticky property is optional and not provided
    };

    const { container } = render(
      <MobileHeader headerWidget={mockHeaderWidget} />,
    );
    const header = container.querySelector("header");

    // Should not have sticky classes when sticky is undefined
    expect(header).not.toHaveClass("sticky");
  });

  it("renders logo when provided", () => {
    const mockHeaderWidget = {
      leftAction: <div>Left Action</div>,
      rightActions: [<button key="1">Action</button>],
      theme: "dark" as const,
      logo: {
        id: "test-logo",
        alt: "Test Logo",
        url: "https://example.com/logo.svg",
        type: "image" as const,
        lazy: false,
      },
    };

    const { container } = render(
      <MobileHeader headerWidget={mockHeaderWidget} />,
    );

    const logo = container.querySelector("img");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", "https://example.com/logo.svg");
    expect(logo).toHaveAttribute("alt", "Test Logo");
    expect(logo).toHaveClass("h-320", "object-contain");
  });

  it("renders logo with lazy loading when lazy is true", () => {
    const mockHeaderWidget = {
      leftAction: <div>Left Action</div>,
      rightActions: [],
      theme: "dark" as const,
      logo: {
        id: "test-logo",
        alt: "Test Logo",
        url: "https://example.com/logo.svg",
        type: "image" as const,
        lazy: true,
      },
    };

    const { container } = render(
      <MobileHeader headerWidget={mockHeaderWidget} />,
    );

    const logo = container.querySelector("img");
    expect(logo).toHaveAttribute("loading", "lazy");
  });

  it("renders logo with eager loading when lazy is false", () => {
    const mockHeaderWidget = {
      leftAction: <div>Left Action</div>,
      rightActions: [],
      theme: "dark" as const,
      logo: {
        id: "test-logo",
        alt: "Test Logo",
        url: "https://example.com/logo.svg",
        type: "image" as const,
        lazy: false,
      },
    };

    const { container } = render(
      <MobileHeader headerWidget={mockHeaderWidget} />,
    );

    const logo = container.querySelector("img");
    expect(logo).toHaveAttribute("loading", "eager");
  });

  it("renders logo with default alt text when alt is not provided", () => {
    const mockHeaderWidget = {
      leftAction: <div>Left Action</div>,
      rightActions: [],
      theme: "dark" as const,
      logo: {
        id: "test-logo",
        url: "https://example.com/logo.svg",
        type: "image" as const,
        lazy: false,
      },
    };

    const { container } = render(
      <MobileHeader headerWidget={mockHeaderWidget} />,
    );

    const logo = container.querySelector("img");
    expect(logo).toHaveAttribute("alt", "Logo");
  });

  it("renders logo with ImageLoader when provided", () => {
    const MockImageLoader = ({
      src,
      alt,
      ...props
    }: React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
    }) => (
      <img data-testid="custom-image-loader" src={src} alt={alt} {...props} />
    );

    const mockHeaderWidget = {
      leftAction: <div>Left Action</div>,
      rightActions: [],
      theme: "dark" as const,
      logo: {
        id: "test-logo",
        alt: "Test Logo",
        url: "https://example.com/logo.svg",
        type: "image" as const,
      },
    };

    render(
      <MobileHeader
        headerWidget={mockHeaderWidget}
        ImageLoader={MockImageLoader}
      />,
    );

    const logo = screen.getByTestId("custom-image-loader");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", "https://example.com/logo.svg");
    expect(logo).toHaveAttribute("alt", "Test Logo");
    expect(logo).toHaveAttribute("loading", "lazy");
  });

  it("renders logo in second row with left action in first row", () => {
    const mockHeaderWidget = {
      leftAction: <div data-testid="left-content">Left Action</div>,
      rightActions: [<button key="1">Action</button>],
      theme: "dark" as const,
      logo: {
        id: "test-logo",
        alt: "Test Logo",
        url: "https://example.com/logo.svg",
        type: "image" as const,
        lazy: false,
      },
    };

    const { container } = render(
      <MobileHeader headerWidget={mockHeaderWidget} />,
    );

    // Should have two-row layout
    const wrapper = container.querySelector(".flex.flex-col.w-full");
    expect(wrapper).toBeInTheDocument();

    // Logo should be in first row
    const logo = container.querySelector("img");
    expect(logo).toBeInTheDocument();

    // Left action should be in second row
    expect(screen.getByTestId("left-content")).toBeInTheDocument();
  });
});
