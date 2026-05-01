import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import RechargeCard from "./index";

const mockRechargeInfo = {
  title: "Bank name",
  logo: "https://placehold.co/36x36",
  subtitle: "AB 12 CC 3456",
  description: "Car Name",
};

const mockBalanceInfo = {
  label: "Current balance",
  balance: 500,
  trailingIcon: "arrow-rotate-left-right-outline",
};

const mockAmountInputField = {
  label: "Label",
  placeholder: "0",
  min: 100,
  max: 10000,
};

const mockPreSetAmountChips = [
  { amount: 500 },
  { amount: 1000 },
  { amount: 1500 },
  { amount: 2000 },
];

const mockErrorState = {
  title: "Error",
  description: "Something went wrong. Please try again.",
  media: {
    url: "https://placehold.co/232x148",
    alt: "Error illustration",
  },
  configuration: {
    aspectRatio: "232/148",
    objectProperty: "cover" as const,
  },
};

const defaultProps = {
  rechargeInfo: mockRechargeInfo,
  balanceInfo: mockBalanceInfo,
  amountInputField: mockAmountInputField,
  preSetAmountChips: mockPreSetAmountChips,
};

describe("RechargeCard", () => {
  describe("Input Case - Recharge Flow", () => {
    it("renders header with title and supporting text", () => {
      render(<RechargeCard {...defaultProps} />);
      expect(screen.getByText("Bank name")).toBeInTheDocument();
      expect(screen.getByText("AB 12 CC 3456 | Car Name")).toBeInTheDocument();
    });

    it("renders current balance section", () => {
      render(<RechargeCard {...defaultProps} />);
      expect(screen.getByText("Current balance")).toBeInTheDocument();
    });

    it("shows balance in red when isLowBalance is true", () => {
      const lowBalanceProps = {
        ...defaultProps,
        balanceInfo: { ...mockBalanceInfo, balance: 30, isLowBalance: true },
      };
      render(<RechargeCard {...lowBalanceProps} />);
      const balanceText = screen.getByText("₹30");
      expect(balanceText).toHaveClass(
        "text-lego-color-text-feedback-error-rest",
      );
    });

    it("renders amount input field with label", () => {
      render(<RechargeCard {...defaultProps} />);
      expect(screen.getByText("Label")).toBeInTheDocument();
    });

    it("renders preset amount chips", () => {
      render(<RechargeCard {...defaultProps} />);
      expect(screen.getByText("₹1,000")).toBeInTheDocument();
      expect(screen.getByText("₹1,500")).toBeInTheDocument();
      expect(screen.getByText("₹2,000")).toBeInTheDocument();
    });

    it("calls onAmountChange when chip is clicked", () => {
      const handleAmountChange = jest.fn();
      render(
        <RechargeCard {...defaultProps} onAmountChange={handleAmountChange} />,
      );
      fireEvent.click(screen.getByText("₹1,000"));
      expect(handleAmountChange).toHaveBeenCalledWith(1000);
    });

    it("calls onAmountChange when input value changes", () => {
      const handleAmountChange = jest.fn();
      render(
        <RechargeCard {...defaultProps} onAmountChange={handleAmountChange} />,
      );
      const input = screen.getByPlaceholderText("0");
      fireEvent.change(input, { target: { value: "750" } });
      expect(handleAmountChange).toHaveBeenCalledWith(750);
    });

    it("calls onRefreshBalance when refresh icon is clicked", () => {
      const handleRefreshBalance = jest.fn();
      render(
        <RechargeCard
          {...defaultProps}
          onRefreshBalance={handleRefreshBalance}
        />,
      );
      const iconButton = screen.getByLabelText("Refresh balance");
      fireEvent.click(iconButton);
      expect(handleRefreshBalance).toHaveBeenCalled();
    });

    it("shows min validation error when amount is below minimum", () => {
      const handleValidationError = jest.fn();
      const propsWithMinError = {
        ...defaultProps,
        amountInputField: {
          ...mockAmountInputField,
          minErrorMessage: "Amount must be at least ₹100",
        },
        onValidationError: handleValidationError,
      };
      render(<RechargeCard {...propsWithMinError} />);
      const input = screen.getByPlaceholderText("0");
      fireEvent.change(input, { target: { value: "50" } });
      expect(handleValidationError).toHaveBeenCalledWith(true);
    });

    it("shows max validation error when amount exceeds maximum", () => {
      const handleValidationError = jest.fn();
      const propsWithMaxError = {
        ...defaultProps,
        amountInputField: {
          ...mockAmountInputField,
          maxErrorMessage: "Amount cannot exceed ₹10,000",
        },
        onValidationError: handleValidationError,
      };
      render(<RechargeCard {...propsWithMaxError} />);
      const input = screen.getByPlaceholderText("0");
      fireEvent.change(input, { target: { value: "15000" } });
      expect(handleValidationError).toHaveBeenCalledWith(true);
    });

    it("handles empty input by setting amount to 0", () => {
      const handleAmountChange = jest.fn();
      const handleValidationError = jest.fn();
      const propsWithErrorMessage = {
        ...defaultProps,
        amountInputField: {
          ...mockAmountInputField,
          defaultValue: 500,
          errorMessage: "Please enter a valid amount",
        },
        onAmountChange: handleAmountChange,
        onValidationError: handleValidationError,
      };
      render(<RechargeCard {...propsWithErrorMessage} />);
      const input = screen.getByRole("spinbutton");
      // Empty string results in NaN when parsed with parseInt
      fireEvent.change(input, { target: { value: "" } });
      expect(handleAmountChange).toHaveBeenCalledWith(0);
      expect(handleValidationError).toHaveBeenCalledWith(true);
    });

    it("ignores input when value length exceeds 9 characters", () => {
      const handleAmountChange = jest.fn();
      render(
        <RechargeCard {...defaultProps} onAmountChange={handleAmountChange} />,
      );
      const input = screen.getByPlaceholderText("0");
      // First set a valid value
      fireEvent.change(input, { target: { value: "100" } });
      expect(handleAmountChange).toHaveBeenCalledWith(100);
      handleAmountChange.mockClear();
      // Try to enter a value with more than 9 characters - should be ignored
      fireEvent.change(input, { target: { value: "1234567890" } });
      expect(handleAmountChange).not.toHaveBeenCalled();
    });
  });

  describe("Error State", () => {
    const errorProps = {
      ...defaultProps,
      isError: true,
      errorState: mockErrorState,
    };

    it("renders header with info when error", () => {
      render(<RechargeCard {...errorProps} />);
      expect(screen.getByText("Bank name")).toBeInTheDocument();
      expect(screen.getByText("AB 12 CC 3456 | Car Name")).toBeInTheDocument();
    });

    it("renders error title and description", () => {
      render(<RechargeCard {...errorProps} />);
      expect(screen.getByText("Error")).toBeInTheDocument();
      expect(
        screen.getByText("Something went wrong. Please try again."),
      ).toBeInTheDocument();
    });

    it("renders error image when provided", () => {
      render(<RechargeCard {...errorProps} />);
      const errorImage = screen.getByAltText("Error illustration");
      expect(errorImage).toBeInTheDocument();
    });

    it("does not render balance section when error", () => {
      render(<RechargeCard {...errorProps} />);
      expect(screen.queryByText("Current balance")).not.toBeInTheDocument();
    });

    it("does not render amount input when error", () => {
      render(<RechargeCard {...errorProps} />);
      expect(screen.queryByText("Label")).not.toBeInTheDocument();
    });

    it("does not render amount chips when error", () => {
      render(<RechargeCard {...errorProps} />);
      expect(screen.queryByText("₹1,000")).not.toBeInTheDocument();
    });

    it("uses fallback URL when error image fails to load", () => {
      const errorPropsWithFallback = {
        ...defaultProps,
        isError: true,
        errorState: {
          ...mockErrorState,
          media: {
            ...mockErrorState.media,
            fallbackUrl: "https://placehold.co/fallback.png",
          },
        },
      };
      render(<RechargeCard {...errorPropsWithFallback} />);
      const errorImage = screen.getByAltText(
        "Error illustration",
      ) as HTMLImageElement;
      fireEvent.error(errorImage);
      expect(errorImage.src).toBe("https://placehold.co/fallback.png");
    });

    it("uses ImageLoader for error image when provided", () => {
      const MockImageLoader = ({ src, alt }: { src: string; alt: string }) => (
        <img src={src} alt={alt} data-testid="custom-error-loader" />
      );
      render(
        <RechargeCard
          {...defaultProps}
          isError={true}
          errorState={mockErrorState}
          ImageLoader={MockImageLoader}
        />,
      );
      expect(screen.getByTestId("custom-error-loader")).toBeInTheDocument();
    });

    it("applies custom backgroundColor from configuration", () => {
      const { container } = render(
        <RechargeCard
          {...defaultProps}
          isError={true}
          errorState={mockErrorState}
          configuration={{ backgroundColor: "#f0f0f0" }}
        />,
      );
      expect(container.firstChild).toHaveStyle({ backgroundColor: "#f0f0f0" });
    });

    it("renders with eager loading when lazy is false", () => {
      const errorPropsWithEagerLoading = {
        ...defaultProps,
        isError: true,
        errorState: {
          ...mockErrorState,
          media: {
            ...mockErrorState.media,
            lazy: false,
          },
        },
      };
      render(<RechargeCard {...errorPropsWithEagerLoading} />);
      const errorImage = screen.getByAltText(
        "Error illustration",
      ) as HTMLImageElement;
      expect(errorImage).toHaveAttribute("loading", "eager");
    });
  });

  describe("Header variations", () => {
    it("renders header without logo", () => {
      const propsWithoutLogo = {
        ...defaultProps,
        rechargeInfo: {
          ...mockRechargeInfo,
          logo: undefined,
        },
      };
      render(<RechargeCard {...propsWithoutLogo} />);
      expect(screen.getByText("Bank name")).toBeInTheDocument();
    });
  });

  describe("Validation edge cases", () => {
    it("returns empty string when min validation fails without minErrorMessage", () => {
      const handleValidationError = jest.fn();
      const propsWithoutMinError = {
        ...defaultProps,
        amountInputField: {
          ...mockAmountInputField,
          minErrorMessage: undefined,
        },
        onValidationError: handleValidationError,
      };
      render(<RechargeCard {...propsWithoutMinError} />);
      const input = screen.getByPlaceholderText("0");
      fireEvent.change(input, { target: { value: "50" } });
      expect(handleValidationError).toHaveBeenCalled();
    });

    it("returns empty string when max validation fails without maxErrorMessage", () => {
      const handleValidationError = jest.fn();
      const propsWithoutMaxError = {
        ...defaultProps,
        amountInputField: {
          ...mockAmountInputField,
          maxErrorMessage: undefined,
        },
        onValidationError: handleValidationError,
      };
      render(<RechargeCard {...propsWithoutMaxError} />);
      const input = screen.getByPlaceholderText("0");
      fireEvent.change(input, { target: { value: "15000" } });
      expect(handleValidationError).toHaveBeenCalled();
    });
  });

  describe("Error state edge cases", () => {
    it("does not call fallback when no fallbackUrl provided", () => {
      const errorPropsWithoutFallback = {
        ...defaultProps,
        isError: true,
        errorState: {
          ...mockErrorState,
          media: {
            url: "https://placehold.co/232x148",
            alt: "Error illustration",
          },
        },
      };
      render(<RechargeCard {...errorPropsWithoutFallback} />);
      const errorImage = screen.getByAltText(
        "Error illustration",
      ) as HTMLImageElement;
      const originalSrc = errorImage.src;
      fireEvent.error(errorImage);
      expect(errorImage.src).toBe(originalSrc);
    });

    it("renders with default error text when title/description are empty", () => {
      const errorPropsWithEmptyText = {
        ...defaultProps,
        isError: true,
        errorState: {
          title: "",
          description: "",
          media: mockErrorState.media,
          configuration: mockErrorState.configuration,
        },
      };
      render(<RechargeCard {...errorPropsWithEmptyText} />);
      expect(screen.getByText("Error")).toBeInTheDocument();
      expect(
        screen.getByText("Something went wrong. Please try again."),
      ).toBeInTheDocument();
    });

    it("uses default aspectRatio when not provided in configuration", () => {
      const errorPropsWithoutAspectRatio = {
        ...defaultProps,
        isError: true,
        errorState: {
          ...mockErrorState,
          configuration: {
            objectProperty: "cover" as const,
          },
        },
      };
      render(<RechargeCard {...errorPropsWithoutAspectRatio} />);
      expect(screen.getByAltText("Error illustration")).toBeInTheDocument();
    });
  });
});
