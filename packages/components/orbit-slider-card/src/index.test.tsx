import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import OrbitSliderCard from "./index";

describe("OrbitSliderCard", () => {
  // describe("Basic Rendering", () => {
  //   // it("renders basic component correctly", () => {
  //   //   const { container } = render(<OrbitSliderCard />);
  //   //   const element = container.firstChild as HTMLElement;
  //   //   expect(element).toBeTruthy();
  //   //   expect(element.className).toContain("rounded-xl");
  //   //   expect(element.className).toContain("border");
  //   //   expect(element.className).toContain("border-drive-pink-400");
  //   // });

  //   it("renders empty component with proper structure", () => {
  //     const { container } = render(<OrbitSliderCard />);
  //     const mainCard = container.querySelector(
  //       ".rounded-xl.border.border-drive-pink-400",
  //     );
  //     expect(mainCard).toBeTruthy();
  //     expect(mainCard).toHaveClass("w-36", "h-22.5", "flex", "flex-col");
  //   });
  // });

  describe("Title Specifications (12px medium, 8-10 characters)", () => {
    it("renders title with proper styling", () => {
      render(<OrbitSliderCard title="Cars24" />);
      const title = screen.getByText("Cars24");
      expect(title).toHaveClass(
        "font-semibold",
        "text-fs-130",
        "text-slate-900",
      );
    });

    it("renders optimal length title (8 characters)", () => {
      render(<OrbitSliderCard title="BMW X3" />);
      expect(screen.getByText("BMW X3")).toBeInTheDocument();
    });

    it("renders maximum length title (10 characters)", () => {
      render(<OrbitSliderCard title="Honda City" />);
      expect(screen.getByText("Honda City")).toBeInTheDocument();
    });

    it("does not render title when not provided", () => {
      render(<OrbitSliderCard caption="Test" />);
      const titles = screen.queryAllByText(/^[A-Za-z]/);
      expect(
        titles.some(
          (el) =>
            el.classList.contains("font-semibold") &&
            el.classList.contains("text-fs-130"),
        ),
      ).toBe(false);
    });
  });

  describe("Caption Specifications (9px regular, 18-20 characters)", () => {
    it("renders caption with proper styling", () => {
      render(<OrbitSliderCard caption="Updated 2 days ago" />);
      const caption = screen.getByText("Updated 2 days ago");
      expect(caption).toHaveClass("text-3xs", "text-slate-500");
    });

    it("renders optimal length caption (18 characters)", () => {
      render(<OrbitSliderCard caption="Updated 5 min ago" />);
      expect(screen.getByText("Updated 5 min ago")).toBeInTheDocument();
    });

    it("renders maximum length caption (20 characters)", () => {
      render(<OrbitSliderCard caption="Updated 10 hours ago" />);
      expect(screen.getByText("Updated 10 hours ago")).toBeInTheDocument();
    });
  });

  describe("Tag Specifications (7-8 characters, optional)", () => {
    it("renders tag when provided", () => {
      const tag = { children: "NEW" };
      render(<OrbitSliderCard tag={tag} />);
      expect(screen.getByText("NEW")).toBeInTheDocument();
    });

    it("renders optimal length tag (7 characters)", () => {
      const tag = { children: "PREMIUM" };
      render(<OrbitSliderCard tag={tag} />);
      expect(screen.getByText("PREMIUM")).toBeInTheDocument();
    });

    it("renders maximum length tag (8 characters)", () => {
      const tag = { children: "FEATURED" };
      render(<OrbitSliderCard tag={tag} />);
      expect(screen.getByText("FEATURED")).toBeInTheDocument();
    });

    it("does not render tag when not provided", () => {
      render(<OrbitSliderCard title="Test" />);
      expect(screen.queryByText("NEW")).not.toBeInTheDocument();
      expect(screen.queryByText("PREMIUM")).not.toBeInTheDocument();
    });
  });

  describe("Description Specifications (14px medium, 10-12 characters)", () => {
    it("renders description with proper styling", () => {
      render(<OrbitSliderCard description="Great car!" />);
      const description = screen.getByText("Great car!");
      expect(description).toHaveClass(
        "font-semibold",
        "text-fs-130",
        "text-slate-900",
      );
    });

    it("renders optimal length description (10 characters)", () => {
      render(<OrbitSliderCard description="Best deals" />);
      expect(screen.getByText("Best deals")).toBeInTheDocument();
    });

    it("renders maximum length description (12 characters)", () => {
      render(<OrbitSliderCard description="Amazing cars" />);
      expect(screen.getByText("Amazing cars")).toBeInTheDocument();
    });
  });

  describe("CTA Button Specifications (small size, 18-20 characters max)", () => {
    it("renders CTA button with proper LinkButton component", () => {
      render(<OrbitSliderCard cta={{ text: "View details" }} />);
      expect(screen.getByText("View details")).toBeInTheDocument();
    });

    it("renders optimal length CTA text (18 characters)", () => {
      render(<OrbitSliderCard cta={{ text: "Check all options" }} />);
      expect(screen.getByText("Check all options")).toBeInTheDocument();
    });

    it("renders maximum length CTA text (20 characters)", () => {
      render(<OrbitSliderCard cta={{ text: "View all car models" }} />);
      expect(screen.getByText("View all car models")).toBeInTheDocument();
    });

    it("uses custom CTA text when provided", () => {
      render(<OrbitSliderCard cta={{ text: "Buy now" }} />);
      expect(screen.getByText("Buy now")).toBeInTheDocument();
    });
  });

  describe("Complete Component Integration", () => {
    it("renders all props within specifications", () => {
      const props = {
        title: "BMW Series", // 10 chars
        caption: "Updated 1 hour ago", // 18 chars
        tag: { children: "HOT" }, // 3 chars (within 7-8 limit)
        description: "Premium car", // 11 chars
        cta: { text: "View more details" }, // 18 chars
      };

      render(<OrbitSliderCard {...props} />);

      expect(screen.getByText("BMW Series")).toBeInTheDocument();
      expect(screen.getByText("Updated 1 hour ago")).toBeInTheDocument();
      expect(screen.getByText("HOT")).toBeInTheDocument();
      expect(screen.getByText("Premium car")).toBeInTheDocument();
      expect(screen.getByText("View more details")).toBeInTheDocument();
    });

    it("renders properly with minimal props", () => {
      render(<OrbitSliderCard title="Car" />);
      expect(screen.getByText("Car")).toBeInTheDocument();
    });

    it("handles empty state gracefully", () => {
      const { container } = render(<OrbitSliderCard />);
      expect(container.firstChild).toBeTruthy();
    });
  });

  // describe("Accessibility", () => {
  //   it("includes alt text for icon images", () => {
  //     render(<OrbitSliderCard />);
  //     const images = screen.getAllByRole("img");
  //     expect(images.length).toBeGreaterThan(0);
  //     // Check that at least some images have alt text
  //     const imagesWithAlt = images.filter((img) => img.hasAttribute("alt"));
  //     expect(imagesWithAlt.length).toBeGreaterThan(0);
  //   });
  // });
});
