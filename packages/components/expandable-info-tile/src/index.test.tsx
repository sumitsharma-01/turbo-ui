import React, { type ElementType } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import ExpandableInfoTile from "./index";

type MockTextProps = {
  text?: React.ReactNode;
  className?: string;
  as?: ElementType;
} & Record<string, unknown>;

type MockLinkButtonProps = {
  widgetHeader?: { cta?: { text?: string } };
  onLinkClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

type MockBadgeProps = {
  text?: React.ReactNode;
  variant?: string;
};

jest.mock("@cspl/text", () => {
  const MockText = ({
    text,
    className,
    as: Component = "span",
    ...rest
  }: MockTextProps) => (
    <Component className={className} {...rest}>
      {text}
    </Component>
  );
  MockText.displayName = "Text";
  return { __esModule: true, default: MockText };
});

jest.mock("@cspl/badge", () => {
  const MockBadge = ({ text, variant }: MockBadgeProps) => (
    <div data-testid="mock-badge" data-variant={variant}>
      {text}
    </div>
  );
  MockBadge.displayName = "Badge";
  return { __esModule: true, default: MockBadge };
});

jest.mock("@cspl/link-button", () => {
  const MockLinkButton = ({
    widgetHeader,
    onLinkClick,
  }: MockLinkButtonProps) => (
    <a data-testid="mock-link-button" onClick={onLinkClick}>
      {widgetHeader?.cta?.text}
    </a>
  );
  MockLinkButton.displayName = "LinkButton";
  return { __esModule: true, default: MockLinkButton };
});

describe("ExpandableInfoTile", () => {
  const baseItems = [
    {
      title: "Engine number",
      subtitle: "H______J______5",
    },
    {
      title: "Virtual RC",
      subtitle: "Verification pending",
      cta: {
        cta: {
          text: "View",
          trailingIcon: "arrow-right-outline",
        },
      },
    },
  ];

  it("renders items without header when header prop is omitted", () => {
    render(<ExpandableInfoTile items={baseItems} />);

    expect(
      screen.queryByTestId("expandable-info-tile-header"),
    ).not.toBeInTheDocument();
    expect(screen.getByText("Engine number")).toBeInTheDocument();
  });

  it("renders non-expandable header without chevron", () => {
    render(
      <ExpandableInfoTile
        header={{ title: "Vehicle details", isExpandable: false }}
        items={baseItems}
      />,
    );

    expect(screen.getByText("Vehicle details")).toBeInTheDocument();
    expect(
      screen.queryByTestId("expandable-info-tile-chevron"),
    ).not.toBeInTheDocument();
    expect(screen.getByText("Engine number")).toBeInTheDocument();
  });

  it("does not toggle when clicking non-expandable header", () => {
    const onExpandedChange = jest.fn();
    render(
      <ExpandableInfoTile
        header={{ title: "Vehicle details", isExpandable: false }}
        items={baseItems}
        onExpandedChange={onExpandedChange}
      />,
    );

    const header = screen.getByTestId(
      "expandable-info-tile-header",
    ) as HTMLButtonElement;

    fireEvent.click(header);

    expect(onExpandedChange).not.toHaveBeenCalled();
  });

  it("starts expanded by default when expandable header is used", () => {
    render(
      <ExpandableInfoTile
        header={{ title: "Under the hood", isExpandable: true }}
        items={baseItems}
      />,
    );

    expect(screen.getByTestId("expandable-info-tile-header")).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByText("Engine number")).toBeInTheDocument();
  });

  it("respects defaultExpanded false and toggles internally", () => {
    render(
      <ExpandableInfoTile
        header={{
          title: "Under the hood",
          isExpandable: true,
          defaultExpanded: false,
        }}
        items={baseItems}
      />,
    );

    const header = screen.getByTestId("expandable-info-tile-header");
    expect(header).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(header);
    expect(header).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(header);
    expect(header).toHaveAttribute("aria-expanded", "false");
  });

  it("calls onExpandedChange only on user toggle", () => {
    const onExpandedChange = jest.fn();
    render(
      <ExpandableInfoTile
        header={{
          title: "Under the hood",
          isExpandable: true,
          defaultExpanded: true,
        }}
        items={baseItems}
        onExpandedChange={onExpandedChange}
      />,
    );

    expect(onExpandedChange).not.toHaveBeenCalled();

    fireEvent.click(screen.getByTestId("expandable-info-tile-header"));
    expect(onExpandedChange).toHaveBeenCalledWith(false);

    fireEvent.click(screen.getByTestId("expandable-info-tile-header"));
    expect(onExpandedChange).toHaveBeenCalledWith(true);
  });

  it("renders badge and cta and handles onItemCtaClick", () => {
    const onItemCtaClick = jest.fn();
    render(
      <ExpandableInfoTile
        items={[
          {
            title: "RC status",
            subtitle: "Active",
            badge: { text: "Active", variant: "success", size: "2xs" },
            cta: { cta: { text: "View" } },
          },
        ]}
        onItemCtaClick={onItemCtaClick}
      />,
    );

    expect(screen.getByTestId("mock-badge")).toHaveTextContent("Active");
    expect(screen.getByTestId("mock-link-button")).toHaveTextContent("View");

    fireEvent.click(screen.getByTestId("mock-link-button"));
    expect(onItemCtaClick).toHaveBeenCalledTimes(1);
  });

  it("renders item with only title (no subtitle or badge)", () => {
    render(
      <ExpandableInfoTile
        items={[
          {
            title: "Chassis number",
          },
        ]}
      />,
    );

    expect(screen.getByText("Chassis number")).toBeInTheDocument();
    expect(
      screen.queryByTestId("expandable-info-tile-item-subtitle-0"),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByTestId("expandable-info-tile-item-badge-0"),
    ).not.toBeInTheDocument();
  });

  it("renders item with only badge (no subtitle)", () => {
    render(
      <ExpandableInfoTile
        items={[
          {
            title: "Status",
            badge: { text: "Active", variant: "success" },
          },
        ]}
      />,
    );

    expect(screen.getByText("Status")).toBeInTheDocument();
    expect(
      screen.queryByTestId("expandable-info-tile-item-subtitle-0"),
    ).not.toBeInTheDocument();
    expect(screen.getByTestId("mock-badge")).toHaveTextContent("Active");
  });
});
