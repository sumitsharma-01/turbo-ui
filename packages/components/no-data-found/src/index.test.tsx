import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import NoDataFound, {
  type NoDataFoundConfiguration,
  type NoDataFoundItem,
} from "./index";

describe("NoDataFound", () => {
  const mockItem: NoDataFoundItem = {
    title: {
      text: "No showroom in your city yet",
      properties: {},
    },
    subtitle: {
      text: "But we've got trusted showrooms nearby. Explore options in other cities to find the right car for you.",
      properties: {},
    },
    cta: {
      text: "Explore Nearby cities",
      redirection: {
        action: "DEEPLINK",
        data: {
          appRedirection: "location-deeplink",
        },
      },
    },
    media: {
      url: "",
    },
  };

  it("renders title correctly", () => {
    render(<NoDataFound item={mockItem} />);
    expect(
      screen.getByText("No showroom in your city yet"),
    ).toBeInTheDocument();
  });

  it("renders subtitle correctly", () => {
    render(<NoDataFound item={mockItem} />);
    expect(
      screen.getByText(
        "But we've got trusted showrooms nearby. Explore options in other cities to find the right car for you.",
      ),
    ).toBeInTheDocument();
  });

  it("renders CTA button correctly", () => {
    render(<NoDataFound item={mockItem} />);
    expect(
      screen.getByRole("button", { name: "Explore Nearby cities" }),
    ).toBeInTheDocument();
  });

  it("does not show image when no image URL is provided", () => {
    render(<NoDataFound item={mockItem} />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  // it("renders image when URL is provided", () => {
  //   const itemWithImage = {
  //     ...mockItem,
  //     media: {
  //       url: "https://example.com/image.jpg",
  //       alt: "Test image",
  //     },
  //   };
  //   render(<NoDataFound item={itemWithImage} />);
  //   const image = screen.getByRole("img", { name: "Test image" });
  //   expect(image).toBeInTheDocument();
  //   expect(image).toHaveAttribute("src", "https://example.com/image.jpg");
  //   expect(image).toHaveClass("w-[260px]", "h-[166px]");
  // });

  it("applies background color from configuration", () => {
    const configuration: NoDataFoundConfiguration = {
      backgroundColor: "rgba(58, 44, 203, 1)",
    };
    const { container } = render(
      <NoDataFound configuration={configuration} item={mockItem} />,
    );
    const component = container.querySelector(
      ".flex.flex-col.items-center",
    ) as HTMLElement;
    expect(component).toHaveStyle("background-color: rgba(58, 44, 203, 1)");
  });

  it("applies custom className", () => {
    const { container } = render(
      <NoDataFound item={mockItem} className="custom-class" />,
    );
    const component = container.querySelector(
      ".flex.flex-col.items-center",
    ) as HTMLElement;
    expect(component).toHaveClass("custom-class");
    expect(component).toHaveClass("w-[260px]");
  });

  it("calls onPrimaryCtaClick when button is clicked", () => {
    const mockOnClick = jest.fn();
    render(<NoDataFound item={mockItem} onPrimaryCtaClick={mockOnClick} />);

    const button = screen.getByRole("button", {
      name: "Explore Nearby cities",
    });
    fireEvent.click(button);

    expect(mockOnClick).toHaveBeenCalledTimes(1);
    expect(mockOnClick).toHaveBeenCalledWith(expect.any(Object), mockItem);
  });

  it("does not render title when not provided", () => {
    const itemWithoutTitle = { ...mockItem };
    delete itemWithoutTitle.title;
    render(<NoDataFound item={itemWithoutTitle} />);
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  });

  it("does not render subtitle when not provided", () => {
    const itemWithoutSubtitle = { ...mockItem };
    delete itemWithoutSubtitle.subtitle;
    render(<NoDataFound item={itemWithoutSubtitle} />);
    expect(
      screen.queryByText("But we've got trusted showrooms nearby"),
    ).not.toBeInTheDocument();
  });

  it("does not render button when CTA is not provided", () => {
    const itemWithoutCTA = { ...mockItem };
    delete itemWithoutCTA.cta;
    render(<NoDataFound item={itemWithoutCTA} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders component with minimal item data", () => {
    const minimalItem: NoDataFoundItem = {
      media: { url: "" },
    };
    const { container } = render(<NoDataFound item={minimalItem} />);
    expect(container.firstChild).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("uses image alt text fallback when not provided", () => {
    const itemWithImageNoAlt = {
      ...mockItem,
      media: {
        url: "https://example.com/image.jpg",
      },
    };
    render(<NoDataFound item={itemWithImageNoAlt} />);
    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("alt", "No showroom in your city yet");
  });

  it("does not call onPrimaryCtaClick when button is not clicked", () => {
    const mockOnClick = jest.fn();
    render(<NoDataFound item={mockItem} onPrimaryCtaClick={mockOnClick} />);
    expect(mockOnClick).not.toHaveBeenCalled();
  });

  it("handles button click when onPrimaryCtaClick is not provided", () => {
    // Should not throw error when clicking button without callback
    render(<NoDataFound item={mockItem} />);
    const button = screen.getByRole("button", {
      name: "Explore Nearby cities",
    });

    // This should not throw an error
    expect(() => fireEvent.click(button)).not.toThrow();
  });

  it("applies correct margin for image container when no image", () => {
    const { container } = render(<NoDataFound item={mockItem} />);
    // Find the div that contains the image area (second child div after main container)
    const imageContainer = container.querySelector(".mb-0");
    expect(imageContainer).toBeInTheDocument();
  });

  it("applies correct margin for image container when image exists", () => {
    const itemWithImage = {
      ...mockItem,
      media: {
        url: "https://example.com/image.jpg",
        alt: "Test image",
      },
    };
    const { container } = render(<NoDataFound item={itemWithImage} />);
    // Find the div that contains the image area (should have mb-6 class)
    const imageContainer = container.querySelector(".mb-6");
    expect(imageContainer).toBeInTheDocument();
  });

  it("uses fallback alt text when media has no alt but title exists", () => {
    const itemWithImageNoAlt = {
      ...mockItem,
      media: {
        url: "https://example.com/image.jpg",
      },
    };
    render(<NoDataFound item={itemWithImageNoAlt} />);
    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("alt", "No showroom in your city yet");
  });

  it("uses ultimate fallback alt text when no alt and no title", () => {
    const itemWithImageNoAltNoTitle = {
      media: {
        url: "https://example.com/image.jpg",
      },
    };
    render(<NoDataFound item={itemWithImageNoAltNoTitle} />);
    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("alt", "No data found");
  });

  it("does not render title when title is undefined", () => {
    const itemWithoutTitle = {
      ...mockItem,
      title: undefined,
    };
    render(<NoDataFound item={itemWithoutTitle} />);
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  });

  it("does not render subtitle when subtitle is undefined", () => {
    const itemWithoutSubtitle = {
      ...mockItem,
      subtitle: undefined,
    };
    render(<NoDataFound item={itemWithoutSubtitle} />);
    expect(
      screen.queryByText(
        "But we've got trusted showrooms nearby. Explore options in other cities to find the right car for you.",
      ),
    ).not.toBeInTheDocument();
  });

  it("renders without configuration", () => {
    const { container } = render(<NoDataFound item={mockItem} />);
    const component = container.querySelector(
      ".flex.flex-col.items-center",
    ) as HTMLElement;

    // Should not have backgroundColor style when no configuration
    expect(component.style.backgroundColor).toBe("");
    expect(component).toHaveClass("flex", "flex-col", "items-center");
  });

  it("handles configuration without backgroundColor", () => {
    const configurationWithoutBg: NoDataFoundConfiguration = {};

    const { container } = render(
      <NoDataFound configuration={configurationWithoutBg} item={mockItem} />,
    );
    const component = container.querySelector(
      ".flex.flex-col.items-center",
    ) as HTMLElement;

    // Should not have backgroundColor style
    expect(component.style.backgroundColor).toBe("");
  });

  it("handles item with empty media object", () => {
    const itemWithEmptyMedia = {
      ...mockItem,
      media: { url: "" },
    };
    render(<NoDataFound item={itemWithEmptyMedia} />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("handles item without media property", () => {
    const itemWithoutMedia = {
      title: { text: "No Media Item" },
      subtitle: { text: "This item has no media" },
    };
    render(<NoDataFound item={itemWithoutMedia} />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.getByText("No Media Item")).toBeInTheDocument();
  });

  it("handles CTA without redirection data", () => {
    const itemWithCTANoRedirection = {
      ...mockItem,
      cta: {
        text: "Simple CTA",
      },
    };

    const mockOnClick = jest.fn();
    render(
      <NoDataFound
        item={itemWithCTANoRedirection}
        onPrimaryCtaClick={mockOnClick}
      />,
    );

    const button = screen.getByRole("button", { name: "Simple CTA" });
    fireEvent.click(button);

    expect(mockOnClick).toHaveBeenCalledWith(
      expect.any(Object),
      itemWithCTANoRedirection,
    );
  });

  it("handles all props combination", () => {
    const fullConfiguration: NoDataFoundConfiguration = {
      backgroundColor: "rgba(255, 0, 0, 0.5)",
    };

    const fullItem: NoDataFoundItem = {
      title: {
        text: "Complete Title",
        properties: { characterLimit: 50 },
      },
      subtitle: {
        text: "Complete Subtitle",
        properties: { lineLimit: 2 },
      },
      cta: {
        text: "Complete CTA",
        redirection: {
          action: "NAVIGATE",
          data: { route: "/test" },
        },
      },
      media: {
        url: "https://example.com/complete.jpg",
        alt: "Complete Alt Text",
      },
    };

    const mockOnClick = jest.fn();
    const { container } = render(
      <NoDataFound
        configuration={fullConfiguration}
        item={fullItem}
        onPrimaryCtaClick={mockOnClick}
        className="full-test-class"
      />,
    );

    expect(screen.getByText("Complete Title")).toBeInTheDocument();
    expect(screen.getByText("Complete Subtitle")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Complete CTA" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Complete Alt Text" }),
    ).toBeInTheDocument();
    const component = container.querySelector(
      ".flex.flex-col.items-center",
    ) as HTMLElement;
    expect(component).toHaveClass("full-test-class");
    expect(component).toHaveStyle({
      backgroundColor: "rgba(255, 0, 0, 0.5)",
    });
  });
});
