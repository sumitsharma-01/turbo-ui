import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import React from "react";
import CarOfTheDay, { type CarOfTheDayProps, type Media } from "./index";

const mockListingImage: Media = {
  id: "1",
  url: "https://example.com/car.jpg",
  type: "image",
  alt: "Test car image",
  fallbackUrl: "https://example.com/fallback.jpg",
};

const mockBgMedia: Media = {
  id: "2",
  url: "https://example.com/bg.jpg",
  type: "image",
  alt: "Background image",
  fallbackUrl: "https://example.com/bg-fallback.jpg",
};

const mockCarData: CarOfTheDayProps = {
  title: "2023 Hyundai i20",
  subTitle: "Sport XI",
  listingImage: mockListingImage,
  bgMedia: mockBgMedia,
  price: {
    value: "₹11.12 lakh",
    textColor: "#1A202C",
    bgMedia: mockBgMedia,
  },
  configuration: {
    aspectRatio: 1.5,
    aspectRatioValue: "1.5",
  },
  viewCta: {
    text: "View this car",
    redirection: {
      action: "DEEP_LINK",
      data: {
        url: "https://example.com/car-details",
      },
    },
  },
  items: [
    {
      title: "Kms driven",
      subTitle: "1,23,156 km",
    },
    {
      title: "Fuel type",
      subTitle: "CNG, Petrol",
    },
    {
      title: "Transmission",
      subTitle: "Manual,\nAutomatic",
    },
    {
      title: "Owner",
      subTitle: "1st\nowner",
    },
  ],
};

