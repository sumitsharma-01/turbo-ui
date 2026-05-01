import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import AppRatingBanner from "./index";

const noop = () => {};

describe("AppRatingBanner", () => {
  it("renders the banner container with background from consumer", () => {
    render(<AppRatingBanner heroBackgroundUrl="https://example.com/bg.png" />);
    expect(screen.getByTestId("app-rating-banner")).toBeInTheDocument();
    const hero = screen.getByTestId("app-rating-banner-hero");
    expect(hero).toBeInTheDocument();
    expect(hero).toHaveStyle({
      backgroundImage: "url(https://example.com/bg.png)",
    });
  });

  describe("hero section", () => {
    it("renders banner image with correct src and alt", () => {
      render(
        <AppRatingBanner
          bannerImage={{ url: "https://example.com/phone.png", alt: "Phone" }}
        />,
      );
      const hero = screen.getByTestId("app-rating-banner-hero");
      const img = hero.querySelector("img");
      expect(img).toHaveAttribute("src", "https://example.com/phone.png");
      expect(img).toHaveAttribute("alt", "Phone");
    });

    it("renders default alt text when bannerImage alt is not provided", () => {
      render(
        <AppRatingBanner
          bannerImage={{ url: "https://example.com/phone.png" }}
        />,
      );
      const hero = screen.getByTestId("app-rating-banner-hero");
      const img = hero.querySelector("img");
      expect(img).toHaveAttribute("alt", "App banner");
    });

    it("does not render image when bannerImage is not provided", () => {
      render(<AppRatingBanner />);
      const hero = screen.getByTestId("app-rating-banner-hero");
      expect(hero.querySelector("img")).not.toBeInTheDocument();
    });

    it("uses custom ImageLoader for banner image", () => {
      const CustomLoader: React.FC<
        React.ImgHTMLAttributes<HTMLImageElement>
      > = (props) => <img data-testid="custom-loader" {...props} />;
      render(
        <AppRatingBanner
          bannerImage={{ url: "https://example.com/phone.png" }}
          ImageLoader={CustomLoader}
        />,
      );
      expect(screen.getByTestId("custom-loader")).toBeInTheDocument();
    });

    it("applies backgroundImage style on hero when heroBackgroundUrl is provided", () => {
      render(
        <AppRatingBanner heroBackgroundUrl="https://example.com/bg.png" />,
      );
      const hero = screen.getByTestId("app-rating-banner-hero");
      expect(hero).toHaveStyle({
        backgroundImage: "url(https://example.com/bg.png)",
      });
    });

    it("does not apply backgroundImage style when heroBackgroundUrl is not provided", () => {
      render(<AppRatingBanner />);
      const hero = screen.getByTestId("app-rating-banner-hero");
      expect(hero).not.toHaveAttribute("style");
    });
  });

  describe("rating widget", () => {
    it("renders rating widget with score and total", () => {
      render(
        <AppRatingBanner
          rating={{ score: 4.6, totalRatingsText: "42K+ Ratings" }}
        />,
      );
      expect(
        screen.getByTestId("app-rating-banner-rating"),
      ).toBeInTheDocument();
      expect(
        screen.getByTestId("app-rating-banner-rating-score"),
      ).toHaveTextContent("4.6");
      expect(
        screen.getByTestId("app-rating-banner-rating-total"),
      ).toHaveTextContent("42K+ Ratings");
    });

    it("renders 5 stars by default", () => {
      render(
        <AppRatingBanner
          rating={{ score: 4.6, totalRatingsText: "42K+ Ratings" }}
        />,
      );
      for (let i = 0; i < 5; i++) {
        expect(
          screen.getByTestId(`app-rating-banner-star-${i}`),
        ).toBeInTheDocument();
      }
    });

    it("renders correct star count with custom maxStars", () => {
      render(
        <AppRatingBanner
          rating={{ score: 3, totalRatingsText: "1K+", maxStars: 4 }}
        />,
      );
      for (let i = 0; i < 4; i++) {
        expect(
          screen.getByTestId(`app-rating-banner-star-${i}`),
        ).toBeInTheDocument();
      }
      expect(
        screen.queryByTestId("app-rating-banner-star-4"),
      ).not.toBeInTheDocument();
    });

    it("renders all full stars for a perfect score", () => {
      render(
        <AppRatingBanner
          rating={{ score: 5, totalRatingsText: "100K+ Ratings" }}
        />,
      );
      for (let i = 0; i < 5; i++) {
        const star = screen.getByTestId(`app-rating-banner-star-${i}`);
        expect(star).toHaveClass("empty-full-rating");
        expect(star).toHaveClass("text-amber-400");
      }
    });

    it("renders half star for fractional scores between 0.25 and 0.75", () => {
      render(
        <AppRatingBanner rating={{ score: 3.5, totalRatingsText: "5K+" }} />,
      );
      for (let i = 0; i < 3; i++) {
        const star = screen.getByTestId(`app-rating-banner-star-${i}`);
        expect(star).toHaveClass("empty-full-rating");
        expect(star).toHaveClass("text-amber-400");
      }
      const halfStar = screen.getByTestId("app-rating-banner-star-3");
      expect(halfStar).toHaveClass("haft-rating");
      expect(halfStar).toHaveClass("text-amber-400");
      const emptyStar = screen.getByTestId("app-rating-banner-star-4");
      expect(emptyStar).toHaveClass("empty-full-rating");
      expect(emptyStar).toHaveClass("text-slate-300");
    });

    it("renders half star when fraction is between 0.5 and 1", () => {
      render(
        <AppRatingBanner rating={{ score: 3.8, totalRatingsText: "5K+" }} />,
      );
      for (let i = 0; i < 3; i++) {
        const star = screen.getByTestId(`app-rating-banner-star-${i}`);
        expect(star).toHaveClass("empty-full-rating");
        expect(star).toHaveClass("text-amber-400");
      }
      const halfStar = screen.getByTestId("app-rating-banner-star-3");
      expect(halfStar).toHaveClass("haft-rating");
      expect(halfStar).toHaveClass("text-amber-400");
      const emptyStar = screen.getByTestId("app-rating-banner-star-4");
      expect(emptyStar).toHaveClass("empty-full-rating");
      expect(emptyStar).toHaveClass("text-slate-300");
    });

    it("renders all empty stars for score 0", () => {
      render(
        <AppRatingBanner
          rating={{ score: 0, totalRatingsText: "0 Ratings" }}
        />,
      );
      for (let i = 0; i < 5; i++) {
        const star = screen.getByTestId(`app-rating-banner-star-${i}`);
        expect(star).toHaveClass("empty-full-rating");
        expect(star).toHaveClass("text-slate-300");
      }
    });

    it("does not render rating widget when rating is not provided", () => {
      render(<AppRatingBanner />);
      expect(
        screen.queryByTestId("app-rating-banner-rating"),
      ).not.toBeInTheDocument();
    });
  });

  describe("text content", () => {
    it("renders the title when provided", () => {
      render(<AppRatingBanner title="Rate our app" />);
      expect(screen.getByTestId("app-rating-banner-title")).toHaveTextContent(
        "Rate our app",
      );
    });

    it("renders the description when provided", () => {
      render(<AppRatingBanner description="Please leave a review" />);
      expect(
        screen.getByTestId("app-rating-banner-description"),
      ).toHaveTextContent("Please leave a review");
    });

    it("renders both title and description inside text group", () => {
      render(
        <AppRatingBanner title="Rate us" description="Your feedback matters" />,
      );
      expect(screen.getByTestId("app-rating-banner-title")).toBeInTheDocument();
      expect(
        screen.getByTestId("app-rating-banner-description"),
      ).toBeInTheDocument();
      expect(
        screen.getByTestId("app-rating-banner-bottom"),
      ).toBeInTheDocument();
    });

    it("renders footer text in info row", () => {
      render(<AppRatingBanner footerText="Download app now" />);
      expect(
        screen.getByTestId("app-rating-banner-footer-text"),
      ).toHaveTextContent("Download app now");
      expect(
        screen.getByTestId("app-rating-banner-info-row"),
      ).toBeInTheDocument();
    });
  });

  describe("media images", () => {
    it("renders a single media image with onClick", () => {
      const onClick = jest.fn();
      render(
        <AppRatingBanner
          mediaImages={[
            {
              imageUrl: "https://example.com/appstore.png",
              alt: "App Store",
              onClick,
            },
          ]}
        />,
      );
      const media = screen.getByTestId("app-rating-banner-media-image-0");
      expect(media.tagName).toBe("BUTTON");
      fireEvent.click(media);
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("renders multiple media images", () => {
      render(
        <AppRatingBanner
          mediaImages={[
            { imageUrl: "https://example.com/a.png", alt: "A", onClick: noop },
            { imageUrl: "https://example.com/b.png", alt: "B", onClick: noop },
            { imageUrl: "https://example.com/c.png", alt: "C", onClick: noop },
          ]}
        />,
      );
      expect(
        screen.getByTestId("app-rating-banner-media-image-0"),
      ).toBeInTheDocument();
      expect(
        screen.getByTestId("app-rating-banner-media-image-1"),
      ).toBeInTheDocument();
      expect(
        screen.getByTestId("app-rating-banner-media-image-2"),
      ).toBeInTheDocument();
    });

    it("does not render media images when array is empty", () => {
      render(<AppRatingBanner mediaImages={[]} footerText="Footer" />);
      expect(
        screen.queryByTestId("app-rating-banner-media-image-0"),
      ).not.toBeInTheDocument();
    });

    it("renders footer text and media images in the same info row", () => {
      render(
        <AppRatingBanner
          footerText="Download app now"
          mediaImages={[
            {
              imageUrl: "https://example.com/gp.png",
              alt: "GP",
              onClick: noop,
            },
          ]}
        />,
      );
      const infoRow = screen.getByTestId("app-rating-banner-info-row");
      expect(infoRow).toContainElement(
        screen.getByTestId("app-rating-banner-footer-text"),
      );
      expect(infoRow).toContainElement(
        screen.getByTestId("app-rating-banner-media-image-0"),
      );
    });

    it("renders media image with default alt when alt is not provided", () => {
      render(
        <AppRatingBanner
          mediaImages={[
            { imageUrl: "https://example.com/badge.png", onClick: noop },
          ]}
        />,
      );
      const img = screen
        .getByTestId("app-rating-banner-media-image-0")
        .querySelector("img");
      expect(img).toHaveAttribute("alt", "Media image");
    });

    it("uses custom ImageLoader for media images", () => {
      const CustomLoader: React.FC<
        React.ImgHTMLAttributes<HTMLImageElement>
      > = (props) => <img data-testid="custom-media-loader" {...props} />;
      render(
        <AppRatingBanner
          mediaImages={[
            { imageUrl: "https://example.com/badge.png", onClick: noop },
          ]}
          ImageLoader={CustomLoader}
        />,
      );
      expect(screen.getByTestId("custom-media-loader")).toBeInTheDocument();
    });
  });

  describe("layout", () => {
    it("does not render bottom section when all content props are absent", () => {
      render(<AppRatingBanner />);
      expect(
        screen.queryByTestId("app-rating-banner-bottom"),
      ).not.toBeInTheDocument();
    });

    it("does not render info row when footerText and mediaImages are absent", () => {
      render(<AppRatingBanner title="Title only" />);
      expect(
        screen.queryByTestId("app-rating-banner-info-row"),
      ).not.toBeInTheDocument();
    });

    it("renders full banner with all sections", () => {
      render(
        <AppRatingBanner
          bannerImage={{ url: "https://example.com/phone.png" }}
          rating={{ score: 4.6, totalRatingsText: "42K+ Ratings" }}
          title="CARS24 is better on app!"
          description="Orbit services and more"
          footerText="Download app now"
          mediaImages={[
            {
              imageUrl: "https://example.com/gp.png",
              alt: "GP",
              onClick: noop,
            },
          ]}
        />,
      );
      expect(screen.getByTestId("app-rating-banner-hero")).toBeInTheDocument();
      expect(
        screen.getByTestId("app-rating-banner-rating"),
      ).toBeInTheDocument();
      expect(screen.getByTestId("app-rating-banner-title")).toBeInTheDocument();
      expect(
        screen.getByTestId("app-rating-banner-description"),
      ).toBeInTheDocument();
      expect(
        screen.getByTestId("app-rating-banner-footer-text"),
      ).toBeInTheDocument();
      expect(
        screen.getByTestId("app-rating-banner-media-image-0"),
      ).toBeInTheDocument();
    });
  });
});
