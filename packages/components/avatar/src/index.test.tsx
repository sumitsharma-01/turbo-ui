import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Avatar from "./index";

describe("Avatar", () => {
  it("renders initial from name when no imageUrl", () => {
    render(<Avatar name="Mayank Kumar" />);
    expect(screen.getByTestId("avatar-initial")).toHaveTextContent("M");
    expect(screen.queryByTestId("avatar-image")).not.toBeInTheDocument();
  });

  it("renders '?' when name is not provided", () => {
    render(<Avatar />);
    expect(screen.getByTestId("avatar-initial")).toHaveTextContent("?");
  });

  it("renders '?' when name is whitespace only", () => {
    render(<Avatar name="   " />);
    expect(screen.getByTestId("avatar-initial")).toHaveTextContent("?");
  });

  it("renders image when imageUrl is provided", () => {
    render(<Avatar name="Mayank" imageUrl="https://example.com/avatar.png" />);
    const img = screen.getByTestId("avatar-image");
    expect(img).toHaveAttribute("src", "https://example.com/avatar.png");
    expect(img).toHaveAttribute("alt", "Mayank");
    expect(screen.queryByTestId("avatar-initial")).not.toBeInTheDocument();
  });

  it("does not set aria-label on container when imageUrl is provided", () => {
    render(<Avatar name="Mayank" imageUrl="https://example.com/avatar.png" />);
    expect(screen.getByTestId("avatar-container")).not.toHaveAttribute(
      "aria-label",
    );
  });

  it("sets aria-label on container when no imageUrl", () => {
    render(<Avatar name="Mayank" />);
    expect(screen.getByTestId("avatar-container")).toHaveAttribute(
      "aria-label",
      "Mayank",
    );
  });

  it("uses 'Avatar' as fallback aria-label when name is empty", () => {
    render(<Avatar />);
    expect(screen.getByTestId("avatar-container")).toHaveAttribute(
      "aria-label",
      "Avatar",
    );
  });

  it("renders with custom ImageLoader", () => {
    const CustomLoader: React.FC<
      React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
      }
    > = (props) => <img {...props} data-testid="custom-img" />;

    render(
      <Avatar
        name="Mayank"
        imageUrl="https://example.com/avatar.png"
        ImageLoader={CustomLoader}
      />,
    );
    expect(screen.getByTestId("custom-img")).toBeInTheDocument();
  });

  it("applies size and theme variants", () => {
    render(<Avatar name="M" size="small" theme="dark" />);
    const container = screen.getByTestId("avatar-container");
    expect(container).toHaveClass("bg-white");
    expect(container).toHaveClass("text-slate-900");
  });

  it("uses default size and theme when not provided", () => {
    render(<Avatar name="M" />);
    const container = screen.getByTestId("avatar-container");
    expect(container).toHaveClass("bg-slate-900");
    expect(container).toHaveClass("text-white");
  });

  it("applies custom className", () => {
    render(<Avatar name="M" className="my-class" />);
    expect(screen.getByTestId("avatar-container")).toHaveClass("my-class");
  });
});