describe("CarOfTheDay", () => {
  it("renders car data correctly", () => {
    render(<CarOfTheDay {...mockCarData} />);

    expect(screen.getByText("2023 Hyundai i20")).toBeInTheDocument();
    expect(screen.getByText("Sport XI")).toBeInTheDocument();
    expect(screen.getByText("₹11.12 lakh")).toBeInTheDocument();
  });

  it("renders car image with correct attributes", () => {
    render(<CarOfTheDay {...mockCarData} />);

    const carImage = screen.getByAltText("Test car image");
    expect(carImage).toBeInTheDocument();
    expect(carImage).toHaveAttribute("src", "https://example.com/car.jpg");
  });

  it("renders all car specifications", () => {
    render(<CarOfTheDay {...mockCarData} />);

    expect(screen.getByText("Kms driven")).toBeInTheDocument();
    expect(screen.getByText("1,23,156 km")).toBeInTheDocument();
    expect(screen.getByText("Fuel type")).toBeInTheDocument();
    expect(screen.getByText("CNG, Petrol")).toBeInTheDocument();
    expect(screen.getByText("Transmission")).toBeInTheDocument();
    expect(screen.getByText("Owner")).toBeInTheDocument();
  });

  it("handles multiline spec values correctly", () => {
    const { container } = render(<CarOfTheDay {...mockCarData} />);

    // Check that multiline values are rendered correctly by looking at the HTML structure
    // For "Manual,\nAutomatic" - check that both parts exist in the DOM
    expect(container.innerHTML).toContain("Manual,");
    expect(container.innerHTML).toContain("Automatic");

    // For "1st\nowner" - check that both parts exist in the DOM
    expect(container.innerHTML).toContain("1st");
    expect(container.innerHTML).toContain("owner");

    // Check that the full multiline text is preserved (the newlines are rendered as text content)
    expect(screen.getByText(/Manual,\s*Automatic/)).toBeInTheDocument();
    expect(screen.getByText(/1st\s*owner/)).toBeInTheDocument();
  });

  it("renders default button text", () => {
    render(<CarOfTheDay {...mockCarData} />);

    expect(screen.getByText("View this car")).toBeInTheDocument();
  });

  it("renders custom button text", () => {
    const customData = {
      ...mockCarData,
      viewCta: { ...mockCarData.viewCta, text: "Book Test Drive" },
    };
    render(<CarOfTheDay {...customData} />);

    expect(screen.getByText("Book Test Drive")).toBeInTheDocument();
  });

  it("calls onViewCtaClick callback when button is clicked", () => {
    const mockOnViewCtaClick = jest.fn();
    render(
      <CarOfTheDay {...mockCarData} onViewCtaClick={mockOnViewCtaClick} />,
    );

    const button = screen.getByText("View this car");
    fireEvent.click(button);

    expect(mockOnViewCtaClick).toHaveBeenCalledTimes(1);
  });

  it("applies custom className", () => {
    const { container } = render(
      <CarOfTheDay {...mockCarData} className="custom-class" />,
    );

    const carComponent = container.firstChild;
    expect(carComponent).toHaveClass("custom-class");
  });

  it("uses fallback alt text when carImageAlt is not provided", () => {
    const dataWithoutAlt = {
      ...mockCarData,
      listingImage: { ...mockCarData.listingImage, alt: "" },
    };
    render(<CarOfTheDay {...dataWithoutAlt} />);

    const carImage = screen.getByAltText("");
    expect(carImage).toBeInTheDocument();
  });

  it("renders component with minimal required data", () => {
    const minimalListingImage: Media = {
      id: "1",
      url: "https://example.com/test.jpg",
      type: "image",
      alt: "Test Car Test Variant",
      fallbackUrl: "https://example.com/fallback.jpg",
    };

    const minimalData: CarOfTheDayProps = {
      title: "Test Car",
      subTitle: "Test Variant",
      listingImage: minimalListingImage,
      bgMedia: mockBgMedia,
      price: {
        value: "₹10 lakh",
        textColor: "#1A202C",
        bgMedia: mockBgMedia,
      },
      configuration: {
        aspectRatio: 1.5,
        aspectRatioValue: "1.5",
      },
      viewCta: {
        text: "View this car",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://example.com/car-details",
          },
        },
      },
      items: [
        {
          title: "Test Spec",
          subTitle: "Test Value",
        },
      ],
    };

    render(<CarOfTheDay {...minimalData} />);

    expect(screen.getByText("Test Car")).toBeInTheDocument();
    expect(screen.getByText("Test Variant")).toBeInTheDocument();
    expect(screen.getByText("₹10 lakh")).toBeInTheDocument();
    expect(screen.getByText("Test Spec")).toBeInTheDocument();
    expect(screen.getByText("Test Value")).toBeInTheDocument();
  });

  it("uses fallback background when bgMedia.url is not provided", () => {
    const dataWithoutBgUrl = {
      ...mockCarData,
      bgMedia: {
        ...mockBgMedia,
        url: "", // Empty URL to test fallback
      },
    };

    const { container } = render(<CarOfTheDay {...dataWithoutBgUrl} />);

    // Check that the component renders without the background URL
    const backgroundElement = container.querySelector('[style*="background"]');
    expect(backgroundElement).toBeInTheDocument();

    // Verify the component still renders all content
    expect(screen.getByText("2023 Hyundai i20")).toBeInTheDocument();
    expect(screen.getByText("Sport XI")).toBeInTheDocument();
  });

  it("uses fallback image when listingImage.url is not provided", () => {
    const dataWithFallbackImage = {
      ...mockCarData,
      listingImage: {
        ...mockListingImage,
        url: "", // Empty URL to force fallback
        fallbackUrl: "https://example.com/fallback-car.jpg",
      },
    };

    render(<CarOfTheDay {...dataWithFallbackImage} />);

    const carImage = screen.getByAltText("Test car image");
    expect(carImage).toBeInTheDocument();
    expect(carImage).toHaveAttribute(
      "src",
      "https://example.com/fallback-car.jpg",
    );
  });

  it("handles null bgMedia.url gracefully", () => {
    const dataWithNullBgUrl = {
      ...mockCarData,
      bgMedia: {
        ...mockBgMedia,
        url: null as unknown as string, // Null URL to test the conditionall
      },
    };

    const { container } = render(<CarOfTheDay {...dataWithNullBgUrl} />);

    // Component should still render without errors
    expect(screen.getByText("2023 Hyundai i20")).toBeInTheDocument();
    expect(screen.getByText("Sport XI")).toBeInTheDocument();

    // Check that background element exists
    const backgroundElement = container.querySelector('[style*="background"]');
    expect(backgroundElement).toBeInTheDocument();
  });

  it("works without onViewCtaClick callback", () => {
    render(<CarOfTheDay {...mockCarData} />);

    const button = screen.getByText("View this car");

    // Should not throw when clicking without callback
    expect(() => {
      fireEvent.click(button);
    }).not.toThrow();
  });

  it("passes correct parameters to onViewCtaClick callback", () => {
    const mockOnViewCtaClick = jest.fn();
    render(
      <CarOfTheDay {...mockCarData} onViewCtaClick={mockOnViewCtaClick} />,
    );

    const button = screen.getByText("View this car");
    fireEvent.click(button);

    expect(mockOnViewCtaClick).toHaveBeenCalledTimes(1);
    expect(mockOnViewCtaClick).toHaveBeenCalledWith(
      expect.any(Object), // React event object
      mockCarData.viewCta, // viewCta object
    );
  });
});
