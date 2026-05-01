import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import FilterCard from "./filter-card";
import type { FilterItem } from "./types";

describe("FilterCard", () => {
  const mockItem: FilterItem = {
    id: "1",
    label: "Test Label",
    caption: "(123)",
    icon: "car-filled",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("basic rendering", () => {
    it("renders with label", () => {
      render(<FilterCard item={mockItem} />);

      expect(screen.getByText("Test Label")).toBeInTheDocument();
    });

    it("renders with caption", () => {
      render(<FilterCard item={mockItem} />);

      expect(screen.getByText("(123)")).toBeInTheDocument();
    });

    it("renders with count instead of caption", () => {
      const itemWithCount: FilterItem = {
        id: "1",
        label: "Test",
        count: "(456)",
      };

      render(<FilterCard item={itemWithCount} />);

      expect(screen.getByText("(456)")).toBeInTheDocument();
    });

    it("renders with display instead of label", () => {
      const itemWithDisplay: FilterItem = {
        id: "1",
        label: "",
        display: "Display Text",
      };

      render(<FilterCard item={itemWithDisplay} />);

      expect(screen.getByText("Display Text")).toBeInTheDocument();
    });

    it("does not render caption when not provided", () => {
      const itemNoCaption: FilterItem = {
        id: "1",
        label: "Test",
      };

      render(<FilterCard item={itemNoCaption} />);

      expect(screen.queryByText("(123)")).not.toBeInTheDocument();
    });
  });

  describe("icon rendering", () => {
    it("renders icon when provided", () => {
      const { container } = render(<FilterCard item={mockItem} />);

      const iconElement = container.querySelector(".car-filled");
      expect(iconElement).toBeInTheDocument();
    });

    it("renders customIcon when provided", () => {
      const itemWithCustomIcon: FilterItem = {
        id: "1",
        label: "Test",
        customIcon: "https://example.com/icon.png",
      };

      const { container } = render(<FilterCard item={itemWithCustomIcon} />);

      const imgElement = container.querySelector("img");
      expect(imgElement).toHaveAttribute("src", "https://example.com/icon.png");
    });

    it("does not render icon container when no icon or customIcon", () => {
      const itemNoIcon: FilterItem = {
        id: "1",
        label: "Test",
      };

      const { container } = render(<FilterCard item={itemNoIcon} />);

      const iconContainer = container.querySelector(".bg-brand-blue-300");
      expect(iconContainer).not.toBeInTheDocument();
    });

    it("applies icon background when showIconBg is true", () => {
      const itemWithIconBg: FilterItem = {
        id: "1",
        label: "Test",
        icon: "car-filled",
        showIconBg: true,
      };

      const { container } = render(<FilterCard item={itemWithIconBg} />);

      const iconContainer = container.querySelector(".bg-brand-blue-300");
      expect(iconContainer).toBeInTheDocument();
    });

    it("applies icon background by default (showIconBg undefined)", () => {
      const { container } = render(<FilterCard item={mockItem} />);

      const iconContainer = container.querySelector(".bg-brand-blue-300");
      expect(iconContainer).toBeInTheDocument();
    });

    it("does not apply icon background when showIconBg is false", () => {
      const itemNoIconBg: FilterItem = {
        id: "1",
        label: "Test",
        icon: "car-filled",
        showIconBg: false,
      };

      const { container } = render(<FilterCard item={itemNoIconBg} />);

      const iconContainer = container.querySelector(".bg-transparent");
      expect(iconContainer).toBeInTheDocument();
    });
  });

  describe("selected state", () => {
    it("applies selected styling when selected is true", () => {
      const { container } = render(<FilterCard item={mockItem} selected />);

      const cardElement = container.firstChild;
      expect(cardElement).toHaveClass("bg-brand-blue-25");
    });

    it("applies unselected styling when selected is false", () => {
      const { container } = render(
        <FilterCard item={mockItem} selected={false} />,
      );

      const cardElement = container.firstChild;
      expect(cardElement).toHaveClass("bg-white-500");
    });

    it("applies unselected styling by default", () => {
      const { container } = render(<FilterCard item={mockItem} />);

      const cardElement = container.firstChild;
      expect(cardElement).toHaveClass("bg-white-500");
    });
  });

  describe("inverse theme", () => {
    it("applies inverse styling when inverse is true", () => {
      const { container } = render(<FilterCard item={mockItem} inverse />);

      const cardElement = container.firstChild;
      expect(cardElement).toHaveClass("border-brand-blue-200");
    });

    it("applies normal styling when inverse is false", () => {
      const { container } = render(
        <FilterCard item={mockItem} inverse={false} />,
      );

      const cardElement = container.firstChild;
      expect(cardElement).toHaveClass("border-slate-300");
    });

    it("applies selected + inverse styling", () => {
      const { container } = render(
        <FilterCard item={mockItem} selected inverse />,
      );

      const cardElement = container.firstChild;
      expect(cardElement).toHaveClass("bg-white-alpha-10");
    });
  });

  describe("click interactions", () => {
    it("handles click events", () => {
      const handleClick = jest.fn();

      const { container } = render(
        <FilterCard item={mockItem} onClick={handleClick} />,
      );

      const cardElement = container.firstChild as HTMLElement;
      fireEvent.click(cardElement);

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("does not throw when onClick is not provided", () => {
      const { container } = render(<FilterCard item={mockItem} />);

      const cardElement = container.firstChild as HTMLElement;

      expect(() => fireEvent.click(cardElement)).not.toThrow();
    });
  });

  describe("compound variants", () => {
    it("applies correct styles for selected + not inverse", () => {
      const { container } = render(
        <FilterCard item={mockItem} selected inverse={false} />,
      );

      const cardElement = container.firstChild;
      expect(cardElement).toHaveClass("bg-brand-blue-25");
      expect(cardElement).toHaveClass("border-brand-blue-300");
    });

    it("applies correct styles for not selected + inverse", () => {
      const { container } = render(
        <FilterCard item={mockItem} selected={false} inverse />,
      );

      const cardElement = container.firstChild;
      expect(cardElement).toHaveClass("border-brand-blue-200");
    });

    it("applies correct styles for not selected + not inverse", () => {
      const { container } = render(
        <FilterCard item={mockItem} selected={false} inverse={false} />,
      );

      const cardElement = container.firstChild;
      expect(cardElement).toHaveClass("bg-white-500");
      expect(cardElement).toHaveClass("border-slate-300");
    });
  });

  describe("disabled property", () => {
    it("renders with disabled property set to true", () => {
      const disabledItem: FilterItem = {
        id: "1",
        label: "Disabled Item",
        disabled: true,
      };

      render(<FilterCard item={disabledItem} />);

      expect(screen.getByText("Disabled Item")).toBeInTheDocument();
    });

    it("renders with disabled property set to false", () => {
      const enabledItem: FilterItem = {
        id: "1",
        label: "Enabled Item",
        disabled: false,
      };

      render(<FilterCard item={enabledItem} />);

      expect(screen.getByText("Enabled Item")).toBeInTheDocument();
    });

    it("renders without disabled property (undefined)", () => {
      const itemWithoutDisabled: FilterItem = {
        id: "1",
        label: "Normal Item",
      };

      render(<FilterCard item={itemWithoutDisabled} />);

      expect(screen.getByText("Normal Item")).toBeInTheDocument();
    });
  });
});
