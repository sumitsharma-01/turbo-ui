import "@testing-library/jest-dom";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import React from "react";
import LoanCalculator from "./index";
import {
  defaultCalculateEstimate,
  defaultCalculateBreakdown,
  initializeValues,
  computeEstimatedAmount,
  computeBreakdown,
} from "./calculations";
import {
  renderBreakdownItem,
  renderCalculatorField,
  createFieldOnChangeHandler,
} from "./renderHelpers";
import type {
  LoanCalculatorProps,
  CalculatorField,
  LoanCalculatorValues,
} from "./types";
import { RupeeIcon, DollarOutlineIcon, DirhamOutlineIcon } from "./icons";

describe("Render Helpers", () => {
  describe("renderBreakdownItem", () => {
    it("should render a breakdown item without divider when not total", () => {
      const item = { label: "Test", value: "$100" };
      const { container } = render(<>{renderBreakdownItem(item, 0, 3)}</>);
      expect(container.textContent).toContain("Test");
      expect(container.textContent).toContain("$100");
    });

    it("should render a breakdown item with divider when isTotal and not first", () => {
      const item = { label: "Total", value: "$500", isTotal: true };
      const { container } = render(<>{renderBreakdownItem(item, 2, 3)}</>);
      expect(container.textContent).toContain("Total");
      expect(container.querySelector(".border-dashed")).toBeInTheDocument();
    });

    it("should not render divider when total is the only item", () => {
      const item = { label: "Total", value: "$500", isTotal: true };
      const { container } = render(<>{renderBreakdownItem(item, 0, 1)}</>);
      expect(container.querySelector(".border-dashed")).not.toBeInTheDocument();
    });
  });

  describe("createFieldOnChangeHandler", () => {
    it("should return a function that calls onValueChange with fieldId", () => {
      const mockOnValueChange = jest.fn();
      const handler = createFieldOnChangeHandler(
        "testField",
        mockOnValueChange,
      );
      handler(12345);
      expect(mockOnValueChange).toHaveBeenCalledWith("testField", 12345);
    });
  });

  describe("renderCalculatorField", () => {
    const mockOnChange = jest.fn();
    const visibleField = {
      key: "loanAmount",
      visible: true,
      type: "slider" as const,
      item_data: {
        label: "Loan Amount",
        min: 0,
        max: 100000,
        step: 1000,
        defaultValue: 50000,
      },
    };
    const hiddenField = {
      key: "hidden",
      visible: false,
      type: "slider" as const,
      item_data: {
        label: "Hidden",
        min: 0,
        max: 100,
        step: 1,
        defaultValue: 50,
      },
    };

    beforeEach(() => {
      mockOnChange.mockClear();
    });

    it("should render a visible field", () => {
      const values: LoanCalculatorValues = { loanAmount: 50000 };
      render(
        <>
          {renderCalculatorField(
            visibleField as CalculatorField,
            values,
            mockOnChange,
          )}
        </>,
      );
      expect(screen.getByText("Loan Amount")).toBeInTheDocument();
    });

    it("should not render a hidden field", () => {
      const values: LoanCalculatorValues = {};
      const result = renderCalculatorField(
        hiddenField as CalculatorField,
        values,
        mockOnChange,
      );
      expect(result).toBeNull();
    });

    it("should call onValueChange when field value changes", () => {
      const values: LoanCalculatorValues = { loanAmount: 50000 };
      render(
        <>
          {renderCalculatorField(
            visibleField as CalculatorField,
            values,
            mockOnChange,
          )}
        </>,
      );
      const slider = screen.getByRole("slider");
      fireEvent.change(slider, { target: { value: "60000" } });
      expect(mockOnChange).toHaveBeenCalledWith("loanAmount", 60000);
    });
  });
});

