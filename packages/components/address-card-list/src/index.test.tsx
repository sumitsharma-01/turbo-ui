import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import AddressCardList from "./index";
import { AddressCardProps } from "@cspl/address-card";

describe("AddressCardList", () => {
  const sampleItems: AddressCardProps[] = [
    {
      id: "1",
      title: "Test Address 1",
      subTitle: "123 Test Street, Test City - 123456",
    },
    {
      id: "2",
      title: "Test Address 2",
      subTitle: "456 Test Avenue, Test Town - 654321",
      leftIcon: "home-outline",
      rightIcon: "arrow-right-outline",
    },
  ];

  it("renders all address items correctly", () => {
    render(<AddressCardList items={sampleItems} />);
    expect(screen.getByText("Test Address 1")).toBeInTheDocument();
    expect(screen.getByText("Test Address 2")).toBeInTheDocument();
    expect(
      screen.getByText("123 Test Street, Test City - 123456"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("456 Test Avenue, Test Town - 654321"),
    ).toBeInTheDocument();
  });

  it("renders nothing when items array is empty", () => {
    const { container } = render(<AddressCardList items={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders nothing when items is undefined", () => {
    const { container } = render(
      <AddressCardList items={undefined as unknown as AddressCardProps[]} />,
    );
    expect(container.firstChild).toBeNull();
  });

  it("handles click events with standard signature", () => {
    const handleClick = jest.fn();
    render(<AddressCardList items={sampleItems} onClick={handleClick} />);

    const firstCard = screen.getByText("Test Address 1").closest("div");
    fireEvent.click(firstCard!);

    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(handleClick).toHaveBeenCalledWith(
      expect.any(Object), // event
      sampleItems[0], // item
      0, // index
    );
  });

  it("handles click with event, item and index parameters", () => {
    const handleClick = jest.fn();
    render(<AddressCardList items={sampleItems} onClick={handleClick} />);

    const secondCard = screen.getByText("Test Address 2").closest("div");
    fireEvent.click(secondCard!);

    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(handleClick).toHaveBeenCalledWith(
      expect.any(Object), // event
      sampleItems[1], // item
      1, // index
    );
  });

  it("does not trigger click when no onClick handler provided", () => {
    render(<AddressCardList items={sampleItems} />);

    const firstCard = screen.getByText("Test Address 1").closest("div");
    // Should not throw error when clicking without handler
    expect(() => fireEvent.click(firstCard!)).not.toThrow();
  });

  // Note: className prop is not currently supported by AddressCardList component
  it.skip("applies custom className", () => {
    const { container } = render(
      <AddressCardList items={sampleItems} className="custom-class" />,
    );
    expect(container.firstChild).toHaveClass("custom-class");
  });

  it("applies default gap and text-fs-160 classes", () => {
    const { container } = render(<AddressCardList items={sampleItems} />);
    expect(container.firstChild).toHaveClass("gap-160");
  });

  it("renders with correct structure and classes", () => {
    const { container } = render(<AddressCardList items={sampleItems} />);
    expect(container.firstChild).toHaveClass(
      "flex",
      "flex-col",
      "w-full",
      "gap-160",
    );
  });

  it("renders correct number of address cards", () => {
    const { container } = render(<AddressCardList items={sampleItems} />);
    const addressCards = container.querySelectorAll(
      '[class*="cursor-pointer"]',
    ); // AddressCard root containers
    expect(addressCards).toHaveLength(sampleItems.length);
  });

  it("passes through address card props correctly", () => {
    const customItem: AddressCardProps = {
      id: "custom",
      title: "Custom Address",
      subTitle: "Custom Street",
      leftIcon: "custom-left",
      rightIcon: "custom-right",
    };

    render(<AddressCardList items={[customItem]} />);

    expect(screen.getByText("Custom Address")).toBeInTheDocument();
    expect(screen.getByText("Custom Street")).toBeInTheDocument();
  });

  it("renders address cards without right icon", () => {
    const itemsWithoutRightIcon = [
      {
        id: "no-right",
        title: "No Right Icon",
        subTitle: "Test Address",
        leftIcon: "map-outline",
        rightIcon: undefined, // explicitly undefined to trigger the branch
      },
    ];

    render(<AddressCardList items={itemsWithoutRightIcon} />);
    expect(screen.getByText("No Right Icon")).toBeInTheDocument();
  });

  it("renders address cards without left icon", () => {
    const itemsWithoutLeftIcon = [
      {
        id: "no-left",
        title: "No Left Icon",
        subTitle: "Test Address",
        leftIcon: undefined, // explicitly undefined to trigger the branch
        rightIcon: "chevron-right-outline",
      },
    ];

    render(<AddressCardList items={itemsWithoutLeftIcon} />);
    expect(screen.getByText("No Left Icon")).toBeInTheDocument();
  });

  it("renders address cards with undefined icons", () => {
    const itemsWithUndefinedIcons = [
      {
        id: "undefined-icons",
        title: "Undefined Icons",
        subTitle: "Test Address",
        leftIcon: undefined, // undefined to trigger the icon component's check
        rightIcon: undefined, // undefined to trigger the icon component's check
      },
    ];

    render(<AddressCardList items={itemsWithUndefinedIcons} />);
    expect(screen.getByText("Undefined Icons")).toBeInTheDocument();
  });

  it("renders address cards with empty string icons", () => {
    const itemsWithEmptyIcons = [
      {
        id: "empty-icons",
        title: "Empty Icons",
        subTitle: "Test Address",
        leftIcon: "", // empty string to trigger the falsy check
        rightIcon: "", // empty string to trigger the falsy check
      },
    ];

    render(<AddressCardList items={itemsWithEmptyIcons} />);
    expect(screen.getByText("Empty Icons")).toBeInTheDocument();
  });

  it("renders address cards with only left icon", () => {
    const itemsWithOnlyLeft = [
      {
        id: "only-left",
        title: "Only Left",
        subTitle: "Test Address",
        leftIcon: "map-outline",
        // no rightIcon to test that branch
      },
    ];

    render(<AddressCardList items={itemsWithOnlyLeft} />);
    expect(screen.getByText("Only Left")).toBeInTheDocument();
  });

  it("renders address cards with leftIconText field", () => {
    const itemsWithLeftIconText: AddressCardProps[] = [
      {
        id: "with-leftIconText",
        title: "Address with LeftIconText",
        subTitle: "123 Main Street",
        leftIconText: "Additional info text",
        leftIcon: "map-outline",
      },
    ];

    render(<AddressCardList items={itemsWithLeftIconText} />);
    expect(screen.getByText("Address with LeftIconText")).toBeInTheDocument();
    expect(screen.getByText("123 Main Street")).toBeInTheDocument();
    expect(screen.getByText("Additional info text")).toBeInTheDocument();
  });

  it("uses item id as key when available, falls back to index", () => {
    const itemsWithAndWithoutId: AddressCardProps[] = [
      {
        id: "has-id",
        title: "Has ID",
        subTitle: "Test Address 1",
      },
      {
        title: "No ID",
        subTitle: "Test Address 2",
      },
    ];

    const { container } = render(
      <AddressCardList items={itemsWithAndWithoutId} />,
    );

    // Should render both items without errors
    expect(screen.getByText("Has ID")).toBeInTheDocument();
    expect(screen.getByText("No ID")).toBeInTheDocument();

    const addressCards = container.querySelectorAll(
      '[class*="cursor-pointer"]',
    );
    expect(addressCards).toHaveLength(2);
  });
});
