import React, { type ElementType } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import InfoTile, { type InfoTileProps } from "./index";

type MockTextProps = {
  text?: React.ReactNode;
  className?: string;
  as?: ElementType;
} & Record<string, unknown>;

type MockLinkButtonProps = {
  widgetHeader?: { cta?: { text?: string; trailingIcon?: string } };
  onLinkClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  size?: string;
  className?: string;
};

type MockBadgeProps = {
  text?: React.ReactNode;
  variant?: string;
  size?: string;
};

// Mock DLS atom components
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

jest.mock("@cspl/link-button", () => {
  const MockLinkButton = ({
    widgetHeader,
    onLinkClick,
    size,
    className,
  }: MockLinkButtonProps) => (
    <a
      onClick={onLinkClick}
      className={className}
      data-testid={`mock-link-button-${size ?? "default"}`}
    >
      {widgetHeader?.cta?.text}
      {widgetHeader?.cta?.trailingIcon && (
        <span className={`icon icon-${widgetHeader.cta.trailingIcon}`} />
      )}
    </a>
  );
  MockLinkButton.displayName = "LinkButton";
  return { __esModule: true, default: MockLinkButton };
});

jest.mock("@cspl/badge", () => {
  const MockBadge = ({ text, variant, size }: MockBadgeProps) => (
    <div data-testid="mock-badge" data-variant={variant} data-size={size}>
      {text}
    </div>
  );
  MockBadge.displayName = "Badge";
  return {
    __esModule: true,
    default: MockBadge,
  };
});

jest.mock("@cspl/divider", () => {
  const MockDivider = ({
    className,
    ...rest
  }: React.HTMLAttributes<HTMLDivElement>) => (
    <div className={className} data-testid="mock-divider" {...rest} />
  );
  MockDivider.displayName = "Divider";
  return { __esModule: true, default: MockDivider };
});

