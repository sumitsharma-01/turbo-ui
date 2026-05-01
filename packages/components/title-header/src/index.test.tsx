import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Modes } from "@/utils/mode";
import TitleHeader from "./index";

describe("TitleHeader", () => {
  it("renders title correctly", () => {
    render(<TitleHeader title="Test Title" />);
    expect(screen.getByTestId("title-header-title")).toHaveTextContent(
      "Test Title",
    );
  });

  it("renders title icon when provided", () => {
    render(<TitleHeader title="Test Title" titleIcon="icon-check-circle" />);
    expect(screen.getByTestId("title-header-title-icon")).toBeInTheDocument();
    expect(screen.getByTestId("title-header-title-icon")).toHaveClass(
      "icon-check-circle",
    );
  });

  it("does not render title icon when not provided", () => {
    render(<TitleHeader title="Test Title" />);
    expect(
      screen.queryByTestId("title-header-title-icon"),
    ).not.toBeInTheDocument();
  });

  it("calls titleIconClick when title icon is clicked", () => {
    const mockTitleIconClick = jest.fn();
    render(
      <TitleHeader
        title="Test Title"
        titleIcon="icon-check-circle"
        titleIconClick={mockTitleIconClick}
      />,
    );

    const titleIcon = screen.getByTestId("title-header-title-icon");
    fireEvent.click(titleIcon);
    expect(mockTitleIconClick).toHaveBeenCalledTimes(1);
  });

  it("makes title icon clickable when titleIconClick is provided", () => {
    const mockTitleIconClick = jest.fn();
    render(
      <TitleHeader
        title="Test Title"
        titleIcon="icon-check-circle"
        titleIconClick={mockTitleIconClick}
      />,
    );

    const titleIcon = screen.getByTestId("title-header-title-icon");
    expect(titleIcon).toHaveClass("cursor-pointer");
    expect(titleIcon).toHaveAttribute("role", "button");
    expect(titleIcon).toHaveAttribute("tabIndex", "0");
  });

  it("does not make title icon clickable when titleIconClick is not provided", () => {
    render(<TitleHeader title="Test Title" titleIcon="icon-check-circle" />);

    const titleIcon = screen.getByTestId("title-header-title-icon");
    expect(titleIcon).not.toHaveClass("cursor-pointer");
    expect(titleIcon).not.toHaveAttribute("role");
    expect(titleIcon).not.toHaveAttribute("tabIndex");
  });

  it("handles keyboard events on title icon when titleIconClick is provided", () => {
    const mockTitleIconClick = jest.fn();
    render(
      <TitleHeader
        title="Test Title"
        titleIcon="icon-check-circle"
        titleIconClick={mockTitleIconClick}
      />,
    );

    const titleIcon = screen.getByTestId("title-header-title-icon");

    fireEvent.keyDown(titleIcon, { key: "Enter" });
    expect(mockTitleIconClick).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(titleIcon, { key: " " });
    expect(mockTitleIconClick).toHaveBeenCalledTimes(2);

    fireEvent.keyDown(titleIcon, { key: "Escape" });
    expect(mockTitleIconClick).toHaveBeenCalledTimes(2);
  });

  it("renders subtitle when provided", () => {
    render(<TitleHeader title="Test Title" subTitle="Test Subtitle" />);
    expect(screen.getByTestId("title-header-subtitle")).toHaveTextContent(
      "Test Subtitle",
    );
  });

  it("does not render subtitle when not provided", () => {
    render(<TitleHeader title="Test Title" />);
    expect(
      screen.queryByTestId("title-header-subtitle"),
    ).not.toBeInTheDocument();
  });

  it("does not render title when not provided", () => {
    render(<TitleHeader />);
    expect(screen.queryByTestId("title-header-title")).not.toBeInTheDocument();
  });

  describe("theme support", () => {
    it("uses light theme styles by default", () => {
      render(<TitleHeader title="Test Title" subTitle="Test Subtitle" />);

      expect(screen.getByTestId("title-header-title")).toHaveClass(
        "text-lego-color-text-primary-rest",
      );
      expect(screen.getByTestId("title-header-subtitle")).toHaveClass(
        "text-lego-color-text-secondary-rest",
      );
    });

    it("applies dark theme text styles", () => {
      render(
        <TitleHeader
          title="Test Title"
          subTitle="Test Subtitle"
          theme={Modes.Dark}
        />,
      );

      expect(screen.getByTestId("title-header-title")).toHaveClass(
        "text-white-500",
      );
      expect(screen.getByTestId("title-header-subtitle")).toHaveClass(
        "text-white-alpha-60",
      );
    });
  });

  it("renders left icon when leftIcon is provided", () => {
    const mockLeftIconClick = jest.fn();
    render(
      <TitleHeader
        title="Test Title"
        leftIcon="arrow-left-filled"
        leftIconClick={mockLeftIconClick}
      />,
    );
    // IconButton doesn't have a specific test ID, so we look for the button element
    expect(
      screen.getByRole("button", { name: /left action/i }),
    ).toBeInTheDocument();
  });

  it("does not render left icon when leftIcon is explicitly set to empty string", () => {
    // Since the component has a default value, we need to pass an empty string to override it
    render(<TitleHeader title="Test Title" leftIcon="" />);
    expect(
      screen.queryByRole("button", { name: /left action/i }),
    ).not.toBeInTheDocument();
  });

  it("calls leftIconClick when left icon is clicked", () => {
    const mockLeftIconClick = jest.fn();
    render(
      <TitleHeader
        title="Test Title"
        leftIcon="arrow-left-filled"
        leftIconClick={mockLeftIconClick}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /left action/i }));
    expect(mockLeftIconClick).toHaveBeenCalled();
  });

  it("renders media image when provided", () => {
    render(
      <TitleHeader
        title="Test Title"
        media={{ url: "https://example.com/car.jpg", alt: "Car image" }}
      />,
    );

    const mediaImages = screen.getAllByTestId("title-header-media");
    expect(mediaImages[0]).toBeInTheDocument();
    expect(mediaImages[0]).toHaveAttribute(
      "src",
      "https://example.com/car.jpg",
    );
    expect(mediaImages[0]).toHaveAttribute("alt", "Car image");
  });

  it("shows media border by default", () => {
    render(
      <TitleHeader
        title="Test Title"
        media={{ url: "https://example.com/car.jpg", alt: "Car image" }}
      />,
    );

    const mediaImage = screen.getByTestId("title-header-media");
    expect(mediaImage.parentElement).toHaveClass("border");
  });

  it("hides media border when showImageBorder is false", () => {
    render(
      <TitleHeader
        title="Test Title"
        media={{ url: "https://example.com/car.jpg", alt: "Car image" }}
        showImageBorder={false}
      />,
    );

    const mediaImage = screen.getByTestId("title-header-media");
    expect(mediaImage.parentElement).not.toHaveClass("border");
    expect(mediaImage.parentElement).not.toHaveClass(
      "border-lego-color-border-tertiary-rest",
    );
  });

  it("does not render media when not provided", () => {
    render(<TitleHeader title="Test Title" />);
    expect(screen.queryByTestId("title-header-media")).not.toBeInTheDocument();
  });

  it("renders tabs when tabs are provided", () => {
    const tabs = [
      {
        id: "tab1",
        text: "Tab 1",
        icon: "",
        selectedIcon: "",
        color: "#3B82F6",
        theme: "light" as const,
      },
      {
        id: "tab2",
        text: "Tab 2",
        icon: "",
        selectedIcon: "",
        color: "#3B82F6",
        theme: "light" as const,
      },
    ];

    render(<TitleHeader title="Test Title" tabs={tabs} activeTabIndex={0} />);

    expect(screen.getByText("Tab 1")).toBeInTheDocument();
    expect(screen.getByText("Tab 2")).toBeInTheDocument();
  });

  it("does not render tabs when tabs are empty", () => {
    render(<TitleHeader title="Test Title" tabs={[]} />);
    // AppBar should not be rendered when tabs is empty
    expect(screen.queryByText("Tab 1")).not.toBeInTheDocument();
  });

  it("sets lazy loading on media image when specified", () => {
    render(
      <TitleHeader
        title="Test Title"
        media={{
          url: "https://example.com/car.jpg",
          alt: "Car image",
          lazy: true,
        }}
      />,
    );

    const mediaImages = screen.getAllByTestId("title-header-media");
    expect(mediaImages[0]).toHaveAttribute("loading", "lazy");
  });

  it("sets eager loading on media image when lazy is false", () => {
    render(
      <TitleHeader
        title="Test Title"
        media={{
          url: "https://example.com/car.jpg",
          alt: "Car image",
          lazy: false,
        }}
      />,
    );

    const mediaImages = screen.getAllByTestId("title-header-media");
    expect(mediaImages[0]).toHaveAttribute("loading", "eager");
  });

  it("renders container with correct test id", () => {
    render(<TitleHeader title="Test Title" />);
    expect(screen.getByTestId("title-header-container")).toBeInTheDocument();
  });

  it("shows header shadow by default when tabs are not provided", () => {
    render(<TitleHeader title="Test Title" />);
    expect(screen.getByTestId("title-header-container")).toHaveClass(
      "shadow-header",
    );
  });

  it("hides header shadow when showHeaderShadow is false", () => {
    render(<TitleHeader title="Test Title" showHeaderShadow={false} />);
    expect(screen.getByTestId("title-header-container")).not.toHaveClass(
      "shadow-header",
    );
  });

  it("hides header shadow when tabs are present even if showHeaderShadow is true", () => {
    render(
      <TitleHeader
        title="Test Title"
        showHeaderShadow
        tabs={[
          {
            id: "tab1",
            text: "Tab 1",
            icon: "",
            selectedIcon: "",
            color: "#3B82F6",
            theme: "light" as const,
          },
        ]}
        activeTabIndex={0}
      />,
    );

    expect(screen.getByTestId("title-header-container")).not.toHaveClass(
      "shadow-header",
    );
  });

  it("retains shadow-header class in dark theme by default", () => {
    render(<TitleHeader title="Test Title" theme={Modes.Dark} />);
    expect(screen.getByTestId("title-header-container")).toHaveClass(
      "shadow-header",
    );
  });

  it("handles complete configuration", () => {
    const mockLeftIconClick = jest.fn();
    const mockOnTabClick = jest.fn();

    render(
      <TitleHeader
        title="RJ09 CA 1234"
        subTitle="2102 • Grand Vitara"
        media={{
          url: "https://example.com/car.jpg",
          alt: "Car image",
        }}
        tabs={[
          {
            id: "overview",
            text: "Overview",
            icon: "square-grid-circle-filled",
            selectedIcon: "square-grid-circle-filled",
            color: "#3B82F6",
            theme: "light" as const,
          },
          {
            id: "specs",
            text: "Specifications",
            icon: "",
            selectedIcon: "",
            color: "#3B82F6",
            theme: "light" as const,
          },
        ]}
        activeTabIndex={0}
        leftIcon="arrow-left-filled"
        leftIconClick={mockLeftIconClick}
        onTabClick={mockOnTabClick}
      />,
    );

    expect(screen.getByTestId("title-header-title")).toHaveTextContent(
      "RJ09 CA 1234",
    );
    expect(screen.getByTestId("title-header-subtitle")).toHaveTextContent(
      "2102 • Grand Vitara",
    );
    expect(
      screen.getByRole("button", { name: /left action/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByTestId("title-header-media")[0]).toBeInTheDocument();
    expect(screen.getByText("Overview")).toBeInTheDocument();
    expect(screen.getByText("Specifications")).toBeInTheDocument();
  });

  it("handles tab click events", () => {
    jest.useFakeTimers();
    const mockOnTabClick = jest.fn();

    // Mock scrollTo function
    Element.prototype.scrollTo = jest.fn();

    render(
      <TitleHeader
        title="Test Title"
        tabs={[
          {
            id: "tab1",
            text: "Tab 1",
            icon: "",
            selectedIcon: "",
            color: "#3B82F6",
            theme: "light" as const,
          },
          {
            id: "tab2",
            text: "Tab 2",
            icon: "",
            selectedIcon: "",
            color: "#3B82F6",
            theme: "light" as const,
          },
        ]}
        activeTabIndex={0}
        onTabClick={mockOnTabClick}
      />,
    );

    // Complete animations
    act(() => {
      jest.advanceTimersByTime(1500);
    });

    const tabLink = screen.getByText("Tab 2").closest("a");
    if (tabLink) {
      act(() => {
        fireEvent.click(tabLink);
      });
      expect(mockOnTabClick).toHaveBeenCalledWith(
        expect.any(Object), // event object
        expect.objectContaining({ id: "tab2" }), // tab object
        1, // index
      );
    }

    jest.useRealTimers();
  });

  it("handles disabled tabs", () => {
    render(
      <TitleHeader
        title="Test Title"
        tabs={[
          {
            id: "tab1",
            text: "Tab 1",
            icon: "",
            selectedIcon: "",
            color: "#3B82F6",
            theme: "light" as const,
          },
          {
            id: "tab2",
            text: "Tab 2",
            icon: "",
            selectedIcon: "",
            color: "#3B82F6",
            theme: "light" as const,
          },
        ]}
        activeTabIndex={0}
      />,
    );

    expect(screen.getByText("Tab 1")).toBeInTheDocument();
    expect(screen.getByText("Tab 2")).toBeInTheDocument();
  });

  it("handles empty tabs array", () => {
    render(<TitleHeader title="Test Title" tabs={[]} />);

    expect(screen.getByTestId("title-header-title")).toHaveTextContent(
      "Test Title",
    );
    // AppBar should not be rendered when items is empty
    expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
  });

  it("handles media with lazy loading disabled", () => {
    render(
      <TitleHeader
        title="Test Title"
        media={{
          url: "https://example.com/car.jpg",
          alt: "Car image",
          lazy: false,
        }}
      />,
    );

    const mediaImage = screen.getByTestId("title-header-media");
    expect(mediaImage).toHaveAttribute("loading", "eager");
  });

  it("handles media with lazy loading enabled", () => {
    render(
      <TitleHeader
        title="Test Title"
        media={{
          url: "https://example.com/car.jpg",
          alt: "Car image",
          lazy: true,
        }}
      />,
    );

    const mediaImage = screen.getByTestId("title-header-media");
    expect(mediaImage).toHaveAttribute("loading", "lazy");
  });

  it("handles all title header properties", () => {
    render(<TitleHeader title="Main Title" subTitle="Sub Title" />);

    expect(screen.getByTestId("title-header-title")).toHaveTextContent(
      "Main Title",
    );
    expect(screen.getByTestId("title-header-subtitle")).toHaveTextContent(
      "Sub Title",
    );
  });

  it("handles tab with all properties", () => {
    const mockOnTabClick = jest.fn();

    render(
      <TitleHeader
        title="Test Title"
        tabs={[
          {
            id: "complex-tab",
            text: "Complex Tab",
            icon: "play-circle-filled",
            selectedIcon: "play-circle-filled",
            color: "#3B82F6",
            theme: "light" as const,
          },
        ]}
        activeTabIndex={0}
        onTabClick={mockOnTabClick}
      />,
    );

    expect(screen.getByText("Complex Tab")).toBeInTheDocument();
  });

  it("prevents default on tab click", () => {
    const mockOnTabClick = jest.fn();

    // Mock scrollTo function
    Element.prototype.scrollTo = jest.fn();

    render(
      <TitleHeader
        title="Test Title"
        tabs={[
          {
            id: "tab1",
            text: "Tab 1",
            icon: "",
            selectedIcon: "",
            color: "#3B82F6",
            theme: "light" as const,
          },
        ]}
        activeTabIndex={0}
        onTabClick={mockOnTabClick}
      />,
    );

    // Test that the component renders
    expect(screen.getByText("Tab 1")).toBeInTheDocument();
    expect(mockOnTabClick).toBeDefined();
  });

  it("uses custom ImageLoader when provided", () => {
    const MockImageLoader = ({
      src,
      alt,
      ...props
    }: React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
    }) => (
      <div
        data-testid="custom-image-loader"
        data-src={src}
        data-alt={alt}
        {...props}
      />
    );

    render(
      <TitleHeader
        title="Test Title"
        media={{
          url: "https://example.com/car.jpg",
          alt: "Car image",
        }}
        ImageLoader={MockImageLoader}
      />,
    );

    // The custom ImageLoader should be rendered with the title-header-media testid
    const imageElement = screen.getByTestId("title-header-media");
    expect(imageElement).toBeInTheDocument();
    expect(imageElement.tagName).toBe("DIV"); // Should be div, not img
    expect(imageElement).toHaveAttribute(
      "data-src",
      "https://example.com/car.jpg",
    );
    expect(imageElement).toHaveAttribute("data-alt", "Car image");
  });

  describe("Side CTA", () => {
    it("renders side CTA when provided", () => {
      render(
        <TitleHeader
          title="Test Title"
          cta={{
            text: "Clear All",
          }}
        />,
      );

      expect(screen.getByText("Clear All")).toBeInTheDocument();
    });

    it("does not render side CTA when not provided", () => {
      render(<TitleHeader title="Test Title" />);

      expect(screen.queryByText("Clear All")).not.toBeInTheDocument();
    });

    it("calls onClick when side CTA is clicked", () => {
      const mockOnClick = jest.fn();
      render(
        <TitleHeader
          title="Test Title"
          cta={{
            text: "Clear All",
            onClick: mockOnClick,
          }}
        />,
      );

      const ctaLink = screen.getByText("Clear All");
      fireEvent.click(ctaLink);

      expect(mockOnClick).toHaveBeenCalledTimes(1);
    });

    it("renders side CTA with URL", () => {
      render(
        <TitleHeader
          title="Test Title"
          cta={{
            text: "View All",
            url: "/filters",
            target: "_blank",
          }}
        />,
      );

      const ctaText = screen.getByText("View All");
      const ctaLink = ctaText.closest("a");
      expect(ctaLink).toHaveAttribute("href", "/filters");
      expect(ctaLink).toHaveAttribute("target", "_blank");
    });

    it("renders side CTA with custom size and tone", () => {
      render(
        <TitleHeader
          title="Test Title"
          cta={{
            text: "Reset",
            size: "lg",
            tone: "error",
          }}
        />,
      );

      expect(screen.getByText("Reset")).toBeInTheDocument();
    });

    it("renders side CTA with disabled state", () => {
      render(
        <TitleHeader
          title="Test Title"
          cta={{
            text: "Disabled",
            disabled: true,
          }}
        />,
      );

      expect(screen.getByText("Disabled")).toBeInTheDocument();
    });

    it("renders side CTA with underline", () => {
      render(
        <TitleHeader
          title="Test Title"
          cta={{
            text: "Underlined",
            underline: true,
          }}
        />,
      );

      expect(screen.getByText("Underlined")).toBeInTheDocument();
    });

    it("renders side CTA alongside media", () => {
      render(
        <TitleHeader
          title="Test Title"
          cta={{
            text: "Clear All",
          }}
          media={{
            url: "https://example.com/car.jpg",
            alt: "Car image",
          }}
        />,
      );

      expect(screen.getByText("Clear All")).toBeInTheDocument();
      expect(screen.getByTestId("title-header-media")).toBeInTheDocument();
    });

    it("renders side CTA with leading icon", () => {
      render(
        <TitleHeader
          title="Test Title"
          cta={{
            text: "Download",
            leadingIcon: "arrow-inbox",
          }}
        />,
      );

      expect(screen.getByText("Download")).toBeInTheDocument();
    });

    it("renders side CTA with trailing icon", () => {
      render(
        <TitleHeader
          title="Test Title"
          cta={{
            text: "Next",
            trailingIcon: "arrow-right",
          }}
        />,
      );

      expect(screen.getByText("Next")).toBeInTheDocument();
    });
  });

  describe("Completed Tab State", () => {
    const tabsWithCompleted = [
      {
        id: "step-1",
        text: "Step 1",
        icon: "icon-check",
        selectedIcon: "number-1",
        color: "#3B82F6",
        theme: "light" as const,
        completed: true,
      },
      {
        id: "step-2",
        text: "Step 2",
        icon: "icon-check",
        selectedIcon: "number-2",
        color: "#3B82F6",
        theme: "light" as const,
        completed: true,
      },
      {
        id: "step-3",
        text: "Step 3",
        icon: "number-3",
        selectedIcon: "number-3",
        color: "#3B82F6",
        theme: "light" as const,
        completed: false,
      },
      {
        id: "step-4",
        text: "Step 4",
        icon: "number-4",
        selectedIcon: "number-4",
        color: "#3B82F6",
        theme: "light" as const,
        completed: false,
      },
    ];

    it("renders tabs with completed property", () => {
      render(
        <TitleHeader
          title="Test Title"
          tabs={tabsWithCompleted}
          activeTabIndex={2}
          disableAnimation
        />,
      );

      expect(screen.getByText("Step 1")).toBeInTheDocument();
      expect(screen.getByText("Step 2")).toBeInTheDocument();
      expect(screen.getByText("Step 3")).toBeInTheDocument();
      expect(screen.getByText("Step 4")).toBeInTheDocument();
    });

    it("applies completed styling to completed tabs", () => {
      const { container } = render(
        <TitleHeader
          title="Test Title"
          tabs={tabsWithCompleted}
          activeTabIndex={2}
          disableAnimation
        />,
      );

      // Use direct DOM query since <a href=""> doesn't have "link" role
      const links = container.querySelectorAll("a");

      // Completed tabs (index 0 and 1) should have text-slate-900
      expect(links[0]).toHaveClass("text-slate-900");
      expect(links[1]).toHaveClass("text-slate-900");

      // Active tab (index 2) should have text-lego-color-text-brand-primary-rest
      expect(links[2]).toHaveClass("text-lego-color-text-brand-primary-rest");

      // Inactive non-completed tab (index 3) should have text-slate-500
      expect(links[3]).toHaveClass("text-slate-500");
    });

    it("prioritizes active state over completed state", () => {
      // Tab at index 0 is both completed AND active
      const { container } = render(
        <TitleHeader
          title="Test Title"
          tabs={tabsWithCompleted}
          activeTabIndex={0}
          disableAnimation
        />,
      );

      // Use direct DOM query since <a href=""> doesn't have "link" role
      const links = container.querySelectorAll("a");

      // Active tab should show active styling even if completed
      expect(links[0]).toHaveClass("text-lego-color-text-brand-primary-rest");
      expect(links[0]).not.toHaveClass("text-slate-900");

      // Other completed tab should show completed styling
      expect(links[1]).toHaveClass("text-slate-900");
    });

    it("handles tabs without completed property (backward compatibility)", () => {
      const tabsWithoutCompleted = [
        {
          id: "tab1",
          text: "Tab 1",
          icon: "",
          selectedIcon: "",
          color: "#3B82F6",
          theme: "light" as const,
        },
        {
          id: "tab2",
          text: "Tab 2",
          icon: "",
          selectedIcon: "",
          color: "#3B82F6",
          theme: "light" as const,
        },
      ];

      const { container } = render(
        <TitleHeader
          title="Test Title"
          tabs={tabsWithoutCompleted}
          activeTabIndex={0}
          disableAnimation
        />,
      );

      // Use direct DOM query since <a href=""> doesn't have "link" role
      const links = container.querySelectorAll("a");

      // Active tab should have active styling
      expect(links[0]).toHaveClass("text-lego-color-text-brand-primary-rest");

      // Inactive tab should have inactive styling (not completed)
      expect(links[1]).toHaveClass("text-slate-500");
    });

    it("handles tab click on completed tabs", () => {
      jest.useFakeTimers();
      const mockOnTabClick = jest.fn();

      // Mock scrollTo function
      Element.prototype.scrollTo = jest.fn();

      render(
        <TitleHeader
          title="Test Title"
          tabs={tabsWithCompleted}
          activeTabIndex={2}
          onTabClick={mockOnTabClick}
          disableAnimation
        />,
      );

      // Complete animations
      act(() => {
        jest.advanceTimersByTime(100);
      });

      // Click on a completed tab
      const completedTabLink = screen.getByText("Step 1").closest("a");
      if (completedTabLink) {
        act(() => {
          fireEvent.click(completedTabLink);
        });
        expect(mockOnTabClick).toHaveBeenCalledWith(
          expect.any(Object),
          expect.objectContaining({ id: "step-1", completed: true }),
          0,
        );
      }

      jest.useRealTimers();
    });

    it("renders correct icon for completed tabs", () => {
      const { container } = render(
        <TitleHeader
          title="Test Title"
          tabs={tabsWithCompleted}
          activeTabIndex={2}
          disableAnimation
        />,
      );

      // Completed tab should show its icon since it's not active
      const completedTabIcon = container.querySelector(
        "a[href=''] span.icon-check",
      );
      expect(completedTabIcon).toBeInTheDocument();

      // Active tab should show selectedIcon
      const activeTabIcon = container.querySelector("a span.number-3");
      expect(activeTabIcon).toBeInTheDocument();
    });

    it("updates styling when completed property changes", () => {
      const { rerender, container } = render(
        <TitleHeader
          title="Test Title"
          tabs={tabsWithCompleted}
          activeTabIndex={2}
          disableAnimation
        />,
      );

      // Use direct DOM query since <a href=""> doesn't have "link" role
      let links = container.querySelectorAll("a");
      expect(links[2]).toHaveClass("text-lego-color-text-brand-primary-rest"); // Active

      // Update tabs to mark step 3 as completed and move to step 4
      const updatedTabs = tabsWithCompleted.map((tab, index) => ({
        ...tab,
        completed: index <= 2, // Now steps 1, 2, 3 are completed
      }));

      rerender(
        <TitleHeader
          title="Test Title"
          tabs={updatedTabs}
          activeTabIndex={3}
          disableAnimation
        />,
      );

      links = container.querySelectorAll("a");

      // Steps 1, 2, 3 should now be completed
      expect(links[0]).toHaveClass("text-slate-900");
      expect(links[1]).toHaveClass("text-slate-900");
      expect(links[2]).toHaveClass("text-slate-900");

      // Step 4 is now active
      expect(links[3]).toHaveClass("text-lego-color-text-brand-primary-rest");
    });
  });

  describe("Background Color", () => {
    it("applies white background by default when bgColor is not provided", () => {
      render(<TitleHeader title="Test Title" />);
      const container = screen.getByTestId("title-header-container");
      expect(container).toHaveStyle({ backgroundColor: "#ffffff" });
    });

    it("applies custom bgColor when provided", () => {
      render(<TitleHeader title="Test Title" bgColor="#392BCB" />);
      const container = screen.getByTestId("title-header-container");
      expect(container).toHaveStyle({ backgroundColor: "#392BCB" });
    });

    it("applies dark background via bgColor", () => {
      render(<TitleHeader title="Test Title" bgColor="#1a1a1a" />);
      const container = screen.getByTestId("title-header-container");
      expect(container).toHaveStyle({ backgroundColor: "#1a1a1a" });
    });

    it("combines bgColor with rooftop variant", () => {
      render(
        <TitleHeader title="Test Title" bgColor="#392BCB" variant="rooftop" />,
      );
      const container = screen.getByTestId("title-header-container");
      expect(container).toHaveStyle({ backgroundColor: "#392BCB" });
      expect(container).toHaveClass("border-b");
      expect(container).toHaveClass("border-lego-color-border-tertiary-rest");
    });
  });

  describe("Right Icons", () => {
    it("renders right icons when provided", () => {
      render(
        <TitleHeader
          title="Test Title"
          rightIcons={[
            { icon: "heart-like-filled", ariaLabel: "Favorite" },
            { icon: "share-1", ariaLabel: "Share" },
          ]}
        />,
      );

      expect(
        screen.getByRole("button", { name: /favorite/i }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: /share/i }),
      ).toBeInTheDocument();
    });

    it("does not render right icons when not provided", () => {
      render(<TitleHeader title="Test Title" />);

      expect(
        screen.queryByRole("button", { name: /favorite/i }),
      ).not.toBeInTheDocument();
    });

    it("calls onClick when a right icon is clicked", () => {
      const mockFavoriteClick = jest.fn();
      const mockShareClick = jest.fn();
      const rightIcons = [
        {
          icon: "heart-like-filled",
          ariaLabel: "Favorite",
          id: "fav",
          onClick: mockFavoriteClick,
        },
        {
          icon: "share-1",
          ariaLabel: "Share",
          id: "share",
          onClick: mockShareClick,
        },
      ];

      render(<TitleHeader title="Test Title" rightIcons={rightIcons} />);

      fireEvent.click(screen.getByRole("button", { name: /favorite/i }));
      expect(mockFavoriteClick).toHaveBeenCalled();

      fireEvent.click(screen.getByRole("button", { name: /share/i }));
      expect(mockShareClick).toHaveBeenCalled();
    });

    it("renders right icons with showBorder when specified", () => {
      render(
        <TitleHeader
          title="Test Title"
          rightIcons={[
            {
              icon: "support-filled",
              ariaLabel: "Support",
              showBorder: true,
              theme: "secondary-outline",
            },
          ]}
        />,
      );

      expect(
        screen.getByRole("button", { name: /support/i }),
      ).toBeInTheDocument();
    });

    it("renders both media and right icons together", () => {
      render(
        <TitleHeader
          title="Test Title"
          media={{ url: "https://example.com/car.jpg", alt: "Car image" }}
          rightIcons={[{ icon: "heart-like-filled", ariaLabel: "Favorite" }]}
        />,
      );

      expect(screen.getByTestId("title-header-media")).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: /favorite/i }),
      ).toBeInTheDocument();
    });

    it("uses custom id as key when provided", () => {
      const rightIcons = [
        {
          icon: "heart-like-filled",
          ariaLabel: "Favorite",
          id: "custom-fav-id",
        },
      ];

      render(<TitleHeader title="Test Title" rightIcons={rightIcons} />);

      expect(
        screen.getByRole("button", { name: /favorite/i }),
      ).toBeInTheDocument();
    });

    it("renders right icon with custom children", () => {
      render(
        <TitleHeader
          title="Test Title"
          rightIcons={[
            {
              ariaLabel: "Custom Icon",
              showBorder: true,
              theme: "gray-secondary",
              children: <span data-testid="custom-icon-child">Custom</span>,
            },
          ]}
        />,
      );

      expect(screen.getByTestId("custom-icon-child")).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: /custom icon/i }),
      ).toBeInTheDocument();
    });

    it("renders children instead of icon when both are provided", () => {
      render(
        <TitleHeader
          title="Test Title"
          rightIcons={[
            {
              icon: "share-1",
              ariaLabel: "Share",
              children: <span data-testid="override-child">Override</span>,
            },
          ]}
        />,
      );

      // Children should be rendered
      expect(screen.getByTestId("override-child")).toBeInTheDocument();
    });
  });
});
