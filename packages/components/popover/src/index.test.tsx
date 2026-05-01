import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Popover, PopoverTrigger, PopoverHeader, PopoverFooter } from "./index";

// Mock the IconButton component
jest.mock("@cspl/icon-button", () => {
  return function MockIconButton({
    onClick,
    icon,
    "data-testid": testId,
    "aria-label": ariaLabel,
  }: {
    onClick?: () => void;
    icon?: string;
    theme?: string;
    "data-testid"?: string;
    "aria-label"?: string;
    size?: string;
  }) {
    return (
      <button onClick={onClick} data-testid={testId} aria-label={ariaLabel}>
        <i className={icon} />
      </button>
    );
  };
});

// Mock the Button component
jest.mock("@cspl/button", () => {
  return function MockButton({
    onClick,
    cta,
    "data-testid": testId,
    className,
  }: {
    onClick?: () => void;
    cta: { text: string; variant?: string; size?: string };
    "data-testid"?: string;
    className?: string;
  }) {
    return (
      <button onClick={onClick} data-testid={testId} className={className}>
        {cta.text}
      </button>
    );
  };
});

// Mock the LinkButton component
jest.mock("@cspl/link-button", () => {
  return function MockLinkButton({
    widgetHeader,
    onLinkClick,
  }: {
    widgetHeader?: { cta?: { text?: string } };
    onLinkClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    size?: string;
    tone?: string;
  }) {
    return (
      <button
        onClick={(e) =>
          onLinkClick?.(e as unknown as React.MouseEvent<HTMLAnchorElement>)
        }
      >
        {widgetHeader?.cta?.text || "Link"}
      </button>
    );
  };
});