describe("InfoTile", () => {
  describe("basic rendering", () => {
    it("renders heading text", () => {
      render(<InfoTile heading="Test Heading" />);
      expect(screen.getByTestId("info-tile-heading")).toHaveTextContent(
        "Test Heading",
      );
    });

    it("renders container with correct test id", () => {
      render(<InfoTile heading="Test" />);
      expect(screen.getByTestId("info-tile-container")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      render(<InfoTile heading="Test" className="custom-class" />);
      expect(screen.getByTestId("info-tile-container")).toHaveClass(
        "custom-class",
      );
    });
  });

  describe("overhead text", () => {
    it("renders overhead text when provided", () => {
      render(<InfoTile heading="Test" overheadText="Caption" />);
      expect(screen.getByTestId("info-tile-overhead")).toHaveTextContent(
        "Caption",
      );
    });

    it("does not render overhead text when not provided", () => {
      render(<InfoTile heading="Test" />);
      expect(
        screen.queryByTestId("info-tile-overhead"),
      ).not.toBeInTheDocument();
    });
  });

  describe("subtitle", () => {
    it("renders subtitle when provided", () => {
      render(<InfoTile heading="Test" subtitle="Sub text" />);
      expect(screen.getByTestId("info-tile-subtitle")).toHaveTextContent(
        "Sub text",
      );
    });

    it("does not render subtitle when not provided", () => {
      render(<InfoTile heading="Test" />);
      expect(
        screen.queryByTestId("info-tile-subtitle"),
      ).not.toBeInTheDocument();
    });

    it("applies line-clamp-2 for truncation", () => {
      render(<InfoTile heading="Test" subtitle="Long text" />);
      expect(screen.getByTestId("info-tile-subtitle")).toHaveClass(
        "line-clamp-2",
      );
    });
  });

  describe("badge (DLS Badge)", () => {
    it("renders badge with config props", () => {
      render(
        <InfoTile
          heading="Test"
          badge={{ text: "Label", variant: "information", size: "2xs" }}
        />,
      );
      expect(screen.getByTestId("info-tile-badge")).toBeInTheDocument();
      expect(screen.getByTestId("mock-badge")).toHaveTextContent("Label");
      expect(screen.getByTestId("mock-badge")).toHaveAttribute(
        "data-variant",
        "information",
      );
    });

    it("does not render badge when not provided", () => {
      render(<InfoTile heading="Test" />);
      expect(screen.queryByTestId("info-tile-badge")).not.toBeInTheDocument();
    });
  });

  describe("info message", () => {
    it("renders info message when provided", () => {
      render(<InfoTile heading="Test" infoMessage="Error occurred" />);
      expect(screen.getByTestId("info-tile-info-message")).toHaveTextContent(
        "Error occurred",
      );
    });

    it("applies negative styling by default", () => {
      render(<InfoTile heading="Test" infoMessage="Error" />);
      expect(screen.getByTestId("info-tile-info-message")).toHaveClass(
        "text-lego-color-text-feedback-error-rest",
      );
    });

    it("applies positive styling", () => {
      render(
        <InfoTile
          heading="Test"
          infoMessage="Success"
          infoMessageType="positive"
        />,
      );
      expect(screen.getByTestId("info-tile-info-message")).toHaveClass(
        "text-mint-green-900",
      );
    });

    it("applies neutral styling", () => {
      render(
        <InfoTile
          heading="Test"
          infoMessage="Info"
          infoMessageType="neutral"
        />,
      );
      expect(screen.getByTestId("info-tile-info-message")).toHaveClass(
        "text-lego-color-text-secondary-rest",
      );
    });

    it("does not render info message when not provided", () => {
      render(<InfoTile heading="Test" />);
      expect(
        screen.queryByTestId("info-tile-info-message"),
      ).not.toBeInTheDocument();
    });
  });

  describe("link button (DLS LinkButton)", () => {
    it("renders link button when widgetHeader provided", () => {
      render(
        <InfoTile
          heading="Test"
          linkButton={{
            cta: { text: "Click me", trailingIcon: "arrow-right-outline" },
          }}
        />,
      );
      expect(screen.getByTestId("info-tile-link-button")).toBeInTheDocument();
      expect(screen.getByText("Click me")).toBeInTheDocument();
    });

    it("fires onLinkButtonClick handler", () => {
      const handleClick = jest.fn();
      render(
        <InfoTile
          heading="Test"
          linkButton={{ cta: { text: "Click" } }}
          onLinkButtonClick={handleClick}
        />,
      );
      fireEvent.click(screen.getByTestId("mock-link-button-sm"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("does not render link button when not provided", () => {
      render(<InfoTile heading="Test" />);
      expect(
        screen.queryByTestId("info-tile-link-button"),
      ).not.toBeInTheDocument();
    });
  });

  describe("left side - avatar", () => {
    it("renders avatar with initial when no imageUrl", () => {
      render(
        <InfoTile heading="Test" leftSide={{ type: "avatar", name: "John" }} />,
      );
      expect(screen.getByTestId("info-tile-avatar")).toBeInTheDocument();
      expect(screen.getByTestId("info-tile-avatar-initial")).toHaveTextContent(
        "J",
      );
    });

    it("renders avatar with image when imageUrl provided", () => {
      render(
        <InfoTile
          heading="Test"
          leftSide={{
            type: "avatar",
            name: "John",
            imageUrl: "https://example.com/img.jpg",
          }}
        />,
      );
      expect(screen.getByTestId("info-tile-avatar-image")).toHaveAttribute(
        "src",
        "https://example.com/img.jpg",
      );
      expect(screen.getByTestId("info-tile-avatar-image")).toHaveAttribute(
        "alt",
        "John",
      );
    });

    it("uses Avatar alt when imageUrl is set but name is omitted", () => {
      render(
        <InfoTile
          heading="Test"
          leftSide={{
            type: "avatar",
            imageUrl: "https://example.com/img.jpg",
          }}
        />,
      );
      expect(screen.getByTestId("info-tile-avatar-image")).toHaveAttribute(
        "alt",
        "Avatar",
      );
    });

    it("uses Avatar alt when name is whitespace only", () => {
      render(
        <InfoTile
          heading="Test"
          leftSide={{
            type: "avatar",
            name: "   ",
            imageUrl: "https://example.com/img.jpg",
          }}
        />,
      );
      expect(screen.getByTestId("info-tile-avatar-image")).toHaveAttribute(
        "alt",
        "Avatar",
      );
    });

    it("renders avatar image via ImageLoader when provided", () => {
      const CustomImg: React.FC<React.ImgHTMLAttributes<HTMLImageElement>> = (
        props,
      ) => <img {...props} data-testid="custom-avatar-img" />;

      render(
        <InfoTile
          heading="Test"
          leftSide={{
            type: "avatar",
            imageUrl: "https://example.com/img.jpg",
            name: "John",
          }}
          ImageLoader={CustomImg}
        />,
      );
      expect(screen.getByTestId("custom-avatar-img")).toBeInTheDocument();
      expect(screen.getByTestId("custom-avatar-img")).toHaveAttribute(
        "src",
        "https://example.com/img.jpg",
      );
    });

    it("renders ? when no name provided", () => {
      render(<InfoTile heading="Test" leftSide={{ type: "avatar" }} />);
      expect(screen.getByTestId("info-tile-avatar-initial")).toHaveTextContent(
        "?",
      );
    });

    it("applies rounded-full and size-480 classes", () => {
      render(
        <InfoTile heading="Test" leftSide={{ type: "avatar", name: "A" }} />,
      );
      expect(screen.getByTestId("info-tile-avatar")).toHaveClass(
        "rounded-full",
        "size-480",
      );
    });
  });

  describe("left side - media", () => {
    it("renders media image with default img tag", () => {
      render(
        <InfoTile
          heading="Test"
          leftSide={{ type: "media", src: "https://example.com/media.jpg" }}
        />,
      );
      expect(screen.getByTestId("info-tile-media")).toBeInTheDocument();
      expect(screen.getByTestId("info-tile-media-image")).toHaveAttribute(
        "src",
        "https://example.com/media.jpg",
      );
    });

    it("renders media image via ImageLoader when provided", () => {
      const CustomImg: React.FC<React.ImgHTMLAttributes<HTMLImageElement>> = (
        props,
      ) => <img {...props} data-testid="custom-media-img" />;

      render(
        <InfoTile
          heading="Test"
          leftSide={{
            type: "media",
            src: "https://example.com/media.jpg",
            alt: "Product",
          }}
          ImageLoader={CustomImg}
        />,
      );
      expect(screen.getByTestId("custom-media-img")).toBeInTheDocument();
      expect(screen.getByTestId("custom-media-img")).toHaveAttribute(
        "src",
        "https://example.com/media.jpg",
      );
    });

    it("applies size-640 and rounded-lg classes", () => {
      render(
        <InfoTile
          heading="Test"
          leftSide={{ type: "media", src: "https://example.com/media.jpg" }}
        />,
      );
      expect(screen.getByTestId("info-tile-media")).toHaveClass(
        "size-640",
        "rounded-lg",
      );
    });
  });

  describe("left side - icon", () => {
    it("renders icon", () => {
      render(
        <InfoTile
          heading="Test"
          leftSide={{ type: "icon", icon: <span>icon</span> }}
        />,
      );
      expect(screen.getByTestId("info-tile-icon")).toBeInTheDocument();
      expect(screen.getByText("icon")).toBeInTheDocument();
    });

    it("applies size-240 class", () => {
      render(
        <InfoTile
          heading="Test"
          leftSide={{ type: "icon", icon: <span>icon</span> }}
        />,
      );
      expect(screen.getByTestId("info-tile-icon")).toHaveClass("size-240");
    });
  });

  describe("left side - exhaustive switch", () => {
    it("renders nothing for unknown leftSide type (default branch)", () => {
      render(
        <InfoTile
          heading="Test"
          leftSide={{ type: "unknown" } as InfoTileProps["leftSide"]}
        />,
      );
      expect(screen.getByTestId("info-tile-container")).toBeInTheDocument();
      expect(screen.queryByTestId("info-tile-avatar")).not.toBeInTheDocument();
      expect(screen.queryByTestId("info-tile-media")).not.toBeInTheDocument();
      expect(screen.queryByTestId("info-tile-icon")).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("info-tile-icon-container"),
      ).not.toBeInTheDocument();
    });
  });

  describe("left side - icon-container", () => {
    it("renders icon container", () => {
      render(
        <InfoTile
          heading="Test"
          leftSide={{ type: "icon-container", icon: <span>icon</span> }}
        />,
      );
      expect(
        screen.getByTestId("info-tile-icon-container"),
      ).toBeInTheDocument();
    });

    it("applies size-480 class", () => {
      render(
        <InfoTile
          heading="Test"
          leftSide={{ type: "icon-container", icon: <span>icon</span> }}
        />,
      );
      expect(screen.getByTestId("info-tile-icon-container")).toHaveClass(
        "size-480",
      );
    });

    it("applies custom containerClassName", () => {
      render(
        <InfoTile
          heading="Test"
          leftSide={{
            type: "icon-container",
            icon: <span>icon</span>,
            containerClassName: "bg-slate-100",
          }}
        />,
      );
      expect(screen.getByTestId("info-tile-icon-container")).toHaveClass(
        "bg-slate-100",
      );
    });
  });

  describe("right side (DLS LinkButton)", () => {
    it("renders right side link button", () => {
      render(
        <InfoTile heading="Test" rightSide={{ cta: { text: "Action" } }} />,
      );
      expect(screen.getByTestId("info-tile-right-side")).toBeInTheDocument();
      expect(screen.getByText("Action")).toBeInTheDocument();
    });

    it("fires onRightSideClick", () => {
      const handleClick = jest.fn();
      render(
        <InfoTile
          heading="Test"
          rightSide={{ cta: { text: "Action" } }}
          onRightSideClick={handleClick}
        />,
      );
      fireEvent.click(screen.getByTestId("mock-link-button-sm"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("does not render right side when not provided", () => {
      render(<InfoTile heading="Test" />);
      expect(
        screen.queryByTestId("info-tile-right-side"),
      ).not.toBeInTheDocument();
    });
  });

  describe("trailing icon (font icon)", () => {
    it("renders trailing icon when trailingIcon is provided", () => {
      render(<InfoTile heading="Test" trailingIcon="chevron-right-outline" />);
      expect(screen.getByTestId("info-tile-trailing-icon")).toBeInTheDocument();
      const icon = screen
        .getByTestId("info-tile-trailing-icon")
        .querySelector("i");
      expect(icon).toHaveClass("chevron-right-outline");
    });

    it("renders default chevron when trailingIcon is omitted", () => {
      render(<InfoTile heading="Test" />);
      const icon = screen
        .getByTestId("info-tile-trailing-icon")
        .querySelector("i");
      expect(icon).toHaveClass("chevron-right-outline");
    });

    it("does not render trailing icon when set to empty string", () => {
      render(<InfoTile heading="Test" trailingIcon="" />);
      expect(
        screen.queryByTestId("info-tile-trailing-icon"),
      ).not.toBeInTheDocument();
    });

    it("applies custom trailingIconColor", () => {
      render(
        <InfoTile
          heading="Test"
          trailingIcon="chevron-right-outline"
          trailingIconColor="#FF0000"
        />,
      );
      const icon = screen
        .getByTestId("info-tile-trailing-icon")
        .querySelector("i");
      expect(icon).toHaveStyle({ color: "#FF0000" });
    });

    it("fires trailingIconOnClick and stops propagation", () => {
      const tileClick = jest.fn();
      const iconClick = jest.fn();
      render(
        <InfoTile
          heading="Test"
          trailingIcon="chevron-right-outline"
          onClick={tileClick}
          trailingIconOnClick={iconClick}
        />,
      );
      fireEvent.click(screen.getByTestId("info-tile-trailing-icon"));
      expect(iconClick).toHaveBeenCalledTimes(1);
      // stopPropagation prevents tile onClick from firing
      expect(tileClick).not.toHaveBeenCalled();
    });
  });

  describe("divider (DLS Divider)", () => {
    it("renders divider when divider is true and not insideCard", () => {
      render(<InfoTile heading="Test" divider />);
      expect(screen.getByTestId("info-tile-divider")).toBeInTheDocument();
      expect(screen.getByTestId("mock-divider")).toBeInTheDocument();
    });

    it("does not render divider when insideCard is true", () => {
      render(<InfoTile heading="Test" divider insideCard />);
      expect(screen.queryByTestId("info-tile-divider")).not.toBeInTheDocument();
    });

    it("does not render divider by default", () => {
      render(<InfoTile heading="Test" />);
      expect(screen.queryByTestId("info-tile-divider")).not.toBeInTheDocument();
    });
  });

  describe("insideCard variant", () => {
    it("applies card styles when insideCard is true", () => {
      render(<InfoTile heading="Test" insideCard />);
      const container = screen.getByTestId("info-tile-container");
      expect(container).toHaveClass("rounded-2xl", "p-120", "border");
    });

    it("does not apply card styles by default", () => {
      render(<InfoTile heading="Test" />);
      const container = screen.getByTestId("info-tile-container");
      expect(container).not.toHaveClass("rounded-2xl");
      expect(container).not.toHaveClass("p-120");
    });
  });

  describe("onClick", () => {
    it("fires onClick handler when tile is clicked", () => {
      const handleClick = jest.fn();
      render(<InfoTile heading="Test" onClick={handleClick} />);
      fireEvent.click(screen.getByTestId("info-tile-container"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("sets role=button when onClick is provided", () => {
      render(<InfoTile heading="Test" onClick={() => {}} />);
      expect(screen.getByTestId("info-tile-container")).toHaveAttribute(
        "role",
        "button",
      );
    });

    it("does not set role when onClick is not provided", () => {
      render(<InfoTile heading="Test" />);
      expect(screen.getByTestId("info-tile-container")).not.toHaveAttribute(
        "role",
      );
    });
  });

  describe("does not render optional sections when props omitted", () => {
    it("renders minimal tile with heading only", () => {
      render(<InfoTile heading="Only Heading" trailingIcon="" />);

      expect(screen.getByTestId("info-tile-heading")).toHaveTextContent(
        "Only Heading",
      );
      expect(
        screen.queryByTestId("info-tile-overhead"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("info-tile-subtitle"),
      ).not.toBeInTheDocument();
      expect(screen.queryByTestId("info-tile-badge")).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("info-tile-info-message"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("info-tile-link-button"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("info-tile-right-side"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("info-tile-trailing-icon"),
      ).not.toBeInTheDocument();
      expect(screen.queryByTestId("mock-divider")).not.toBeInTheDocument();
      expect(screen.queryByTestId("info-tile-avatar")).not.toBeInTheDocument();
      expect(screen.queryByTestId("info-tile-media")).not.toBeInTheDocument();
      expect(screen.queryByTestId("info-tile-icon")).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("info-tile-icon-container"),
      ).not.toBeInTheDocument();
    });
  });
});
