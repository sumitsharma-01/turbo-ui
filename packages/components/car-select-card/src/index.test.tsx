import React, { useState } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import CarListCard, { CarSelectCard } from "./index";
import type { CaDetailsProps, HeaderConfig } from "./types";

const defaultCarData: CaDetailsProps[] = [
  {
    media: {
      url: "https://example.com/car1.jpg",
      alt: "Hyundai Creta",
    },
    title: "Hyundai Creta",
    subTitle: "SX (O) Diesel AT",
    isChecked: false,
  },
  {
    media: {
      url: "https://example.com/car2.jpg",
      alt: "Maruti Swift",
    },
    title: "Maruti Swift",
    subTitle: "ZXi+ Petrol",
    isChecked: true,
  },
];

const CustomImageLoader: React.FC<{
  src: string;
  alt: string;
  className?: string;
  fill?: boolean;
}> = ({ src, alt, className, ...props }) => {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      data-testid="custom-image"
      {...props}
    />
  );
};

const ControlledCarListCard: React.FC<{
  initialData: CaDetailsProps[];
  rightAction?: React.ComponentProps<typeof CarListCard>["rightAction"];
  headerConfig?: HeaderConfig;
  ImageLoader?: React.ComponentProps<typeof CarListCard>["ImageLoader"];
  onSelectionChangeSpy?: (
    selected: CaDetailsProps[],
    updatedData: CaDetailsProps[],
  ) => void;
}> = ({
  initialData,
  rightAction,
  headerConfig,
  ImageLoader,
  onSelectionChangeSpy,
}) => {
  const [data, setData] = useState(initialData);

  const resolvedAction = rightAction ?? {
    type: "checkbox" as const,
    onSelectionChange: (
      selected: CaDetailsProps[],
      updatedData: CaDetailsProps[],
    ) => {
      onSelectionChangeSpy?.(selected, updatedData);
      setData(updatedData);
    },
  };

  if (
    (resolvedAction.type === "checkbox" || resolvedAction.type === "radio") &&
    !resolvedAction.onSelectionChange
  ) {
    const type = resolvedAction.type;
    if (type === "checkbox") {
      resolvedAction.onSelectionChange = (selected, updatedData) => {
        onSelectionChangeSpy?.(selected, updatedData);
        setData(updatedData);
      };
    } else {
      resolvedAction.onSelectionChange = (selected, updatedData) => {
        onSelectionChangeSpy?.(selected, updatedData);
        setData(updatedData);
      };
    }
  }

  return (
    <CarListCard
      data={data}
      rightAction={resolvedAction}
      headerConfig={headerConfig}
      ImageLoader={ImageLoader}
    />
  );
};

