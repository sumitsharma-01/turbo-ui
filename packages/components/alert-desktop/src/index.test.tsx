import { render, screen, fireEvent, act } from "@testing-library/react";
import AlertDesktop from ".";

describe("AlertDesktop", () => {
  it("renders without crashing", () => {
    render(<AlertDesktop title="Test alert" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("renders title text", () => {
    render(<AlertDesktop title="My alert title" />);
    expect(screen.getByTestId("alert-desktop-title")).toHaveTextContent(
      "My alert title",
    );
  });

  it("renders description when provided", () => {
    render(<AlertDesktop title="Title" description="Description text" />);
    expect(screen.getByTestId("alert-desktop-description")).toHaveTextContent(
      "Description text",
    );
  });

  it("does not render description when not provided", () => {
    render(<AlertDesktop title="Title" />);
    expect(
      screen.queryByTestId("alert-desktop-description"),
    ).not.toBeInTheDocument();
  });

  it("renders both title and description when both provided", () => {
    render(<AlertDesktop title="Title" description="Desc" />);
    expect(screen.getByTestId("alert-desktop-title")).toHaveTextContent(
      "Title",
    );
    expect(screen.getByTestId("alert-desktop-description")).toHaveTextContent(
      "Desc",
    );
  });

  it("renders action link buttons when showActions is true", () => {
    render(
      <AlertDesktop
        title="Title"
        showActions
        linkButton1={{ text: "Upgrade" }}
        linkButton2={{ text: "Learn more" }}
      />,
    );
    expect(screen.getByTestId("alert-desktop-link1")).toHaveTextContent(
      "Upgrade",
    );
    expect(screen.getByTestId("alert-desktop-link2")).toHaveTextContent(
      "Learn more",
    );
  });

  it("does not render action links when showActions is false", () => {
    render(
      <AlertDesktop
        title="Title"
        showActions={false}
        linkButton1={{ text: "Upgrade" }}
      />,
    );
    expect(screen.queryByTestId("alert-desktop-link1")).not.toBeInTheDocument();
  });

  it("calls linkButton onClick handler", () => {
    const onClick = jest.fn();
    render(
      <AlertDesktop
        title="Title"
        showActions
        linkButton1={{ text: "Click me", onClick }}
      />,
    );
    fireEvent.click(screen.getByTestId("alert-desktop-link1"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders close button when onClose is provided (title only)", () => {
    const onClose = jest.fn();
    render(<AlertDesktop title="Title" onClose={onClose} />);
    expect(screen.getByTestId("alert-desktop-close")).toBeInTheDocument();
  });

  it("renders close button when onClose is provided (with description)", () => {
    const onClose = jest.fn();
    render(<AlertDesktop title="Title" description="Desc" onClose={onClose} />);
    expect(screen.getByTestId("alert-desktop-close")).toBeInTheDocument();
  });

  it("does not render close button when onClose is not provided", () => {
    render(<AlertDesktop title="Title" />);
    expect(screen.queryByTestId("alert-desktop-close")).not.toBeInTheDocument();
  });

  it("calls onClose handler when close button is clicked", () => {
    const onClose = jest.fn();
    render(<AlertDesktop title="Title" onClose={onClose} />);
    fireEvent.click(screen.getByTestId("alert-desktop-close"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("applies base background classes for info status (title only)", () => {
    render(<AlertDesktop title="Title" status="info" background="base" />);
    expect(screen.getByTestId("alert-desktop")).toHaveClass("bg-brand-blue-50");
  });

  it("applies component background classes by default", () => {
    render(<AlertDesktop title="Title" status="info" background="component" />);
    expect(screen.getByTestId("alert-desktop")).toHaveClass("bg-slate-50");
  });

  it("applies error title color for error + base + title only", () => {
    render(<AlertDesktop title="Title" status="error" background="base" />);
    expect(screen.getByTestId("alert-desktop-title")).toHaveClass(
      "text-red-700",
    );
  });

  it("applies warning title color for warning + base + title only", () => {
    render(<AlertDesktop title="Title" status="warning" background="base" />);
    expect(screen.getByTestId("alert-desktop-title")).toHaveClass(
      "text-amber-700",
    );
  });

  it("applies success title color for success + base + title only", () => {
    render(<AlertDesktop title="Title" status="success" background="base" />);
    expect(screen.getByTestId("alert-desktop-title")).toHaveClass(
      "text-slate-900",
    );
  });

  it("uses slate-900 title when description is present regardless of status", () => {
    render(
      <AlertDesktop
        title="Title"
        description="Desc"
        status="error"
        background="base"
      />,
    );
    expect(screen.getByTestId("alert-desktop-title")).toHaveClass(
      "text-slate-900",
    );
  });

  it("has role=alert for accessibility", () => {
    render(<AlertDesktop title="Title" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("renders all four statuses without error", () => {
    const statuses = ["info", "error", "warning", "success"] as const;
    statuses.forEach((status) => {
      const { unmount } = render(
        <AlertDesktop title="Title" status={status} />,
      );
      expect(screen.getByRole("alert")).toBeInTheDocument();
      unmount();
    });
  });

  it("renders action links with description layout", () => {
    const onClick1 = jest.fn();
    const onClick2 = jest.fn();
    render(
      <AlertDesktop
        title="Title"
        description="Desc"
        showActions
        linkButton1={{ text: "Upgrade", onClick: onClick1 }}
        linkButton2={{ text: "Learn more", onClick: onClick2 }}
      />,
    );
    expect(screen.getByTestId("alert-desktop-link1")).toHaveTextContent(
      "Upgrade",
    );
    expect(screen.getByTestId("alert-desktop-link2")).toHaveTextContent(
      "Learn more",
    );
    fireEvent.click(screen.getByTestId("alert-desktop-link1"));
    fireEvent.click(screen.getByTestId("alert-desktop-link2"));
    expect(onClick1).toHaveBeenCalledTimes(1);
    expect(onClick2).toHaveBeenCalledTimes(1);
  });

  it("description always uses slate-700 text color", () => {
    render(
      <AlertDesktop
        title="Title"
        description="Desc text"
        status="error"
        background="base"
      />,
    );
    expect(screen.getByTestId("alert-desktop-description")).toHaveClass(
      "text-slate-700",
    );
    expect(screen.getByTestId("alert-desktop-description")).not.toHaveClass(
      "text-red-700",
    );
  });

  it("applies base background classes with description", () => {
    render(
      <AlertDesktop
        title="Title"
        description="Desc"
        status="warning"
        background="base"
      />,
    );
    expect(screen.getByTestId("alert-desktop")).toHaveClass("bg-amber-50");
    expect(screen.getByTestId("alert-desktop")).toHaveClass("border-amber-600");
  });

  it("applies component background classes with description", () => {
    render(
      <AlertDesktop
        title="Title"
        description="Desc"
        status="info"
        background="component"
      />,
    );
    expect(screen.getByTestId("alert-desktop")).toHaveClass("bg-slate-50");
    expect(screen.getByTestId("alert-desktop")).toHaveClass("border-slate-200");
  });

  it("does not render action links with description when showActions is false", () => {
    render(
      <AlertDesktop
        title="Title"
        description="Desc"
        showActions={false}
        linkButton1={{ text: "Upgrade" }}
      />,
    );
    expect(screen.queryByTestId("alert-desktop-link1")).not.toBeInTheDocument();
  });

  it("applies error link color with description + error + base", () => {
    render(
      <AlertDesktop
        title="Title"
        description="Desc"
        status="error"
        background="base"
        showActions
        linkButton1={{ text: "Upgrade" }}
      />,
    );
    expect(screen.getByTestId("alert-desktop-link1")).toHaveClass(
      "text-red-700",
    );
  });

  it("icon uses status color from statusColors map", () => {
    render(<AlertDesktop title="Title" status="info" background="component" />);
    const icon = screen.getByTestId("alert-desktop").querySelector("i");
    expect(icon).toHaveClass("text-slate-900");
  });

  it("renders nothing when isOpen is false", () => {
    render(<AlertDesktop title="Title" isOpen={false} />);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("renders when isOpen is true", () => {
    render(<AlertDesktop title="Title" isOpen={true} />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("applies custom className to overlay", () => {
    render(<AlertDesktop title="Title" className="px-160" />);
    const overlay = screen.getByTestId("alert-desktop-overlay");
    expect(overlay).toHaveClass("px-160");
  });

  it("renders with center position by default", () => {
    render(<AlertDesktop title="Title" />);
    const overlay = screen.getByTestId("alert-desktop-overlay");
    expect(overlay).toHaveClass("absolute");
    expect(overlay).toHaveClass("flex");
    expect(overlay).toHaveClass("justify-center");
  });

  it("renders with left position", () => {
    render(<AlertDesktop title="Title" position="left" />);
    const overlay = screen.getByTestId("alert-desktop-overlay");
    expect(overlay).toHaveClass("absolute");
    expect(overlay).toHaveClass("flex");
    expect(overlay).toHaveClass("justify-start");
  });

  it("renders with right position", () => {
    render(<AlertDesktop title="Title" position="right" />);
    const overlay = screen.getByTestId("alert-desktop-overlay");
    expect(overlay).toHaveClass("absolute");
    expect(overlay).toHaveClass("flex");
    expect(overlay).toHaveClass("justify-end");
  });

  it("auto-dismisses after dismissDelay when autoDismiss is true", () => {
    jest.useFakeTimers();
    const onClose = jest.fn();
    render(
      <AlertDesktop
        title="Title"
        isOpen={true}
        autoDismiss={true}
        onClose={onClose}
      />,
    );
    expect(onClose).not.toHaveBeenCalled();
    act(() => {
      jest.advanceTimersByTime(4000);
    });
    expect(onClose).toHaveBeenCalledTimes(1);
    jest.useRealTimers();
  });

  it("does not auto-dismiss when autoDismiss is false", () => {
    jest.useFakeTimers();
    const onClose = jest.fn();
    render(
      <AlertDesktop
        title="Title"
        isOpen={true}
        autoDismiss={false}
        onClose={onClose}
      />,
    );
    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(onClose).not.toHaveBeenCalled();
    jest.useRealTimers();
  });
});