describe("Popover", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe("rendering", () => {
    it("renders nothing when isOpen is false", () => {
      render(
        <Popover isOpen={false}>
          <div>Content</div>
        </Popover>,
      );
      expect(screen.queryByTestId("popover")).not.toBeInTheDocument();
    });

    it("renders popover when isOpen is true", () => {
      render(
        <Popover isOpen={true}>
          <div>Content</div>
        </Popover>,
      );
      expect(screen.getByTestId("popover")).toBeInTheDocument();
    });

    it("renders children content", () => {
      render(
        <Popover isOpen={true}>
          <div data-testid="test-content">Test Content</div>
        </Popover>,
      );
      expect(screen.getByTestId("test-content")).toBeInTheDocument();
      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("renders with custom testId", () => {
      render(
        <Popover isOpen={true} testId="custom-popover">
          <div>Content</div>
        </Popover>,
      );
      expect(screen.getByTestId("custom-popover")).toBeInTheDocument();
    });

    it("renders with default width class w-90", () => {
      render(
        <Popover isOpen={true}>
          <div>Content</div>
        </Popover>,
      );
      const popover = screen.getByTestId("popover");
      expect(popover).toHaveClass("w-90");
    });

    it("renders with custom width class", () => {
      render(
        <Popover isOpen={true} widthClass="w-120">
          <div>Content</div>
        </Popover>,
      );
      const popover = screen.getByTestId("popover");
      expect(popover).toHaveClass("w-120");
    });

    it("renders with custom className", () => {
      render(
        <Popover isOpen={true} className="custom-class">
          <div>Content</div>
        </Popover>,
      );
      const popover = screen.getByTestId("popover");
      expect(popover).toHaveClass("custom-class");
    });
  });

  describe("position", () => {
    it("renders with right position by default", () => {
      render(
        <Popover isOpen={true}>
          <div>Content</div>
        </Popover>,
      );
      const popover = screen.getByTestId("popover");
      expect(popover).toHaveClass("right-0");
    });

    it("renders with left position", () => {
      render(
        <Popover isOpen={true} position="left">
          <div>Content</div>
        </Popover>,
      );
      const popover = screen.getByTestId("popover");
      expect(popover).toHaveClass("left-0");
    });

    it("renders with center position", () => {
      render(
        <Popover isOpen={true} position="center">
          <div>Content</div>
        </Popover>,
      );
      const popover = screen.getByTestId("popover");
      expect(popover).toHaveClass("left-1/2");
      expect(popover).toHaveClass("-translate-x-1/2");
    });
  });

  describe("anchor", () => {
    it("renders anchor by default", () => {
      render(
        <Popover isOpen={true}>
          <div>Content</div>
        </Popover>,
      );
      expect(screen.getByTestId("popover-anchor")).toBeInTheDocument();
    });

    it("does not render anchor when showAnchor is false", () => {
      render(
        <Popover isOpen={true} showAnchor={false}>
          <div>Content</div>
        </Popover>,
      );
      expect(screen.queryByTestId("popover-anchor")).not.toBeInTheDocument();
    });

    it("renders anchor with center position by default", () => {
      render(
        <Popover isOpen={true}>
          <div>Content</div>
        </Popover>,
      );
      const anchor = screen.getByTestId("popover-anchor");
      expect(anchor).toHaveClass("left-1/2");
    });

    it("renders anchor with left position", () => {
      render(
        <Popover isOpen={true} anchorPosition="left">
          <div>Content</div>
        </Popover>,
      );
      const anchor = screen.getByTestId("popover-anchor");
      expect(anchor).toHaveClass("left-6");
    });

    it("renders anchor with right position", () => {
      render(
        <Popover isOpen={true} anchorPosition="right">
          <div>Content</div>
        </Popover>,
      );
      const anchor = screen.getByTestId("popover-anchor");
      expect(anchor).toHaveClass("right-6");
    });
  });

  describe("header", () => {
    it("does not render header when header prop is not provided", () => {
      render(
        <Popover isOpen={true}>
          <div>Content</div>
        </Popover>,
      );
      expect(screen.queryByTestId("popover-header")).not.toBeInTheDocument();
    });

    it("renders header when header prop is provided", () => {
      render(
        <Popover isOpen={true} header={{ title: "Test Title" }}>
          <div>Content</div>
        </Popover>,
      );
      expect(screen.getByTestId("popover-header")).toBeInTheDocument();
      expect(screen.getByText("Test Title")).toBeInTheDocument();
    });

    it("renders header with subtitle", () => {
      render(
        <Popover
          isOpen={true}
          header={{ title: "Title", subtitle: "Subtitle" }}
        >
          <div>Content</div>
        </Popover>,
      );
      expect(screen.getByText("Title")).toBeInTheDocument();
      expect(screen.getByText("Subtitle")).toBeInTheDocument();
    });

    it("renders header with close button when actionType is close", () => {
      render(
        <Popover isOpen={true} header={{ title: "Title", actionType: "close" }}>
          <div>Content</div>
        </Popover>,
      );
      expect(screen.getByTestId("popover-header-close")).toBeInTheDocument();
    });

    it("renders header without action button when actionType is not provided", () => {
      render(
        <Popover isOpen={true} header={{ title: "Title" }}>
          <div>Content</div>
        </Popover>,
      );
      expect(
        screen.queryByTestId("popover-header-close"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("popover-header-link"),
      ).not.toBeInTheDocument();
    });

    it("renders header with link button when actionType is link", () => {
      render(
        <Popover
          isOpen={true}
          header={{ title: "Title", actionType: "link", linkText: "See All" }}
        >
          <div>Content</div>
        </Popover>,
      );
      expect(screen.getByTestId("popover-header-link")).toBeInTheDocument();
      expect(screen.getByText("See All")).toBeInTheDocument();
    });

    it("calls header onActionClick when close button is clicked", () => {
      const onActionClick = jest.fn();
      render(
        <Popover
          isOpen={true}
          header={{ title: "Title", actionType: "close", onActionClick }}
        >
          <div>Content</div>
        </Popover>,
      );
      fireEvent.click(screen.getByTestId("popover-header-close"));
      expect(onActionClick).toHaveBeenCalled();
    });

    it("calls onClose when header close button is clicked and no onActionClick provided", () => {
      const onClose = jest.fn();
      render(
        <Popover
          isOpen={true}
          header={{ title: "Title", actionType: "close" }}
          onClose={onClose}
        >
          <div>Content</div>
        </Popover>,
      );
      fireEvent.click(screen.getByTestId("popover-header-close"));
      expect(onClose).toHaveBeenCalled();
    });
  });

  describe("footer", () => {
    it("does not render footer when footer prop is not provided", () => {
      render(
        <Popover isOpen={true}>
          <div>Content</div>
        </Popover>,
      );
      expect(screen.queryByTestId("popover-footer")).not.toBeInTheDocument();
    });

    it("does not render footer when footer has no buttons", () => {
      render(
        <Popover isOpen={true} footer={{}}>
          <div>Content</div>
        </Popover>,
      );
      expect(screen.queryByTestId("popover-footer")).not.toBeInTheDocument();
    });

    it("renders footer with primary button", () => {
      render(
        <Popover isOpen={true} footer={{ primaryButton: { text: "Primary" } }}>
          <div>Content</div>
        </Popover>,
      );
      expect(screen.getByTestId("popover-footer")).toBeInTheDocument();
      expect(screen.getByTestId("popover-primary-button")).toBeInTheDocument();
    });

    it("renders footer with secondary button", () => {
      render(
        <Popover
          isOpen={true}
          footer={{ secondaryButton: { text: "Secondary" } }}
        >
          <div>Content</div>
        </Popover>,
      );
      expect(screen.getByTestId("popover-footer")).toBeInTheDocument();
      expect(
        screen.getByTestId("popover-secondary-button"),
      ).toBeInTheDocument();
    });

    it("renders footer with both buttons", () => {
      render(
        <Popover
          isOpen={true}
          footer={{
            primaryButton: { text: "Primary" },
            secondaryButton: { text: "Secondary" },
          }}
        >
          <div>Content</div>
        </Popover>,
      );
      expect(screen.getByTestId("popover-primary-button")).toBeInTheDocument();
      expect(
        screen.getByTestId("popover-secondary-button"),
      ).toBeInTheDocument();
    });

    it("calls primary button onClick when clicked", () => {
      const onClick = jest.fn();
      render(
        <Popover
          isOpen={true}
          footer={{ primaryButton: { text: "Primary", onClick } }}
        >
          <div>Content</div>
        </Popover>,
      );
      fireEvent.click(screen.getByTestId("popover-primary-button"));
      expect(onClick).toHaveBeenCalled();
    });

    it("calls secondary button onClick when clicked", () => {
      const onClick = jest.fn();
      render(
        <Popover
          isOpen={true}
          footer={{ secondaryButton: { text: "Secondary", onClick } }}
        >
          <div>Content</div>
        </Popover>,
      );
      fireEvent.click(screen.getByTestId("popover-secondary-button"));
      expect(onClick).toHaveBeenCalled();
    });

    it("renders footer with custom button testIds", () => {
      render(
        <Popover
          isOpen={true}
          footer={{
            primaryButton: { text: "Primary", testId: "custom-primary" },
            secondaryButton: { text: "Secondary", testId: "custom-secondary" },
          }}
        >
          <div>Content</div>
        </Popover>,
      );
      expect(screen.getByTestId("custom-primary")).toBeInTheDocument();
      expect(screen.getByTestId("custom-secondary")).toBeInTheDocument();
    });
  });

  describe("interactions", () => {
    it("calls onClose when clicking outside the panel", () => {
      const onClose = jest.fn();
      render(
        <div>
          <div data-testid="outside">Outside</div>
          <Popover isOpen={true} onClose={onClose}>
            <div>Content</div>
          </Popover>
        </div>,
      );

      // Wait for the delayed event listener to be added
      jest.advanceTimersByTime(150);

      fireEvent.mouseDown(screen.getByTestId("outside"));
      expect(onClose).toHaveBeenCalled();
    });

    it("does not call onClose when clicking inside the panel", () => {
      const onClose = jest.fn();
      render(
        <Popover isOpen={true} onClose={onClose}>
          <div>Content</div>
        </Popover>,
      );

      // Wait for the delayed event listener to be added
      jest.advanceTimersByTime(150);

      fireEvent.mouseDown(screen.getByTestId("popover"));
      expect(onClose).not.toHaveBeenCalled();
    });

    it("does not call onClose when clicking on excluded element", () => {
      const onClose = jest.fn();
      const excludeRef = React.createRef<HTMLDivElement>();

      render(
        <div>
          <div ref={excludeRef} data-testid="excluded-element">
            Excluded
          </div>
          <Popover
            isOpen={true}
            onClose={onClose}
            excludeFromClickOutside={excludeRef}
          >
            <div>Content</div>
          </Popover>
        </div>,
      );

      // Wait for the delayed event listener to be added
      jest.advanceTimersByTime(150);

      fireEvent.mouseDown(screen.getByTestId("excluded-element"));
      expect(onClose).not.toHaveBeenCalled();
    });

    it("calls onClose when pressing Escape key", () => {
      const onClose = jest.fn();
      render(
        <Popover isOpen={true} onClose={onClose}>
          <div>Content</div>
        </Popover>,
      );

      fireEvent.keyDown(document, { key: "Escape" });
      expect(onClose).toHaveBeenCalled();
    });

    it("does not call onClose for non-Escape keys", () => {
      const onClose = jest.fn();
      render(
        <Popover isOpen={true} onClose={onClose}>
          <div>Content</div>
        </Popover>,
      );

      fireEvent.keyDown(document, { key: "Enter" });
      expect(onClose).not.toHaveBeenCalled();
    });

    it("removes event listeners when panel closes", () => {
      const onClose = jest.fn();
      const { rerender } = render(
        <Popover isOpen={true} onClose={onClose}>
          <div>Content</div>
        </Popover>,
      );

      jest.advanceTimersByTime(150);

      rerender(
        <Popover isOpen={false} onClose={onClose}>
          <div>Content</div>
        </Popover>,
      );

      // Panel should not be in the document
      expect(screen.queryByTestId("popover")).not.toBeInTheDocument();
    });
  });

  describe("content area", () => {
    it("renders content area with testId", () => {
      render(
        <Popover isOpen={true}>
          <div>Content</div>
        </Popover>,
      );
      expect(screen.getByTestId("popover-content")).toBeInTheDocument();
    });

    it("applies contentClassName to content area", () => {
      render(
        <Popover isOpen={true} contentClassName="custom-content-class">
          <div>Content</div>
        </Popover>,
      );
      expect(screen.getByTestId("popover-content")).toHaveClass(
        "custom-content-class",
      );
    });

    it("has min-h-70 and max-h-108 classes for height constraints", () => {
      render(
        <Popover isOpen={true}>
          <div>Content</div>
        </Popover>,
      );
      const content = screen.getByTestId("popover-content");
      expect(content).toHaveClass("min-h-70");
      expect(content).toHaveClass("max-h-108");
    });
  });
});

describe("PopoverTrigger", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("renders trigger element", () => {
    render(
      <PopoverTrigger trigger={<button data-testid="trigger">Open</button>}>
        <div>Content</div>
      </PopoverTrigger>,
    );
    expect(screen.getByTestId("trigger")).toBeInTheDocument();
  });

  it("popover is closed by default", () => {
    render(
      <PopoverTrigger trigger={<button>Open</button>}>
        <div>Content</div>
      </PopoverTrigger>,
    );
    expect(screen.queryByTestId("popover")).not.toBeInTheDocument();
  });

  it("opens popover when trigger is clicked (uncontrolled)", () => {
    render(
      <PopoverTrigger trigger={<button data-testid="trigger">Open</button>}>
        <div>Content</div>
      </PopoverTrigger>,
    );

    fireEvent.click(screen.getByTestId("trigger"));
    expect(screen.getByTestId("popover")).toBeInTheDocument();
  });

  it("closes popover when trigger is clicked again (uncontrolled)", () => {
    render(
      <PopoverTrigger trigger={<button data-testid="trigger">Open</button>}>
        <div>Content</div>
      </PopoverTrigger>,
    );

    // Open
    fireEvent.click(screen.getByTestId("trigger"));
    expect(screen.getByTestId("popover")).toBeInTheDocument();

    // Close
    fireEvent.click(screen.getByTestId("trigger"));
    expect(screen.queryByTestId("popover")).not.toBeInTheDocument();
  });

  it("respects defaultOpen prop", () => {
    render(
      <PopoverTrigger
        trigger={<button data-testid="trigger">Open</button>}
        defaultOpen={true}
      >
        <div>Content</div>
      </PopoverTrigger>,
    );
    expect(screen.getByTestId("popover")).toBeInTheDocument();
  });

  it("calls onOpenChange when state changes", () => {
    const onOpenChange = jest.fn();
    render(
      <PopoverTrigger
        trigger={<button data-testid="trigger">Open</button>}
        onOpenChange={onOpenChange}
      >
        <div>Content</div>
      </PopoverTrigger>,
    );

    fireEvent.click(screen.getByTestId("trigger"));
    expect(onOpenChange).toHaveBeenCalledWith(true);

    fireEvent.click(screen.getByTestId("trigger"));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("works as controlled component", () => {
    const onOpenChange = jest.fn();
    const { rerender } = render(
      <PopoverTrigger
        trigger={<button data-testid="trigger">Open</button>}
        isOpen={false}
        onOpenChange={onOpenChange}
      >
        <div>Content</div>
      </PopoverTrigger>,
    );

    expect(screen.queryByTestId("popover")).not.toBeInTheDocument();

    // Click should call onOpenChange but not change state (controlled)
    fireEvent.click(screen.getByTestId("trigger"));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByTestId("popover")).not.toBeInTheDocument();

    // Parent updates isOpen
    rerender(
      <PopoverTrigger
        trigger={<button data-testid="trigger">Open</button>}
        isOpen={true}
        onOpenChange={onOpenChange}
      >
        <div>Content</div>
      </PopoverTrigger>,
    );
    expect(screen.getByTestId("popover")).toBeInTheDocument();
  });

  it("passes popoverProps to Popover", () => {
    render(
      <PopoverTrigger
        trigger={<button data-testid="trigger">Open</button>}
        defaultOpen={true}
        popoverProps={{
          header: { title: "Test Header" },
          anchorPosition: "left",
        }}
      >
        <div>Content</div>
      </PopoverTrigger>,
    );

    expect(screen.getByText("Test Header")).toBeInTheDocument();
    expect(screen.getByTestId("popover-anchor")).toHaveClass("left-6");
  });

  it("closes popover when clicking outside", () => {
    render(
      <div>
        <div data-testid="outside">Outside</div>
        <PopoverTrigger
          trigger={<button data-testid="trigger">Open</button>}
          defaultOpen={true}
        >
          <div>Content</div>
        </PopoverTrigger>
      </div>,
    );

    expect(screen.getByTestId("popover")).toBeInTheDocument();

    jest.advanceTimersByTime(150);
    fireEvent.mouseDown(screen.getByTestId("outside"));

    expect(screen.queryByTestId("popover")).not.toBeInTheDocument();
  });

  it("does not close when clicking on trigger", () => {
    render(
      <PopoverTrigger
        trigger={<button data-testid="trigger">Open</button>}
        defaultOpen={true}
      >
        <div>Content</div>
      </PopoverTrigger>,
    );

    expect(screen.getByTestId("popover")).toBeInTheDocument();

    jest.advanceTimersByTime(150);
    // Clicking trigger toggles, so it will close
    // But clicking on the trigger wrapper should be excluded
    fireEvent.mouseDown(screen.getByTestId("trigger").parentElement!);

    // Popover should still be there because trigger is excluded
    expect(screen.getByTestId("popover")).toBeInTheDocument();
  });

  it("applies triggerClassName to wrapper", () => {
    render(
      <PopoverTrigger
        trigger={<button>Open</button>}
        triggerClassName="custom-trigger-class"
      >
        <div>Content</div>
      </PopoverTrigger>,
    );

    const wrapper = screen.getByRole("button").closest("div")?.parentElement;
    expect(wrapper).toHaveClass("custom-trigger-class");
  });

  it("calls onOpenChange(false) when controlled popover is closed (covers handleClose controlled branch)", () => {
    const onOpenChange = jest.fn();
    render(
      <div>
        <div data-testid="outside">Outside</div>
        <PopoverTrigger
          trigger={<button data-testid="trigger">Open</button>}
          isOpen={true}
          onOpenChange={onOpenChange}
        >
          <div>Content</div>
        </PopoverTrigger>
      </div>,
    );

    expect(screen.getByTestId("popover")).toBeInTheDocument();

    // Trigger close by clicking outside
    jest.advanceTimersByTime(150);
    fireEvent.mouseDown(screen.getByTestId("outside"));

    // In controlled mode, handleClose should call onOpenChange(false)
    // but not update internal state (isControlled branch at line 161)
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

describe("PopoverHeader (standalone)", () => {
  it("renders title", () => {
    render(<PopoverHeader title="Test Title" />);
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("renders subtitle when provided", () => {
    render(<PopoverHeader title="Title" subtitle="Test Subtitle" />);
    expect(screen.getByText("Test Subtitle")).toBeInTheDocument();
  });

  it("does not render subtitle when not provided", () => {
    render(<PopoverHeader title="Title" />);
    expect(screen.queryByText("Test Subtitle")).not.toBeInTheDocument();
  });

  it("renders close button when actionType is close", () => {
    render(<PopoverHeader title="Title" actionType="close" />);
    expect(screen.getByTestId("popover-header-close")).toBeInTheDocument();
  });

  it("renders no action button when actionType is not provided", () => {
    render(<PopoverHeader title="Title" />);
    expect(
      screen.queryByTestId("popover-header-close"),
    ).not.toBeInTheDocument();
    expect(screen.queryByTestId("popover-header-link")).not.toBeInTheDocument();
  });

  it("renders link button when actionType is link", () => {
    render(<PopoverHeader title="Title" actionType="link" />);
    expect(screen.getByTestId("popover-header-link")).toBeInTheDocument();
    expect(screen.getByText("View All")).toBeInTheDocument();
  });

  it("renders custom link text", () => {
    render(
      <PopoverHeader title="Title" actionType="link" linkText="See More" />,
    );
    expect(screen.getByText("See More")).toBeInTheDocument();
  });

  it("calls onActionClick when close button is clicked", () => {
    const onActionClick = jest.fn();
    render(
      <PopoverHeader
        title="Title"
        actionType="close"
        onActionClick={onActionClick}
      />,
    );
    fireEvent.click(screen.getByTestId("popover-header-close"));
    expect(onActionClick).toHaveBeenCalled();
  });

  it("calls onActionClick when link button is clicked", () => {
    const onActionClick = jest.fn();
    render(
      <PopoverHeader
        title="Title"
        actionType="link"
        onActionClick={onActionClick}
      />,
    );
    // LinkButton is inside the div with testId, click the button within
    const linkContainer = screen.getByTestId("popover-header-link");
    const button = linkContainer.querySelector("button");
    fireEvent.click(button!);
    expect(onActionClick).toHaveBeenCalled();
  });

  it("applies custom className", () => {
    render(<PopoverHeader title="Title" className="custom-header-class" />);
    expect(screen.getByTestId("popover-header")).toHaveClass(
      "custom-header-class",
    );
  });

  it("renders title with title attribute for truncation", () => {
    render(<PopoverHeader title="Long Title" />);
    const titleElement = screen.getByText("Long Title");
    expect(titleElement).toHaveAttribute("title", "Long Title");
  });

  it("renders subtitle with title attribute for truncation", () => {
    render(<PopoverHeader title="Title" subtitle="Long Subtitle" />);
    const subtitleElement = screen.getByText("Long Subtitle");
    expect(subtitleElement).toHaveAttribute("title", "Long Subtitle");
  });
});

describe("PopoverFooter (standalone)", () => {
  it("returns null when no buttons provided", () => {
    const { container } = render(<PopoverFooter />);
    expect(container.firstChild).toBeNull();
  });

  it("renders primary button only", () => {
    render(<PopoverFooter primaryButton={{ text: "Primary" }} />);
    expect(screen.getByTestId("popover-primary-button")).toBeInTheDocument();
    expect(
      screen.queryByTestId("popover-secondary-button"),
    ).not.toBeInTheDocument();
  });

  it("renders secondary button only", () => {
    render(<PopoverFooter secondaryButton={{ text: "Secondary" }} />);
    expect(screen.getByTestId("popover-secondary-button")).toBeInTheDocument();
    expect(
      screen.queryByTestId("popover-primary-button"),
    ).not.toBeInTheDocument();
  });

  it("renders both buttons", () => {
    render(
      <PopoverFooter
        primaryButton={{ text: "Primary" }}
        secondaryButton={{ text: "Secondary" }}
      />,
    );
    expect(screen.getByTestId("popover-primary-button")).toBeInTheDocument();
    expect(screen.getByTestId("popover-secondary-button")).toBeInTheDocument();
  });

  it("renders with horizontal button stack by default", () => {
    render(
      <PopoverFooter
        primaryButton={{ text: "Primary" }}
        secondaryButton={{ text: "Secondary" }}
      />,
    );
    expect(screen.getByTestId("popover-footer")).toHaveClass("flex-row");
  });

  it("renders with vertical button stack", () => {
    render(
      <PopoverFooter
        primaryButton={{ text: "Primary" }}
        secondaryButton={{ text: "Secondary" }}
        buttonStack="vertical"
      />,
    );
    expect(screen.getByTestId("popover-footer")).toHaveClass("flex-col");
  });

  it("calls primary button onClick", () => {
    const onClick = jest.fn();
    render(<PopoverFooter primaryButton={{ text: "Primary", onClick }} />);
    fireEvent.click(screen.getByTestId("popover-primary-button"));
    expect(onClick).toHaveBeenCalled();
  });

  it("calls secondary button onClick", () => {
    const onClick = jest.fn();
    render(<PopoverFooter secondaryButton={{ text: "Secondary", onClick }} />);
    fireEvent.click(screen.getByTestId("popover-secondary-button"));
    expect(onClick).toHaveBeenCalled();
  });

  it("uses custom testId for primary button", () => {
    render(
      <PopoverFooter
        primaryButton={{ text: "Primary", testId: "custom-primary" }}
      />,
    );
    expect(screen.getByTestId("custom-primary")).toBeInTheDocument();
  });

  it("uses custom testId for secondary button", () => {
    render(
      <PopoverFooter
        secondaryButton={{ text: "Secondary", testId: "custom-secondary" }}
      />,
    );
    expect(screen.getByTestId("custom-secondary")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(
      <PopoverFooter
        primaryButton={{ text: "Primary" }}
        className="custom-footer-class"
      />,
    );
    expect(screen.getByTestId("popover-footer")).toHaveClass(
      "custom-footer-class",
    );
  });

  it("single button container has w-full class", () => {
    render(<PopoverFooter primaryButton={{ text: "Primary" }} />);
    const buttonContainer = screen
      .getByTestId("popover-primary-button")
      .closest("div");
    expect(buttonContainer).toHaveClass("w-full");
  });

  it("button containers have flex-1 class when both buttons present", () => {
    render(
      <PopoverFooter
        primaryButton={{ text: "Primary" }}
        secondaryButton={{ text: "Secondary" }}
      />,
    );
    const primaryContainer = screen
      .getByTestId("popover-primary-button")
      .closest("div");
    const secondaryContainer = screen
      .getByTestId("popover-secondary-button")
      .closest("div");
    expect(primaryContainer).toHaveClass("flex-1");
    expect(secondaryContainer).toHaveClass("flex-1");
  });
});
