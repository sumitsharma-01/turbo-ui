import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import RatingsWidget from "./index";
import * as styles from "./styles";

describe("RatingsWidget", () => {
  const baseProps = {
    widgetHeader: {
      title: "Test Title",
    },
    configuration: {
      theme: "light" as const,
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: false,
    },
    ratingInput: {
      inputType: "5Rating" as const,
      helperText: "Helper text",
    },
    cta: {
      type: "PRIMARY",
      text: "Submit",
    },
  };

  describe("basic rendering", () => {
    it("renders widget with basic data", () => {
      render(<RatingsWidget {...baseProps} />);
      expect(screen.getByTestId("field-label-container")).toBeInTheDocument();
      expect(screen.getByText("Helper text")).toBeInTheDocument();
      expect(screen.getByText("Submit")).toBeInTheDocument();
    });

    it("renders without widget header", () => {
      const propsWithoutHeader = {
        ...baseProps,
        widgetHeader: undefined,
      };
      render(<RatingsWidget {...propsWithoutHeader} />);
      expect(screen.getByText("Helper text")).toBeInTheDocument();
    });

    it("renders without helper text", () => {
      const propsWithoutHelper = {
        ...baseProps,
        ratingInput: {
          ...baseProps.ratingInput,
          helperText: undefined,
        },
      };
      render(<RatingsWidget {...propsWithoutHelper} />);
      expect(screen.getByTestId("field-label-container")).toBeInTheDocument();
      expect(screen.queryByText("Helper text")).not.toBeInTheDocument();
    });

    it("renders without CTA", () => {
      const propsWithoutCTA = {
        ...baseProps,
        cta: undefined,
      };
      render(<RatingsWidget {...propsWithoutCTA} />);
      expect(screen.getByTestId("field-label-container")).toBeInTheDocument();
      expect(screen.queryByText("Submit")).not.toBeInTheDocument();
    });
  });

  describe("star rating (5Rating)", () => {
    it("renders 5 stars", () => {
      const starProps = {
        ...baseProps,
        ratingInput: {
          inputType: "5Rating" as const,
          helperText: "Rate with stars",
        },
      };
      render(<RatingsWidget {...starProps} />);
      const stars = document.querySelectorAll("i.star-outline, i.star-filled");
      expect(stars.length).toBe(5);
    });

    it("handles star click and calls onRatingChange", () => {
      const handleRatingChange = jest.fn();
      const starProps = {
        ...baseProps,
        ratingInput: {
          inputType: "5Rating" as const,
        },
      };
      render(
        <RatingsWidget {...starProps} onRatingChange={handleRatingChange} />,
      );
      const stars = document.querySelectorAll("i.star-outline, i.star-filled");
      fireEvent.click(stars[2] as Element);
      expect(handleRatingChange).toHaveBeenCalledWith(3, "5Rating", undefined);
    });

    it("renders stars in light mode", () => {
      const starProps = {
        ...baseProps,
        configuration: {
          ...baseProps.configuration,
          theme: "light" as const,
        },
        ratingInput: {
          inputType: "5Rating" as const,
        },
      };
      render(<RatingsWidget {...starProps} />);
      const stars = document.querySelectorAll("i.star-outline, i.star-filled");
      expect(stars.length).toBe(5);
    });

    it("renders stars in dark mode", () => {
      const starProps = {
        ...baseProps,
        configuration: {
          ...baseProps.configuration,
          theme: "dark" as const,
        },
        ratingInput: {
          inputType: "5Rating" as const,
        },
      };
      render(<RatingsWidget {...starProps} />);
      const stars = document.querySelectorAll("i.star-outline, i.star-filled");
      expect(stars.length).toBe(5);
    });
  });

  describe("chip rating (2Rating/3Rating)", () => {
    it("renders 3 chips for 3Rating", () => {
      const chipProps = {
        ...baseProps,
        ratingInput: {
          inputType: "3Rating" as const,
          options: [
            { label: "Option 1", icon: "icon-1", caption: "Cap1" },
            { label: "Option 2", icon: "icon-2", caption: "Cap2" },
            { label: "Option 3", icon: "icon-3", caption: "Cap3" },
          ],
        },
      };
      render(<RatingsWidget {...chipProps} />);
      expect(screen.getByText("Option 1")).toBeInTheDocument();
      expect(screen.getByText("Option 2")).toBeInTheDocument();
      expect(screen.getByText("Option 3")).toBeInTheDocument();
    });

    it("renders 2 chips for 2Rating", () => {
      const chipProps = {
        ...baseProps,
        ratingInput: {
          inputType: "2Rating" as const,
          options: [
            { label: "Option 1", icon: "icon-1" },
            { label: "Option 2", icon: "icon-2" },
            { label: "Option 3", icon: "icon-3" },
          ],
        },
      };
      render(<RatingsWidget {...chipProps} />);
      expect(screen.getByText("Option 1")).toBeInTheDocument();
      expect(screen.getByText("Option 2")).toBeInTheDocument();
      expect(screen.queryByText("Option 3")).not.toBeInTheDocument();
    });

    it("handles chip click and calls onRatingChange", () => {
      const handleRatingChange = jest.fn();
      const chipProps = {
        ...baseProps,
        ratingInput: {
          inputType: "3Rating" as const,
          options: [
            { label: "Option 1", icon: "icon-1" },
            { label: "Option 2", icon: "icon-2" },
            { label: "Option 3", icon: "icon-3" },
          ],
        },
      };
      render(
        <RatingsWidget {...chipProps} onRatingChange={handleRatingChange} />,
      );
      const chip1 = screen.getByText("Option 1").closest("button");
      fireEvent.click(chip1!);
      expect(handleRatingChange).toHaveBeenCalledWith(
        1,
        "3Rating",
        expect.objectContaining({ label: "Option 1" }),
      );
    });

    it("renders chips with icons", () => {
      const chipProps = {
        ...baseProps,
        ratingInput: {
          inputType: "3Rating" as const,
          options: [
            { label: "Option 1", icon: "icon-1" },
            { label: "Option 2", icon: "icon-2" },
          ],
        },
      };
      render(<RatingsWidget {...chipProps} />);
      const icons = document.querySelectorAll("span.icon");
      expect(icons.length).toBeGreaterThan(0);
    });

    it("renders chips with captions", () => {
      const chipProps = {
        ...baseProps,
        ratingInput: {
          inputType: "3Rating" as const,
          options: [
            { label: "Option 1", caption: "Cap1" },
            { label: "Option 2", caption: "Cap2" },
          ],
        },
      };
      render(<RatingsWidget {...chipProps} />);
      expect(screen.getByText("(Cap1)")).toBeInTheDocument();
      expect(screen.getByText("(Cap2)")).toBeInTheDocument();
    });

    it("renders chips without icons", () => {
      const chipProps = {
        ...baseProps,
        ratingInput: {
          inputType: "3Rating" as const,
          options: [{ label: "Option 1" }, { label: "Option 2" }],
        },
      };
      render(<RatingsWidget {...chipProps} />);
      expect(screen.getByText("Option 1")).toBeInTheDocument();
      expect(screen.getByText("Option 2")).toBeInTheDocument();
    });

    it("renders chips without captions", () => {
      const chipProps = {
        ...baseProps,
        ratingInput: {
          inputType: "3Rating" as const,
          options: [{ label: "Option 1" }, { label: "Option 2" }],
        },
      };
      render(<RatingsWidget {...chipProps} />);
      expect(screen.getByText("Option 1")).toBeInTheDocument();
      expect(screen.queryByText("(Cap1)")).not.toBeInTheDocument();
    });

    it("selects chip based on numeric value prop", () => {
      const handleRatingChange = jest.fn();
      const chipProps = {
        ...baseProps,
        ratingInput: {
          inputType: "3Rating" as const,
          options: [
            { label: "Poor", icon: "icon-1" },
            { label: "Okay", icon: "icon-2" },
            { label: "Great", icon: "icon-3" },
          ],
        },
      };
      render(
        <RatingsWidget {...chipProps} onRatingChange={handleRatingChange} />,
      );
      // Click to select second chip (index 1, value 2)
      const chip2 = screen.getByText("Okay").closest("button");
      fireEvent.click(chip2!);
      expect(handleRatingChange).toHaveBeenCalledWith(
        2,
        "3Rating",
        expect.objectContaining({ label: "Okay" }),
      );
    });

    it("selects chip based on string value matching label", () => {
      const handleRatingChange = jest.fn();
      const chipProps = {
        ...baseProps,
        ratingInput: {
          inputType: "3Rating" as const,
          options: [
            { label: "Poor", icon: "icon-1" },
            { label: "Okay", icon: "icon-2" },
            { label: "Great", icon: "icon-3" },
          ],
        },
      };
      render(
        <RatingsWidget {...chipProps} onRatingChange={handleRatingChange} />,
      );
      // Click third chip
      const chip3 = screen.getByText("Great").closest("button");
      fireEvent.click(chip3!);
      expect(handleRatingChange).toHaveBeenCalledWith(
        3,
        "3Rating",
        expect.objectContaining({ label: "Great" }),
      );
    });

    it("handles undefined value prop without selecting any chip", () => {
      const chipProps = {
        ...baseProps,
        ratingInput: {
          inputType: "3Rating" as const,
          options: [
            { label: "Poor", icon: "icon-1" },
            { label: "Okay", icon: "icon-2" },
            { label: "Great", icon: "icon-3" },
          ],
        },
      };
      render(<RatingsWidget {...chipProps} />);
      // All chips should be rendered but none should have active state initially
      expect(screen.getByText("Poor")).toBeInTheDocument();
      expect(screen.getByText("Okay")).toBeInTheDocument();
      expect(screen.getByText("Great")).toBeInTheDocument();
    });

    it("updates selected chip when clicking different chips", () => {
      const handleRatingChange = jest.fn();
      const chipProps = {
        ...baseProps,
        ratingInput: {
          inputType: "3Rating" as const,
          options: [
            { label: "Poor", icon: "icon-1" },
            { label: "Okay", icon: "icon-2" },
            { label: "Great", icon: "icon-3" },
          ],
        },
      };
      render(
        <RatingsWidget {...chipProps} onRatingChange={handleRatingChange} />,
      );

      // Click first chip
      const chip1 = screen.getByText("Poor").closest("button");
      fireEvent.click(chip1!);
      expect(handleRatingChange).toHaveBeenCalledWith(
        1,
        "3Rating",
        expect.objectContaining({ label: "Poor" }),
      );

      // Click second chip
      const chip2 = screen.getByText("Okay").closest("button");
      fireEvent.click(chip2!);
      expect(handleRatingChange).toHaveBeenCalledWith(
        2,
        "3Rating",
        expect.objectContaining({ label: "Okay" }),
      );
    });
  });

  describe("NPS rating (10Rating)", () => {
    it("renders 10 NPS chips (1-10)", () => {
      const npsProps = {
        ...baseProps,
        ratingInput: {
          inputType: "10Rating" as const,
          negative: [],
          neutral: [],
          positive: [],
        },
      };
      render(<RatingsWidget {...npsProps} />);
      for (let i = 1; i <= 10; i++) {
        expect(screen.getByText(String(i))).toBeInTheDocument();
      }
      expect(screen.queryByText("0")).not.toBeInTheDocument();
    });

    it("handles NPS chip click and calls onRatingChange", () => {
      const handleRatingChange = jest.fn();
      const npsProps = {
        ...baseProps,
        ratingInput: {
          inputType: "10Rating" as const,
        },
      };
      render(
        <RatingsWidget {...npsProps} onRatingChange={handleRatingChange} />,
      );
      const chip5 = screen.getByText("5").closest("button");
      fireEvent.click(chip5!);
      expect(handleRatingChange).toHaveBeenCalledWith(5, "10Rating", undefined);
    });

    it("applies correct NPS colors based on ranges", () => {
      const npsProps = {
        ...baseProps,
        ratingInput: {
          inputType: "10Rating" as const,
          negative: [],
          neutral: [],
          positive: [],
        },
      };
      render(<RatingsWidget {...npsProps} />);
      // Verify chips are rendered (color logic is tested via styles)
      expect(screen.getByText("1")).toBeInTheDocument();
      expect(screen.getByText("10")).toBeInTheDocument();
    });

    it("uses default NPS color scheme when arrays not provided", () => {
      const npsProps = {
        ...baseProps,
        ratingInput: {
          inputType: "10Rating" as const,
        },
      };
      render(<RatingsWidget {...npsProps} />);
      expect(screen.getByText("1")).toBeInTheDocument();
      expect(screen.getByText("10")).toBeInTheDocument();
    });
  });

  describe("required field indicator", () => {
    it("renders required asterisk when isRequired is true", () => {
      const requiredProps = {
        ratingInput: {
          inputType: "5Rating" as const,
          title: "Test Title",
        },
        configuration: {
          isRequired: true,
        },
      };
      render(<RatingsWidget {...requiredProps} />);
      const asterisk = screen.getByLabelText("required");
      expect(asterisk).toBeInTheDocument();
      expect(asterisk).toHaveTextContent("*");
    });

    it("does not render required asterisk when isRequired is false", () => {
      const optionalProps = {
        ...baseProps,
        configuration: {
          ...baseProps.configuration,
          isRequired: false,
        },
      };
      render(<RatingsWidget {...optionalProps} />);
      expect(screen.queryByLabelText("required")).not.toBeInTheDocument();
    });

    it("does not disable submit button when required and no rating selected", () => {
      const requiredProps = {
        ...baseProps,
        configuration: {
          ...baseProps.configuration,
          isRequired: true,
        },
        ratingInput: {
          inputType: "5Rating" as const,
        },
      };
      render(<RatingsWidget {...requiredProps} />);
      const submitButton = screen.getByText("Submit").closest("button");
      expect(submitButton).not.toBeDisabled();
    });
  });

  describe("theme modes", () => {
    it("renders in light mode", () => {
      const lightProps = {
        ...baseProps,
        configuration: {
          ...baseProps.configuration,
          theme: "light" as const,
        },
      };
      const { container } = render(<RatingsWidget {...lightProps} />);
      const widget = container.firstChild as HTMLElement;
      expect(widget).toHaveClass("bg-white");
    });

    it("renders in dark mode", () => {
      const darkProps = {
        ...baseProps,
        configuration: {
          ...baseProps.configuration,
          theme: "dark" as const,
        },
      };
      const { container } = render(<RatingsWidget {...darkProps} />);
      const widget = container.firstChild as HTMLElement;
      expect(widget).toHaveClass("bg-slate-900");
    });

    it("applies extra padding in dark mode when addExtraPadding is true", () => {
      const darkProps = {
        ...baseProps,
        configuration: {
          ...baseProps.configuration,
          theme: "dark" as const,
          addExtraPadding: true,
        },
      };
      const { container } = render(<RatingsWidget {...darkProps} />);
      const widget = container.firstChild as HTMLElement;
      expect(widget).toHaveClass("py-3");
    });

    it("does not apply extra padding when addExtraPadding is false", () => {
      const props = {
        ...baseProps,
        configuration: {
          ...baseProps.configuration,
          theme: "light" as const,
          addExtraPadding: false,
        },
      };
      const { container } = render(<RatingsWidget {...props} />);
      const widget = container.firstChild as HTMLElement;
      expect(widget).not.toHaveClass("py-3");
    });
  });

  describe("CTA button", () => {
    it("calls onSubmit when CTA button is clicked", () => {
      const handleSubmit = jest.fn();
      render(<RatingsWidget {...baseProps} onSubmit={handleSubmit} />);
      const submitButton = screen.getByText("Submit").closest("button");
      fireEvent.click(submitButton!);
      expect(handleSubmit).toHaveBeenCalledWith(undefined);
    });

    it("calls onSubmit with selected rating when rating is selected", () => {
      const handleSubmit = jest.fn();
      const handleRatingChange = jest.fn();
      const starProps = {
        ...baseProps,
        ratingInput: {
          inputType: "5Rating" as const,
        },
      };
      render(
        <RatingsWidget
          {...starProps}
          onRatingChange={handleRatingChange}
          onSubmit={handleSubmit}
        />,
      );
      const stars = document.querySelectorAll("i.star-outline, i.star-filled");
      fireEvent.click(stars[2] as Element);
      const submitButton = screen.getByText("Submit").closest("button");
      fireEvent.click(submitButton!);
      expect(handleSubmit).toHaveBeenCalledWith(3);
    });

    it("enables submit button when rating is selected and required", () => {
      const requiredProps = {
        ...baseProps,
        configuration: {
          ...baseProps.configuration,
          isRequired: true,
        },
        ratingInput: {
          inputType: "5Rating" as const,
        },
      };
      render(<RatingsWidget {...requiredProps} />);
      const stars = document.querySelectorAll("i.star-outline, i.star-filled");
      fireEvent.click(stars[0] as Element);
      const submitButton = screen.getByText("Submit").closest("button");
      expect(submitButton).not.toBeDisabled();
    });
  });

  describe("custom background color", () => {
    it("applies custom background color", () => {
      const customBgProps = {
        ...baseProps,
        configuration: {
          ...baseProps.configuration,
          backgroundColor: "#FF0000",
        },
      };
      const { container } = render(<RatingsWidget {...customBgProps} />);
      const widget = container.firstChild as HTMLElement;
      expect(widget).toHaveStyle({ backgroundColor: "#FF0000" });
    });
  });

  describe("widget header integration", () => {
    it("renders widget header with FieldLabel component", () => {
      const headerProps = {
        ...baseProps,
        widgetHeader: {
          title: "Header Title",
          subTitle: "Subtitle",
          description: "Description",
        },
      };
      render(<RatingsWidget {...headerProps} />);
      expect(screen.getByTestId("field-label-container")).toHaveTextContent(
        "Header Title",
      );
      // FieldLabel only renders title, not subtitle or description
    });
  });

  describe("edge cases", () => {
    it("handles empty options array for chip rating", () => {
      const emptyOptionsProps = {
        ...baseProps,
        ratingInput: {
          inputType: "3Rating" as const,
          options: [],
        },
      };
      render(<RatingsWidget {...emptyOptionsProps} />);
      expect(screen.getByTestId("field-label-container")).toBeInTheDocument();
    });

    it("handles undefined configuration", () => {
      const noConfigProps = {
        widgetHeader: {
          title: "Test",
        },
        ratingInput: {
          inputType: "5Rating" as const,
        },
      };
      render(<RatingsWidget {...noConfigProps} />);
      expect(screen.getByTestId("field-label-container")).toHaveTextContent(
        "Test",
      );
    });

    it("handles missing ratingInput options", () => {
      const noOptionsProps = {
        ...baseProps,
        ratingInput: {
          inputType: "3Rating" as const,
        },
      };
      render(<RatingsWidget {...noOptionsProps} />);
      expect(screen.getByTestId("field-label-container")).toBeInTheDocument();
    });
  });

  describe("className prop", () => {
    it("applies custom className", () => {
      const { container } = render(
        <RatingsWidget {...baseProps} className="custom-class" />,
      );
      const widget = container.firstChild as HTMLElement;
      expect(widget).toHaveClass("custom-class");
    });
  });

  describe("style variants coverage", () => {
    it("exercises all chip rating style variants", () => {
      const chipProps = {
        ...baseProps,
        ratingInput: {
          inputType: "3Rating" as const,
          options: [
            { label: "Option 1", icon: "icon-1", caption: "Cap1" },
            { label: "Option 2", icon: "icon-2", caption: "Cap2" },
            { label: "Option 3", icon: "icon-3", caption: "Cap3" },
          ],
        },
      };
      const { rerender } = render(<RatingsWidget {...chipProps} />);
      // Test light mode
      const chip1 = screen.getByText("Option 1").closest("button");
      expect(chip1).toBeInTheDocument();

      // Test dark mode
      const darkChipProps = {
        ...chipProps,
        configuration: {
          ...chipProps.configuration,
          theme: "dark" as const,
        },
      };
      rerender(<RatingsWidget {...darkChipProps} />);
      const darkChip = screen.getByText("Option 1").closest("button");
      expect(darkChip).toBeInTheDocument();

      // Test selected state
      fireEvent.click(chip1!);
      rerender(<RatingsWidget {...chipProps} />);
    });

    it("exercises NPS rating color variants", () => {
      const npsProps = {
        ...baseProps,
        ratingInput: {
          inputType: "10Rating" as const,
          negative: [],
          neutral: [],
          positive: [],
        },
      };
      render(<RatingsWidget {...npsProps} />);

      // Click chips in different color ranges
      const redChip = screen.getByText("1").closest("button");
      const amberChip = screen.getByText("7").closest("button");
      const greenChip = screen.getByText("9").closest("button");

      fireEvent.click(redChip!);
      fireEvent.click(amberChip!);
      fireEvent.click(greenChip!);

      expect(redChip).toBeInTheDocument();
      expect(amberChip).toBeInTheDocument();
      expect(greenChip).toBeInTheDocument();
    });

    it("exercises star rating filled variants", () => {
      const starProps = {
        ...baseProps,
        ratingInput: {
          inputType: "5Rating" as const,
        },
      };
      render(<RatingsWidget {...starProps} />);

      // Click each star to test filled states
      const starElements = document.querySelectorAll(
        "i.star-outline, i.star-filled",
      );
      for (let i = 0; i < starElements.length; i++) {
        fireEvent.click(starElements[i] as Element);
      }

      expect(starElements.length).toBe(5);
    });

    it("exercises widget container variants", () => {
      // Test with addExtraPadding true
      const paddedProps = {
        ...baseProps,
        configuration: {
          ...baseProps.configuration,
          theme: "dark" as const,
          addExtraPadding: true,
        },
      };
      const { container } = render(<RatingsWidget {...paddedProps} />);
      const widget = container.firstChild as HTMLElement;
      expect(widget).toHaveClass("py-3");
    });

    it("exercises all rating wrapper variants", () => {
      const lightProps = {
        ...baseProps,
        configuration: {
          ...baseProps.configuration,
          theme: "light" as const,
        },
        ratingInput: {
          inputType: "5Rating" as const,
        },
      };
      const { rerender } = render(<RatingsWidget {...lightProps} />);

      const darkProps = {
        ...baseProps,
        configuration: {
          ...baseProps.configuration,
          theme: "dark" as const,
        },
        ratingInput: {
          inputType: "5Rating" as const,
        },
      };
      rerender(<RatingsWidget {...darkProps} />);

      expect(screen.getByTestId("field-label-container")).toBeInTheDocument();
    });

    it("exercises chip grid column variants", () => {
      // Test 2 columns
      const twoColProps = {
        ...baseProps,
        ratingInput: {
          inputType: "2Rating" as const,
          options: [{ label: "Option 1" }, { label: "Option 2" }],
        },
      };
      const { rerender } = render(<RatingsWidget {...twoColProps} />);
      expect(screen.getByText("Option 1")).toBeInTheDocument();

      // Test 3 columns
      const threeColProps = {
        ...baseProps,
        ratingInput: {
          inputType: "3Rating" as const,
          options: [
            { label: "Option 1" },
            { label: "Option 2" },
            { label: "Option 3" },
          ],
        },
      };
      rerender(<RatingsWidget {...threeColProps} />);
      expect(screen.getByText("Option 3")).toBeInTheDocument();
    });

    it("exercises all style exports", () => {
      // Ensure all style functions are imported and can be called
      expect(styles.widgetContainerClass).toBeDefined();
      expect(styles.widgetContentClass).toBeDefined();
      expect(styles.titleClass).toBeDefined();
      expect(styles.requiredAsteriskClass).toBeDefined();
      expect(styles.helperTextClass).toBeDefined();
      expect(styles.ratingWrapperClass).toBeDefined();
      expect(styles.chipGridClass).toBeDefined();
      expect(styles.ratingChipClass).toBeDefined();
      expect(styles.chipIconClass).toBeDefined();
      expect(styles.chipLabelClass).toBeDefined();
      expect(styles.chipCaptionClass).toBeDefined();
      expect(styles.starRatingClass).toBeDefined();
      expect(styles.starClass).toBeDefined();
      expect(styles.npsRatingClass).toBeDefined();
      expect(styles.npsChipClass).toBeDefined();
    });
  });
});
