import "@testing-library/jest-dom";
import React from "react";
import { render, screen } from "@testing-library/react";
import ProfileHeroSection from "./index";

describe("ProfileHeroSection", () => {
  it("renders the container", () => {
    render(<ProfileHeroSection />);

    expect(screen.getByTestId("profile-hero-section")).toBeInTheDocument();
  });

  it("renders avatar initial fallback when no imageUrl is provided", () => {
    render(<ProfileHeroSection />);

    const initial = screen.getByTestId("profile-hero-avatar-initial");
    expect(initial).toHaveTextContent("?");
  });

  it("renders first letter of name as avatar initial", () => {
    render(<ProfileHeroSection name="Anshu Saini" />);

    const initial = screen.getByTestId("profile-hero-avatar-initial");
    expect(initial).toHaveTextContent("A");
  });

  it("renders avatar initial with trimmed whitespace name", () => {
    render(<ProfileHeroSection name="  bob  " />);

    const initial = screen.getByTestId("profile-hero-avatar-initial");
    expect(initial).toHaveTextContent("B");
  });

  it("renders avatar image when imageUrl is provided", () => {
    render(
      <ProfileHeroSection
        name="Anshu Saini"
        imageUrl="https://example.com/avatar.png"
      />,
    );

    const avatarImage = screen.getByTestId("profile-hero-avatar-image");
    expect(avatarImage).toHaveAttribute(
      "src",
      "https://example.com/avatar.png",
    );
    expect(avatarImage).toHaveAttribute("alt", "Anshu Saini");
    expect(
      screen.queryByTestId("profile-hero-avatar-initial"),
    ).not.toBeInTheDocument();
  });

  it("falls back to default alt text when imageUrl exists but name is missing", () => {
    render(<ProfileHeroSection imageUrl="https://example.com/avatar.png" />);

    expect(screen.getByTestId("profile-hero-avatar-image")).toHaveAttribute(
      "alt",
      "Profile avatar",
    );
  });

  it("supports custom ImageLoader for avatar image", () => {
    const CustomImage = (
      props: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
      },
    ) => <img data-custom-loader="yes" {...props} />;

    render(
      <ProfileHeroSection
        imageUrl="https://example.com/avatar.png"
        ImageLoader={CustomImage}
      />,
    );

    expect(screen.getByTestId("profile-hero-avatar-image")).toHaveAttribute(
      "data-custom-loader",
      "yes",
    );
  });

  it("supports custom ImageLoader for decorative image", () => {
    const CustomImage = (
      props: React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
      },
    ) => <img data-custom-loader="yes" {...props} />;

    render(
      <ProfileHeroSection
        decorativeImageUrl="https://example.com/decor.svg"
        ImageLoader={CustomImage}
      />,
    );

    const decorativeWrap = screen.getByTestId("profile-hero-decorative");
    const img = decorativeWrap.querySelector("img");
    expect(img).toHaveAttribute("data-custom-loader", "yes");
  });

  it("renders name text", () => {
    render(<ProfileHeroSection name="Anshu Saini" />);

    expect(screen.getByTestId("profile-hero-name")).toHaveTextContent(
      "Anshu Saini",
    );
  });

  it("does not render name when not provided", () => {
    render(<ProfileHeroSection />);

    expect(screen.queryByTestId("profile-hero-name")).not.toBeInTheDocument();
  });

  it("renders subtitle text", () => {
    render(<ProfileHeroSection subtitle="Rated 4.7 out of 5 by 900 people" />);

    expect(screen.getByTestId("profile-hero-subtitle")).toHaveTextContent(
      "Rated 4.7 out of 5 by 900 people",
    );
  });

  it("does not render subtitle when not provided", () => {
    render(<ProfileHeroSection />);

    expect(
      screen.queryByTestId("profile-hero-subtitle"),
    ).not.toBeInTheDocument();
  });

  it("renders decorative image when decorativeImageUrl is provided", () => {
    render(
      <ProfileHeroSection decorativeImageUrl="https://example.com/decor.svg" />,
    );

    const decorativeWrap = screen.getByTestId("profile-hero-decorative");
    const img = decorativeWrap.querySelector("img");
    expect(img).toHaveAttribute("src", "https://example.com/decor.svg");
    expect(img).toHaveAttribute("alt", "hero_image");
  });

  it("does not render decorative image when decorativeImageUrl is not provided", () => {
    render(<ProfileHeroSection />);

    expect(
      screen.queryByTestId("profile-hero-decorative"),
    ).not.toBeInTheDocument();
  });

  it("renders all props together", () => {
    render(
      <ProfileHeroSection
        name="Anshu Saini"
        subtitle="Rated 4.7 out of 5 by 900 people"
        imageUrl="https://example.com/avatar.png"
        decorativeImageUrl="https://example.com/decor.svg"
      />,
    );

    expect(screen.getByTestId("profile-hero-section")).toBeInTheDocument();
    expect(screen.getByTestId("profile-hero-avatar-image")).toBeInTheDocument();
    expect(screen.getByTestId("profile-hero-decorative")).toBeInTheDocument();
    expect(screen.getByTestId("profile-hero-name")).toHaveTextContent(
      "Anshu Saini",
    );
    expect(screen.getByTestId("profile-hero-subtitle")).toHaveTextContent(
      "Rated 4.7 out of 5 by 900 people",
    );
  });

  it("renders with empty string name showing fallback initial", () => {
    render(<ProfileHeroSection name="" />);

    const initial = screen.getByTestId("profile-hero-avatar-initial");
    expect(initial).toHaveTextContent("?");
  });

  it("renders with whitespace-only name showing fallback initial", () => {
    render(<ProfileHeroSection name="   " />);

    const initial = screen.getByTestId("profile-hero-avatar-initial");
    expect(initial).toHaveTextContent("?");
  });
});