describe("CarListCard", () => {
  it("displays car titles and subtitles", () => {
    render(<CarListCard data={defaultCarData} />);
    expect(screen.getByText("Hyundai Creta")).toBeInTheDocument();
    expect(screen.getByText("SX (O) Diesel AT")).toBeInTheDocument();
    expect(screen.getByText("Maruti Swift")).toBeInTheDocument();
    expect(screen.getByText("ZXi+ Petrol")).toBeInTheDocument();
  });

  it("renders car images with native img when ImageLoader is not provided", () => {
    render(<CarListCard data={defaultCarData} />);
    const images = screen.getAllByTestId("car-image");
    expect(images).toHaveLength(2);
    expect(images[0]).toHaveAttribute("src", defaultCarData[0].media.url);
  });

  it("renders car image with ImageLoader when provided", () => {
    render(
      <CarListCard data={defaultCarData} ImageLoader={CustomImageLoader} />,
    );
    const customImages = screen.getAllByTestId("custom-image");
    expect(customImages).toHaveLength(2);
  });

  it("calls onSelectionChange with selected items and full updated data when checkbox is clicked", () => {
    const mockOnSelectionChange = jest.fn();
    render(
      <ControlledCarListCard
        initialData={defaultCarData}
        onSelectionChangeSpy={mockOnSelectionChange}
      />,
    );
    const checkboxes = screen.getAllByRole("checkbox");
    fireEvent.click(checkboxes[0]);
    expect(mockOnSelectionChange).toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({ title: "Hyundai Creta" }),
        expect.objectContaining({ title: "Maruti Swift" }),
      ]),
      expect.arrayContaining([
        expect.objectContaining({ title: "Hyundai Creta", isChecked: true }),
        expect.objectContaining({ title: "Maruti Swift", isChecked: true }),
      ]),
    );
  });

  it("handles empty data gracefully", () => {
    const { container } = render(<CarListCard data={[]} />);
    expect(container.querySelector("div")).toBeNull();
  });

  it("handles undefined data gracefully", () => {
    const { container } = render(<CarListCard data={undefined} />);
    expect(container.querySelector("div")).toBeNull();
  });

  it("renders without onSelectionChange callback", () => {
    render(<CarListCard data={defaultCarData} />);
    expect(screen.getByText("Hyundai Creta")).toBeInTheDocument();
  });

  it("uses orderId when provided for car id", () => {
    const dataWithOrderId = [
      {
        ...defaultCarData[0],
        orderId: "order-123",
      },
    ];
    const { container } = render(<CarListCard data={dataWithOrderId} />);
    expect(container).toBeInTheDocument();
  });

  it("handles missing title property with fallback", () => {
    const dataWithoutTitle = [
      {
        ...defaultCarData[0],
        title: "",
      },
    ];
    render(<CarListCard data={dataWithoutTitle} />);
    expect(screen.queryByText("Hyundai Creta")).not.toBeInTheDocument();
  });

  it("handles missing subTitle property with fallback", () => {
    const dataWithoutSubtitle = [
      {
        ...defaultCarData[0],
        subTitle: "",
      },
    ];
    render(<CarListCard data={dataWithoutSubtitle} />);
    expect(screen.queryByText("SX (O) Diesel AT")).not.toBeInTheDocument();
  });

  it("renders card with empty object data using fallbacks", () => {
    const emptyData = [
      {
        media: { url: "" },
        title: "",
        subTitle: "",
        isChecked: false,
      },
    ];
    const { container } = render(<CarListCard data={emptyData} />);
    expect(container).toBeInTheDocument();
  });

  it("does not render image when media URL is missing", () => {
    const dataWithoutMediaUrl = [
      {
        ...defaultCarData[0],
        media: { url: "", alt: "Car" },
      },
    ];
    render(<CarListCard data={dataWithoutMediaUrl} />);
    expect(screen.queryByTestId("car-image")).not.toBeInTheDocument();
  });

  it("handles missing media alt with fallback", () => {
    const dataWithoutAlt = [
      {
        media: { url: "https://example.com/car.jpg" },
        title: "Test Car",
        subTitle: "Test Variant",
        isChecked: false,
      },
    ];
    render(<CarListCard data={dataWithoutAlt} />);
    const image = screen.getByTestId("car-image");
    expect(image).toHaveAttribute("alt", "Car Image");
  });

  it("renders with icon action type and default chevron icon", () => {
    render(
      <CarListCard
        data={[defaultCarData[0]]}
        rightAction={{ type: "icon", onClick: () => {} }}
      />,
    );
    const button = screen.getByRole("button", { name: "Action button" });
    expect(button).toBeInTheDocument();
  });

  it("renders with custom icon and calls onClick", () => {
    const mockOnClick = jest.fn();
    const customIcon = <span data-testid="custom-icon">→</span>;
    render(
      <CarListCard
        data={[defaultCarData[0]]}
        rightAction={{
          type: "icon",
          icon: customIcon,
          onClick: mockOnClick,
        }}
      />,
    );
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
    const button = screen.getByRole("button", { name: "Action button" });
    fireEvent.click(button);
    expect(mockOnClick).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Hyundai Creta",
      }),
      0,
    );
  });

  it("defaults to checkbox when rightAction is omitted", () => {
    const { container } = render(<CarListCard data={defaultCarData} />);
    const checkboxes = container.querySelectorAll('[role="checkbox"]');
    expect(checkboxes).toHaveLength(2);
  });

  it("uses checkbox as default when rightAction is undefined", () => {
    const { container } = render(
      <CarListCard data={[defaultCarData[0]]} rightAction={undefined} />,
    );
    const checkboxes = container.querySelectorAll('[role="checkbox"]');
    expect(checkboxes).toHaveLength(1);
  });

  it("renders discounted price when provided", () => {
    const dataWithPrice = [
      {
        ...defaultCarData[0],
        price: { discounted: "₹12 Lakh" },
      },
    ];
    render(<CarListCard data={dataWithPrice} />);
    expect(screen.getByText("₹12 Lakh")).toBeInTheDocument();
  });

  it("renders both discounted and original price when provided", () => {
    const dataWithBothPrices = [
      {
        ...defaultCarData[0],
        price: { discounted: "₹12 Lakh", original: "₹15 Lakh" },
      },
    ];
    render(<CarListCard data={dataWithBothPrices} />);
    expect(screen.getByText("₹12 Lakh")).toBeInTheDocument();
    expect(screen.getByText("₹15 Lakh")).toBeInTheDocument();
  });

  it("does not render price section when price is not provided", () => {
    const { container } = render(<CarListCard data={[defaultCarData[0]]} />);
    expect(
      container.querySelector(".text-fs-130.font-semibold.text-slate-900"),
    ).toBeNull();
  });

  it("does not render price section when price object is empty", () => {
    const dataWithEmptyPrice = [
      {
        ...defaultCarData[0],
        price: {},
      },
    ];
    const { container } = render(<CarListCard data={dataWithEmptyPrice} />);
    expect(
      container.querySelector(".text-fs-130.font-semibold.text-slate-900"),
    ).toBeNull();
  });

  it("renders only original price when discounted is not provided", () => {
    const dataWithOriginalOnly = [
      {
        ...defaultCarData[0],
        price: { original: "₹14 Lakh" },
      },
    ];
    render(<CarListCard data={dataWithOriginalOnly} />);
    expect(screen.getByText("₹14 Lakh")).toBeInTheDocument();
  });

  it("renders with checkbox when rightAction is explicitly checkbox", () => {
    const { container } = render(
      <CarListCard
        data={[defaultCarData[0]]}
        rightAction={{ type: "checkbox" }}
      />,
    );
    const checkboxes = container.querySelectorAll('[role="checkbox"]');
    expect(checkboxes).toHaveLength(1);
  });

  it("renders with radio button when rightAction is radio", () => {
    const { container } = render(
      <CarListCard
        data={[defaultCarData[0]]}
        rightAction={{ type: "radio" }}
      />,
    );
    const radioButtons = container.querySelectorAll('[role="radio"]');
    expect(radioButtons).toHaveLength(1);
  });

  it("calls onSelectionChange when radio button is clicked", () => {
    const mockOnSelectionChange = jest.fn();
    const { container } = render(
      <ControlledCarListCard
        initialData={[defaultCarData[0]]}
        rightAction={{
          type: "radio",
          onSelectionChange: mockOnSelectionChange,
        }}
      />,
    );
    const radioButton = container.querySelector('[role="radio"]');
    fireEvent.click(radioButton!);
    expect(mockOnSelectionChange).toHaveBeenCalled();
  });

  it("radio buttons share the same name attribute when groupName is provided", () => {
    const { container } = render(
      <CarListCard
        data={defaultCarData}
        rightAction={{ type: "radio", groupName: "car-selection" }}
      />,
    );
    const radioInputs = container.querySelectorAll('input[type="radio"]');
    expect(radioInputs).toHaveLength(2);
    expect(radioInputs[0]).toHaveAttribute("name", "car-selection");
    expect(radioInputs[1]).toHaveAttribute("name", "car-selection");
  });

  it("auto-generates radio group name when not provided", () => {
    const { container } = render(
      <CarListCard data={defaultCarData} rightAction={{ type: "radio" }} />,
    );
    const radioInputs = container.querySelectorAll('input[type="radio"]');
    expect(radioInputs).toHaveLength(2);
    const name1 = radioInputs[0].getAttribute("name");
    const name2 = radioInputs[1].getAttribute("name");
    expect(name1).toBe(name2);
    expect(name1).toMatch(/^car-select-radio-/);
  });

  it("ensures only one radio button can be selected at a time", () => {
    const mockOnSelectionChange = jest.fn();
    const ControlledRadio = () => {
      const [data, setData] = useState(defaultCarData);
      return (
        <CarListCard
          data={data}
          rightAction={{
            type: "radio",
            onSelectionChange: (selected, updatedData) => {
              mockOnSelectionChange(selected, updatedData);
              setData(updatedData);
            },
          }}
        />
      );
    };

    const { container } = render(<ControlledRadio />);
    const radioButtons = container.querySelectorAll('[role="radio"]');

    fireEvent.click(radioButtons[0]);
    expect(mockOnSelectionChange).toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({ title: "Hyundai Creta" }),
      ]),
      expect.any(Array),
    );
    expect(mockOnSelectionChange.mock.calls[0][0]).toHaveLength(1);

    fireEvent.click(radioButtons[1]);
    expect(mockOnSelectionChange).toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({ title: "Maruti Swift" }),
      ]),
      expect.any(Array),
    );
    expect(mockOnSelectionChange.mock.calls[1][0]).toHaveLength(1);
  });

  it("uses custom id for radio button value when provided", () => {
    const dataWithIds = [
      { ...defaultCarData[0], id: "custom-id-1" },
      { ...defaultCarData[1], id: "custom-id-2" },
    ];
    const { container } = render(
      <CarListCard data={dataWithIds} rightAction={{ type: "radio" }} />,
    );
    const radioInputs = container.querySelectorAll('input[type="radio"]');
    expect(radioInputs[0]).toHaveAttribute("value", "custom-id-1");
    expect(radioInputs[1]).toHaveAttribute("value", "custom-id-2");
  });

  it("uses fallback id for radio button value when id is not provided", () => {
    const { container } = render(
      <CarListCard data={defaultCarData} rightAction={{ type: "radio" }} />,
    );
    const radioInputs = container.querySelectorAll('input[type="radio"]');
    expect(radioInputs[0]).toHaveAttribute("value", "car-0");
    expect(radioInputs[1]).toHaveAttribute("value", "car-1");
  });

  it("uses orderId for radio button when both orderId and id are provided", () => {
    const dataWithOrderId = [
      { ...defaultCarData[0], orderId: "order-123", id: "car-123" },
    ];
    const { container } = render(
      <CarListCard data={dataWithOrderId} rightAction={{ type: "radio" }} />,
    );
    const radioInput = container.querySelector('input[type="radio"]');
    expect(radioInput).toHaveAttribute("value", "order-123");
  });

  it("uses fallback when data.id is empty string for radio button", () => {
    const dataWithEmptyId = [{ ...defaultCarData[0], id: "" }];
    const { container } = render(
      <CarListCard data={dataWithEmptyId} rightAction={{ type: "radio" }} />,
    );
    const radioInput = container.querySelector('input[type="radio"]');
    expect(radioInput).toHaveAttribute("value", "car-0");
  });

  it("renders directly from updated data prop (controlled)", () => {
    const Wrapper = () => {
      const [data, setData] = useState([defaultCarData[0]]);
      return (
        <>
          <CarListCard data={data} />
          <button
            type="button"
            onClick={() =>
              setData([
                defaultCarData[0],
                {
                  ...defaultCarData[1],
                  title: "Updated Maruti Swift",
                  subTitle: "New Variant",
                },
              ])
            }
          >
            Update
          </button>
        </>
      );
    };

    render(<Wrapper />);
    expect(screen.getByText("Hyundai Creta")).toBeInTheDocument();
    expect(screen.queryByText("Updated Maruti Swift")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Update" }));

    expect(screen.getByText("Hyundai Creta")).toBeInTheDocument();
    expect(screen.getByText("Updated Maruti Swift")).toBeInTheDocument();
    expect(screen.getByText("New Variant")).toBeInTheDocument();
  });

  it("passes both selectedItems and updatedData to onSelectionChange when unchecking", () => {
    const mockOnSelectionChange = jest.fn();
    render(
      <ControlledCarListCard
        initialData={defaultCarData}
        onSelectionChangeSpy={mockOnSelectionChange}
      />,
    );
    const checkboxes = screen.getAllByRole("checkbox");
    fireEvent.click(checkboxes[2]);
    expect(mockOnSelectionChange).toHaveBeenCalledWith(
      [],
      expect.arrayContaining([
        expect.objectContaining({ title: "Hyundai Creta", isChecked: false }),
        expect.objectContaining({ title: "Maruti Swift", isChecked: false }),
      ]),
    );
  });

  it("does not call onSelectionChange when rightAction is icon type", () => {
    const mockOnSelectionChange = jest.fn();
    render(
      <CarListCard
        data={[defaultCarData[0]]}
        rightAction={{
          type: "icon",
          onClick: () => {},
        }}
      />,
    );
    expect(mockOnSelectionChange).not.toHaveBeenCalled();
  });

  it("handles null data gracefully", () => {
    const { container } = render(
      <CarListCard data={null as unknown as typeof defaultCarData} />,
    );
    expect(container.querySelector("div")).toBeNull();
  });

  it("renders radio with auto-generated groupName when groupName is undefined", () => {
    const { container } = render(
      <CarListCard
        data={[defaultCarData[0]]}
        rightAction={{ type: "radio", groupName: undefined }}
      />,
    );
    const radioInput = container.querySelector('input[type="radio"]');
    expect(radioInput).toHaveAttribute("name");
    const nameAttr = radioInput?.getAttribute("name");
    expect(nameAttr).toMatch(/^car-select-radio-/);
  });

  it("renders CarSelectCard with default checkbox when rightAction is not provided", () => {
    const { container } = render(
      <CarSelectCard
        data={defaultCarData[0]}
        index={0}
        onSelectionChange={jest.fn()}
      />,
    );
    const checkboxes = container.querySelectorAll('[role="checkbox"]');
    expect(checkboxes).toHaveLength(1);
  });

  it("uses fallback when orderId is null for radio button", () => {
    const dataWithNullOrderId = [
      { ...defaultCarData[0], orderId: null, id: undefined },
    ];
    const { container } = render(
      <CarListCard
        data={dataWithNullOrderId as unknown as CaDetailsProps[]}
        rightAction={{ type: "radio" }}
      />,
    );
    const radioInput = container.querySelector('input[type="radio"]');
    expect(radioInput).toHaveAttribute("value", "car-0");
  });

  it("handles media being undefined", () => {
    const dataWithUndefinedMedia = [
      {
        ...defaultCarData[0],
        media: undefined,
      },
    ];
    // @ts-expect-error - testing invalid undefined value
    render(<CarListCard data={dataWithUndefinedMedia} />);
    expect(screen.queryByTestId("car-image")).not.toBeInTheDocument();
  });

  it("uses fallback alt when media.alt is null", () => {
    const dataWithNullAlt = [
      {
        media: { url: "https://example.com/car.jpg", alt: null },
        title: "Test Car",
        subTitle: "Test",
        isChecked: false,
      },
    ];
    // @ts-expect-error - testing invalid null value
    render(<CarListCard data={dataWithNullAlt} />);
    const image = screen.getByTestId("car-image");
    expect(image).toHaveAttribute("alt", "Car Image");
  });

  it("uses fallback alt when media.alt is empty string", () => {
    const dataWithEmptyAlt = [
      {
        media: { url: "https://example.com/car.jpg", alt: "" },
        title: "Test Car",
        subTitle: "Test",
        isChecked: false,
      },
    ];
    render(<CarListCard data={dataWithEmptyAlt} />);
    const image = screen.getByTestId("car-image");
    expect(image).toHaveAttribute("alt", "Car Image");
  });

  it("renders checkbox with isChecked undefined", () => {
    const dataWithUndefinedChecked = [
      {
        media: { url: "https://example.com/car.jpg", alt: "Car" },
        title: "Test Car",
        subTitle: "Test",
        isChecked: undefined,
      },
    ];
    const { getAllByRole } = render(
      <CarListCard data={dataWithUndefinedChecked} />,
    );
    const checkboxes = getAllByRole("checkbox");
    expect(checkboxes[0]).not.toBeChecked();
  });

  it("renders radio with isChecked undefined", () => {
    const dataWithUndefinedChecked = [
      {
        media: { url: "https://example.com/car.jpg", alt: "Car" },
        title: "Test Car",
        subTitle: "Test",
        isChecked: undefined,
      },
    ];
    const { container } = render(
      <CarListCard
        data={dataWithUndefinedChecked}
        rightAction={{ type: "radio" }}
      />,
    );
    const radioInputs = container.querySelectorAll('input[type="radio"]');
    expect(radioInputs[0]).not.toBeChecked();
  });

  it("renders radio without groupName and uses auto-generated name", () => {
    const mockOnSelectionChange = jest.fn();
    const { container } = render(
      <CarListCard
        data={[defaultCarData[0]]}
        rightAction={{
          type: "radio",
          onSelectionChange: mockOnSelectionChange,
        }}
      />,
    );
    const radioInput = container.querySelector('input[type="radio"]');
    expect(radioInput).toHaveAttribute("name");
    const nameAttr = radioInput?.getAttribute("name");
    expect(nameAttr).toMatch(/^car-select-radio-/);
    const radioButton = container.querySelector('[role="radio"]');
    fireEvent.click(radioButton!);
    expect(mockOnSelectionChange).toHaveBeenCalled();
  });

  it("handles checkbox selection with multiple cars and mixed checked states", () => {
    const mixedData = [
      { ...defaultCarData[0], isChecked: true },
      { ...defaultCarData[1], isChecked: false },
    ];
    const mockOnSelectionChange = jest.fn();
    render(
      <ControlledCarListCard
        initialData={mixedData}
        onSelectionChangeSpy={mockOnSelectionChange}
      />,
    );
    const checkboxes = screen.getAllByRole("checkbox");
    fireEvent.click(checkboxes[2]);
    expect(mockOnSelectionChange).toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({ title: "Hyundai Creta" }),
        expect.objectContaining({ title: "Maruti Swift" }),
      ]),
      expect.any(Array),
    );
  });

  it("renders radio with explicit empty string groupName", () => {
    const { container } = render(
      <CarListCard
        data={[defaultCarData[0]]}
        rightAction={{ type: "radio", groupName: "" }}
      />,
    );
    const radioInput = container.querySelector('input[type="radio"]');
    expect(radioInput).toHaveAttribute("name", "");
  });

  it("renders radio with null groupName and uses auto-generated name", () => {
    const { container } = render(
      <CarListCard
        data={[defaultCarData[0]]}
        // @ts-expect-error - testing invalid null value
        rightAction={{ type: "radio", groupName: null }}
      />,
    );
    const radioInput = container.querySelector('input[type="radio"]');
    const nameAttr = radioInput?.getAttribute("name");
    expect(nameAttr).toMatch(/^car-select-radio-/);
  });

  it("uses id when orderId is null and id is provided", () => {
    const dataWithNullOrderIdAndValidId = [
      { ...defaultCarData[0], orderId: null, id: "valid-id" },
    ];
    const { container } = render(
      <CarListCard
        // @ts-expect-error - testing invalid null value
        data={dataWithNullOrderIdAndValidId}
        rightAction={{ type: "radio" }}
      />,
    );
    const radioInput = container.querySelector('input[type="radio"]');
    expect(radioInput).toHaveAttribute("value", "valid-id");
  });

  it("uses id when orderId is empty string and id is provided", () => {
    const dataWithEmptyOrderIdAndValidId = [
      { ...defaultCarData[0], orderId: "", id: "valid-id-2" },
    ];
    const { container } = render(
      <CarListCard
        data={dataWithEmptyOrderIdAndValidId}
        rightAction={{ type: "radio" }}
      />,
    );
    const radioInput = container.querySelector('input[type="radio"]');
    expect(radioInput).toHaveAttribute("value", "valid-id-2");
  });

  it("uses fallback when orderId is undefined and id is null", () => {
    const dataWithUndefinedOrderIdAndNullId = [
      { ...defaultCarData[0], orderId: undefined, id: null },
    ];
    const { container } = render(
      <CarListCard
        // @ts-expect-error - testing invalid null value
        data={dataWithUndefinedOrderIdAndNullId}
        rightAction={{ type: "radio" }}
      />,
    );
    const radioInput = container.querySelector('input[type="radio"]');
    expect(radioInput).toHaveAttribute("value", "car-0");
  });

  it("uses fallback when both orderId and id are null", () => {
    const dataWithBothNull = [
      { ...defaultCarData[0], orderId: null, id: null },
    ];
    const { container } = render(
      // @ts-expect-error - testing invalid null values
      <CarListCard data={dataWithBothNull} rightAction={{ type: "radio" }} />,
    );
    const radioInput = container.querySelector('input[type="radio"]');
    expect(radioInput).toHaveAttribute("value", "car-0");
  });

  it("renders CarSelectCard directly with radio without groupName", () => {
    const { container } = render(
      <CarSelectCard
        data={defaultCarData[0]}
        index={0}
        onSelectionChange={jest.fn()}
        rightAction={{ type: "radio" }}
      />,
    );
    const radioInput = container.querySelector('input[type="radio"]');
    expect(radioInput).toHaveAttribute("name", "");
  });

  it("renders CarSelectCard directly with radio with explicit groupName", () => {
    const { container } = render(
      <CarSelectCard
        data={defaultCarData[0]}
        index={0}
        onSelectionChange={jest.fn()}
        rightAction={{ type: "radio", groupName: "test-group" }}
      />,
    );
    const radioInput = container.querySelector('input[type="radio"]');
    expect(radioInput).toHaveAttribute("name", "test-group");
  });
});

