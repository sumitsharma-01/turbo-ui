import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import CarCardChip from "./index";

describe("CarCardChip", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("basic rendering", () => {
    it("renders text from content", () => {
      render(
        <CarCardChip
          content={{ text: "Assured", color: "#111827" }}
          size="large"
        />,
      );
      expect(screen.getByText("Assured")).toBeInTheDocument();
    });
  });

  describe("icon rendering", () => {
    it("renders icon when provided", () => {
      const { container } = render(
        <CarCardChip
          content={{ text: "Assured" }}
          size="large"
          icon="/test-icon.png"
        />,
      );
      const img = container.querySelector('img[src="/test-icon.png"]');
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute("alt", "Assured");
    });
  });

  describe("sizing", () => {
    it("defaults to large size when size is not provided", () => {
      render(<CarCardChip content={{ text: "Assured" }} />);
      const root = screen.getByTestId("car-card-chip");
      expect(root).toHaveClass("h-[21px]");
    });

    it("renders small size when size is small", () => {
      render(<CarCardChip content={{ text: "Assured" }} size="small" />);
      const root = screen.getByTestId("car-card-chip");
      expect(root).toHaveClass("h-[18px]");
    });
  });

  describe("styles", () => {
    it("applies background gradient when bgColor is provided", () => {
      render(
        <CarCardChip
          content={{ text: "Assured" }}
          bgColor={["#fff", "#000"]}
        />,
      );
      const root = screen.getByTestId("car-card-chip");
      expect(root).toHaveStyle({
        background: "linear-gradient(to bottom, #fff, #000)",
      });
    });

    it("does not render a border when borderColor is not provided", () => {
      render(<CarCardChip content={{ text: "Assured" }} />);
      const root = screen.getByTestId("car-card-chip");
      expect(root).toHaveStyle({ border: "none" });
    });

    it("uses a transparent border + layered backgrounds when borderColor is provided", () => {
      render(
        <CarCardChip
          content={{ text: "Assured" }}
          borderColor={["#60a5fa", "#a78bfa"]}
        />,
      );
      const root = screen.getByTestId("car-card-chip");
      expect(root).toHaveStyle({ border: "0.5px solid transparent" });
      // JSDOM may normalize color values, so avoid exact string matches.
      expect(root.style.backgroundImage).toContain(
        "linear-gradient(transparent, transparent)",
      );
      expect(root.style.backgroundImage).toContain("linear-gradient(to right");
    });
  });

  describe("showBorder", () => {
    it("shows border by default when borderColor is provided", () => {
      render(
        <CarCardChip
          content={{ text: "Assured" }}
          borderColor={["#60a5fa", "#a78bfa"]}
        />,
      );
      const root = screen.getByTestId("car-card-chip");
      expect(root).toHaveStyle({ border: "0.5px solid transparent" });
    });

    it("shows border when showBorder is true and borderColor is provided", () => {
      render(
        <CarCardChip
          content={{ text: "Assured" }}
          borderColor={["#60a5fa", "#a78bfa"]}
          showBorder={true}
        />,
      );
      const root = screen.getByTestId("car-card-chip");
      expect(root).toHaveStyle({ border: "0.5px solid transparent" });
    });

    it("hides border when showBorder is false even with borderColor", () => {
      render(
        <CarCardChip
          content={{ text: "Assured" }}
          borderColor={["#60a5fa", "#a78bfa"]}
          showBorder={false}
        />,
      );
      const root = screen.getByTestId("car-card-chip");
      expect(root).toHaveStyle({ border: "none" });
    });

    it("hides border when showBorder is false without borderColor", () => {
      render(<CarCardChip content={{ text: "Assured" }} showBorder={false} />);
      const root = screen.getByTestId("car-card-chip");
      expect(root).toHaveStyle({ border: "none" });
    });

    it("hides border when showBorder is false with bgColor and borderColor", () => {
      render(
        <CarCardChip
          content={{ text: "Assured" }}
          bgColor={["#fff", "#000"]}
          borderColor={["#60a5fa", "#a78bfa"]}
          showBorder={false}
        />,
      );
      const root = screen.getByTestId("car-card-chip");
      expect(root).toHaveStyle({ border: "none" });
    });
  });

  describe("interaction", () => {
    it("calls onClick and stops propagation/prevents default", () => {
      const onClick = jest.fn();
      const parentOnClick = jest.fn();
      render(
        <div onClick={parentOnClick}>
          <CarCardChip content={{ text: "Assured" }} onClick={onClick} />
        </div>,
      );
      const root = screen.getByTestId("car-card-chip");

      // `fireEvent` can't inject custom stopPropagation/preventDefault fns into React's synthetic event.
      // Instead, assert observable behavior:
      // - bubbling stopped (parent handler not called)
      // - default prevented (native event gets prevented)
      const ev = new MouseEvent("click", { bubbles: true, cancelable: true });
      const dispatched = root.dispatchEvent(ev);

      expect(onClick).toHaveBeenCalledTimes(1);
      expect(parentOnClick).not.toHaveBeenCalled();
      expect(ev.defaultPrevented).toBe(true);
      expect(dispatched).toBe(false);
    });
  });
});