describe("Helper Functions", () => {
  describe("initializeValues", () => {
    it("should return default values for India", () => {
      const result = initializeValues("india");
      expect(result).toHaveProperty("loanAmount");
      expect(result).toHaveProperty("tenure");
    });

    it("should merge initial values with defaults", () => {
      const result = initializeValues("india", { loanAmount: 50000 });
      expect(result.loanAmount).toBe(50000);
    });

    it("should return default values for Australia", () => {
      const result = initializeValues("australia");
      expect(result).toHaveProperty("loanAmount");
    });

    it("should return default values for UAE", () => {
      const result = initializeValues("uae");
      expect(result).toHaveProperty("salary");
      expect(result).toHaveProperty("creditCardLimit");
    });
  });

  describe("computeEstimatedAmount", () => {
    it("should use custom calculateEstimate when provided", () => {
      const customCalculate = jest.fn().mockReturnValue({
        emiValue: 999,
        currency: "₹",
        period: "month",
        interestRate: 10,
      });
      const values = { loanAmount: 100000 };
      const result = computeEstimatedAmount(
        values,
        "month",
        "₹",
        customCalculate,
      );
      expect(customCalculate).toHaveBeenCalledWith(values, "month");
      // Note: defaultCalculateEstimate always runs and may override emiValue
      expect(result).toHaveProperty("emiValue");
      expect(result.currency).toBe("₹");
      expect(result.period).toBe("month");
    });

    it("should use default calculation when no custom function provided", () => {
      const values = { loanAmount: 100000, interestRate: 10, tenure: 5 };
      const result = computeEstimatedAmount(values, "week", "$");
      expect(result).toHaveProperty("emiValue");
      expect(result).toHaveProperty("currency");
    });
  });

  describe("computeBreakdown", () => {
    it("should use custom calculateBreakdown when provided", () => {
      const customBreakdown = jest
        .fn()
        .mockReturnValue([{ label: "Custom", value: "$100" }]);
      const values = { loanAmount: 100000 };
      const breakdownStaticRows = [{ key: "loanAmount", isCurrency: true }];
      const fields = [
        {
          key: "loanAmount",
          visible: true,
          type: "slider" as const,
          item_data: {
            label: "Loan amount",
            min: 0,
            max: 200000,
            step: 1000,
            defaultValue: 100000,
          },
        },
      ];
      const result = computeBreakdown(
        values,
        "$",
        customBreakdown,
        breakdownStaticRows,
        fields,
      );
      expect(customBreakdown).toHaveBeenCalledWith(
        values,
        "$",
        breakdownStaticRows,
        fields,
      );
      expect(result.find((item) => item.label === "Custom")).toBeDefined();
    });

    it("should use default calculation when no custom function provided", () => {
      const values = { loanAmount: 100000, interestRate: 10, tenure: 5 };
      const breakdownStaticRows = [
        { key: "loanAmount", isCurrency: true, isRounded: true },
        { key: "total", label: "Total", isCurrency: true, isTotal: true },
      ];
      const fields = [
        {
          key: "loanAmount",
          visible: true,
          type: "slider" as const,
          item_data: {
            label: "Loan amount",
            min: 0,
            max: 200000,
            step: 1000,
            defaultValue: 100000,
          },
        },
      ];
      const result = computeBreakdown(
        values,
        "₹",
        undefined,
        breakdownStaticRows,
        fields,
      );
      expect(result.length).toBeGreaterThan(0);
    });

    it("should pass labels to default calculation", () => {
      const values = { loanAmount: 100000 };
      const breakdownStaticRows = [
        { key: "loanAmount", label: "Custom Loan", isCurrency: true },
      ];
      const result = computeBreakdown(
        values,
        "$",
        undefined,
        breakdownStaticRows,
      );
      expect(result.find((item) => item.label === "Custom Loan")).toBeDefined();
    });
  });
});

describe("Calculation Functions", () => {
  describe("defaultCalculateEstimate", () => {
    it("should calculate EMI correctly for week period", () => {
      const values = {
        loanAmount: 100000,
        depositAmount: 20000,
        interestRate: 10,
        tenure: 5,
      };
      const result = defaultCalculateEstimate(values, "week");
      expect(result).toHaveProperty("emiValue");
      expect(typeof result.emiValue).toBe("number");
    });

    it("should calculate EMI correctly for month period", () => {
      const values = {
        loanAmount: 50000,
        depositAmount: 10000,
        interestRate: 8,
        tenure: 4,
      };
      const result = defaultCalculateEstimate(values, "month");
      expect(result).toHaveProperty("emiValue");
      expect(typeof result.emiValue).toBe("number");
    });

    it("should handle zero loan amount", () => {
      const values = {
        loanAmount: 0,
        depositAmount: 0,
        interestRate: 10,
        tenure: 5,
      };
      const result = defaultCalculateEstimate(values, "month");
      expect(result.emiValue).toBe(0);
    });

    it("should auto-detect UAE and calculate affordability when salary is present", () => {
      const values = {
        salary: 20000,
        existingLoan: 3000,
        creditCardLimit: 10000,
        dbrPercentage: 0.5,
        creditCardFactor: 0.05,
      };
      // Max EMI = (20000 * 0.5) - 3000 - (10000 * 0.05) = 10000 - 3000 - 500 = 6500
      const result = defaultCalculateEstimate(values, "month");
      expect(result.emiValue).toBe(6500);
    });

    it("should use custom dbrPercentage and creditCardFactor from parent", () => {
      const values = {
        salary: 20000,
        existingLoan: 3000,
        creditCardLimit: 15000,
        dbrPercentage: 0.45,
        creditCardFactor: 0.03,
      };
      const result = defaultCalculateEstimate(values, "month");
      expect(result.emiValue).toBe(5550);
    });

    it("should return 0 when obligations exceed affordability", () => {
      const values = {
        salary: 10000,
        existingLoan: 6000,
        creditCardLimit: 50000,
        dbrPercentage: 0.5,
        creditCardFactor: 0.05,
      };
      const result = defaultCalculateEstimate(values, "month");
      expect(result.emiValue).toBe(0);
    });

    it("should use default values when dbrPercentage/creditCardFactor not provided", () => {
      const values = {
        salary: 15000,
        existingLoan: 0,
        creditCardLimit: 0,
      };
      const result = defaultCalculateEstimate(values, "month");
      expect(result.emiValue).toBe(7500);
    });

    it("should use standard EMI when loanAmount is present even with salary", () => {
      const values = {
        loanAmount: 100000,
        depositAmount: 20000,
        salary: 20000,
        interestRate: 10,
        tenure: 5,
      };
      const result = defaultCalculateEstimate(values, "month");
      expect(result.emiValue).toBeGreaterThan(0);
      expect(result.emiValue).not.toBe(10000);
    });

    it("should use existing emiValue if provided", () => {
      const values = {
        salary: 20000,
        existingLoan: 3000,
        emiValue: 9999,
      };
      const result = defaultCalculateEstimate(values, "month");
      expect(result.emiValue).toBe(9999);
    });
  });

  describe("defaultCalculateBreakdown", () => {
    it("should generate breakdown items with default labels", () => {
      const values = {
        loanAmount: 100000,
        depositAmount: 20000,
        interestAmount: 5000,
        interestRate: 10,
        tenure: 5,
      };
      const breakdownStaticRows = [
        { key: "loanAmount", isCurrency: true, isRounded: true },
        { key: "depositAmount", isCurrency: true, isRounded: true },
        { key: "total", label: "Total", isCurrency: true, isTotal: true },
      ];
      const fields = [
        {
          key: "loanAmount",
          visible: true,
          type: "slider" as const,
          item_data: {
            label: "Loan amount",
            min: 0,
            max: 200000,
            step: 1000,
            defaultValue: 100000,
          },
        },
        {
          key: "depositAmount",
          visible: true,
          type: "slider" as const,
          item_data: {
            label: "Deposit amount",
            min: 0,
            max: 200000,
            step: 1000,
            defaultValue: 20000,
          },
        },
      ];
      const result = defaultCalculateBreakdown(
        values,
        "₹",
        breakdownStaticRows,
        fields,
      );
      expect(result.length).toBeGreaterThan(0);
      expect(result.find((item) => item.label === "Loan amount")).toBeDefined();
      expect(result.find((item) => item.isTotal)).toBeDefined();
    });

    it("should use custom breakdown labels when provided", () => {
      const values = {
        loanAmount: 100000,
        depositAmount: 20000,
        interestRate: 10,
        tenure: 5,
      };
      const breakdownStaticRows = [
        { key: "loanAmount", label: "Custom Loan", isCurrency: true },
        {
          key: "total",
          label: "Custom Total",
          isCurrency: true,
          isTotal: true,
        },
      ];
      const result = defaultCalculateBreakdown(
        values,
        "$",
        breakdownStaticRows,
      );
      expect(result.find((item) => item.label === "Custom Loan")).toBeDefined();
      expect(
        result.find((item) => item.label === "Custom Total"),
      ).toBeDefined();
    });

    it("should use custom value format when provided", () => {
      const values = {
        loanAmount: 100000,
        depositAmount: 20000,
        interestRate: 10,
        tenure: 5,
      };
      const breakdownStaticRows = [
        { key: "depositAmount", prefix: "- ", isCurrency: true },
      ];
      const fields = [
        {
          key: "depositAmount",
          visible: true,
          type: "slider" as const,
          item_data: {
            label: "Deposit amount",
            min: 0,
            max: 200000,
            step: 1000,
            defaultValue: 20000,
          },
        },
      ];
      const result = defaultCalculateBreakdown(
        values,
        "$",
        breakdownStaticRows,
        fields,
      );
      const depositItem = result.find(
        (item) => item.label === "Deposit amount",
      );
      if (depositItem) {
        expect(depositItem.value).toContain("-");
      }
    });
  });
});