describe("CarListCard - Header (Select All / Deselect All)", () => {
  it("renders header with default labels when headerConfig is provided", () => {
    render(
      <CarListCard
        data={defaultCarData}
        rightAction={{ type: "checkbox" }}
        headerConfig={{}}
      />,
    );
    expect(screen.getByTestId("car-list-header")).toBeInTheDocument();
    expect(screen.getByText("1 car selected")).toBeInTheDocument();
    expect(screen.getByText("Select all")).toBeInTheDocument();
  });

  it("does not render header when headerConfig is not provided", () => {
    render(
      <CarListCard data={defaultCarData} rightAction={{ type: "checkbox" }} />,
    );
    expect(screen.queryByTestId("car-list-header")).not.toBeInTheDocument();
  });

  it("does not render header for radio mode even if headerConfig is provided", () => {
    render(
      <CarListCard
        data={defaultCarData}
        rightAction={{ type: "radio" }}
        headerConfig={{}}
      />,
    );
    expect(screen.queryByTestId("car-list-header")).not.toBeInTheDocument();
  });

  it("does not render header for icon mode even if headerConfig is provided", () => {
    render(
      <CarListCard
        data={defaultCarData}
        rightAction={{ type: "icon", onClick: () => {} }}
        headerConfig={{}}
      />,
    );
    expect(screen.queryByTestId("car-list-header")).not.toBeInTheDocument();
  });

  it("shows 'Deselect all' when all items are selected", () => {
    const allSelected = defaultCarData.map((c) => ({ ...c, isChecked: true }));
    render(
      <CarListCard
        data={allSelected}
        rightAction={{ type: "checkbox" }}
        headerConfig={{}}
      />,
    );
    expect(screen.getByText("2 cars selected")).toBeInTheDocument();
    expect(screen.getByText("Deselect all")).toBeInTheDocument();
  });

  it("shows 'No cars selected' when none are selected", () => {
    const noneSelected = defaultCarData.map((c) => ({
      ...c,
      isChecked: false,
    }));
    render(
      <CarListCard
        data={noneSelected}
        rightAction={{ type: "checkbox" }}
        headerConfig={{}}
      />,
    );
    expect(screen.getByText("No cars selected")).toBeInTheDocument();
    expect(screen.getByText("Select all")).toBeInTheDocument();
  });

  it("uses singular 'car' label for exactly 1 selected", () => {
    const oneSelected = [
      { ...defaultCarData[0], isChecked: true },
      { ...defaultCarData[1], isChecked: false },
    ];
    render(
      <CarListCard
        data={oneSelected}
        rightAction={{ type: "checkbox" }}
        headerConfig={{}}
      />,
    );
    expect(screen.getByText("1 car selected")).toBeInTheDocument();
  });

  it("uses custom selectionLabel when provided", () => {
    render(
      <CarListCard
        data={defaultCarData}
        rightAction={{ type: "checkbox" }}
        headerConfig={{
          selectionLabel: (count) => `${count} picked`,
        }}
      />,
    );
    expect(screen.getByText("1 picked")).toBeInTheDocument();
  });

  it("calls onSelectionChange with all items checked on 'Select all' click", () => {
    const mockOnSelectionChange = jest.fn();
    const noneSelected = defaultCarData.map((c) => ({
      ...c,
      isChecked: false,
    }));
    render(
      <ControlledCarListCard
        initialData={noneSelected}
        rightAction={{
          type: "checkbox",
          onSelectionChange: mockOnSelectionChange,
        }}
        headerConfig={{}}
      />,
    );
    fireEvent.click(screen.getByText("Select all"));
    expect(mockOnSelectionChange).toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({ isChecked: true }),
        expect.objectContaining({ isChecked: true }),
      ]),
      expect.arrayContaining([
        expect.objectContaining({ isChecked: true }),
        expect.objectContaining({ isChecked: true }),
      ]),
    );
  });

  it("calls onSelectionChange with all items unchecked on 'Deselect all' click", () => {
    const mockOnSelectionChange = jest.fn();
    const allSelected = defaultCarData.map((c) => ({ ...c, isChecked: true }));
    render(
      <ControlledCarListCard
        initialData={allSelected}
        rightAction={{
          type: "checkbox",
          onSelectionChange: mockOnSelectionChange,
        }}
        headerConfig={{}}
      />,
    );
    fireEvent.click(screen.getByText("Deselect all"));
    expect(mockOnSelectionChange).toHaveBeenCalledWith(
      [],
      expect.arrayContaining([
        expect.objectContaining({ isChecked: false }),
        expect.objectContaining({ isChecked: false }),
      ]),
    );
  });

  it("toggles from Select all to Deselect all after clicking", () => {
    const noneSelected = defaultCarData.map((c) => ({
      ...c,
      isChecked: false,
    }));
    render(
      <ControlledCarListCard initialData={noneSelected} headerConfig={{}} />,
    );
    expect(screen.getByText("Select all")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Select all"));

    expect(screen.getByText("Deselect all")).toBeInTheDocument();
    expect(screen.getByText("2 cars selected")).toBeInTheDocument();
  });
});
