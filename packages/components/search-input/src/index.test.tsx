import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import SearchInput from "./index";

describe("SearchInput", () => {
  // Basic rendering and props
  it("renders with default props", () => {
    render(<SearchInput />);
    const input = screen.getByRole("textbox");
    expect(input).toBeInTheDocument();
    expect(input).not.toHaveAttribute("placeholder");
  });

  it("renders with provided placeholder string", () => {
    render(<SearchInput placeholder="Search for" />);
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("placeholder", "Search for");
  });

  it("renders search icon by default", () => {
    const { container } = render(<SearchInput />);
    const icon = container.querySelector(".magnifying-glass-outline");
    expect(icon).toBeInTheDocument();
  });

  it("hides search icon when showIcon is false", () => {
    const { container } = render(<SearchInput showIcon={false} />);
    const icon = container.querySelector(".magnifying-glass-outline");
    expect(icon).not.toBeInTheDocument();
  });

  // Theme and styling
  it("applies dark theme styling by default", () => {
    const { container } = render(<SearchInput />);
    const searchContainer = container.firstChild as HTMLElement;
    expect(searchContainer).toHaveClass("border-gray-300", "bg-white-alpha-10");
  });

  it("applies light theme styling when explicitly set", () => {
    const { container } = render(<SearchInput theme="light" />);
    const searchContainer = container.firstChild as HTMLElement;
    expect(searchContainer).toHaveClass("border-gray-300", "bg-white");
  });

  it("applies large size classes correctly", () => {
    const { container } = render(<SearchInput size="large" />);
    const searchContainer = container.firstChild as HTMLElement;
    expect(searchContainer).toHaveClass(
      "px-3",
      "py-3",
      "text-base",
      "font-normal",
    );
  });

  it("applies small size classes correctly", () => {
    const { container } = render(<SearchInput size="small" />);
    const searchContainer = container.firstChild as HTMLElement;
    expect(searchContainer).toHaveClass(
      "px-3",
      "py-2.5",
      "text-sm",
      "font-normal",
    );

    const input = screen.getByRole("textbox");
    expect(input).toHaveClass("text-sm", "font-normal");
  });

  it("applies input font classes for both sizes", () => {
    const { rerender } = render(<SearchInput size="large" />);
    let input = screen.getByRole("textbox");
    expect(input).toHaveClass("text-base", "font-normal");

    rerender(<SearchInput size="small" />);
    input = screen.getByRole("textbox");
    expect(input).toHaveClass("text-sm", "font-normal");
  });

  it("applies name attribute correctly", () => {
    render(<SearchInput name="search-field" />);
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("name", "search-field");
  });

  it("uses default name when name prop not provided", () => {
    render(<SearchInput />);
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("name", "search");
  });

  it("applies disabled styling when disabled", () => {
    const { container } = render(<SearchInput disabled />);
    const searchContainer = container.firstChild as HTMLElement;
    const input = screen.getByRole("textbox");
    expect(searchContainer).toHaveClass("opacity-50", "cursor-not-allowed");
    expect(input).toBeDisabled();
  });

  it("applies error border styling and aria-invalid when error is true", () => {
    const { container } = render(<SearchInput error />);
    const searchContainer = container.firstChild as HTMLElement;
    expect(searchContainer).toHaveClass("!border-race-flame-700");
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
  });

  // Input behavior
  it("handles controlled input correctly", () => {
    const handleChange = jest.fn();
    render(<SearchInput value="test" onChange={handleChange} />);
    const input = screen.getByRole("textbox") as HTMLInputElement;
    expect(input.value).toBe("test");
  });

  it("handles uncontrolled input correctly", () => {
    render(<SearchInput />);
    const input = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "test input" } });
    expect(input.value).toBe("test input");
  });

  it("calls onChange when input value changes", () => {
    const handleChange = jest.fn();
    render(<SearchInput onChange={handleChange} />);
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "test" } });
    expect(handleChange).toHaveBeenCalledWith("test");
  });

  // Click and keyboard interaction
  it("calls onSearchClick when Enter key is pressed", () => {
    const handleSearchClick = jest.fn();
    render(<SearchInput onSearchClick={handleSearchClick} />);
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "search term" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(handleSearchClick).toHaveBeenCalledWith("search term");
  });

  it("calls onSearchClick when container is clicked", () => {
    const handleSearchClick = jest.fn();
    const { container } = render(
      <SearchInput onSearchClick={handleSearchClick} />,
    );
    const searchContainer = container.firstChild as HTMLElement;
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "search term" },
    });
    fireEvent.click(searchContainer);
    expect(handleSearchClick).toHaveBeenCalledWith("search term");
  });

  it("does not call onSearchClick when disabled", () => {
    const handleSearchClick = jest.fn();
    const { container } = render(
      <SearchInput disabled onSearchClick={handleSearchClick} />,
    );
    const searchContainer = container.firstChild as HTMLElement;
    fireEvent.click(searchContainer);
    expect(handleSearchClick).not.toHaveBeenCalled();
  });

  it("handles non-Enter keydown events without triggering search", () => {
    const handleSearchClick = jest.fn();
    render(<SearchInput onSearchClick={handleSearchClick} />);
    const input = screen.getByRole("textbox");
    fireEvent.keyDown(input, { key: "Space" });
    expect(handleSearchClick).not.toHaveBeenCalled();
  });

  // Sync external value changes when controlled
  it("syncs external value changes correctly", () => {
    const handleChange = jest.fn();
    const { rerender } = render(
      <SearchInput value="initial" onChange={handleChange} />,
    );
    const input = screen.getByRole("textbox") as HTMLInputElement;
    expect(input.value).toBe("initial");

    rerender(<SearchInput value="updated" onChange={handleChange} />);
    expect(input.value).toBe("updated");
  });

  it("does not sync when value equals internal value", () => {
    const handleChange = jest.fn();
    const { rerender } = render(
      <SearchInput value="same" onChange={handleChange} />,
    );
    const input = screen.getByRole("textbox") as HTMLInputElement;
    expect(input.value).toBe("same");

    // Re-render with same value - should not trigger sync
    rerender(<SearchInput value="same" onChange={handleChange} />);
    expect(input.value).toBe("same");
  });

  it("handles input change without onChange callback", () => {
    render(<SearchInput />);
    const input = screen.getByRole("textbox");
    // Should not throw error when onChange is not provided
    expect(() => {
      fireEvent.change(input, { target: { value: "test" } });
    }).not.toThrow();
  });

  it("handles container click without onSearchClick callback", () => {
    const { container } = render(<SearchInput />);
    const searchContainer = container.firstChild as HTMLElement;
    // Should not throw error when onSearchClick is not provided
    expect(() => {
      fireEvent.click(searchContainer);
    }).not.toThrow();
  });

  it("handles Enter key without onSearchClick callback", () => {
    render(<SearchInput />);
    const input = screen.getByRole("textbox");
    // Should not throw error when onSearchClick is not provided
    expect(() => {
      fireEvent.keyDown(input, { key: "Enter" });
    }).not.toThrow();
  });

  // Left icon tests
  describe("Left Icon", () => {
    it("renders custom left icon when showIcon is false and leftIcon is provided", () => {
      const { container } = render(
        <SearchInput showIcon={false} leftIcon="arrow-left-outline" />,
      );
      const icon = container.querySelector("i.arrow-left-outline");
      expect(icon).toBeInTheDocument();
    });

    it("does not render custom left icon when showIcon is true", () => {
      const { container } = render(
        <SearchInput showIcon={true} leftIcon="arrow-left-outline" />,
      );
      const customIcon = container.querySelector("i.arrow-left-outline");
      const searchIcon = container.querySelector(".magnifying-glass-outline");
      expect(customIcon).not.toBeInTheDocument();
      expect(searchIcon).toBeInTheDocument();
    });

    it("calls leftIconClick when left icon is clicked", () => {
      const handleLeftIconClick = jest.fn();
      const { container } = render(
        <SearchInput
          showIcon={false}
          leftIcon="arrow-left-outline"
          leftIconClick={handleLeftIconClick}
        />,
      );
      const iconWrapper = container.querySelector("i.arrow-left-outline")
        ?.parentElement as HTMLElement;
      fireEvent.click(iconWrapper);
      expect(handleLeftIconClick).toHaveBeenCalledTimes(1);
    });

    it("applies cursor-pointer class when leftIconClick is provided", () => {
      const { container } = render(
        <SearchInput
          showIcon={false}
          leftIcon="arrow-left-outline"
          leftIconClick={() => {}}
        />,
      );
      const iconWrapper = container.querySelector("i.arrow-left-outline")
        ?.parentElement as HTMLElement;
      expect(iconWrapper).toHaveClass("cursor-pointer");
    });

    it("does not apply cursor-pointer class when leftIconClick is not provided", () => {
      const { container } = render(
        <SearchInput showIcon={false} leftIcon="arrow-left-outline" />,
      );
      const iconWrapper = container.querySelector("i.arrow-left-outline")
        ?.parentElement as HTMLElement;
      expect(iconWrapper).not.toHaveClass("cursor-pointer");
    });

    it("sets role=button when leftIconClick is provided", () => {
      const { container } = render(
        <SearchInput
          showIcon={false}
          leftIcon="arrow-left-outline"
          leftIconClick={() => {}}
        />,
      );
      const iconWrapper = container.querySelector("i.arrow-left-outline")
        ?.parentElement as HTMLElement;
      expect(iconWrapper).toHaveAttribute("role", "button");
    });

    it("does not set role when leftIconClick is not provided", () => {
      const { container } = render(
        <SearchInput showIcon={false} leftIcon="arrow-left-outline" />,
      );
      const iconWrapper = container.querySelector("i.arrow-left-outline")
        ?.parentElement as HTMLElement;
      expect(iconWrapper).not.toHaveAttribute("role");
    });
  });

  // Right icon tests
  describe("Right Icon", () => {
    it("renders right icon when rightIcon is provided", () => {
      const { container } = render(
        <SearchInput rightIcon="close-circle-outline" />,
      );
      const icon = container.querySelector("i.close-circle-outline");
      expect(icon).toBeInTheDocument();
    });

    it("renders right icon alongside search icon", () => {
      const { container } = render(
        <SearchInput showIcon={true} rightIcon="close-circle-outline" />,
      );
      const searchIcon = container.querySelector(".magnifying-glass-outline");
      const rightIcon = container.querySelector("i.close-circle-outline");
      expect(searchIcon).toBeInTheDocument();
      expect(rightIcon).toBeInTheDocument();
    });

    it("calls rightIconClick when right icon is clicked", () => {
      const handleRightIconClick = jest.fn();
      const { container } = render(
        <SearchInput
          rightIcon="close-circle-outline"
          rightIconClick={handleRightIconClick}
        />,
      );
      const iconWrapper = container.querySelector("i.close-circle-outline")
        ?.parentElement as HTMLElement;
      fireEvent.click(iconWrapper);
      expect(handleRightIconClick).toHaveBeenCalledTimes(1);
    });

    it("applies cursor-pointer class when rightIconClick is provided", () => {
      const { container } = render(
        <SearchInput
          rightIcon="close-circle-outline"
          rightIconClick={() => {}}
        />,
      );
      const iconWrapper = container.querySelector("i.close-circle-outline")
        ?.parentElement as HTMLElement;
      expect(iconWrapper).toHaveClass("cursor-pointer");
    });

    it("does not apply cursor-pointer class when rightIconClick is not provided", () => {
      const { container } = render(
        <SearchInput rightIcon="close-circle-outline" />,
      );
      const iconWrapper = container.querySelector("i.close-circle-outline")
        ?.parentElement as HTMLElement;
      expect(iconWrapper).not.toHaveClass("cursor-pointer");
    });

    it("sets role=button when rightIconClick is provided", () => {
      const { container } = render(
        <SearchInput
          rightIcon="close-circle-outline"
          rightIconClick={() => {}}
        />,
      );
      const iconWrapper = container.querySelector("i.close-circle-outline")
        ?.parentElement as HTMLElement;
      expect(iconWrapper).toHaveAttribute("role", "button");
    });

    it("does not set role when rightIconClick is not provided", () => {
      const { container } = render(
        <SearchInput rightIcon="close-circle-outline" />,
      );
      const iconWrapper = container.querySelector("i.close-circle-outline")
        ?.parentElement as HTMLElement;
      expect(iconWrapper).not.toHaveAttribute("role");
    });
  });

  // Combined icons tests
  describe("Both Icons", () => {
    it("renders both left and right icons together", () => {
      const { container } = render(
        <SearchInput
          showIcon={false}
          leftIcon="arrow-left-outline"
          rightIcon="close-circle-outline"
        />,
      );
      const leftIcon = container.querySelector("i.arrow-left-outline");
      const rightIcon = container.querySelector("i.close-circle-outline");
      expect(leftIcon).toBeInTheDocument();
      expect(rightIcon).toBeInTheDocument();
    });

    it("calls respective handlers when icons are clicked", () => {
      const handleLeftClick = jest.fn();
      const handleRightClick = jest.fn();
      const { container } = render(
        <SearchInput
          showIcon={false}
          leftIcon="arrow-left-outline"
          leftIconClick={handleLeftClick}
          rightIcon="close-circle-outline"
          rightIconClick={handleRightClick}
        />,
      );

      const leftIconWrapper = container.querySelector("i.arrow-left-outline")
        ?.parentElement as HTMLElement;
      const rightIconWrapper = container.querySelector("i.close-circle-outline")
        ?.parentElement as HTMLElement;

      fireEvent.click(leftIconWrapper);
      expect(handleLeftClick).toHaveBeenCalledTimes(1);
      expect(handleRightClick).not.toHaveBeenCalled();

      fireEvent.click(rightIconWrapper);
      expect(handleRightClick).toHaveBeenCalledTimes(1);
    });
  });
});
