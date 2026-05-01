import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import OfferDetailCard from "./index";

describe("OfferDetailCard", () => {
  const defaultProps = {
    media: {
      url: "https://example.com/car.jpg",
      type: "image",
      alt: "Car image",
      fallbackUrl: "",
      id: "1",
    },
    title: { text: "Best Deal" },
    subtitle: { text: "Get the best price" },
    bodySubtitle: { text: "Starting from" },
    amount: { text: "₹5,00,000" },
    cta: {
      text: "View Details",
      rightIcon: "arrow-right-filled",
    },
  };

  it("renders without crashing", () => {
    render(<OfferDetailCard {...defaultProps} />);
    expect(screen.getByTestId("offer-detail-card")).toBeInTheDocument();
  });

  it("renders title correctly", () => {
    render(<OfferDetailCard {...defaultProps} />);
    expect(screen.getByText("Best Deal")).toBeInTheDocument();
  });

  it("renders subtitle correctly", () => {
    render(<OfferDetailCard {...defaultProps} />);
    expect(screen.getByText("Get the best price")).toBeInTheDocument();
  });

  it("renders body subtitle correctly", () => {
    render(<OfferDetailCard {...defaultProps} />);
    expect(screen.getByText("Starting from")).toBeInTheDocument();
  });

  it("renders amount correctly", () => {
    render(<OfferDetailCard {...defaultProps} />);
    expect(screen.getByText("₹5,00,000")).toBeInTheDocument();
  });

  it("renders CTA button with correct text", () => {
    render(<OfferDetailCard {...defaultProps} />);
    expect(screen.getByText("View Details")).toBeInTheDocument();
  });

  it("renders logo when provided", () => {
    const propsWithLogo = {
      ...defaultProps,
      logo: {
        url: "https://example.com/logo.png",
        alt: "Brand logo",
      },
    };
    render(<OfferDetailCard {...propsWithLogo} />);
    const logo = screen.getByAltText("Brand logo");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", "https://example.com/logo.png");
  });

  it("does not render logo when not provided", () => {
    render(<OfferDetailCard {...defaultProps} />);
    expect(screen.queryByAltText("Brand logo")).not.toBeInTheDocument();
  });

  it("renders background image with correct src", () => {
    render(<OfferDetailCard {...defaultProps} />);
    const image = screen.getByAltText("Car image");
    expect(image).toHaveAttribute("src", "https://example.com/car.jpg");
  });

  it("calls onCtaClick when CTA button is clicked", () => {
    const handleCtaClick = jest.fn();
    render(<OfferDetailCard {...defaultProps} onCtaClick={handleCtaClick} />);
    const button = screen.getByText("View Details");
    fireEvent.click(button);
    expect(handleCtaClick).toHaveBeenCalledTimes(1);
  });

  it("calls onCardClick when card is clicked", () => {
    const handleCardClick = jest.fn();
    render(<OfferDetailCard {...defaultProps} onCardClick={handleCardClick} />);
    const card = screen.getByTestId("offer-detail-card");
    fireEvent.click(card);
    expect(handleCardClick).toHaveBeenCalledTimes(1);
  });

  it("uses ImageLoader when provided", () => {
    const CustomImageLoader = ({ src, alt }: { src: string; alt: string }) => (
      <img src={src} alt={alt} data-testid="custom-loader" />
    );
    render(
      <OfferDetailCard {...defaultProps} ImageLoader={CustomImageLoader} />,
    );
    expect(screen.getByTestId("custom-loader")).toBeInTheDocument();
  });

  it("has correct fixed dimensions", () => {
    const { container } = render(<OfferDetailCard {...defaultProps} />);
    const card = container.firstChild as HTMLElement;
    expect(card).toHaveClass("w-full");
    const innerCard = card.firstChild as HTMLElement;
    expect(innerCard).toHaveClass("h-2400");
  });

  it("has correct card structure and classes", () => {
    const { container } = render(<OfferDetailCard {...defaultProps} />);
    const card = container.firstChild as HTMLElement;
    expect(card).toHaveClass("relative");
    expect(card).toHaveClass("w-full");
    expect(card).toHaveClass("overflow-hidden");
    const innerCard = card.firstChild as HTMLElement;
    expect(innerCard).toHaveClass("h-2400");
    expect(innerCard).toHaveClass("rounded-160");
  });

  it("renders with lazy loading by default", () => {
    render(<OfferDetailCard {...defaultProps} />);
    const image = screen.getByAltText("Car image");
    expect(image).toHaveAttribute("loading", "lazy");
  });

  it("renders with lazy loading", () => {
    render(<OfferDetailCard {...defaultProps} />);
    const image = screen.getByAltText("Car image");
    expect(image).toHaveAttribute("loading", "lazy");
  });

  it("renders leftIcon when provided", () => {
    const propsWithLeftIcon = {
      ...defaultProps,
      leftIcon: "sparkle-filled",
    };
    const { container } = render(<OfferDetailCard {...propsWithLeftIcon} />);
    const icon = container.querySelector(".sparkle-filled");
    expect(icon).toBeInTheDocument();
  });

  it("does not render leftIcon when not provided", () => {
    const { container } = render(<OfferDetailCard {...defaultProps} />);
    const icon = container.querySelector("i");
    expect(icon).not.toBeInTheDocument();
  });

  it("renders with all props provided", () => {
    const allProps = {
      ...defaultProps,
      logo: {
        url: "https://example.com/logo.png",
        alt: "Logo",
      },
      leftIcon: "sparkle-filled",
    };
    const { container } = render(<OfferDetailCard {...allProps} />);

    expect(screen.getByAltText("Logo")).toBeInTheDocument();
    expect(container.querySelector(".sparkle-filled")).toBeInTheDocument();
    expect(screen.getByText("Best Deal")).toBeInTheDocument();
  });

  it("renders CTA with different variants", () => {
    const variants = ["primary", "secondary", "white"] as const;

    variants.forEach((variant) => {
      const props = {
        ...defaultProps,
        cta: {
          ...defaultProps.cta,
          variant,
        },
      };
      const { unmount } = render(<OfferDetailCard {...props} />);
      expect(screen.getByText("View Details")).toBeInTheDocument();
      unmount();
    });
  });

  it("renders with missing media url and alt", () => {
    const props = {
      ...defaultProps,
      media: {
        url: undefined,
        alt: undefined,
        type: "image",
        fallbackUrl: "",
        id: "1",
      },
    };
    render(<OfferDetailCard {...props} />);
    // Should render without crashing, background image won't render but layout is maintained
    expect(screen.getByTestId("offer-detail-card")).toBeInTheDocument();
  });

  it("renders with missing logo url", () => {
    const props = {
      ...defaultProps,
      logo: {
        url: "",
        type: "image",
        fallbackUrl: "",
        id: "2",
      },
    };
    render(<OfferDetailCard {...props} />);
    // Should not crash and maintain layout
    expect(screen.getByTestId("offer-detail-card")).toBeInTheDocument();
  });

  it("renders logo with undefined url and alt", () => {
    const props = {
      ...defaultProps,
      logo: {
        url: "https://example.com/logo.png",
        alt: undefined,
        type: "image",
        fallbackUrl: "",
        id: "2",
      },
    };
    const { container } = render(<OfferDetailCard {...props} />);
    const images = container.querySelectorAll("img");
    // Logo image should render with empty alt fallback
    const logoImg = Array.from(images).find((img) =>
      img.src.includes("logo.png"),
    );
    expect(logoImg).toHaveAttribute("alt", "");
  });

  it("renders logo with undefined url", () => {
    const props = {
      ...defaultProps,
      logo: {
        url: undefined,
        alt: "Logo",
        type: "image",
        fallbackUrl: "",
        id: "2",
      },
    };
    render(<OfferDetailCard {...props} />);
    // Logo container should render but image won't show due to missing url
    expect(screen.getByTestId("offer-detail-card")).toBeInTheDocument();
  });

  it("renders CTA with leftIcon", () => {
    const props = {
      ...defaultProps,
      cta: {
        text: "Click Me",
        leftIcon: "arrow-left-filled",
      },
    };
    render(<OfferDetailCard {...props} />);
    expect(screen.getByText("Click Me")).toBeInTheDocument();
  });

  it("renders CTA without text", () => {
    const props = {
      ...defaultProps,
      cta: {
        variant: "primary" as const,
      },
    };
    render(<OfferDetailCard {...props} />);
    // Should not render button when no text
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders without any optional props", () => {
    render(<OfferDetailCard />);
    // Should render with layout maintained
    expect(screen.getByTestId("offer-detail-card")).toBeInTheDocument();
  });

  it("renders without title", () => {
    const props = {
      ...defaultProps,
      title: undefined,
    };
    render(<OfferDetailCard {...props} />);
    expect(screen.queryByText("Best Deal")).not.toBeInTheDocument();
    expect(screen.getByTestId("offer-detail-card")).toBeInTheDocument();
  });

  it("renders without subtitle", () => {
    const props = {
      ...defaultProps,
      subtitle: undefined,
    };
    render(<OfferDetailCard {...props} />);
    expect(screen.queryByText("Get the best price")).not.toBeInTheDocument();
    expect(screen.getByTestId("offer-detail-card")).toBeInTheDocument();
  });

  it("renders without bodySubtitle", () => {
    const props = {
      ...defaultProps,
      bodySubtitle: undefined,
    };
    render(<OfferDetailCard {...props} />);
    expect(screen.queryByText("Starting from")).not.toBeInTheDocument();
    expect(screen.getByTestId("offer-detail-card")).toBeInTheDocument();
  });

  it("renders without amount", () => {
    const props = {
      ...defaultProps,
      amount: undefined,
    };
    render(<OfferDetailCard {...props} />);
    expect(screen.queryByText("₹5,00,000")).not.toBeInTheDocument();
    expect(screen.getByTestId("offer-detail-card")).toBeInTheDocument();
  });

  it("renders without media", () => {
    const props = {
      ...defaultProps,
      media: undefined,
    };
    render(<OfferDetailCard {...props} />);
    // Should render with fallback background
    expect(screen.getByTestId("offer-detail-card")).toBeInTheDocument();
  });
});