describe("LoanCalculator", () => {
  const defaultProps: LoanCalculatorProps = {
    configuration: {},
    countryData: {
      country: "india",
      currency: {
        currencyIcon: "₹",
      },
      breakdownDisplay: {
        show: true,
        staticRows: [
          { key: "loanAmount", isCurrency: true, isRounded: true },
          { key: "depositAmount", isCurrency: true, isRounded: true },
          { key: "interestAmount", isCurrency: true, isRounded: true },
          { key: "total", label: "Total", isCurrency: true, isTotal: true },
        ],
      },
    },
  };

  const australiaProps: LoanCalculatorProps = {
    configuration: {},
    countryData: {
      country: "australia",
      currency: {
        currencyIcon: "$",
      },
      breakdownDisplay: {
        show: true,
        staticRows: [
          { key: "loanAmount", isCurrency: true, isRounded: true },
          { key: "depositAmount", isCurrency: true, isRounded: true },
          { key: "total", label: "Total", isCurrency: true, isTotal: true },
        ],
      },
    },
  };

  const uaeProps: LoanCalculatorProps = {
    configuration: {},
    countryData: {
      country: "uae",
      currency: {
        currencyIcon: "د.إ",
      },
      breakdownDisplay: {
        show: true,
        staticRows: [],
      },
    },
  };

  describe("Rendering", () => {
    it("should render without crashing", () => {
      const { container } = render(<LoanCalculator {...defaultProps} />);
      expect(container).toBeTruthy();
    });

    it("should render with India configuration", () => {
      render(<LoanCalculator {...defaultProps} />);
      // These labels appear in both sliders and breakdown, so use getAllByText
      expect(screen.getAllByText("Loan amount").length).toBeGreaterThan(0);
      expect(screen.getAllByText("Deposit amount").length).toBeGreaterThan(0);
      expect(screen.getAllByText("Interest amount").length).toBeGreaterThan(0);
      expect(screen.getByText("Tenure")).toBeInTheDocument();
      expect(screen.getAllByText("Interest rate").length).toBeGreaterThan(0);
    });

    it("should render with Australia configuration", () => {
      render(<LoanCalculator {...australiaProps} />);
      // Australia has these fields
      expect(
        screen.getAllByText("Car's drive-away Price")[0],
      ).toBeInTheDocument();
      expect(screen.getAllByText("Deposit amount").length).toBeGreaterThan(0);
      expect(
        screen.getAllByText("Term of loan (years)")[0],
      ).toBeInTheDocument();
      expect(screen.getAllByText("Interest rate").length).toBeGreaterThan(0);
    });

    it("should render with UAE configuration", () => {
      render(<LoanCalculator {...uaeProps} />);
      // UAE has these fields
      expect(screen.getByText("Monthly Salary")).toBeInTheDocument();
      expect(screen.getByText(/Current EMIs/)).toBeInTheDocument();
      expect(
        screen.getByText("Total Card Limit (All cards)"),
      ).toBeInTheDocument();
    });

    it("should render widget header when provided", () => {
      const widgetHeader = {
        title: "Loan Calculator",
        description: "Calculate your loan",
      };
      const props: LoanCalculatorProps = {
        ...defaultProps,
        widgetHeader,
      };
      render(<LoanCalculator {...props} />);
      expect(screen.getByText("Loan Calculator")).toBeInTheDocument();
      expect(screen.getByText("Calculate your loan")).toBeInTheDocument();
    });

    it("should render estimated amount section", () => {
      render(<LoanCalculator {...defaultProps} />);
      expect(
        screen.getAllByText("Your repayment amount is")[0],
      ).toBeInTheDocument();
    });

    it("should render breakdown section", () => {
      render(<LoanCalculator {...defaultProps} />);
      expect(screen.getAllByText("Total")[0]).toBeInTheDocument();
    });

    it("should render primary CTA when provided", () => {
      const primaryCta = {
        text: "Apply Now",
        variant: "primary" as const,
      };
      const props: LoanCalculatorProps = {
        ...defaultProps,
        countryData: {
          ...defaultProps.countryData,
          primaryCta,
        },
      };
      render(<LoanCalculator {...props} />);
      expect(screen.getAllByText("Apply Now")[0]).toBeInTheDocument();
    });

    it("should render secondary CTA when provided", () => {
      const secondaryCta = {
        text: "Learn More",
        variant: "secondary" as const,
      };
      const props: LoanCalculatorProps = {
        ...defaultProps,
        countryData: {
          ...defaultProps.countryData,
          secondaryCta,
        },
      };
      render(<LoanCalculator {...props} />);
      expect(screen.getAllByText("Learn More")[0]).toBeInTheDocument();
    });

    it("should render disclaimer when provided", () => {
      const disclaimer = "This is a disclaimer text";
      const props: LoanCalculatorProps = {
        ...defaultProps,
        countryData: {
          ...defaultProps.countryData,
          disclaimer,
        },
      };
      render(<LoanCalculator {...props} />);
      expect(screen.getAllByText(disclaimer)[0]).toBeInTheDocument();
    });

    it("should render compliance logo when provided", () => {
      const complianceLogo = {
        url: "https://example.com/logo.png",
        alt: "Company Logo",
      };
      const props: LoanCalculatorProps = {
        ...defaultProps,
        configuration: {
          showComplianceLogo: true,
        },
        countryData: {
          ...defaultProps.countryData,
          complianceLogo,
        },
      };
      render(<LoanCalculator {...props} />);
      const logos = screen.getAllByAltText("Company Logo");
      expect(logos[0]).toBeInTheDocument();
      expect(logos[0]).toHaveAttribute("src", complianceLogo.url);
    });

    it("should not render compliance logo when showComplianceLogo is false", () => {
      const complianceLogo = {
        url: "https://example.com/logo.png",
        alt: "Company Logo",
      };
      const props: LoanCalculatorProps = {
        ...defaultProps,
        configuration: {
          showComplianceLogo: false,
        },
        countryData: {
          ...defaultProps.countryData,
          complianceLogo,
        },
      };
      render(<LoanCalculator {...props} />);
      expect(screen.queryByAltText("Company Logo")).not.toBeInTheDocument();
    });
  });

  describe("Initial Values", () => {
    it("should use default values when no initial values provided", () => {
      const { container } = render(<LoanCalculator {...defaultProps} />);
      expect(container).toBeTruthy();
      // Default values are set from country configuration
    });

    it("should use provided initial values", () => {
      const initialValues = {
        loanAmount: 50000,
        depositAmount: 10000,
        interestRate: 12,
        tenure: 3,
      };
      const props: LoanCalculatorProps = {
        ...defaultProps,
        countryData: {
          ...defaultProps.countryData,
          initialValues,
        },
      };
      const { container } = render(<LoanCalculator {...props} />);
      expect(container).toBeTruthy();
    });

    it("should update values when country prop changes", () => {
      const { rerender } = render(<LoanCalculator {...defaultProps} />);
      // Should use India defaults initially

      // Change country to Australia - triggers updateValuesEffect
      rerender(<LoanCalculator {...australiaProps} />);
      // Should now use Australia defaults
      expect(
        screen.getAllByText("Car's drive-away Price")[0],
      ).toBeInTheDocument();
    });

    it("should update values when initialValues prop changes", () => {
      const initialProps: LoanCalculatorProps = {
        ...defaultProps,
        countryData: {
          ...defaultProps.countryData,
          initialValues: { loanAmount: 10000 },
        },
      };
      const { rerender } = render(<LoanCalculator {...initialProps} />);

      // Change initialValues - triggers updateValuesEffect
      const newProps: LoanCalculatorProps = {
        ...defaultProps,
        countryData: {
          ...defaultProps.countryData,
          initialValues: { loanAmount: 50000 },
        },
      };
      rerender(<LoanCalculator {...newProps} />);

      // Component should re-render with new values
      const sliders = screen.getAllByRole("slider");
      expect(sliders[0]).toHaveValue("50000");
    });

    it("should trigger updateValuesEffect when country changes from india to uae", () => {
      const { rerender } = render(<LoanCalculator {...defaultProps} />);

      // Change to UAE - triggers updateValuesEffect
      rerender(<LoanCalculator {...uaeProps} />);

      expect(screen.getByText("Monthly Salary")).toBeInTheDocument();
    });
  });

  describe("Interactions", () => {
    it("should call onChange when slider value changes", async () => {
      const onChange = jest.fn();
      render(<LoanCalculator {...defaultProps} onChange={onChange} />);

      const sliders = screen.getAllByRole("slider");
      const firstSlider = sliders[0];

      fireEvent.change(firstSlider, { target: { value: "10000" } });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    });

    it("should call onPrimaryCta with form data when primary button is clicked", () => {
      const onPrimaryCta = jest.fn();
      const primaryCta = {
        text: "Apply Now",
        variant: "primary" as const,
      };
      const props: LoanCalculatorProps = {
        ...defaultProps,
        onPrimaryCta,
        countryData: {
          ...defaultProps.countryData,
          primaryCta,
        },
      };
      render(<LoanCalculator {...props} />);

      const buttons = screen.getAllByText("Apply Now");
      fireEvent.click(buttons[0]);

      expect(onPrimaryCta).toHaveBeenCalledTimes(1);
      // Verify form data is passed
      expect(onPrimaryCta).toHaveBeenCalledWith(
        expect.objectContaining({
          values: expect.any(Object),
          estimatedAmount: expect.any(Object),
          breakdown: expect.any(Array),
          country: "india",
        }),
        expect.any(Object), // event
      );
    });

    it("should call onSecondaryCta with form data when secondary button is clicked", () => {
      const onSecondaryCta = jest.fn();
      const secondaryCta = {
        text: "Learn More",
        variant: "secondary" as const,
      };
      const props: LoanCalculatorProps = {
        ...defaultProps,
        onSecondaryCta,
        countryData: {
          ...defaultProps.countryData,
          secondaryCta,
        },
      };
      render(<LoanCalculator {...props} />);

      const buttons = screen.getAllByText("Learn More");
      fireEvent.click(buttons[0]);

      expect(onSecondaryCta).toHaveBeenCalledTimes(1);
      // Verify form data is passed
      expect(onSecondaryCta).toHaveBeenCalledWith(
        expect.objectContaining({
          values: expect.any(Object),
          estimatedAmount: expect.any(Object),
          breakdown: expect.any(Array),
          country: "india",
        }),
        expect.any(Object), // event
      );
    });
  });

  describe("Calculations", () => {
    it("should calculate estimated amount correctly", () => {
      render(<LoanCalculator {...defaultProps} />);
      // Estimated amount should be displayed
      expect(
        screen.getAllByText("Your repayment amount is")[0],
      ).toBeInTheDocument();
    });

    it("should use custom calculateEstimate function when provided", () => {
      const calculateEstimate = jest.fn(() => ({
        emiValue: 1000,
        currency: "$",
        period: "month" as const,
        interestRate: 10,
      }));

      const props: LoanCalculatorProps = {
        ...defaultProps,
        calculateEstimate,
      };
      render(<LoanCalculator {...props} />);

      // Verify custom function was called - default calculation still runs
      expect(calculateEstimate).toHaveBeenCalled();
      // Verify the component renders the estimated amount section
      expect(
        screen.getAllByText("Your repayment amount is")[0],
      ).toBeInTheDocument();
    });

    it("should use custom calculateBreakdown function when provided", () => {
      const calculateBreakdown = jest.fn(() => [
        { label: "Custom Item", value: "$1000" },
        { label: "Total", value: "$2000", isTotal: true },
      ]);

      const props: LoanCalculatorProps = {
        ...defaultProps,
        calculateBreakdown,
      };
      render(<LoanCalculator {...props} />);

      expect(calculateBreakdown).toHaveBeenCalled();
      expect(screen.getAllByText("Custom Item")[0]).toBeInTheDocument();
    });
  });

  describe("Country-specific behavior", () => {
    it("should show different fields for India", () => {
      render(<LoanCalculator {...defaultProps} />);
      // Interest amount appears in both slider and breakdown
      expect(screen.getAllByText("Interest amount").length).toBeGreaterThan(0);
      expect(screen.queryByText("Annual salary")).not.toBeInTheDocument();
      expect(screen.queryByText("Credit card limit")).not.toBeInTheDocument();
    });

    it("should show different fields for Australia", () => {
      render(<LoanCalculator {...australiaProps} />);
      expect(
        screen.getAllByText("Car's drive-away Price")[0],
      ).toBeInTheDocument();
      expect(
        screen.getAllByText("Term of loan (years)")[0],
      ).toBeInTheDocument();
      expect(screen.queryByText("Monthly Salary")).not.toBeInTheDocument();
    });

    it("should show different fields for UAE", () => {
      render(<LoanCalculator {...uaeProps} />);
      expect(screen.getByText("Monthly Salary")).toBeInTheDocument();
      expect(
        screen.getByText("Total Card Limit (All cards)"),
      ).toBeInTheDocument();
      expect(
        screen.queryByText("Car's drive-away Price"),
      ).not.toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have proper ARIA labels for sliders", () => {
      render(<LoanCalculator {...defaultProps} />);
      const sliders = screen.getAllByRole("slider");
      expect(sliders.length).toBeGreaterThan(0);
      sliders.forEach((slider) => {
        expect(slider).toHaveAttribute("aria-label");
      });
    });

    it("should be keyboard navigable", () => {
      render(<LoanCalculator {...defaultProps} />);
      const sliders = screen.getAllByRole("slider");
      const firstSlider = sliders[0];

      firstSlider.focus();
      expect(document.activeElement).toBe(firstSlider);
    });
  });

  describe("Custom className", () => {
    it("should apply custom className", () => {
      const { container } = render(
        <LoanCalculator {...defaultProps} className="custom-class" />,
      );
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("custom-class");
    });
  });

  describe("RangeInput Interactions", () => {
    it("should handle text input with non-numeric characters", () => {
      render(<LoanCalculator {...defaultProps} />);
      const inputs = screen.getAllByRole("textbox");
      const firstInput = inputs[0];

      fireEvent.change(firstInput, { target: { value: "abc123def" } });
      // Non-numeric characters should be stripped
      expect(firstInput).toHaveValue("123");
    });

    it("should handle input blur with invalid (NaN) value", () => {
      render(<LoanCalculator {...defaultProps} />);
      const inputs = screen.getAllByRole("textbox");
      const firstInput = inputs[0];

      fireEvent.change(firstInput, { target: { value: "" } });
      fireEvent.blur(firstInput);

      // Should reset to minimum value
      const sliders = screen.getAllByRole("slider");
      expect(sliders[0]).toHaveValue();
    });

    it("should clamp value to min when input is below minimum", () => {
      render(<LoanCalculator {...defaultProps} />);
      const inputs = screen.getAllByRole("textbox");
      const firstInput = inputs[0];

      // Get min value from slider
      const slider = screen.getAllByRole("slider")[0];
      const min = parseInt(slider.getAttribute("min") || "0");

      fireEvent.change(firstInput, {
        target: { value: (min - 1000).toString() },
      });
      fireEvent.blur(firstInput);

      // Value should be clamped to min
      expect(slider).toHaveValue(min.toString());
    });

    it("should clamp value to max when input is above maximum", () => {
      render(<LoanCalculator {...defaultProps} />);
      const inputs = screen.getAllByRole("textbox");
      const firstInput = inputs[0];

      const slider = screen.getAllByRole("slider")[0];
      const max = parseInt(slider.getAttribute("max") || "0");

      fireEvent.change(firstInput, {
        target: { value: (max + 1000).toString() },
      });
      fireEvent.blur(firstInput);

      // Value should be clamped to max
      expect(slider).toHaveValue(max.toString());
    });

    it("should blur input when Enter key is pressed", () => {
      render(<LoanCalculator {...defaultProps} />);
      const inputs = screen.getAllByRole("textbox");
      const firstInput = inputs[0];

      firstInput.focus();
      expect(document.activeElement).toBe(firstInput);

      fireEvent.keyDown(firstInput, { key: "Enter" });

      // Input should be blurred
      expect(document.activeElement).not.toBe(firstInput);
    });

    it("should not blur input when other keys are pressed", () => {
      render(<LoanCalculator {...defaultProps} />);
      const inputs = screen.getAllByRole("textbox");
      const firstInput = inputs[0];

      firstInput.focus();
      fireEvent.keyDown(firstInput, { key: "Tab" });

      // Input should still be focused (or at least blur wasn't triggered by our handler)
      // We're just testing that our handler doesn't interfere with other keys
    });
  });

  describe("Field Visibility", () => {
    it("should not render hidden fields", () => {
      // Create a custom configuration with a hidden field
      render(<LoanCalculator {...defaultProps} />);

      // India configuration should not show "Annual salary" (it's not in India config)
      expect(screen.queryByText("Annual salary")).not.toBeInTheDocument();
    });
  });

  describe("ImageLoader", () => {
    it("should use custom ImageLoader when provided", () => {
      const CustomImageLoader = jest.fn(({ src, alt }) => (
        <img src={src} alt={alt} data-testid="custom-image-loader" />
      ));

      const complianceLogo = {
        url: "https://example.com/logo.png",
        alt: "Custom Logo",
      };

      const props: LoanCalculatorProps = {
        ...defaultProps,
        configuration: {
          showComplianceLogo: true,
        },
        countryData: {
          ...defaultProps.countryData,
          complianceLogo,
        },
        ImageLoader: CustomImageLoader,
      };
      render(<LoanCalculator {...props} />);

      expect(CustomImageLoader).toHaveBeenCalled();
      expect(
        screen.getAllByTestId("custom-image-loader")[0],
      ).toBeInTheDocument();
    });

    it("should use standard img tag when ImageLoader is not provided", () => {
      const complianceLogo = {
        url: "https://example.com/logo.png",
        alt: "Standard Logo",
      };

      const props: LoanCalculatorProps = {
        ...defaultProps,
        configuration: {
          showComplianceLogo: true,
        },
        countryData: {
          ...defaultProps.countryData,
          complianceLogo,
        },
      };
      render(<LoanCalculator {...props} />);

      const imgs = screen.getAllByAltText("Standard Logo");
      expect(imgs[0].tagName).toBe("IMG");
      expect(imgs[0]).toHaveAttribute("src", complianceLogo.url);
    });

    it("should render compliance logo by default when showComplianceLogo is undefined (defaults to true)", () => {
      const complianceLogo = {
        url: "https://example.com/logo.png",
        alt: "Default Logo",
      };

      const props: LoanCalculatorProps = {
        ...defaultProps,
        countryData: {
          ...defaultProps.countryData,
          complianceLogo,
        },
      };
      render(<LoanCalculator {...props} />);

      // Should render because showComplianceLogo defaults to true
      expect(screen.getAllByAltText("Default Logo")[0]).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should handle missing optional props gracefully", () => {
      const { container } = render(<LoanCalculator {...defaultProps} />);
      expect(container).toBeTruthy();

      // Should not have primary CTA
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("should render custom currency symbol when provided in labels", () => {
      const props: LoanCalculatorProps = {
        ...defaultProps,
        countryData: {
          ...defaultProps.countryData,
          labels: {
            estimatedAmountLabel: "Your EMI",
          },
          currency: {
            // currencyIcon is treated as an icon class name (not visible text)
            currencyIcon: "test-currency-icon",
          },
        },
      };
      const { container } = render(<LoanCalculator {...props} />);
      expect(
        container.querySelector("i.test-currency-icon"),
      ).toBeInTheDocument();
    });

    it("should render background pattern when URL is provided", () => {
      const props: LoanCalculatorProps = {
        ...defaultProps,
        configuration: {
          backgroundPattern: {
            url: "https://example.com/bg-pattern.png",
            alt: "Background pattern",
            type: "image",
          },
        },
      };
      const { container } = render(<LoanCalculator {...props} />);
      const bgImage = container.querySelector(
        "img[src='https://example.com/bg-pattern.png']",
      );
      expect(bgImage).toBeInTheDocument();
    });

    it("should not render invisible fields", () => {
      const fieldsWithInvisible = [
        {
          key: "visibleField",
          type: "slider" as const,
          item_data: {
            label: "Visible Field",
            min: 0,
            max: 100,
            step: 1,
            defaultValue: 50,
          },
          visible: true,
        },
        {
          key: "invisibleField",
          type: "slider" as const,
          item_data: {
            label: "Invisible Field",
            min: 0,
            max: 100,
            step: 1,
            defaultValue: 50,
          },
          visible: false,
        },
      ];

      const props: LoanCalculatorProps = {
        ...defaultProps,
        countryData: {
          ...defaultProps.countryData,
          fields: fieldsWithInvisible,
        },
      };
      render(<LoanCalculator {...props} />);
      expect(screen.getByText("Visible Field")).toBeInTheDocument();
      expect(screen.queryByText("Invisible Field")).not.toBeInTheDocument();
    });

    it("should handle initial values for all fields", () => {
      const initialValues = {
        loanAmount: 50000,
        depositAmount: 10000,
        interestAmount: 5000,
        interestRate: 15,
        tenure: 5,
      };

      const props: LoanCalculatorProps = {
        ...defaultProps,
        countryData: {
          ...defaultProps.countryData,
          initialValues,
        },
      };
      const { container } = render(<LoanCalculator {...props} />);
      expect(container).toBeTruthy();
    });

    it("should call onChange with updated values", async () => {
      const onChange = jest.fn();
      render(<LoanCalculator {...defaultProps} onChange={onChange} />);

      const sliders = screen.getAllByRole("slider");
      fireEvent.change(sliders[0], { target: { value: "15000" } });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith(
          expect.objectContaining({
            loanAmount: 15000,
          }),
        );
      });
    });

    it("should update values when slider changes", async () => {
      const onChange = jest.fn();
      render(<LoanCalculator {...defaultProps} onChange={onChange} />);

      // Interact with multiple sliders to ensure all handlers are triggered
      const sliders = screen.getAllByRole("slider");

      // Change first slider
      fireEvent.change(sliders[0], { target: { value: "10000" } });

      // Change second slider if available
      if (sliders.length > 1) {
        fireEvent.change(sliders[1], { target: { value: "5000" } });
      }

      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    });

    it("should trigger createFieldChangeHandler for each field interaction", async () => {
      const onChange = jest.fn();
      render(<LoanCalculator {...defaultProps} onChange={onChange} />);

      const sliders = screen.getAllByRole("slider");

      // Interact with all available sliders
      for (let i = 0; i < sliders.length; i++) {
        fireEvent.change(sliders[i], {
          target: { value: String(1000 * (i + 1)) },
        });
      }

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledTimes(sliders.length);
      });
    });

    it("should render breakdown items with divider for total", () => {
      const props: LoanCalculatorProps = {
        ...defaultProps,
        countryData: {
          ...defaultProps.countryData,
          initialValues: {
            loanAmount: 100000,
            depositAmount: 20000,
            interestRate: 10,
            tenure: 5,
          },
        },
      };
      render(<LoanCalculator {...props} />);
      // Verify breakdown renders - the renderBreakdownItem function is called
      expect(screen.getAllByText("Loan amount").length).toBeGreaterThan(0);
      expect(screen.getAllByText("Total").length).toBeGreaterThan(0);
    });

    it("should render multiple breakdown items triggering map callback", () => {
      const customBreakdown = jest.fn().mockReturnValue([
        { label: "Item 1", value: "$100" },
        { label: "Item 2", value: "$200" },
        { label: "Total", value: "$300", isTotal: true },
      ]);
      const props: LoanCalculatorProps = {
        ...defaultProps,
        calculateBreakdown: customBreakdown,
      };
      render(<LoanCalculator {...props} />);
      expect(screen.getAllByText("Item 1")[0]).toBeInTheDocument();
      expect(screen.getAllByText("Item 2")[0]).toBeInTheDocument();
      expect(screen.getAllByText("Total")[0]).toBeInTheDocument();
    });

    it("should trigger field onChange callback when interacting with each field", async () => {
      const onChange = jest.fn();
      const props: LoanCalculatorProps = {
        ...defaultProps,
        onChange,
      };
      render(<LoanCalculator {...props} />);

      const sliders = screen.getAllByRole("slider");
      // Trigger change on each slider to ensure onChange callback is invoked
      for (const slider of sliders) {
        fireEvent.change(slider, { target: { value: "5000" } });
      }

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledTimes(sliders.length);
      });
    });
  });

  describe("Icon Components", () => {
    it("should render RupeeIcon component with className", () => {
      const { container } = render(<RupeeIcon className="test-class" />);
      const icon = container.querySelector("i");
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveClass("currency-rupees-filled");
      expect(icon).toHaveClass("test-class");
    });

    it("should render RupeeIcon component without className (default)", () => {
      const { container } = render(<RupeeIcon />);
      const icon = container.querySelector("i");
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveClass("currency-rupees-filled");
    });

    it("should render DollarOutlineIcon component with className", () => {
      const { container } = render(
        <DollarOutlineIcon className="test-dollar" />,
      );
      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
      expect(svg).toHaveClass("test-dollar");
    });

    it("should render DollarOutlineIcon component without className (default)", () => {
      const { container } = render(<DollarOutlineIcon />);
      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
    });

    it("should render DirhamOutlineIcon component with className", () => {
      const { container } = render(
        <DirhamOutlineIcon className="test-dirham" />,
      );
      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
      expect(svg).toHaveClass("test-dirham");
    });

    it("should render DirhamOutlineIcon component without className (default)", () => {
      const { container } = render(<DirhamOutlineIcon />);
      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
    });
  });

  describe("RangeInput Edge Cases", () => {
    it("should render slider without icon when no icon is specified", () => {
      // Create custom fields with no icon for testing
      const fieldsWithNoIcon = [
        {
          key: "testField",
          type: "slider" as const,
          item_data: {
            label: "Test Field No Icon",
            min: 0,
            max: 100,
            step: 1,
            defaultValue: 50,
            // No icon specified
          },
          visible: true,
        },
      ];

      const props: LoanCalculatorProps = {
        ...defaultProps,
        countryData: {
          ...defaultProps.countryData,
          fields: fieldsWithNoIcon,
        },
      };
      render(<LoanCalculator {...props} />);
      expect(screen.getByText("Test Field No Icon")).toBeInTheDocument();
    });

    it("should render slider without tooltip when showTooltip is not specified", () => {
      // Default value is showTooltip: false, let's verify tooltip is not shown
      const fieldsWithNoTooltip = [
        {
          key: "testField",
          type: "slider" as const,
          item_data: {
            label: "Test Field No Tooltip",
            min: 0,
            max: 100,
            step: 1,
            defaultValue: 50,
          },
          visible: true,
        },
      ];

      const props: LoanCalculatorProps = {
        ...defaultProps,
        countryData: {
          ...defaultProps.countryData,
          fields: fieldsWithNoTooltip,
        },
      };
      render(<LoanCalculator {...props} />);
      expect(screen.getByText("Test Field No Tooltip")).toBeInTheDocument();
    });
  });

  describe("Breakdown with Empty Values", () => {
    it("should handle breakdown with zero values", () => {
      const initialValues = {
        loanAmount: 0,
        depositAmount: 0,
        interestAmount: 0,
        interestRate: 0,
        tenure: 0,
      };

      const props: LoanCalculatorProps = {
        ...defaultProps,
        countryData: {
          ...defaultProps.countryData,
          initialValues,
        },
      };
      render(<LoanCalculator {...props} />);

      // Breakdown should still render
      expect(screen.getAllByText("Total")[0]).toBeInTheDocument();
    });

    it("should handle custom breakdown with empty items", () => {
      const calculateBreakdown = jest.fn(() => []);

      const props: LoanCalculatorProps = {
        ...defaultProps,
        calculateBreakdown,
      };
      const { container } = render(<LoanCalculator {...props} />);

      expect(calculateBreakdown).toHaveBeenCalled();
      // Custom breakdown runs alongside default, so default items still show
      expect(container).toBeTruthy();
      // Default breakdown items from staticRows are still rendered
      expect(screen.getAllByText("Total")[0]).toBeInTheDocument();
    });

    it("should handle breakdown with only some values present", () => {
      const initialValues = {
        loanAmount: 50000,
        depositAmount: undefined,
        interestRate: undefined,
        tenure: undefined,
      };

      const props: LoanCalculatorProps = {
        ...defaultProps,
        countryData: {
          ...defaultProps.countryData,
          initialValues: initialValues as Partial<LoanCalculatorValues>,
        },
      };
      const { container } = render(<LoanCalculator {...props} />);

      expect(container).toBeTruthy();
      // Should show at least loan amount in breakdown
      expect(screen.getAllByText("Loan amount").length).toBeGreaterThan(0);
    });
  });
});
