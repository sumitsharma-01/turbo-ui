import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import ShowroomCard from "./index";
import type { ShowroomCardProps } from "./types";

describe("ShowroomCard", () => {
  const defaultProps: ShowroomCardProps = {
    id: "362",
    location: {
      leftText: "29.3km away",
      rightIcon: "arrow-lbow-up-right",
      rightText: "Get directions",
    },
    locationRedirection: {
      action: "DEEP_LINK",
      data: {
        url: "https://maps.app.goo.gl/QkCKS6aKBTDUDCCv6",
      },
      ga: {
        eventAction: "action_clicked",
        eventCategory:
          "CARS24 Plus - Spaze Boulevard, Sector 47 | showroom_location_click",
        eventLabel: "showroom_location_click",
      },
    },
    media: {
      alt: "CARS24 Plus - Spaze Boulevard, Sector 47",
      fallbackUrl:
        "https://fastly-production.24c.in/india/homepage/3x-Photos/Group%20638908.png",
      type: "image",
    },
    numberOfCars: "7+ cars",
    primaryCta: {
      redirection: {
        action: "DEEP_LINK",
        data: {
          code: "LC_345",
          url: "https://stage-catalog-web-in.qac24svc.dev/hub-description",
        },
        ga: {
          eventAction: "action_clicked",
          eventCategory:
            "CARS24 Plus - Spaze Boulevard, Sector 47 | view_all_click",
          eventLabel: "view_all_click",
        },
      },
      text: "View showroom",
    },
    secondaryCta: {
      leftIcon: "call-outline",
      redirection: {
        action: "DEEP_LINK",
        data: {
          phoneNumber: "",
        },
        ga: {
          eventAction: "action_clicked",
          eventCategory:
            "CARS24 Plus - Spaze Boulevard, Sector 47 | call_click",
          eventLabel: "call_click",
        },
      },
      text: "Call us now",
    },
    showroomStatus: {
      leftText: "Open",
      rightText: "Closes at 08:00 PM",
      statusColor: "#008236",
    },
    viewGa: {
      eventAction: "user_car",
      eventCategory: "super_app_sdk_home_page",
      eventLabel: "all",
    },
    title: "CARS24 Plus - Spaze Boulevard, Sector 47",
    subTitle: "Spaze Boulevard GGN",
  };

  const propsWithHandlers: ShowroomCardProps = {
    ...defaultProps,
    onItemClick: jest.fn(),
    onPrimaryCtaClick: jest.fn(),
    onSecondaryCtaClick: jest.fn(),
    onTertiaryCtaClick: jest.fn(),
    className: "test-class",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders with required props", () => {
    render(<ShowroomCard {...defaultProps} />);
    expect(
      screen.getByText("CARS24 Plus - Spaze Boulevard, Sector 47"),
    ).toBeInTheDocument();
    expect(screen.getByText("Spaze Boulevard GGN")).toBeInTheDocument();
    expect(screen.getByText("29.3km away")).toBeInTheDocument();
    expect(screen.getByText("7+ cars")).toBeInTheDocument();
  });

  it("renders with all props including handlers", () => {
    render(<ShowroomCard {...propsWithHandlers} />);
    expect(
      screen.getByText("CARS24 Plus - Spaze Boulevard, Sector 47"),
    ).toBeInTheDocument();
    expect(screen.getByText("Spaze Boulevard GGN")).toBeInTheDocument();
    expect(screen.getByText("29.3km away")).toBeInTheDocument();
    expect(screen.getByText("7+ cars")).toBeInTheDocument();
    expect(screen.getByText("Get directions")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute(
      "src",
      "https://fastly-production.24c.in/india/homepage/3x-Photos/Group%20638908.png",
    );
    expect(screen.getByRole("img")).toHaveAttribute(
      "alt",
      "CARS24 Plus - Spaze Boulevard, Sector 47",
    );
  });

  it("displays correct showroom status", () => {
    render(<ShowroomCard {...defaultProps} />);
    expect(screen.getByText("Open")).toBeInTheDocument();
    expect(screen.getByText("Closes at 08:00 PM")).toBeInTheDocument();
  });

  it("displays closed showroom status", () => {
    const closedProps = {
      ...defaultProps,
      showroomStatus: {
        leftText: "Closed",
        rightText: "Opens at 10:00 AM",
        statusColor: "#DC2626",
      },
    };
    render(<ShowroomCard {...closedProps} />);
    expect(screen.getByText("Closed")).toBeInTheDocument();
    expect(screen.getByText("Opens at 10:00 AM")).toBeInTheDocument();
  });

  it("handles image loading without error handling (no fallback in new structure)", () => {
    render(<ShowroomCard {...defaultProps} />);
    const image = screen.getByRole("img") as HTMLImageElement;

    // Simulate image error - no fallback handling in new structure
    fireEvent.error(image);

    expect(image.src).toBe(
      "https://fastly-production.24c.in/india/homepage/3x-Photos/Group%20638908.png",
    );
  });

  // it("handles location click", () => {
  //   render(<ShowroomCard {...propsWithHandlers} />);
  //   const directionsButton = screen.getByText("Get Directions");
  //   fireEvent.click(directionsButton);

  //   expect(propsWithHandlers.onLocationClick).toHaveBeenCalled();
  // });

  it("handles primary CTA click", () => {
    render(<ShowroomCard {...propsWithHandlers} />);
    const primaryButton = screen.getByText("View showroom");
    fireEvent.click(primaryButton);

    expect(propsWithHandlers.onPrimaryCtaClick).toHaveBeenCalledWith(
      expect.any(Object),
    );
  });

  it("handles secondary CTA click", () => {
    render(<ShowroomCard {...propsWithHandlers} />);
    const secondaryButton = screen.getByText("Call us now");
    fireEvent.click(secondaryButton);

    expect(propsWithHandlers.onSecondaryCtaClick).toHaveBeenCalledWith(
      expect.any(Object),
    );
  });

  it("handles card click", () => {
    render(<ShowroomCard {...propsWithHandlers} />);
    const card = screen.getByRole("article");
    fireEvent.click(card);

    expect(propsWithHandlers.onItemClick).toHaveBeenCalled();
  });

  it("applies custom className", () => {
    render(<ShowroomCard {...propsWithHandlers} />);
    const card = screen.getByRole("article");
    expect(card).toHaveClass("test-class");
  });

  it("handles missing image gracefully", () => {
    const propsWithoutImage = {
      ...defaultProps,
      media: {
        ...defaultProps.media,
        fallbackUrl: "",
      },
    };
    render(<ShowroomCard {...propsWithoutImage} />);
    expect(screen.getByText("No Image")).toBeInTheDocument();
  });

  it("handles video media type", () => {
    const propsWithVideo = {
      ...defaultProps,
      media: {
        ...defaultProps.media,
        fallbackUrl: "https://example.com/video.mp4",
        type: "video",
      },
    };
    render(<ShowroomCard {...propsWithVideo} />);
    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", "https://example.com/video.mp4");
  });

  it("handles different redirection actions (buttons still render)", () => {
    const bottomSheetProps = {
      ...defaultProps,
      // No changes needed as buttons are hardcoded now
    };
    render(<ShowroomCard {...bottomSheetProps} />);
    expect(screen.getByText("View showroom")).toBeInTheDocument();
  });

  it("handles zero car count", () => {
    const propsWithZeroCars = {
      ...defaultProps,
      numberOfCars: "0+ cars",
    };
    render(<ShowroomCard {...propsWithZeroCars} />);
    expect(screen.getByText("0+ cars")).toBeInTheDocument();
  });

  it("handles high car count", () => {
    const propsWithHighCount = {
      ...defaultProps,
      numberOfCars: "999+ cars",
    };
    render(<ShowroomCard {...propsWithHighCount} />);
    expect(screen.getByText("999+ cars")).toBeInTheDocument();
  });

  it("handles different CTA titles and icons (hardcoded buttons)", () => {
    const customCtaProps = {
      ...defaultProps,
      // CTAs are now hardcoded in component
    };
    render(<ShowroomCard {...customCtaProps} />);
    expect(screen.getByText("View showroom")).toBeInTheDocument();
    expect(screen.getByText("Call us now")).toBeInTheDocument();
  });

  it("handles long text gracefully", () => {
    const longTextProps = {
      ...defaultProps,
      title: "Very Long Showroom Name That Might Overflow The Card",
      subTitle: "Long Address Street Name, Extended City Area Name",
      numberOfCars: "999+ cars",
    };
    render(<ShowroomCard {...longTextProps} />);
    expect(
      screen.getByText("Very Long Showroom Name That Might Overflow The Card"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Long Address Street Name, Extended City Area Name"),
    ).toBeInTheDocument();
  });

  // Additional tests for missing branch coverage
  it("handles location click when onTertiaryCtaClick is undefined", () => {
    const propsWithoutLocationHandler = {
      ...defaultProps,
      // onTertiaryCtaClick is undefined
    };

    render(<ShowroomCard {...propsWithoutLocationHandler} />);

    const locationButton = screen.getByText("Get directions");
    fireEvent.click(locationButton);

    // Should not throw any errors
    expect(locationButton).toBeInTheDocument();
  });

  it("handles CTA click when onPrimaryCtaClick and onSecondaryCtaClick are undefined", () => {
    const propsWithoutCtaHandler = {
      ...defaultProps,
      // onPrimaryCtaClick and onSecondaryCtaClick are undefined
    };

    render(<ShowroomCard {...propsWithoutCtaHandler} />);

    const primaryCta = screen.getByText("View showroom");
    const secondaryCta = screen.getByText("Call us now");

    fireEvent.click(primaryCta);
    fireEvent.click(secondaryCta);

    // Should not throw any errors
    expect(primaryCta).toBeInTheDocument();
    expect(secondaryCta).toBeInTheDocument();
  });

  it("handles card click when onItemClick is undefined", () => {
    const propsWithoutItemHandler = {
      ...defaultProps,
      // onItemClick is undefined
    };

    render(<ShowroomCard {...propsWithoutItemHandler} />);

    const card = screen.getByRole("article");
    fireEvent.click(card);

    // Should not throw any errors
    expect(card).toBeInTheDocument();
  });

  it("handles image error when media fallbackUrl is broken", () => {
    const propsWithoutFallback = {
      ...defaultProps,
      media: {
        ...defaultProps.media,
        fallbackUrl: "https://example.com/broken-image.jpg",
      },
    };

    render(<ShowroomCard {...propsWithoutFallback} />);

    const image = screen.getByAltText(
      "CARS24 Plus - Spaze Boulevard, Sector 47",
    );
    fireEvent.error(image);

    // Should not throw any errors
    expect(image).toBeInTheDocument();
  });

  it("renders with empty media fallbackUrl", () => {
    // Test with empty media fallbackUrl - component renders fallback
    const propsWithEmptyUrl = {
      ...defaultProps,
      media: {
        ...defaultProps.media,
        fallbackUrl: "",
      },
    };

    render(<ShowroomCard {...propsWithEmptyUrl} />);

    expect(
      screen.getByText("CARS24 Plus - Spaze Boulevard, Sector 47"),
    ).toBeInTheDocument();
    // When fallbackUrl is empty, component shows "No Image" fallback
    expect(screen.getByText("No Image")).toBeInTheDocument();
  });

  it("handles image loading (no lazy loading in new structure)", () => {
    const propsWithImage = {
      ...defaultProps,
      media: {
        ...defaultProps.media,
        fallbackUrl: "https://example.com/test-image.jpg",
      },
    };

    render(<ShowroomCard {...propsWithImage} />);

    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", "https://example.com/test-image.jpg");
  });

  it("handles image display correctly", () => {
    const propsWithImage = {
      ...defaultProps,
      media: {
        ...defaultProps.media,
        fallbackUrl: "https://example.com/showroom.jpg",
      },
    };

    render(<ShowroomCard {...propsWithImage} />);

    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", "https://example.com/showroom.jpg");
  });

  it("handles default image loading", () => {
    render(<ShowroomCard {...defaultProps} />);

    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", defaultProps.media.fallbackUrl);
  });

  // it("handles all ShowroomStatus statuses", () => {
  //   // Test open status with green color
  //   const openProps = {
  //     ...defaultProps,
  //     showroomStatus: {
  //       leftText: "Open",
  //       rightText: "Closes at 08:00 PM",
  //       statusColor: "#008236",
  //     },
  //   };

  //   const { rerender } = render(<ShowroomCard {...openProps} />);

  //   const openStatus = screen.getByText("Open");
  //   expect(openStatus).toHaveClass("text-#008236");

  //   // Test closed status with red color
  //   const closedProps = {
  //     ...defaultProps,
  //     showroomStatus: {
  //       leftText: "Closed",
  //       rightText: "Opens at 10:00 AM",
  //       statusColor: "#DC2626",
  //     },
  //   };

  //   rerender(<ShowroomCard {...closedProps} />);

  //   const closedStatus = screen.getByText("Closed");
  //   expect(closedStatus).toHaveClass("text-#DC2626");
  // });

  // it("renders DirectionsIcon and CurvedBackground components", () => {
  //   render(<ShowroomCard {...defaultProps} />);

  //   // Test that the DirectionsIcon SVG is rendered
  //   const directionsButton = screen.getByText("Get Directions");
  //   expect(directionsButton.closest("button")).toContainHTML("<svg");

  //   // Test that the CurvedBackground SVG is rendered with count
  //   expect(screen.getByText("7+ cars")).toBeInTheDocument();
  // });

  it("handles media without fallback on error", () => {
    const propsWithoutFallbackUrl = {
      ...defaultProps,
      media: {
        ...defaultProps.media,
        fallbackUrl: "https://example.com/broken-image.jpg",
      },
    };

    render(<ShowroomCard {...propsWithoutFallbackUrl} />);

    const image = screen.getByRole("img") as HTMLImageElement;

    // Simulate image error without fallback
    fireEvent.error(image);

    // Image src should remain the same since there's no fallback
    expect(image.src).toBe("https://example.com/broken-image.jpg");
  });

  it("renders article element with proper semantic structure", () => {
    render(<ShowroomCard {...defaultProps} />);

    const article = screen.getByRole("article");
    expect(article).toBeInTheDocument();

    // Check for header, main, and footer semantic elements
    const header = article.querySelector("header");
    const main = article.querySelector("main");
    const footer = article.querySelector("footer");

    expect(header).toBeInTheDocument();
    expect(main).toBeInTheDocument();
    expect(footer).toBeInTheDocument();
  });
});

describe("Dark theme functionality", () => {
  const mockShowroomProps: ShowroomCardProps = {
    id: "362",
    location: {
      leftText: "29.3km away",
      rightIcon: "arrow-lbow-up-right",
      rightText: "Get directions",
    },
    locationRedirection: {
      action: "DEEP_LINK",
      data: {
        url: "https://maps.app.goo.gl/QkCKS6aKBTDUDCCv6",
      },
      ga: {
        eventAction: "action_clicked",
        eventCategory:
          "CARS24 Plus - Spaze Boulevard, Sector 47 | showroom_location_click",
        eventLabel: "showroom_location_click",
      },
    },
    media: {
      alt: "CARS24 Plus - Spaze Boulevard, Sector 47",
      fallbackUrl:
        "https://fastly-production.24c.in/india/homepage/3x-Photos/Group%20638908.png",
      type: "image",
    },
    numberOfCars: "7+ cars",
    primaryCta: {
      redirection: {
        action: "DEEP_LINK",
        data: {
          code: "LC_345",
          url: "https://stage-catalog-web-in.qac24svc.dev/hub-description",
        },
        ga: {
          eventAction: "action_clicked",
          eventCategory:
            "CARS24 Plus - Spaze Boulevard, Sector 47 | view_all_click",
          eventLabel: "view_all_click",
        },
      },
      text: "View showroom",
    },
    secondaryCta: {
      leftIcon: "call-outline",
      redirection: {
        action: "DEEP_LINK",
        data: {
          phoneNumber: "",
        },
        ga: {
          eventAction: "action_clicked",
          eventCategory:
            "CARS24 Plus - Spaze Boulevard, Sector 47 | call_click",
          eventLabel: "call_click",
        },
      },
      text: "Call us now",
    },
    showroomStatus: {
      leftText: "Open",
      rightText: "Closes at 08:00 PM",
      statusColor: "#008236",
    },
    viewGa: {
      eventAction: "user_car",
      eventCategory: "super_app_sdk_home_page",
      eventLabel: "all",
    },
    title: "CARS24 Plus - Spaze Boulevard, Sector 47",
    subTitle: "Spaze Boulevard GGN",
  };

  it("applies dark theme background to main article when theme is dark", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="dark" />,
    );

    const article = container.querySelector("article");
    expect(article).toHaveClass("bg-neutral-800");
  });

  it("applies light theme background to main article when theme is light", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="light" />,
    );

    const article = container.querySelector("article");
    expect(article).toHaveClass("bg-white-500");
  });

  it("defaults to light theme when theme is undefined", () => {
    const { container } = render(<ShowroomCard {...mockShowroomProps} />);

    const article = container.querySelector("article");
    expect(article).toHaveClass("bg-white-500");
  });

  it("applies dark theme background to header when theme is dark", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="dark" />,
    );

    const header = container.querySelector("header");
    expect(header).toHaveClass("bg-neutral-800");
  });

  it("applies light theme background to header when theme is light", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="light" />,
    );

    const header = container.querySelector("header");
    expect(header).toHaveClass("bg-white");
  });

  it("applies dark theme text colors to title when theme is dark", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="dark" />,
    );

    const titleElement = Array.from(container.querySelectorAll("p")).find(
      (el) =>
        el.textContent?.includes("CARS24 Plus - Spaze Boulevard, Sector 47"),
    );
    expect(titleElement).toHaveClass("text-white");
  });

  it("applies light theme text colors to title when theme is light", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="light" />,
    );

    const titleElement = Array.from(container.querySelectorAll("p")).find(
      (el) =>
        el.textContent?.includes("CARS24 Plus - Spaze Boulevard, Sector 47"),
    );
    expect(titleElement).toHaveClass("text-slate-900");
  });

  it("applies dark theme text colors to subtitle when theme is dark", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="dark" />,
    );

    const subtitleElement = Array.from(container.querySelectorAll("p")).find(
      (el) => el.textContent?.includes("Spaze Boulevard GGN"),
    );
    expect(subtitleElement).toHaveClass("text-neutral-300");
  });

  it("applies light theme text colors to subtitle when theme is light", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="light" />,
    );

    const subtitleElement = Array.from(container.querySelectorAll("p")).find(
      (el) => el.textContent?.includes("Spaze Boulevard GGN"),
    );
    expect(subtitleElement).toHaveClass("text-grey-500");
  });

  it("applies dark theme text colors to location text when theme is dark", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="dark" />,
    );

    const locationElement = Array.from(container.querySelectorAll("p")).find(
      (el) => el.textContent?.includes("29.3km away"),
    );
    expect(locationElement).toHaveClass("text-neutral-300");
  });

  it("applies light theme text colors to location text when theme is light", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="light" />,
    );

    const locationElement = Array.from(container.querySelectorAll("p")).find(
      (el) => el.textContent?.includes("29.3km away"),
    );
    expect(locationElement).toHaveClass("text-brand-blue-300");
  });

  it("applies dark theme text colors to separator when theme is dark", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="dark" />,
    );

    const separatorElement = Array.from(container.querySelectorAll("div")).find(
      (el) => el.textContent === "|",
    );
    expect(separatorElement).toHaveClass("text-neutral-500");
  });

  it("applies light theme text colors to separator when theme is light", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="light" />,
    );

    const separatorElement = Array.from(container.querySelectorAll("div")).find(
      (el) => el.textContent === "|",
    );
    expect(separatorElement).toHaveClass("text-slate-400");
  });

  it("applies dark theme text colors to showroom status when theme is dark", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="dark" />,
    );

    const statusElement = Array.from(container.querySelectorAll("p")).find(
      (el) => el.textContent?.includes("Closes at 08:00 PM"),
    );
    expect(statusElement).toHaveClass("text-neutral-300");
  });

  it("applies light theme text colors to showroom status when theme is light", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="light" />,
    );

    const statusElement = Array.from(container.querySelectorAll("p")).find(
      (el) => el.textContent?.includes("Closes at 08:00 PM"),
    );
    expect(statusElement).toHaveClass("text-neutral-700");
  });

  it("applies dark theme background to status dot when theme is dark", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="dark" />,
    );

    const dotElement = Array.from(container.querySelectorAll("div")).find(
      (el) => el.classList.contains("w-0.5") && el.classList.contains("h-0.5"),
    );
    expect(dotElement).toHaveClass("bg-neutral-400");
  });

  it("applies light theme background to status dot when theme is light", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="light" />,
    );

    const dotElement = Array.from(container.querySelectorAll("div")).find(
      (el) => el.classList.contains("w-0.5") && el.classList.contains("h-0.5"),
    );
    expect(dotElement).toHaveClass("bg-neutral-500");
  });

  it("applies dark theme text colors to car count when theme is dark", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="dark" />,
    );

    const carCountElement = Array.from(container.querySelectorAll("p")).find(
      (el) => el.textContent?.includes("7+ cars"),
    );
    expect(carCountElement).toHaveClass("text-neutral-300");
  });

  it("applies light theme text colors to car count when theme is light", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="light" />,
    );

    const carCountElement = Array.from(container.querySelectorAll("p")).find(
      (el) => el.textContent?.includes("7+ cars"),
    );
    expect(carCountElement).toHaveClass("text-slate-700");
  });

  it("applies dark theme background to no image fallback when theme is dark", () => {
    const propsWithoutImage = {
      ...mockShowroomProps,
      media: {
        ...mockShowroomProps.media,
        fallbackUrl: "",
      },
    };

    const { container } = render(
      <ShowroomCard {...propsWithoutImage} theme="dark" />,
    );

    const fallbackElement = Array.from(container.querySelectorAll("div")).find(
      (el) => el.textContent?.includes("No Image"),
    );
    expect(fallbackElement).toHaveClass("bg-neutral-700");
  });

  it("applies light theme background to no image fallback when theme is light", () => {
    const propsWithoutImage = {
      ...mockShowroomProps,
      media: {
        ...mockShowroomProps.media,
        fallbackUrl: "",
      },
    };

    const { container } = render(
      <ShowroomCard {...propsWithoutImage} theme="light" />,
    );

    const fallbackElement = Array.from(container.querySelectorAll("div")).find(
      (el) => el.textContent?.includes("No Image"),
    );
    expect(fallbackElement).toHaveClass("bg-gray-200");
  });

  it("applies dark theme text colors to no image text when theme is dark", () => {
    const propsWithoutImage = {
      ...mockShowroomProps,
      media: {
        ...mockShowroomProps.media,
        fallbackUrl: "",
      },
    };

    const { container } = render(
      <ShowroomCard {...propsWithoutImage} theme="dark" />,
    );

    const noImageText = Array.from(container.querySelectorAll("span")).find(
      (el) => el.textContent?.includes("No Image"),
    );
    expect(noImageText).toHaveClass("text-neutral-300");
  });

  it("applies light theme text colors to no image text when theme is light", () => {
    const propsWithoutImage = {
      ...mockShowroomProps,
      media: {
        ...mockShowroomProps.media,
        fallbackUrl: "",
      },
    };

    const { container } = render(
      <ShowroomCard {...propsWithoutImage} theme="light" />,
    );

    const noImageText = Array.from(container.querySelectorAll("span")).find(
      (el) => el.textContent?.includes("No Image"),
    );
    expect(noImageText).toHaveClass("text-gray-500");
  });

  it("applies dark theme fill color to CurvedBackground when theme is dark", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="dark" />,
    );

    const svgPath = container.querySelector("path");
    expect(svgPath).toHaveAttribute("fill", "#262626");
  });

  it("applies light theme fill color to CurvedBackground when theme is light", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="light" />,
    );

    const svgPath = container.querySelector("path");
    expect(svgPath).toHaveAttribute("fill", "white");
  });

  it("applies light theme fill color to CurvedBackground when theme is undefined", () => {
    const { container } = render(<ShowroomCard {...mockShowroomProps} />);

    const svgPath = container.querySelector("path");
    expect(svgPath).toHaveAttribute("fill", "white");
  });

  it("maintains all functionality in dark theme", () => {
    const propsWithHandlers = {
      ...mockShowroomProps,
      theme: "dark" as const,
      onItemClick: jest.fn(),
      onPrimaryCtaClick: jest.fn(),
      onSecondaryCtaClick: jest.fn(),
      onTertiaryCtaClick: jest.fn(),
    };

    const { container } = render(<ShowroomCard {...propsWithHandlers} />);

    // Check that all elements are still rendered
    expect(
      screen.getByText("CARS24 Plus - Spaze Boulevard, Sector 47"),
    ).toBeInTheDocument();
    expect(screen.getByText("Spaze Boulevard GGN")).toBeInTheDocument();
    expect(screen.getByText("29.3km away")).toBeInTheDocument();
    expect(screen.getByText("7+ cars")).toBeInTheDocument();

    // Check that dark theme classes are applied
    const article = container.querySelector("article");
    expect(article).toHaveClass("bg-neutral-800");
  });

  it("handles invalid theme value gracefully", () => {
    const { container } = render(
      <ShowroomCard
        {...mockShowroomProps}
        theme={"invalid" as "light" | "dark"}
      />,
    );

    // Should default to light theme behavior
    const article = container.querySelector("article");
    expect(article).toHaveClass("bg-white-500");
  });

  it("applies correct theme classes structure", () => {
    const { container } = render(
      <ShowroomCard {...mockShowroomProps} theme="dark" />,
    );

    const article = container.querySelector("article");
    expect(article).toHaveClass(
      "h-75",
      "rounded-2xl",
      "shadow-card",
      "overflow-hidden",
      "flex",
      "flex-col",
      "bg-neutral-800",
    );
  });
});
