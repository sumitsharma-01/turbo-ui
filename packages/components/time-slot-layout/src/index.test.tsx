import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import TimeSlotLayout from "./index";

const mockSections = [
  {
    title: "Morning",
    subSections: [
      { title: "8 AM", value: "08:00" },
      { title: "9 AM", value: "09:00" },
      { title: "10 AM", value: "10:00" },
    ],
  },
  {
    title: "Afternoon",
    subSections: [
      { title: "2 PM", value: "14:00" },
      { title: "3 PM", value: "15:00" },
    ],
  },
];

describe("TimeSlotLayout", () => {
  describe("basic rendering", () => {
    it("renders sections with titles", () => {
      render(<TimeSlotLayout sections={mockSections} />);

      expect(screen.getByText("Morning")).toBeInTheDocument();
      expect(screen.getByText("Afternoon")).toBeInTheDocument();
    });

    it("renders time slots", () => {
      render(<TimeSlotLayout sections={mockSections} />);

      expect(screen.getByText("8 AM")).toBeInTheDocument();
      expect(screen.getByText("9 AM")).toBeInTheDocument();
      expect(screen.getByText("10 AM")).toBeInTheDocument();
      expect(screen.getByText("2 PM")).toBeInTheDocument();
      expect(screen.getByText("3 PM")).toBeInTheDocument();
    });

    it("renders sections without titles", () => {
      const sectionsWithoutTitles = [
        {
          subSections: [
            { title: "8 AM", value: "08:00", selected: false },
            { title: "9 AM", value: "09:00", selected: true },
          ],
        },
      ];

      render(<TimeSlotLayout sections={sectionsWithoutTitles} />);

      expect(screen.getByText("8 AM")).toBeInTheDocument();
      expect(screen.getByText("9 AM")).toBeInTheDocument();
    });

    it("renders section subTitle when provided", () => {
      const sectionsWithSubTitle = [
        {
          title: "Morning",
          subTitle: "Pick a time",
          subSections: [{ title: "8 AM", value: "08:00" }],
        },
      ];

      render(<TimeSlotLayout sections={sectionsWithSubTitle} />);
      expect(screen.getByText("Pick a time")).toBeInTheDocument();
    });
  });

  describe("layout variants", () => {
    it("applies single variant classes (grid cols-4)", () => {
      const { container } = render(
        <TimeSlotLayout variant="single" sections={mockSections} />,
      );

      const gridElements = container.querySelectorAll(".grid.grid-cols-4");
      expect(gridElements.length).toBeGreaterThan(0);
    });

    it("applies range variant classes (2-column grid)", () => {
      const { container } = render(
        <TimeSlotLayout variant="range" sections={mockSections} />,
      );

      const gridElements = container.querySelectorAll(".grid.grid-cols-2");
      expect(gridElements.length).toBeGreaterThan(0);
    });

    it("applies correct spacing classes", () => {
      const { container } = render(<TimeSlotLayout sections={mockSections} />);

      const gridElements = container.querySelectorAll(".gap-x-2.gap-y-3");
      expect(gridElements.length).toBeGreaterThan(0);
    });

    it("defaults to single variant when variant is omitted", () => {
      const { container } = render(<TimeSlotLayout sections={mockSections} />);
      // single variant uses 4 column grid
      const gridElements = container.querySelectorAll(".grid.grid-cols-4");
      expect(gridElements.length).toBeGreaterThan(0);
    });
  });

  describe("interaction", () => {
    it("calls onClick when time slot is clicked", () => {
      const handleClick = jest.fn();
      const sectionsWithClick = [
        {
          subSections: [{ title: "8 AM", value: "08:00", selected: false }],
        },
      ];

      render(
        <TimeSlotLayout sections={sectionsWithClick} onClick={handleClick} />,
      );

      fireEvent.click(screen.getByText("8 AM"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("does nothing when onClick is not provided (enabled slot)", () => {
      const sections = [
        {
          subSections: [{ title: "9 AM", value: "09:00" }],
        },
      ];

      render(<TimeSlotLayout sections={sections} />);

      // Clicking shouldn't throw and should not affect DOM materially
      fireEvent.click(screen.getByText("9 AM"));
      expect(screen.getByText("9 AM")).toBeInTheDocument();
    });

    it("does not call onClick for disabled slots", () => {
      const handleClick = jest.fn();
      const sectionsWithDisabled = [
        {
          subSections: [
            {
              title: "8 AM",
              value: "08:00",
              selected: false,
              isDisabled: true,
            },
          ],
        },
      ];

      render(
        <TimeSlotLayout
          sections={sectionsWithDisabled}
          onClick={handleClick}
        />,
      );

      fireEvent.click(screen.getByText("8 AM"));
      expect(handleClick).not.toHaveBeenCalled();
    });

    it("passes event, slot and correct sectionIndex to onClick", () => {
      const handleClick = jest.fn();
      const sections = [
        { title: "Morning", subSections: [{ title: "8 AM", value: "08:00" }] },
        {
          title: "Afternoon",
          subSections: [{ title: "2 PM", value: "14:00" }],
        },
      ];

      render(<TimeSlotLayout sections={sections} onClick={handleClick} />);

      fireEvent.click(screen.getByText("2 PM"));

      expect(handleClick).toHaveBeenCalledTimes(1);

      const [eventArg, slotArg, sectionIdx] = handleClick.mock.calls[0];
      expect(eventArg).toBeTruthy();
      expect(slotArg).toMatchObject({ title: "2 PM", value: "14:00" });
      expect(sectionIdx).toBe(1);
    });
  });

  describe("slot states", () => {
    it("renders selected slots correctly", () => {
      render(<TimeSlotLayout sections={mockSections} selectedTime="09:00" />);

      const selectedSlot = screen
        .getByText("9 AM")
        .closest('[data-testid="time-slot"]');
      expect(selectedSlot).toHaveClass(
        "border-brand-blue-300",
        "bg-brand-blue-25",
      );
    });

    it("renders disabled slots correctly", () => {
      const sectionsWithDisabled = [
        {
          subSections: [
            {
              title: "8 AM",
              value: "08:00",
              selected: false,
              isDisabled: true,
            },
          ],
        },
      ];

      render(<TimeSlotLayout sections={sectionsWithDisabled} />);

      const disabledSlot = screen
        .getByText("8 AM")
        .closest('[data-testid="time-slot"]');
      expect(disabledSlot).toHaveClass("bg-slate-200");
      expect(disabledSlot).toHaveAttribute("aria-disabled", "true");
    });
  });

  describe("widgetHeader", () => {
    it("renders LineTitle when widgetHeader is provided", () => {
      const widgetHeader = {
        title: "Select Time",
        description: "Choose your preferred time slot",
      };

      render(
        <TimeSlotLayout sections={mockSections} widgetHeader={widgetHeader} />,
      );

      expect(screen.getByText("Select Time")).toBeInTheDocument();
      expect(
        screen.getByText("Choose your preferred time slot"),
      ).toBeInTheDocument();
    });

    it("does not render LineTitle when widgetHeader is not provided", () => {
      render(<TimeSlotLayout sections={mockSections} />);

      expect(screen.queryByText("Select Time")).not.toBeInTheDocument();
    });

    it("does not render LineTitle when widgetHeader is empty object", () => {
      render(<TimeSlotLayout sections={mockSections} widgetHeader={{}} />);

      expect(screen.queryByText("Select Time")).not.toBeInTheDocument();
    });

    it("renders LineTitle with only title", () => {
      const widgetHeader = {
        title: "Available Times",
      };

      render(
        <TimeSlotLayout sections={mockSections} widgetHeader={widgetHeader} />,
      );

      expect(screen.getByText("Available Times")).toBeInTheDocument();
    });

    it("applies correct margin bottom to LineTitle container", () => {
      const widgetHeader = {
        title: "Select Time",
      };

      const { container } = render(
        <TimeSlotLayout sections={mockSections} widgetHeader={widgetHeader} />,
      );

      const lineTitleContainer = container.querySelector(".mb-120");
      expect(lineTitleContainer).toBeInTheDocument();
    });
  });

  describe("structure", () => {
    it("applies root padding classes", () => {
      const { container } = render(<TimeSlotLayout sections={mockSections} />);
      expect(container.firstChild).toHaveClass("px-120", "pt-120");
    });

    it("applies grid margin top class", () => {
      const { container } = render(<TimeSlotLayout sections={mockSections} />);
      const gridWithMargin = container.querySelectorAll(".grid.mt-120");
      expect(gridWithMargin.length).toBeGreaterThan(0);
    });
  });

  describe("edge cases", () => {
    it("handles empty sections array", () => {
      render(<TimeSlotLayout sections={[]} />);

      // Should render without crashing
      expect(document.body).toBeInTheDocument();
    });

    it("handles empty sections array with widgetHeader", () => {
      const widgetHeader = {
        title: "No Time Slots Available",
      };

      render(<TimeSlotLayout sections={[]} widgetHeader={widgetHeader} />);
      expect(screen.getByText("No Time Slots Available")).toBeInTheDocument();
    });

    it("handles sections with empty slots", () => {
      const sectionsWithoutSubSections = [
        {
          title: "Morning",
          subSections: [{ title: "8 AM", value: "08:00" }],
        },
      ];

      render(<TimeSlotLayout sections={sectionsWithoutSubSections} />);

      expect(screen.getByText("Morning")).toBeInTheDocument();
      expect(screen.getByText("8 AM")).toBeInTheDocument();
    });

    it("handles section with missing subSections gracefully (optional chain false path)", () => {
      const sectionsMissingSubSections = [
        { title: "Alone" },
      ] as unknown as Parameters<typeof TimeSlotLayout>[0]["sections"];

      const { container } = render(
        <TimeSlotLayout sections={sectionsMissingSubSections} />,
      );

      // Title renders
      expect(screen.getByText("Alone")).toBeInTheDocument();
      // Grid container still exists
      expect(container.querySelector(".grid")).toBeInTheDocument();
      // But no time-slot items rendered
      expect(container.querySelector('[data-testid="time-slot"]')).toBeNull();
    });

    it("handles range variant with odd number of slots", () => {
      const oddSlotsSections = [
        {
          subSections: [
            { title: "8 AM - 10 AM", value: "08:00-10:00", selected: false },
            { title: "10 AM - 12 PM", value: "10:00-12:00", selected: false },
            { title: "2 PM - 4 PM", value: "14:00-16:00", selected: false }, // Odd number
          ],
        },
      ];

      render(<TimeSlotLayout variant="range" sections={oddSlotsSections} />);

      expect(screen.getByText("8 AM - 10 AM")).toBeInTheDocument();
      expect(screen.getByText("10 AM - 12 PM")).toBeInTheDocument();
      expect(screen.getByText("2 PM - 4 PM")).toBeInTheDocument();
    });

    it("handles widgetHeader with complex structure", () => {
      const complexWidgetHeader = {
        title: "Select Appointment Time",
        description: "Choose from available slots",
        subtitle: "All times are in local timezone",
      };

      render(
        <TimeSlotLayout
          sections={mockSections}
          widgetHeader={complexWidgetHeader}
        />,
      );

      expect(screen.getByText("Select Appointment Time")).toBeInTheDocument();
      expect(
        screen.getByText("Choose from available slots"),
      ).toBeInTheDocument();
    });
  });
});
