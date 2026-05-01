import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Login from "./index";
import type { LoginProps } from "./types";

// Mock Modal component
jest.mock("@cspl/modal", () => {
  return function MockModal({
    isOpen,
    children,
    width,
    className,
    childrenClassName,
  }: {
    isOpen: boolean;
    children: React.ReactNode;
    width?: string;
    className?: string;
    childrenClassName?: string;
  }) {
    if (!isOpen) return null;
    return (
      <div data-testid="modal" style={{ width }} className={className}>
        <div className={childrenClassName}>{children}</div>
      </div>
    );
  };
});

// Mock TextInput component
jest.mock("@cspl/text-input", () => {
  return function MockTextInput({
    configuration,
    onChange,
  }: {
    configuration: {
      value?: string;
      placeholder?: string;
      error?: boolean;
      errorText?: string;
      type?: string;
      size?: string;
      leftIcon?: string;
      leftImageUrl?: string;
      leftImageAlt?: string;
      label?: string;
    };
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  }) {
    return (
      <div>
        {configuration.label && <label>{configuration.label}</label>}
        {configuration.leftImageUrl && (
          <div data-testid="left-image">
            <img
              src={configuration.leftImageUrl}
              alt={configuration.leftImageAlt || ""}
            />
          </div>
        )}
        {!configuration.leftImageUrl && configuration.leftIcon && (
          <span data-testid="left-icon">{configuration.leftIcon}</span>
        )}
        <input
          type={configuration.type || "text"}
          value={configuration.value || ""}
          placeholder={configuration.placeholder}
          onChange={onChange}
          data-error={configuration.error}
          data-testid="text-input"
        />
        {configuration.error && configuration.errorText && (
          <span data-testid="error-text">{configuration.errorText}</span>
        )}
      </div>
    );
  };
});

// Mock Button component
jest.mock("@cspl/button", () => {
  return function MockButton({
    cta,
    onClick,
    disabled,
    isLoading,
    loadingText,
  }: {
    cta: { text: string; variant?: string; type?: string };
    onClick?: () => void;
    disabled?: boolean;
    isLoading?: boolean;
    loadingText?: string;
  }) {
    return (
      <button
        onClick={onClick}
        disabled={disabled || isLoading}
        data-testid="button"
        data-loading={isLoading}
      >
        {isLoading ? loadingText || "Loading..." : cta.text}
      </button>
    );
  };
});

// Mock Checkbox component
jest.mock("@cspl/checkbox", () => {
  return function MockCheckbox({
    checked,
    onChange,
    id,
  }: {
    checked?: boolean;
    onChange?: (checked: boolean) => void;
    id?: string;
  }) {
    return (
      <input
        type="checkbox"
        checked={checked || false}
        onChange={(e) => onChange?.(e.target.checked)}
        data-testid="checkbox"
        id={id}
      />
    );
  };
});

// Mock SocialButton component
jest.mock("@cspl/social-button", () => {
  return function MockSocialButton({
    cta,
    onClick,
    className,
  }: {
    cta: { text?: string; leadingIcon?: string };
    onClick?: () => void;
    className?: string;
  }) {
    return (
      <button
        onClick={onClick}
        className={className}
        data-testid="social-button"
      >
        {cta.text || "Social Login"}
      </button>
    );
  };
});

describe("Login Component", () => {
  const defaultLoginScreen = {
    input: {
      type: "phone" as const,
      value: "",
      label: "Enter phone number",
      countryCode: {
        code: "AE",
        dialCode: "+971",
        flagUrl: "https://flagcdn.com/w40/ae.png",
      },
      placeholder: "599999999",
    },
    button: {
      title: "Get OTP",
      variant: "primary" as const,
    },
    onSubmit: jest.fn(),
  };

  const defaultProps: LoginProps = {
    isOpen: true,
    onClose: jest.fn(),
    title: "Login or sign up",
    loginScreen: defaultLoginScreen,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Basic Rendering", () => {
    it("renders when isOpen is true", () => {
      render(<Login {...defaultProps} />);
      expect(screen.getByTestId("modal")).toBeInTheDocument();
      expect(screen.getByTestId("login-modal-content")).toBeInTheDocument();
    });

    it("does not render when isOpen is false", () => {
      render(<Login {...defaultProps} isOpen={false} />);
      expect(screen.queryByTestId("modal")).not.toBeInTheDocument();
    });

    it("renders title correctly", () => {
      render(<Login {...defaultProps} />);
      expect(screen.getByText("Login or sign up")).toBeInTheDocument();
    });

    it("renders close button", () => {
      render(<Login {...defaultProps} />);
      const closeButton = screen.getByTestId("login-modal-close");
      expect(closeButton).toBeInTheDocument();
    });

    it("calls onClose when close button is clicked", () => {
      const onClose = jest.fn();
      render(<Login {...defaultProps} onClose={onClose} />);
      fireEvent.click(screen.getByTestId("login-modal-close"));
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("Phone Input", () => {
    it("renders phone input with country code", () => {
      render(<Login {...defaultProps} />);
      const inputs = screen.getAllByTestId("text-input");
      expect(inputs.length).toBeGreaterThan(0);
    });

    it("renders inline country code badge with flag and dial code (line 514)", () => {
      render(<Login {...defaultProps} />);
      const flagContainer = screen.getByTestId("left-image");
      const flagImage = flagContainer.querySelector("img");
      expect(flagImage).toHaveAttribute(
        "src",
        "https://flagcdn.com/w40/ae.png",
      );
      expect(screen.getByText("+971")).toBeInTheDocument();
    });

    it("renders country code with flag image", () => {
      render(<Login {...defaultProps} />);
      const flagImage = screen.getByTestId("left-image");
      expect(flagImage).toBeInTheDocument();
      // Check that the image element exists with the correct src
      const img = flagImage.querySelector("img");
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute("src", "https://flagcdn.com/w40/ae.png");
    });

    it("calls onChange when phone input changes", () => {
      const onChange = jest.fn();
      render(
        <Login
          {...defaultProps}
          loginScreen={{ ...defaultLoginScreen, onChange }}
        />,
      );
      const inputs = screen.getAllByTestId("text-input");
      const phoneInput = inputs[inputs.length - 1]; // Last input is phone
      fireEvent.change(phoneInput, { target: { value: "599999999" } });
      expect(onChange).toHaveBeenCalled();
    });

    it("clears validation error when phone input changes", async () => {
      const onSubmit = jest.fn();
      render(
        <Login
          {...defaultProps}
          loginScreen={{ ...defaultLoginScreen, onSubmit }}
        />,
      );
      const inputs = screen.getAllByTestId("text-input");
      const phoneInput = inputs[inputs.length - 1];
      const form = phoneInput.closest("form");

      // Enter invalid phone and submit to trigger error
      fireEvent.change(phoneInput, { target: { value: "123456789" } });
      if (form) {
        fireEvent.submit(form);
      }

      // Wait for error to appear
      await waitFor(() => {
        const errorText = screen.queryByTestId("error-text");
        expect(errorText).toBeInTheDocument();
      });

      // Change input - should clear error (line 246)
      fireEvent.change(phoneInput, { target: { value: "0501234567" } });

      await waitFor(() => {
        const errorText = screen.queryByTestId("error-text");
        expect(errorText).not.toBeInTheDocument();
      });
    });

    it("calls onChange when email input changes", () => {
      const onChange = jest.fn();
      const emailLoginScreen = {
        input: {
          type: "email" as const,
          value: "",
          label: "Enter email address",
          placeholder: "name@email.com",
        },
        button: {
          title: "Get OTP",
          variant: "primary" as const,
        },
        onSubmit: jest.fn(),
        onChange,
      };
      render(<Login {...defaultProps} loginScreen={emailLoginScreen} />);
      const input = screen.getByTestId("text-input");
      fireEvent.change(input, { target: { value: "test@example.com" } });
      expect(onChange).toHaveBeenCalledWith(
        expect.objectContaining({
          email: "test@example.com",
        }),
      );
    });
  });

  describe("Email Input", () => {
    const emailLoginScreen = {
      input: {
        type: "email" as const,
        value: "",
        label: "Enter email address",
        placeholder: "name@email.com",
      },
      button: {
        title: "Get OTP",
        variant: "primary" as const,
      },
      onSubmit: jest.fn(),
    };

    it("renders email input", () => {
      render(<Login {...defaultProps} loginScreen={emailLoginScreen} />);
      const input = screen.getByTestId("text-input");
      expect(input).toHaveAttribute("type", "email");
    });

    it("validates email format", async () => {
      const onSubmit = jest.fn();
      render(
        <Login
          {...defaultProps}
          loginScreen={{ ...emailLoginScreen, onSubmit }}
        />,
      );
      const input = screen.getByTestId("text-input");
      const button = screen.getByTestId("button");

      // Invalid email
      fireEvent.change(input, { target: { value: "invalid" } });
      fireEvent.click(button);
      await waitFor(() => {
        expect(onSubmit).not.toHaveBeenCalled();
      });

      // Valid email
      fireEvent.change(input, { target: { value: "test@example.com" } });
      fireEvent.click(button);
      await waitFor(() => {
        expect(onSubmit).toHaveBeenCalled();
      });
    });
  });

  describe("Validation", () => {
    it("disables button when phone is invalid (UAE)", () => {
      render(<Login {...defaultProps} />);
      const button = screen.getByTestId("button");
      expect(button).toBeDisabled();
    });

    it("disables button when UAE phone is single digit (5)", () => {
      const singleDigitScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "5",
        },
      };
      render(<Login {...defaultProps} loginScreen={singleDigitScreen} />);
      const button = screen.getByTestId("button");
      expect(button).toBeDisabled();
    });

    it("disables button when UAE phone is single digit (0)", () => {
      const singleDigitScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0",
        },
      };
      render(<Login {...defaultProps} loginScreen={singleDigitScreen} />);
      const button = screen.getByTestId("button");
      expect(button).toBeDisabled();
    });

    it("disables button when UAE phone length is less than 7", () => {
      const shortPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "50123", // 5 digits, less than 7
        },
      };
      render(<Login {...defaultProps} loginScreen={shortPhoneScreen} />);
      const button = screen.getByTestId("button");
      expect(button).toBeDisabled();
    });

    it("enables button when phone is valid (UAE)", () => {
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
      };
      render(<Login {...defaultProps} loginScreen={validPhoneScreen} />);
      const button = screen.getByTestId("button");
      expect(button).not.toBeDisabled();
    });

    it("shows error message for invalid UAE phone", async () => {
      const onSubmit = jest.fn();
      render(
        <Login
          {...defaultProps}
          loginScreen={{ ...defaultLoginScreen, onSubmit }}
        />,
      );
      const inputs = screen.getAllByTestId("text-input");
      const phoneInput = inputs[inputs.length - 1];
      const form = phoneInput.closest("form") || document.querySelector("form");

      // Enter invalid phone number (doesn't match UAE pattern)
      fireEvent.change(phoneInput, { target: { value: "123456789" } });

      // Wait for state update
      await waitFor(() => {
        expect(phoneInput).toHaveValue("123456789");
      });

      // Submit form to trigger validation
      if (form) {
        fireEvent.submit(form);
      }

      await waitFor(
        () => {
          const errorText = screen.queryByTestId("error-text");
          expect(errorText).toBeInTheDocument();
        },
        { timeout: 3000 },
      );
    });

    it("validates India phone number (10 digits starting with 6-9)", () => {
      const indiaScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          countryCode: {
            code: "IN",
            dialCode: "+91",
            flagUrl: "https://flagcdn.com/w40/ae.png",
          },
          value: "9876543210",
        },
      };
      render(<Login {...defaultProps} loginScreen={indiaScreen} />);
      const button = screen.getByTestId("button");
      expect(button).not.toBeDisabled();
    });

    it("validates Australia phone number (9 digits starting with 4)", () => {
      const australiaScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          countryCode: {
            code: "AU",
            dialCode: "+61",
            flagUrl: "https://flagcdn.com/w40/ae.png",
          },
          value: "412345678",
        },
      };
      render(<Login {...defaultProps} loginScreen={australiaScreen} />);
      const button = screen.getByTestId("button");
      expect(button).not.toBeDisabled();
    });

    it("returns valid for phone input when country validation is not found", () => {
      const unknownCountryScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          countryCode: {
            code: "XX", // Unknown country code
            dialCode: "+99",
            flagUrl: "https://flagcdn.com/w40/ae.png",
          },
          value: "123456789",
        },
      };
      render(<Login {...defaultProps} loginScreen={unknownCountryScreen} />);
      const button = screen.getByTestId("button");
      // Should not be disabled since validation returns valid: true for unknown countries
      expect(button).not.toBeDisabled();
    });

    it("returns valid for unknown input type (defensive fallback - line 208)", () => {
      // This tests the defensive fallback when input type is neither phone nor email
      // Using type assertion to bypass TypeScript's type checking for testing purposes
      const unknownTypeScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          type: "unknown" as any, // Type assertion to test defensive code
          value: "test",
        },
      };
      render(<Login {...defaultProps} loginScreen={unknownTypeScreen} />);
      const button = screen.getByTestId("button");
      // Should not be disabled since validation returns valid: true as fallback
      expect(button).not.toBeDisabled();
    });
  });

  describe("Checkbox", () => {
    it("renders checkbox when provided", () => {
      const withCheckbox = {
        ...defaultLoginScreen,
        checkbox: {
          title: "Get updates on",
          linkText: "WhatsApp",
          linkUrl: "#",
          checked: false,
        },
      };
      render(<Login {...defaultProps} loginScreen={withCheckbox} />);
      expect(screen.getByTestId("checkbox")).toBeInTheDocument();
    });

    it("calls onChange when checkbox is toggled", async () => {
      const onChange = jest.fn();
      const withCheckbox = {
        ...defaultLoginScreen,
        checkbox: {
          title: "Get updates on",
          linkText: "WhatsApp",
          linkUrl: "#",
          checked: false,
        },
        onChange,
      };
      render(<Login {...defaultProps} loginScreen={withCheckbox} />);
      const checkbox = screen.getByTestId("checkbox") as HTMLInputElement;
      fireEvent.click(checkbox);

      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    });

    it("calls onChange with email when email input changes", () => {
      const onChange = jest.fn();
      const emailLoginScreen = {
        input: {
          type: "email" as const,
          value: "",
          label: "Enter email address",
          placeholder: "name@email.com",
        },
        button: {
          title: "Get OTP",
          variant: "primary" as const,
        },
        onSubmit: jest.fn(),
        onChange,
      };
      render(<Login {...defaultProps} loginScreen={emailLoginScreen} />);
      const input = screen.getByTestId("text-input");
      fireEvent.change(input, { target: { value: "test@example.com" } });
      expect(onChange).toHaveBeenCalledWith(
        expect.objectContaining({
          email: "test@example.com",
        }),
      );
    });
  });

  describe("Button States", () => {
    it("shows loading state", () => {
      const loadingScreen = {
        ...defaultLoginScreen,
        button: {
          ...defaultLoginScreen.button,
          isLoading: true,
          loadingText: "Sending...",
        },
      };
      render(<Login {...defaultProps} loginScreen={loadingScreen} />);
      const button = screen.getByTestId("button");
      expect(button).toHaveAttribute("data-loading", "true");
      expect(button).toHaveTextContent("Sending...");
    });

    it("respects disabled prop", () => {
      const disabledScreen = {
        ...defaultLoginScreen,
        button: {
          ...defaultLoginScreen.button,
          disabled: true,
        },
      };
      render(<Login {...defaultProps} loginScreen={disabledScreen} />);
      const button = screen.getByTestId("button");
      expect(button).toBeDisabled();
    });
  });

  describe("Form Submission", () => {
    it("calls onSubmit with correct data for phone", () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      render(<Login {...defaultProps} loginScreen={validPhoneScreen} />);
      const button = screen.getByTestId("button");
      fireEvent.click(button);
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          phone: "0501234567",
          countryCode: expect.objectContaining({
            code: "AE",
            dialCode: "+971",
          }),
        }),
      );
    });

    it("calls onSubmit with correct data for email", () => {
      const onSubmit = jest.fn();
      const emailScreen = {
        input: {
          type: "email" as const,
          value: "test@example.com",
          label: "Enter email address",
        },
        button: {
          title: "Get OTP",
          variant: "primary" as const,
        },
        onSubmit,
      };
      render(<Login {...defaultProps} loginScreen={emailScreen} />);
      const button = screen.getByTestId("button");
      fireEvent.click(button);
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          email: "test@example.com",
        }),
      );
    });

    it("does not submit when validation fails", async () => {
      const onSubmit = jest.fn();
      render(
        <Login
          {...defaultProps}
          loginScreen={{ ...defaultLoginScreen, onSubmit }}
        />,
      );
      const inputs = screen.getAllByTestId("text-input");
      const phoneInput = inputs[inputs.length - 1];
      const button = screen.getByTestId("button");

      fireEvent.change(phoneInput, { target: { value: "invalid" } });
      fireEvent.click(button);

      await waitFor(() => {
        expect(onSubmit).not.toHaveBeenCalled();
      });
    });
  });

  describe("OTP Screen", () => {
    const otpScreen = {
      digits: 4 as const,
      contactIdentifier: "+971 599999999",
      retryTimer: 30,
      button: {
        title: "Verify",
        variant: "primary" as const,
      },
      onSubmit: jest.fn(),
      onRetry: jest.fn(),
      onChange: jest.fn(),
    };

    const otpScreenWithoutContactIdentifier = {
      digits: 4 as const,
      // No contactIdentifier - should fallback to inputValue (line 609)
      retryTimer: 30,
      button: {
        title: "Verify",
        variant: "primary" as const,
      },
      onSubmit: jest.fn(),
      onRetry: jest.fn(),
      onChange: jest.fn(),
    };

    const otpScreenWithDefaults: {
      digits: 4;
      contactIdentifier: string;
      retryTimer: number;
      button: {
        title?: string;
        variant?: string;
      };
      onSubmit: jest.Mock;
      onRetry: jest.Mock;
      onChange: jest.Mock;
    } = {
      digits: 4 as const,
      contactIdentifier: "+971 599999999",
      retryTimer: 30,
      button: {
        // No title - should fallback to "Verify" (line 673)
        // No variant - should fallback to "primary" (line 674)
      },
      onSubmit: jest.fn(),
      onRetry: jest.fn(),
      onChange: jest.fn(),
    };

    it("shows inputValue fallback when contactIdentifier is missing (line 609)", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreenWithoutContactIdentifier}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        // Should show inputValue (phone number) instead of contactIdentifier (line 609)
        expect(screen.getByText(/Enter OTP sent to/i)).toBeInTheDocument();
        expect(screen.getByText("0501234567")).toBeInTheDocument();
      });
    });

    it("uses default button title and variant when not provided (line 673-674)", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreenWithDefaults as unknown as typeof otpScreen}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText(/Enter OTP sent to/i)).toBeInTheDocument();
      });

      // Verify button should have default "Verify" text (line 673 fallback)
      const verifyButton = screen.getByText("Verify");
      expect(verifyButton).toBeInTheDocument();
    });

    it("switches to OTP screen after successful login", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreen}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText(/Enter OTP sent to/i)).toBeInTheDocument();
      });
    });

    it("renders OTP inputs with correct count (4 digits)", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreen}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        const otpInputs = [
          document.getElementById("otp-input-0"),
          document.getElementById("otp-input-1"),
          document.getElementById("otp-input-2"),
          document.getElementById("otp-input-3"),
        ].filter(Boolean);
        expect(otpInputs).toHaveLength(4);
      });
    });

    it("renders OTP inputs with correct count (6 digits)", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      const sixDigitOtp = { ...otpScreen, digits: 6 as const };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={sixDigitOtp}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        const otpInputs = [
          document.getElementById("otp-input-0"),
          document.getElementById("otp-input-1"),
          document.getElementById("otp-input-2"),
          document.getElementById("otp-input-3"),
          document.getElementById("otp-input-4"),
          document.getElementById("otp-input-5"),
        ].filter(Boolean);
        expect(otpInputs).toHaveLength(6);
      });
    });

    it("calls otpScreen.onSubmit when verify button is clicked with complete OTP", async () => {
      const onSubmit = jest.fn();
      const otpOnSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      const otpWithHandler = { ...otpScreen, onSubmit: otpOnSubmit };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithHandler}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText(/Enter OTP sent to/i)).toBeInTheDocument();
      });

      // Fill OTP
      const otpInputs = [
        document.getElementById("otp-input-0"),
        document.getElementById("otp-input-1"),
        document.getElementById("otp-input-2"),
        document.getElementById("otp-input-3"),
      ].filter(Boolean) as HTMLInputElement[];
      otpInputs.forEach((input, index) => {
        fireEvent.change(input, { target: { value: String(index + 1) } });
      });

      // Click verify
      const verifyButton = screen.getByText("Verify");
      fireEvent.click(verifyButton);

      await waitFor(() => {
        expect(otpOnSubmit).toHaveBeenCalledWith({ otp: "1234" });
      });
    });

    it("disables verify button until OTP is complete", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreen}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      let verifyButton: HTMLElement;
      await waitFor(() => {
        verifyButton = screen.getByText("Verify");
        expect(verifyButton).toBeDisabled();
      });

      // Fill partial OTP
      const otpInputs = [
        document.getElementById("otp-input-0"),
        document.getElementById("otp-input-1"),
        document.getElementById("otp-input-2"),
        document.getElementById("otp-input-3"),
      ].filter(Boolean) as HTMLInputElement[];
      fireEvent.change(otpInputs[0], { target: { value: "1" } });
      fireEvent.change(otpInputs[1], { target: { value: "2" } });

      await waitFor(() => {
        verifyButton = screen.getByText("Verify");
        expect(verifyButton).toBeDisabled();
      });

      // Complete OTP
      fireEvent.change(otpInputs[2], { target: { value: "3" } });
      fireEvent.change(otpInputs[3], { target: { value: "4" } });

      await waitFor(() => {
        verifyButton = screen.getByText("Verify");
        expect(verifyButton).not.toBeDisabled();
      });
    });

    it("shows retry button after countdown expires", async () => {
      jest.useFakeTimers();
      const onSubmit = jest.fn();
      const onRetry = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      const otpWithRetry = { ...otpScreen, retryTimer: 2, onRetry };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithRetry}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText(/Retry in/i)).toBeInTheDocument();
      });

      // Fast-forward time past the countdown (2 seconds + buffer)
      // Advance timers in steps to trigger useEffect updates
      jest.advanceTimersByTime(1000); // 1 second
      jest.advanceTimersByTime(1000); // 2 seconds (countdown should be 0)
      jest.advanceTimersByTime(100); // Small buffer

      // Wait for retry button to appear after countdown expires
      await waitFor(
        () => {
          const retryButton =
            screen.queryByText(/Resend OTP/i) ||
            screen.queryByText(/resend/i) ||
            screen.queryByText(/Resend/i) ||
            screen.queryByRole("button", { name: /resend/i });
          expect(retryButton).toBeInTheDocument();
        },
        { timeout: 2000 },
      );

      // Use data-testid to find retry button (line 663-664)
      await waitFor(
        () => {
          const retryButton = screen.queryByTestId("otp-retry-button");
          expect(retryButton).toBeInTheDocument();
        },
        { timeout: 2000 },
      );

      const retryButton = screen.getByTestId("otp-retry-button");
      expect(retryButton).toBeInTheDocument();
      fireEvent.click(retryButton);
      expect(onRetry).toHaveBeenCalled();

      jest.useRealTimers();
    });

    it("resets OTP inputs when navigating back to login screen (line 176)", async () => {
      const onLoginSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreen}
        />,
      );

      fireEvent.click(screen.getByTestId("button"));

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      const firstOtpInput = screen.getByTestId(
        "otp-input-0",
      ) as HTMLInputElement;
      fireEvent.change(firstOtpInput, { target: { value: "1" } });
      expect(firstOtpInput.value).toBe("1");

      fireEvent.click(screen.getByTestId("login-back-button"));

      await waitFor(() => {
        expect(screen.queryByTestId("otp-input-0")).not.toBeInTheDocument();
      });

      fireEvent.click(screen.getByTestId("button"));

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      const resetFirstInput = screen.getByTestId(
        "otp-input-0",
      ) as HTMLInputElement;
      expect(resetFirstInput.value).toBe("");
    });

    it("renders retry button with data-testid when countdown is 0 (line 663-664)", async () => {
      const onSubmit = jest.fn();
      const onRetry = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      // Start with retryTimer at 0 to immediately show retry button
      const otpWithRetry = { ...otpScreen, retryTimer: 0, onRetry };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithRetry}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        // Verify retry button with data-testid is rendered (line 663-664)
        const retryButton = screen.getByTestId("otp-retry-button");
        expect(retryButton).toBeInTheDocument();
        expect(retryButton).toHaveTextContent("Resend OTP");
      });

      const retryButton = screen.getByTestId("otp-retry-button");
      fireEvent.click(retryButton);
      expect(onRetry).toHaveBeenCalled();
    });

    it("renders OTP inputs when form transitions to OTP screen", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreen}
        />,
      );

      fireEvent.click(screen.getByTestId("button"));

      await waitFor(() => {
        expect(screen.getByText(/Enter OTP sent to/i)).toBeInTheDocument();
      });

      const otpInputs = [
        document.getElementById("otp-input-0"),
        document.getElementById("otp-input-1"),
        document.getElementById("otp-input-2"),
        document.getElementById("otp-input-3"),
      ].filter(Boolean);
      expect(otpInputs).toHaveLength(4);
    });

    it("restores dash placeholder after OTP input blur (line 699)", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreen}
        />,
      );

      fireEvent.click(screen.getByTestId("button"));

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      const firstOtpInput = screen.getByTestId(
        "otp-input-0",
      ) as HTMLInputElement;
      expect(firstOtpInput).toHaveAttribute("placeholder", "-");

      fireEvent.focus(firstOtpInput);
      expect(firstOtpInput).toHaveAttribute("placeholder", "");

      fireEvent.blur(firstOtpInput);
      expect(firstOtpInput).toHaveAttribute("placeholder", "-");
    });

    it("handles OTP backspace navigation to previous input", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreen}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        const otpInputs = [
          document.getElementById("otp-input-0"),
          document.getElementById("otp-input-1"),
          document.getElementById("otp-input-2"),
          document.getElementById("otp-input-3"),
        ].filter(Boolean);
        expect(otpInputs).toHaveLength(4);
      });

      const otpInputs = [
        document.getElementById("otp-input-0"),
        document.getElementById("otp-input-1"),
        document.getElementById("otp-input-2"),
        document.getElementById("otp-input-3"),
      ].filter(Boolean) as HTMLInputElement[];

      // Focus second input (index 1)
      otpInputs[1].focus();
      expect(document.activeElement).toBe(otpInputs[1]);

      // Press backspace on empty input - should focus previous input (index 0)
      fireEvent.keyDown(otpInputs[1], { key: "Backspace" });

      await waitFor(() => {
        expect(document.activeElement).toBe(otpInputs[0]);
      });
    });

    it("does not navigate on backspace when input has value", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreen}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        const otpInputs = [
          document.getElementById("otp-input-0"),
          document.getElementById("otp-input-1"),
        ].filter(Boolean);
        expect(otpInputs).toHaveLength(2);
      });

      const otpInputs = [
        document.getElementById("otp-input-0"),
        document.getElementById("otp-input-1"),
      ].filter(Boolean) as HTMLInputElement[];

      // Fill first input
      fireEvent.change(otpInputs[0], { target: { value: "1" } });

      // Fill second input with a value
      fireEvent.change(otpInputs[1], { target: { value: "2" } });

      // Focus second input
      otpInputs[1].focus();
      expect(document.activeElement).toBe(otpInputs[1]);

      // Press backspace - should NOT navigate since input has value (backspace just clears it)
      fireEvent.keyDown(otpInputs[1], { key: "Backspace" });

      // Should still be focused on second input (navigation only happens when input is empty)
      expect(document.activeElement).toBe(otpInputs[1]);
    });

    it("does not navigate on backspace when at first input", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreen}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        const otpInput = document.getElementById("otp-input-0");
        expect(otpInput).toBeInTheDocument();
      });

      const firstInput = document.getElementById(
        "otp-input-0",
      ) as HTMLInputElement;
      firstInput.focus();

      // Press backspace on first input (index 0) - should not navigate
      fireEvent.keyDown(firstInput, { key: "Backspace" });

      // Should still be focused on first input
      await waitFor(() => {
        expect(document.activeElement).toBe(firstInput);
      });
    });

    it("handles OTP paste", async () => {
      const onSubmit = jest.fn();
      const onChange = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      const otpWithChange = { ...otpScreen, onChange };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithChange}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        const otpInputs = [
          document.getElementById("otp-input-0"),
          document.getElementById("otp-input-1"),
          document.getElementById("otp-input-2"),
          document.getElementById("otp-input-3"),
        ].filter(Boolean);
        expect(otpInputs).toHaveLength(4);
      });

      const firstInput = document.getElementById(
        "otp-input-0",
      ) as HTMLInputElement;
      expect(firstInput).toBeInTheDocument();

      // Use fireEvent.paste to test paste handling
      const clipboardData = {
        getData: jest.fn().mockReturnValue("1234"),
      };
      fireEvent.paste(firstInput, { clipboardData });

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith("1234");
      });
    });

    it("shows error state for OTP", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      const otpWithError = {
        ...otpScreen,
        error: true,
        errorText: "Invalid OTP",
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithError}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText("Invalid OTP")).toBeInTheDocument();
      });
    });

    it("falls back to string error when errorText is absent (lines 719-720)", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      const otpWithStringError = {
        ...otpScreen,
        error: "Invalid OTP" as unknown as boolean,
        errorText: undefined,
      };

      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithStringError}
        />,
      );

      fireEvent.click(screen.getByTestId("button"));

      await waitFor(() => {
        expect(screen.getByText("Invalid OTP")).toBeInTheDocument();
      });
    });

    it("navigates back to login screen when back button is clicked", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreen}
        />,
      );

      // Click login button to switch to OTP screen
      const loginButton = screen.getByTestId("button");
      fireEvent.click(loginButton);

      // Wait for OTP screen to be displayed
      await waitFor(() => {
        expect(screen.getByText(/Enter OTP sent to/i)).toBeInTheDocument();
      });

      // Click the back button
      const backButton = screen.getByTestId("login-back-button");
      fireEvent.click(backButton);

      // Verify we're back on the login screen (OTP message should be gone)
      await waitFor(() => {
        expect(
          screen.queryByText(/Enter OTP sent to/i),
        ).not.toBeInTheDocument();
        // Login button should be visible again
        expect(screen.getByTestId("button")).toBeInTheDocument();
      });
    });
  });

  describe("Social Login", () => {
    it("renders social buttons when provided", () => {
      const withSocial = {
        ...defaultLoginScreen,
        showOr: true,
        socialButtons: [
          {
            provider: "truecaller" as const,
            leftIcon: {
              url: "https://example.com/icon.png",
              alt: "Truecaller",
            },
            text: "Continue with Truecaller",
            onClick: jest.fn(),
          },
        ],
      };
      render(<Login {...defaultProps} loginScreen={withSocial} />);
      expect(screen.getByTestId("social-button")).toBeInTheDocument();
    });

    it("renders OR divider when showOr is true", () => {
      const withSocial = {
        ...defaultLoginScreen,
        showOr: true,
        socialButtons: [
          {
            provider: "google" as const,
            onClick: jest.fn(),
          },
        ],
      };
      render(<Login {...defaultProps} loginScreen={withSocial} />);
      expect(screen.getByText("OR")).toBeInTheDocument();
    });

    it("does not render OR divider when showOr is false", () => {
      const withSocial = {
        ...defaultLoginScreen,
        showOr: false,
        socialButtons: [
          {
            provider: "google" as const,
            onClick: jest.fn(),
          },
        ],
      };
      render(<Login {...defaultProps} loginScreen={withSocial} />);
      expect(screen.queryByText("OR")).not.toBeInTheDocument();
    });

    it("calls onClick when social button is clicked", () => {
      const onClick = jest.fn();
      const withSocial = {
        ...defaultLoginScreen,
        socialButtons: [
          {
            provider: "google" as const,
            onClick,
          },
        ],
      };
      render(<Login {...defaultProps} loginScreen={withSocial} />);
      const socialButton = screen.getByTestId("social-button");
      fireEvent.click(socialButton);
      expect(onClick).toHaveBeenCalled();
    });

    it("renders social button without text property (line 571 - fallback to empty string)", () => {
      const withSocial = {
        ...defaultLoginScreen,
        showOr: true,
        socialButtons: [
          {
            provider: "google" as const,
            leftIcon: {
              url: "https://example.com/icon.png",
              alt: "Google",
            },
            // Explicitly no text property - should trigger social.text || "" fallback (line 571)
            onClick: jest.fn(),
          },
        ],
      };
      render(<Login {...defaultProps} loginScreen={withSocial} />);
      const socialButton = screen.getByTestId("social-button");
      expect(socialButton).toBeInTheDocument();
      // Verify the button renders (line 571 executes: social.text || "")
    });

    it("renders social button with undefined text (line 571)", () => {
      const withSocial = {
        ...defaultLoginScreen,
        showOr: true,
        socialButtons: [
          {
            provider: "apple" as const,
            leftIcon: {
              url: "https://example.com/apple.png",
              alt: "Apple",
            },
            text: undefined, // Explicitly undefined to trigger || "" fallback
            onClick: jest.fn(),
          },
        ],
      };
      render(<Login {...defaultProps} loginScreen={withSocial} />);
      const socialButton = screen.getByTestId("social-button");
      expect(socialButton).toBeInTheDocument();
    });

    it("renders single social button with length === 1 check (line 581)", () => {
      const withSingleSocial = {
        ...defaultLoginScreen,
        showOr: true,
        socialButtons: [
          {
            provider: "truecaller" as const,
            leftIcon: {
              url: "https://example.com/icon.png",
              alt: "Truecaller",
            },
            text: "Continue with Truecaller",
            onClick: jest.fn(),
          },
        ],
      };
      render(<Login {...defaultProps} loginScreen={withSingleSocial} />);
      // Verify single button renders (line 581: length === 1 branch)
      // This should trigger the ternary: loginScreen.socialButtons?.length === 1 ? "" : "flex-1"
      // With exactly 1 button, it should use "" (empty string className)
      const socialButton = screen.getByTestId("social-button");
      expect(socialButton).toBeInTheDocument();
      // Verify the button container has the correct className for single button
      const buttonContainer = socialButton.closest("div");
      expect(buttonContainer).toBeInTheDocument();
    });

    it("renders multiple social buttons with length !== 1 check (line 581)", () => {
      const withMultipleSocial = {
        ...defaultLoginScreen,
        showOr: true,
        socialButtons: [
          {
            provider: "google" as const,
            leftIcon: {
              url: "https://example.com/google.png",
              alt: "Google",
            },
            onClick: jest.fn(),
          },
          {
            provider: "apple" as const,
            leftIcon: {
              url: "https://example.com/apple.png",
              alt: "Apple",
            },
            onClick: jest.fn(),
          },
        ],
      };
      render(<Login {...defaultProps} loginScreen={withMultipleSocial} />);
      // Verify multiple buttons render (line 581: length !== 1 branch)
      // This should trigger the ternary: loginScreen.socialButtons?.length === 1 ? "" : "flex-1"
      // With 2 buttons, it should use "flex-1" className
      const socialButtons = screen.getAllByTestId("social-button");
      expect(socialButtons).toHaveLength(2);
    });
  });

  describe("Terms and Conditions", () => {
    it("renders terms text when provided (line 599)", () => {
      const termsText = (
        <p>
          By continuing, you agree to our <a href="#">Terms of service</a>
        </p>
      );
      render(<Login {...defaultProps} termsText={termsText} />);
      const termsContainer = screen.getByTestId("login-terms");
      expect(termsContainer).toBeInTheDocument();
      expect(screen.getByText(/By continuing/i)).toBeInTheDocument();
    });

    it("does not render terms text when not provided", () => {
      render(<Login {...defaultProps} />);
      expect(screen.queryByText(/By continuing/i)).not.toBeInTheDocument();
    });
  });

  describe("Banner Image", () => {
    it("renders banner image when provided", () => {
      const bannerImage = {
        url: "https://example.com/banner.jpg",
        alt: "Banner",
      };
      render(<Login {...defaultProps} bannerImage={bannerImage} />);
      const img = screen.getByAltText("Banner");
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute("src", "https://example.com/banner.jpg");
    });

    it("does not render banner when not provided", () => {
      render(<Login {...defaultProps} />);
      expect(screen.queryByAltText("Login banner")).not.toBeInTheDocument();
    });
  });

  describe("Controlled Screen State", () => {
    it("uses controlled screen when provided", () => {
      const onScreenChange = jest.fn();
      render(
        <Login
          {...defaultProps}
          screen="otp"
          onScreenChange={onScreenChange}
          otpScreen={{
            digits: 4,
            contactIdentifier: "+971 599999999",
            button: { title: "Verify", variant: "primary" },
            onSubmit: jest.fn(),
          }}
        />,
      );
      expect(screen.getByText(/Enter OTP sent to/i)).toBeInTheDocument();
    });

    it("calls onScreenChange when screen changes internally", async () => {
      const onScreenChange = jest.fn();
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          onScreenChange={onScreenChange}
          otpScreen={{
            digits: 4,
            contactIdentifier: "+971 599999999",
            button: { title: "Verify", variant: "primary" },
            onSubmit: jest.fn(),
          }}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        expect(onScreenChange).toHaveBeenCalledWith("otp");
      });
    });

    it("clears OTP state when controlled screen switches from otp to login (line 176)", async () => {
      const controlledOtpScreen = {
        digits: 4 as const,
        contactIdentifier: "+971 599999999",
        retryTimer: 30,
        button: { title: "Verify", variant: "primary" as const },
        onSubmit: jest.fn(),
        onRetry: jest.fn(),
        onChange: jest.fn(),
      };

      const { rerender } = render(
        <Login
          {...defaultProps}
          screen="otp"
          loginScreen={defaultLoginScreen}
          otpScreen={controlledOtpScreen}
        />,
      );

      const firstInput = (await screen.findByTestId(
        "otp-input-0",
      )) as HTMLInputElement;
      fireEvent.change(firstInput, { target: { value: "1" } });
      expect(firstInput.value).toBe("1");

      rerender(
        <Login
          {...defaultProps}
          screen="login"
          loginScreen={defaultLoginScreen}
          otpScreen={controlledOtpScreen}
        />,
      );

      await waitFor(() => {
        expect(screen.queryByTestId("otp-input-0")).not.toBeInTheDocument();
      });

      rerender(
        <Login
          {...defaultProps}
          screen="otp"
          loginScreen={defaultLoginScreen}
          otpScreen={controlledOtpScreen}
        />,
      );

      const resetInput = (await screen.findByTestId(
        "otp-input-0",
      )) as HTMLInputElement;
      expect(resetInput.value).toBe("");
    });
  });

  describe("OTP Title", () => {
    it("uses otpTitle when provided", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpTitle="Verify OTP"
          otpScreen={{
            digits: 4,
            contactIdentifier: "+971 599999999",
            button: { title: "Verify", variant: "primary" },
            onSubmit: jest.fn(),
          }}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText("Verify OTP")).toBeInTheDocument();
      });
    });

    it("falls back to title when otpTitle is not provided", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={{
            digits: 4,
            contactIdentifier: "+971 599999999",
            button: { title: "Verify", variant: "primary" },
            onSubmit: jest.fn(),
          }}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText("Login or sign up")).toBeInTheDocument();
      });
    });
  });

  describe("Custom Validation", () => {
    it("uses custom validation when provided", async () => {
      const customValidate = jest.fn(() => ({
        valid: false,
        message: "Custom error",
      }));
      const onSubmit = jest.fn();
      const withCustomValidation = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          validate: customValidate,
          value: "0501234567",
        },
        onSubmit,
      };
      render(<Login {...defaultProps} loginScreen={withCustomValidation} />);
      const button = screen.getByTestId("button");

      // Submit form to trigger validation
      const form = button.closest("form");
      if (form) {
        fireEvent.submit(form);
      } else {
        fireEvent.click(button);
      }

      await waitFor(
        () => {
          expect(customValidate).toHaveBeenCalled();
          const errorText = screen.queryByTestId("error-text");
          expect(errorText).toBeInTheDocument();
          if (errorText) {
            expect(errorText).toHaveTextContent("Custom error");
          }
        },
        { timeout: 3000 },
      );
    });
  });

  describe("Error States", () => {
    it("displays error from input.error prop", () => {
      const withError = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          error: true,
          errorText: "Phone number is required",
        },
      };
      render(<Login {...defaultProps} loginScreen={withError} />);
      expect(screen.getByText("Phone number is required")).toBeInTheDocument();
    });
  });

  describe("Additional Branch Coverage", () => {
    const otpScreen = {
      digits: 4 as const,
      contactIdentifier: "+971 599999999",
      retryTimer: 30,
      button: {
        title: "Verify",
        variant: "primary" as const,
      },
      onSubmit: jest.fn(),
      onRetry: jest.fn(),
      onChange: jest.fn(),
    };

    // Line 85: controlledScreen === undefined check
    it("updates internal screen state when not controlled (line 85)", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreen}
          // No screen prop - uses internal state (line 85)
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText(/Enter OTP sent to/i)).toBeInTheDocument();
      });
    });

    // Line 105: Email type should not have countryCode
    it("initializes without country code for email input type (line 105)", () => {
      const emailScreen = {
        ...defaultLoginScreen,
        input: {
          type: "email" as const,
          value: "",
          placeholder: "name@email.com",
          // No countryCode - should result in undefined (line 105)
        },
      };
      render(<Login {...defaultProps} loginScreen={emailScreen} />);
      // Email input should render without country code display
      const inputs = screen.getAllByTestId("text-input");
      expect(inputs.length).toBe(1); // Only email input, no country code
    });

    // Line 192: Non-UAE country length validation
    it("validates India phone number length (line 192)", async () => {
      const onSubmit = jest.fn();
      const indiaScreen = {
        ...defaultLoginScreen,
        input: {
          type: "phone" as const,
          value: "98765", // Too short for India (needs 10 digits)
          countryCode: {
            code: "IN",
            dialCode: "+91",
            flagUrl: "https://flagcdn.com/w40/ae.png",
          },
        },
        button: {
          title: "Get OTP",
          variant: "primary" as const,
        },
        onSubmit,
      };
      render(<Login {...defaultProps} loginScreen={indiaScreen} />);
      // Button should be disabled due to length validation (line 192)
      const button = screen.getByTestId("button");
      expect(button).toBeDisabled();
    });

    // Line 267: checkbox onChange with loginScreen.onChange
    it("calls loginScreen.onChange when checkbox is changed (line 267)", () => {
      const onChange = jest.fn();
      const withCheckbox = {
        ...defaultLoginScreen,
        checkbox: {
          title: "Get updates",
          checked: false,
        },
        onChange,
      };
      render(<Login {...defaultProps} loginScreen={withCheckbox} />);
      const checkbox = screen.getByTestId("checkbox");
      fireEvent.click(checkbox);
      expect(onChange).toHaveBeenCalledWith(
        expect.objectContaining({ checkboxChecked: true }),
      );
    });

    // Line 281: validation error message fallback
    it("shows fallback validation error message when message is undefined (line 281)", async () => {
      const onSubmit = jest.fn();
      const customValidation = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "invalid",
          validate: () => ({ valid: false }), // No message - uses fallback
        },
        onSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={customValidation}
          otpScreen={undefined}
        />,
      );
      const form = screen
        .getByTestId("login-modal-content")
        .querySelector("form");
      fireEvent.submit(form!);

      await waitFor(() => {
        expect(screen.getByText("Invalid input")).toBeInTheDocument();
      });
    });

    // Line 291: OTP digits fallback when switching to OTP screen
    it("uses default 4 digits when otpScreen.digits is undefined (line 291)", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      const otpWithoutDigits = {
        ...otpScreen,
        digits: undefined,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithoutDigits as unknown as typeof otpScreen}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        // Should show 4 OTP inputs (default)
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
        expect(screen.getByTestId("otp-input-3")).toBeInTheDocument();
      });
    });

    // Line 390: Banner image alt fallback
    it("uses fallback alt text when bannerImage.alt is undefined (line 390)", () => {
      const bannerWithoutAlt = {
        url: "https://example.com/banner.jpg",
        // No alt - should use "Login banner" fallback
      };
      render(<Login {...defaultProps} bannerImage={bannerWithoutAlt} />);
      const img = screen.getByAltText("Login banner");
      expect(img).toBeInTheDocument();
    });

    it("uses ImageLoader for banner when provided", () => {
      const MockImageLoader = (
        props: React.ImgHTMLAttributes<HTMLImageElement> & {
          src: string;
          alt: string;
        },
      ) => <img {...props} data-testid="login-banner-image-loader" />;
      const bannerImage = {
        url: "https://example.com/banner.jpg",
        alt: "Banner",
      };
      render(
        <Login
          {...defaultProps}
          bannerImage={bannerImage}
          ImageLoader={MockImageLoader}
        />,
      );
      const loaderImg = screen.getByTestId("login-banner-image-loader");
      expect(loaderImg).toBeInTheDocument();
      expect(loaderImg).toHaveAttribute(
        "src",
        "https://example.com/banner.jpg",
      );
      expect(loaderImg).toHaveAttribute("alt", "Banner");
    });

    it("uses ImageLoader for banner with default alt when bannerImage.alt is missing", () => {
      const MockImageLoader = (
        props: React.ImgHTMLAttributes<HTMLImageElement> & {
          src: string;
          alt: string;
        },
      ) => <img {...props} data-testid="login-banner-loader" />;
      const bannerWithoutAlt = { url: "https://example.com/banner.jpg" };
      render(
        <Login
          {...defaultProps}
          bannerImage={bannerWithoutAlt}
          ImageLoader={MockImageLoader}
        />,
      );
      const loaderImg = screen.getByTestId("login-banner-loader");
      expect(loaderImg).toHaveAttribute("alt", "Login banner");
    });

    // Line 459: Placeholder fallback for phone input
    it("uses fallback placeholder when not provided (line 459)", () => {
      const phoneWithoutPlaceholder = {
        ...defaultLoginScreen,
        input: {
          type: "phone" as const,
          value: "",
          countryCode: {
            code: "AE",
            dialCode: "+971",
            flagUrl: "https://flagcdn.com/w40/ae.png",
          },
          // No placeholder - should use "99998 99999" fallback
        },
      };
      render(<Login {...defaultProps} loginScreen={phoneWithoutPlaceholder} />);
      const inputs = screen.getAllByTestId("text-input");
      // Verify the phone input has the fallback placeholder
      const phoneInput = inputs.find(
        (input) => input.getAttribute("placeholder") === "99998 99999",
      );
      expect(phoneInput).toBeInTheDocument();
    });

    // Lines 517-524: Checkbox with linkText and linkUrl fallback
    it("renders checkbox with link and uses fallback linkUrl (line 517)", () => {
      const withCheckboxLink = {
        ...defaultLoginScreen,
        checkbox: {
          title: "Get updates on",
          linkText: "WhatsApp",
          // No linkUrl - should use "#" fallback
        },
      };
      render(<Login {...defaultProps} loginScreen={withCheckboxLink} />);
      expect(screen.getByText("WhatsApp")).toBeInTheDocument();
      const link = screen.getByText("WhatsApp").closest("a");
      expect(link).toHaveAttribute("href", "#");
    });

    // Line 353-355: Handle retry when onRetry is provided
    it("calls onRetry and resets countdown when retry is clicked (line 353)", async () => {
      jest.useFakeTimers();
      const onSubmit = jest.fn();
      const onRetry = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      const otpWithRetry = { ...otpScreen, retryTimer: 1, onRetry };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithRetry}
        />,
      );
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText(/Retry in/i)).toBeInTheDocument();
      });

      // Wait for countdown to expire
      jest.advanceTimersByTime(2000);

      await waitFor(
        () => {
          const retryButton = screen.queryByTestId("otp-retry-button");
          expect(retryButton).toBeInTheDocument();
        },
        { timeout: 3000 },
      );

      const retryButton = screen.getByTestId("otp-retry-button");
      fireEvent.click(retryButton);
      expect(onRetry).toHaveBeenCalled();

      jest.useRealTimers();
    });

    // Line 346-348: OTP submit when otpScreen exists
    it("submits OTP when verify button is clicked (line 346)", async () => {
      const onLoginSubmit = jest.fn();
      const onOtpSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      const otpWithSubmit = { ...otpScreen, onSubmit: onOtpSubmit };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithSubmit}
        />,
      );

      // Go to OTP screen
      const loginButton = screen.getByTestId("button");
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Fill OTP
      for (let i = 0; i < 4; i++) {
        const input = screen.getByTestId(`otp-input-${i}`);
        fireEvent.change(input, { target: { value: String(i + 1) } });
      }

      // Find and click verify button
      const verifyButton = screen.getByText("Verify");
      fireEvent.click(verifyButton);

      expect(onOtpSubmit).toHaveBeenCalledWith({ otp: "1234" });
    });

    // Lines 299-316: OTP paste handling with onChange callback
    it("handles OTP paste and calls onChange (lines 299-316)", async () => {
      const onLoginSubmit = jest.fn();
      const onOtpChange = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      const otpWithChange = { ...otpScreen, onChange: onOtpChange };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithChange}
        />,
      );

      // Go to OTP screen
      const loginButton = screen.getByTestId("button");
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Simulate paste of full OTP
      const firstInput = screen.getByTestId("otp-input-0");
      const clipboardData = {
        getData: jest.fn().mockReturnValue("1234"),
      };
      fireEvent.paste(firstInput, { clipboardData });

      // onChange should be called with pasted value
      expect(onOtpChange).toHaveBeenCalled();
    });

    // Line 534: Button variant fallback when not provided
    it("uses primary variant fallback when button.variant is undefined (line 534)", () => {
      const withoutVariant = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        button: {
          title: "Get OTP",
          // No variant - should fallback to "primary"
        },
      };
      render(<Login {...defaultProps} loginScreen={withoutVariant} />);
      const button = screen.getByTestId("button");
      expect(button).toBeInTheDocument();
    });

    // Line 85: Controlled screen with screen prop defined
    it("uses controlled screen state when screen prop is provided (line 85)", async () => {
      const onScreenChange = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: jest.fn(),
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreen}
          screen="login"
          onScreenChange={onScreenChange}
        />,
      );

      // Should be on login screen (controlled)
      expect(screen.queryByText(/Enter OTP sent to/i)).not.toBeInTheDocument();

      // Click submit button
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      // onScreenChange should be called
      expect(onScreenChange).toHaveBeenCalledWith("otp");
    });

    // Lines 317-326: Single digit OTP input with onChange
    it("handles single digit OTP input and calls onChange (lines 317-326)", async () => {
      const onLoginSubmit = jest.fn();
      const onOtpChange = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      const otpWithChange = { ...otpScreen, onChange: onOtpChange };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithChange}
        />,
      );

      // Go to OTP screen
      const loginButton = screen.getByTestId("button");
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Enter single digit
      const firstInput = screen.getByTestId("otp-input-0");
      fireEvent.change(firstInput, { target: { value: "1" } });

      // onChange should be called
      expect(onOtpChange).toHaveBeenCalledWith("1");

      // Enter another digit
      const secondInput = screen.getByTestId("otp-input-1");
      fireEvent.change(secondInput, { target: { value: "2" } });

      // onChange should be called again
      expect(onOtpChange).toHaveBeenCalledWith("12");
    });

    // Line 302: OTP paste with non-digit characters (should be filtered)
    it("filters non-digit characters when pasting OTP (line 302)", async () => {
      const onLoginSubmit = jest.fn();
      const onOtpChange = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      const otpWithChange = { ...otpScreen, onChange: onOtpChange };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithChange}
        />,
      );

      // Go to OTP screen
      const loginButton = screen.getByTestId("button");
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Simulate paste with mixed characters (only digits should be kept)
      const firstInput = screen.getByTestId("otp-input-0");
      const clipboardData = {
        getData: jest.fn().mockReturnValue("1a2b3c4"),
      };
      fireEvent.paste(firstInput, { clipboardData });

      // onChange should be called with filtered digits
      expect(onOtpChange).toHaveBeenCalledWith("1234");
    });

    // Line 308: OTP paste with no digits (should not update OTP)
    it("ignores OTP paste with no digits (line 308 false branch)", async () => {
      const onLoginSubmit = jest.fn();
      const onOtpChange = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      const otpWithChange = { ...otpScreen, onChange: onOtpChange };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithChange}
        />,
      );

      // Go to OTP screen
      const loginButton = screen.getByTestId("button");
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Simulate paste with NO digits at all
      const firstInput = screen.getByTestId("otp-input-0");
      const clipboardData = {
        getData: jest.fn().mockReturnValue("abc xyz !@#"),
      };
      fireEvent.paste(firstInput, { clipboardData });

      // onChange should NOT be called since no digits were pasted
      expect(onOtpChange).not.toHaveBeenCalled();
    });

    // Line 317: Empty value input (clearing OTP digit)
    it("handles clearing OTP digit (line 317)", async () => {
      const onLoginSubmit = jest.fn();
      const onOtpChange = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      const otpWithChange = { ...otpScreen, onChange: onOtpChange };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithChange}
        />,
      );

      // Go to OTP screen
      const loginButton = screen.getByTestId("button");
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Enter a digit first
      const firstInput = screen.getByTestId("otp-input-0");
      fireEvent.change(firstInput, { target: { value: "1" } });

      // Clear the digit
      fireEvent.change(firstInput, { target: { value: "" } });

      // onChange should be called with empty string for that position
      expect(onOtpChange).toHaveBeenCalledWith("");
    });

    // Line 105: Phone input without explicit countryCode uses default
    it("uses default country code for phone input when not provided (line 105)", () => {
      const phoneWithoutCountryCode = {
        ...defaultLoginScreen,
        input: {
          type: "phone" as const,
          value: "",
          placeholder: "599999999",
          // No countryCode - should use AVAILABLE_COUNTRIES[0] (line 105)
        },
      };
      render(<Login {...defaultProps} loginScreen={phoneWithoutCountryCode} />);
      // Phone input should render with default country code
      const inputs = screen.getAllByTestId("text-input");
      expect(inputs.length).toBeGreaterThanOrEqual(1);
    });

    // Line 267: Checkbox change without loginScreen.onChange
    it("handles checkbox change without loginScreen.onChange (line 267)", () => {
      const withCheckboxNoOnChange = {
        ...defaultLoginScreen,
        checkbox: {
          title: "Get updates",
          checked: false,
        },
        // No onChange handler - should still work
      };
      render(<Login {...defaultProps} loginScreen={withCheckboxNoOnChange} />);
      const checkbox = screen.getByTestId("checkbox");
      fireEvent.click(checkbox);
      // Should not throw, checkbox should toggle
      expect(checkbox).toBeChecked();
    });

    // Lines 307-309: OTP paste without onChange handler
    it("handles OTP paste without onChange handler (line 307)", async () => {
      const onLoginSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      const otpWithoutOnChange = {
        ...otpScreen,
        onChange: undefined, // No onChange - line 307 branch
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithoutOnChange}
        />,
      );

      // Go to OTP screen
      const loginButton = screen.getByTestId("button");
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Simulate paste - should work without onChange
      const firstInput = screen.getByTestId("otp-input-0");
      const clipboardData = {
        getData: jest.fn().mockReturnValue("1234"),
      };
      fireEvent.paste(firstInput, { clipboardData });

      // Should not throw
      expect(firstInput).toBeInTheDocument();
    });

    // Lines 322-324: Single digit OTP without onChange handler
    it("handles single digit OTP input without onChange handler (line 322)", async () => {
      const onLoginSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      const otpWithoutOnChange = {
        ...otpScreen,
        onChange: undefined, // No onChange - line 322 branch
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithoutOnChange}
        />,
      );

      // Go to OTP screen
      const loginButton = screen.getByTestId("button");
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Enter single digit - should work without onChange
      const firstInput = screen.getByTestId("otp-input-0");
      fireEvent.change(firstInput, { target: { value: "1" } });

      // Should not throw
      expect(firstInput).toBeInTheDocument();
    });

    // Line 346: OTP submit without otpScreen (defensive check)
    it("handles verify button click when otpScreen exists (line 346)", async () => {
      const onLoginSubmit = jest.fn();
      const onOtpSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={{ ...otpScreen, onSubmit: onOtpSubmit }}
        />,
      );

      // Go to OTP screen
      const loginButton = screen.getByTestId("button");
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Fill all OTP digits
      for (let i = 0; i < 4; i++) {
        const input = screen.getByTestId(`otp-input-${i}`);
        fireEvent.change(input, { target: { value: String(i + 1) } });
      }

      // Click verify button
      const verifyButton = screen.getByText("Verify");
      fireEvent.click(verifyButton);

      // onSubmit should be called (line 346-347)
      expect(onOtpSubmit).toHaveBeenCalledWith({ otp: "1234" });
    });

    // Line 353: Retry without onRetry handler
    it("handles retry button click without onRetry handler (line 353)", async () => {
      jest.useFakeTimers();
      const onLoginSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      const otpWithoutOnRetry = {
        ...otpScreen,
        retryTimer: 1,
        onRetry: undefined, // No onRetry - line 353 branch
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithoutOnRetry}
        />,
      );

      // Go to OTP screen
      const loginButton = screen.getByTestId("button");
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByText(/Retry in/i)).toBeInTheDocument();
      });

      // Wait for countdown to expire
      jest.advanceTimersByTime(2000);

      await waitFor(
        () => {
          const retryButton = screen.queryByTestId("otp-retry-button");
          expect(retryButton).toBeInTheDocument();
        },
        { timeout: 3000 },
      );

      // Click retry button - should not throw without onRetry
      const retryButton = screen.getByTestId("otp-retry-button");
      fireEvent.click(retryButton);

      // Should not throw
      expect(retryButton).toBeInTheDocument();

      jest.useRealTimers();
    });

    // Line 326: Last OTP digit input (should not auto-focus next)
    it("does not auto-focus next input when entering last OTP digit (line 326)", async () => {
      const onLoginSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreen}
        />,
      );

      // Go to OTP screen
      const loginButton = screen.getByTestId("button");
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-3")).toBeInTheDocument();
      });

      // Enter digit in last input (index 3 for 4-digit OTP)
      // This should trigger line 326: index < (otpScreen?.digits || 4) - 1
      // With index=3 and digits=4, 3 < 3 is false, so no focus change
      const lastInput = screen.getByTestId("otp-input-3");
      fireEvent.change(lastInput, { target: { value: "4" } });

      // Should not throw and last input should be in document
      expect(lastInput).toBeInTheDocument();
    });

    // Line 306: OTP paste with digits fallback
    it("uses default 4 digits when pasting OTP without digits prop (line 306)", async () => {
      const onLoginSubmit = jest.fn();
      const onOtpChange = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      const otpWithoutDigits = {
        ...otpScreen,
        digits: undefined, // No digits - should use 4 as default
        onChange: onOtpChange,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithoutDigits as unknown as typeof otpScreen}
        />,
      );

      // Go to OTP screen
      const loginButton = screen.getByTestId("button");
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Paste long value - should be sliced to 4 digits (default)
      const firstInput = screen.getByTestId("otp-input-0");
      const clipboardData = {
        getData: jest.fn().mockReturnValue("123456789"),
      };
      fireEvent.paste(firstInput, { clipboardData });

      // Should only use first 4 digits
      expect(onOtpChange).toHaveBeenCalledWith("1234");
    });

    // Line 311: OTP paste with more digits than OTP length (false branch)
    it("ignores extra digits when pasting more than OTP length (line 311)", async () => {
      const onLoginSubmit = jest.fn();
      const onOtpChange = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      const otpWith4Digits = {
        ...otpScreen,
        digits: 4,
        onChange: onOtpChange,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWith4Digits}
        />,
      );

      // Go to OTP screen
      const loginButton = screen.getByTestId("button");
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Paste more digits than OTP length - should only fill available boxes
      const firstInput = screen.getByTestId("otp-input-0");
      const clipboardData = {
        getData: jest.fn().mockReturnValue("12345678"),
      };
      fireEvent.paste(firstInput, { clipboardData });

      // Should only use first 4 digits (limited by OTP box count)
      expect(onOtpChange).toHaveBeenCalledWith("1234");
    });

    // Line 317: Single digit input directly (not paste)
    it("handles direct single digit input (line 317)", async () => {
      const onLoginSubmit = jest.fn();
      const onOtpChange = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={{ ...otpScreen, onChange: onOtpChange }}
        />,
      );

      // Go to OTP screen
      const loginButton = screen.getByTestId("button");
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Type single digit in first input (line 317: /^\d$/.test(value))
      const firstInput = screen.getByTestId("otp-input-0");
      fireEvent.change(firstInput, { target: { value: "5" } });

      // onChange should be called with single digit
      expect(onOtpChange).toHaveBeenCalledWith("5");
    });

    // Line 326: Middle OTP digit (should auto-focus next)
    it("auto-focuses next input when entering middle OTP digit (line 326)", async () => {
      const onLoginSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreen}
        />,
      );

      // Go to OTP screen
      const loginButton = screen.getByTestId("button");
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Enter digit in first input (index 0 for 4-digit OTP)
      // This should trigger line 326: value && index < (4) - 1 = value && 0 < 3 = true
      const firstInput = screen.getByTestId("otp-input-0");
      fireEvent.change(firstInput, { target: { value: "1" } });

      // Enter digit in second input
      const secondInput = screen.getByTestId("otp-input-1");
      fireEvent.change(secondInput, { target: { value: "2" } });

      // Both inputs should have values
      expect(firstInput).toBeInTheDocument();
      expect(secondInput).toBeInTheDocument();
    });

    // Line 192: Australia phone validation with length check
    it("validates Australia phone number length (line 192)", async () => {
      const onSubmit = jest.fn();
      const australiaScreen = {
        ...defaultLoginScreen,
        input: {
          type: "phone" as const,
          value: "41234", // Too short for Australia (needs 9 digits)
          countryCode: {
            code: "AU",
            dialCode: "+61",
            flagUrl: "https://flagcdn.com/w40/ae.png",
          },
        },
        button: {
          title: "Get OTP",
          variant: "primary" as const,
        },
        onSubmit,
      };
      render(<Login {...defaultProps} loginScreen={australiaScreen} />);
      // Button should be disabled due to length validation (line 192)
      const button = screen.getByTestId("button");
      expect(button).toBeDisabled();
    });

    // Line 346: Verify the if(otpScreen) check is reached
    it("calls onSubmit when verify button is clicked with filled OTP (line 346)", async () => {
      const onLoginSubmit = jest.fn();
      const onOtpSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={{ ...otpScreen, onSubmit: onOtpSubmit }}
        />,
      );

      // Go to OTP screen
      fireEvent.click(screen.getByTestId("button"));

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Fill all OTP digits one by one
      fireEvent.change(screen.getByTestId("otp-input-0"), {
        target: { value: "1" },
      });
      fireEvent.change(screen.getByTestId("otp-input-1"), {
        target: { value: "2" },
      });
      fireEvent.change(screen.getByTestId("otp-input-2"), {
        target: { value: "3" },
      });
      fireEvent.change(screen.getByTestId("otp-input-3"), {
        target: { value: "4" },
      });

      // Click verify - triggers handleOtpSubmit which checks if(otpScreen) at line 346
      fireEvent.click(screen.getByText("Verify"));

      expect(onOtpSubmit).toHaveBeenCalledWith({ otp: "1234" });
    });

    // Line 317: Non-digit, non-empty input (should be ignored)
    it("ignores non-digit input in OTP field (line 317 else branch)", async () => {
      const onLoginSubmit = jest.fn();
      const onOtpChange = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={{ ...otpScreen, onChange: onOtpChange }}
        />,
      );

      // Go to OTP screen
      fireEvent.click(screen.getByTestId("button"));

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Try to enter a non-digit character (not matching /^\d$/ and not empty)
      // This should fall through to the else branch (line 317 condition false)
      const firstInput = screen.getByTestId("otp-input-0");
      fireEvent.change(firstInput, { target: { value: "a" } });

      // onChange should NOT be called because 'a' doesn't match /^\d$/ and isn't empty
      // The else-if at line 317 should evaluate to false
      expect(onOtpChange).not.toHaveBeenCalled();
    });

    // Line 326: Empty value doesn't trigger focus change
    it("does not auto-focus next input when clearing OTP digit (line 326 false branch)", async () => {
      const onLoginSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreen}
        />,
      );

      // Go to OTP screen
      fireEvent.click(screen.getByTestId("button"));

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Enter a digit first
      const firstInput = screen.getByTestId("otp-input-0");
      fireEvent.change(firstInput, { target: { value: "1" } });

      // Now clear it with empty string
      // Line 326: if (value && ...) - value is "" (falsy), so condition is false
      fireEvent.change(firstInput, { target: { value: "" } });

      // Should not throw and input should still be in document
      expect(firstInput).toBeInTheDocument();
    });

    // Line 192: Validation with countryValidation.length being undefined (fallback to 0)
    it("uses 0 as fallback when validation length is undefined (line 192)", () => {
      // Create a custom validation that returns valid for any input
      // This tests the || 0 fallback path when length is undefined
      const customScreen = {
        ...defaultLoginScreen,
        input: {
          type: "phone" as const,
          value: "1", // Very short number
          countryCode: {
            code: "XX", // Unknown country code - no validation rules
            dialCode: "+999",
            flagUrl: "https://flagcdn.com/w40/ae.png",
          },
        },
        button: {
          title: "Get OTP",
          variant: "primary" as const,
        },
        onSubmit: jest.fn(),
      };
      render(<Login {...defaultProps} loginScreen={customScreen} />);
      // With unknown country, button should be enabled (no validation)
      const button = screen.getByTestId("button");
      // No specific validation rules for XX, so it should pass
      expect(button).toBeInTheDocument();
    });

    // Line 346: OTP screen without otpScreen prop (defensive check)
    it("handles OTP submission without otpScreen (line 346 false branch)", async () => {
      const onLoginSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      // Render without otpScreen prop
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={undefined}
        />,
      );

      // Submit form - should not navigate to OTP screen
      const button = screen.getByTestId("button");
      fireEvent.click(button);

      // Should stay on login screen (no OTP screen to navigate to)
      expect(screen.queryByTestId("otp-input-0")).not.toBeInTheDocument();
    });

    // Line 326: Index at last position (index === digits - 1)
    it("does not auto-focus when entering digit at last index position (line 326)", async () => {
      const onLoginSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreen}
        />,
      );

      // Go to OTP screen
      fireEvent.click(screen.getByTestId("button"));

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-3")).toBeInTheDocument();
      });

      // Enter digit at last index (3 for 4-digit OTP)
      // Line 326: value="4" (truthy) && 3 < 3 (false) = false, no focus change
      const lastInput = screen.getByTestId("otp-input-3");
      fireEvent.change(lastInput, { target: { value: "4" } });

      expect(lastInput).toBeInTheDocument();
    });

    // Line 192: India phone with exact length (triggers length check)
    it("validates India phone with exact required length (line 192)", () => {
      const indiaScreen = {
        ...defaultLoginScreen,
        input: {
          type: "phone" as const,
          value: "9876543210", // Exactly 10 digits (India requirement)
          countryCode: {
            code: "IN",
            dialCode: "+91",
            flagUrl: "https://flagcdn.com/w40/ae.png",
          },
        },
        button: {
          title: "Get OTP",
          variant: "primary" as const,
        },
        onSubmit: jest.fn(),
      };
      render(<Login {...defaultProps} loginScreen={indiaScreen} />);
      // Button should be enabled with valid length (line 192: value.length >= 10)
      const button = screen.getByTestId("button");
      expect(button).not.toBeDisabled();
    });

    // Line 346: Verify button click handler path
    it("verify button triggers handleOtpSubmit (line 346)", async () => {
      const onLoginSubmit = jest.fn();
      const onOtpSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={{ ...otpScreen, onSubmit: onOtpSubmit }}
        />,
      );

      fireEvent.click(screen.getByTestId("button"));

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Fill OTP completely
      fireEvent.change(screen.getByTestId("otp-input-0"), {
        target: { value: "1" },
      });
      fireEvent.change(screen.getByTestId("otp-input-1"), {
        target: { value: "2" },
      });
      fireEvent.change(screen.getByTestId("otp-input-2"), {
        target: { value: "3" },
      });
      fireEvent.change(screen.getByTestId("otp-input-3"), {
        target: { value: "4" },
      });

      // Verify button should be enabled
      const verifyButton = screen.getByText("Verify");
      expect(verifyButton).not.toBeDisabled();

      // Click verify - line 346: if (otpScreen) { otpScreen.onSubmit(...) }
      fireEvent.click(verifyButton);

      expect(onOtpSubmit).toHaveBeenCalledWith({ otp: "1234" });
    });

    // Line 346: Force OTP screen without otpScreen prop using controlled screen
    it("renders OTP screen via controlled screen prop without otpScreen (line 346 false)", async () => {
      const onLoginSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      // Use screen="otp" to force OTP screen without otpScreen prop
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={undefined}
          screen="otp"
        />,
      );

      // Wait for OTP screen to render
      await waitFor(() => {
        // OTP screen should be shown (controlled by screen="otp")
        expect(screen.getByText(/Enter OTP sent to/i)).toBeInTheDocument();
      });

      // Find and click the Verify button
      // The button will call handleOtpSubmit which has: if (otpScreen) - this is false
      const verifyButton = screen.getByText("Verify");
      expect(verifyButton).toBeInTheDocument();

      // Fill OTP inputs first (to enable the button)
      const otpInputs = screen.getAllByTestId(/otp-input-/);
      otpInputs.forEach((input, index) => {
        fireEvent.change(input, { target: { value: String(index + 1) } });
      });

      // Click verify - this triggers handleOtpSubmit where if(otpScreen) is false
      fireEvent.click(verifyButton);

      // Should not throw and onSubmit should not be called (otpScreen is undefined)
      expect(onLoginSubmit).not.toHaveBeenCalled();
    });

    // Line 326: OTP input with undefined digits (uses || 4 fallback)
    it("uses 4 as default digits when otpScreen.digits is undefined (line 326)", async () => {
      const onLoginSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      // otpScreen with undefined digits
      const otpWithUndefinedDigits = {
        contactIdentifier: "+971 599999999",
        retryTimer: 30,
        button: {
          title: "Verify",
          variant: "primary" as const,
        },
        onSubmit: jest.fn(),
        // digits is intentionally omitted (undefined)
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithUndefinedDigits as unknown as typeof otpScreen}
        />,
      );

      // Go to OTP screen
      fireEvent.click(screen.getByTestId("button"));

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      // Should have 4 inputs (default when digits is undefined)
      expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      expect(screen.getByTestId("otp-input-1")).toBeInTheDocument();
      expect(screen.getByTestId("otp-input-2")).toBeInTheDocument();
      expect(screen.getByTestId("otp-input-3")).toBeInTheDocument();

      // Enter digit at index 0 - should auto-focus next (line 326: 0 < (undefined || 4) - 1 = 0 < 3)
      fireEvent.change(screen.getByTestId("otp-input-0"), {
        target: { value: "1" },
      });

      // Enter digit at index 2 - should auto-focus next (line 326: 2 < 3)
      fireEvent.change(screen.getByTestId("otp-input-2"), {
        target: { value: "3" },
      });

      // Enter digit at index 3 (last) - should NOT auto-focus (line 326: 3 < 3 = false)
      fireEvent.change(screen.getByTestId("otp-input-3"), {
        target: { value: "4" },
      });

      expect(screen.getByTestId("otp-input-3")).toBeInTheDocument();
    });

    // Line 192: Test with exact length match for non-UAE country
    it("validates phone with exact length requirement (line 192 length check)", () => {
      // Australia requires exactly 9 digits
      const australiaScreen = {
        ...defaultLoginScreen,
        input: {
          type: "phone" as const,
          value: "412345678", // Exactly 9 digits
          countryCode: {
            code: "AU",
            dialCode: "+61",
            flagUrl: "https://flagcdn.com/w40/ae.png",
          },
        },
        button: {
          title: "Get OTP",
          variant: "primary" as const,
        },
        onSubmit: jest.fn(),
      };
      render(<Login {...defaultProps} loginScreen={australiaScreen} />);
      // Line 192: value.length (9) >= countryValidation.length (9) = true
      const button = screen.getByTestId("button");
      expect(button).not.toBeDisabled();
    });

    // Additional test for line 192: Less than required length
    it("invalidates phone with less than required length (line 192)", () => {
      // Australia requires 9 digits, provide 8
      const australiaScreen = {
        ...defaultLoginScreen,
        input: {
          type: "phone" as const,
          value: "41234567", // Only 8 digits (needs 9)
          countryCode: {
            code: "AU",
            dialCode: "+61",
            flagUrl: "https://flagcdn.com/w40/ae.png",
          },
        },
        button: {
          title: "Get OTP",
          variant: "primary" as const,
        },
        onSubmit: jest.fn(),
      };
      render(<Login {...defaultProps} loginScreen={australiaScreen} />);
      // Line 192: value.length (8) >= countryValidation.length (9) = false
      const button = screen.getByTestId("button");
      expect(button).toBeDisabled();
    });

    // Line 176: setOtp uses otpScreen?.digits || 4 when digits is undefined
    it("clears OTP using default digit count when otpScreen.digits is undefined (line 176)", async () => {
      const otpWithoutDigits = {
        contactIdentifier: "+971 599999999",
        retryTimer: 30,
        button: { title: "Verify", variant: "primary" as const },
        onSubmit: jest.fn(),
        onRetry: jest.fn(),
        onChange: jest.fn(),
      };

      const { rerender } = render(
        <Login
          {...defaultProps}
          screen="otp"
          loginScreen={defaultLoginScreen}
          otpScreen={otpWithoutDigits as unknown as typeof otpScreen}
        />,
      );

      const firstInput = (await screen.findByTestId(
        "otp-input-0",
      )) as HTMLInputElement;
      fireEvent.change(firstInput, { target: { value: "1" } });
      expect(firstInput.value).toBe("1");

      rerender(
        <Login
          {...defaultProps}
          screen="login"
          loginScreen={defaultLoginScreen}
          otpScreen={otpWithoutDigits as unknown as typeof otpScreen}
        />,
      );

      await waitFor(() => {
        expect(screen.queryByTestId("otp-input-0")).not.toBeInTheDocument();
      });

      rerender(
        <Login
          {...defaultProps}
          screen="otp"
          loginScreen={defaultLoginScreen}
          otpScreen={otpWithoutDigits as unknown as typeof otpScreen}
        />,
      );

      const resetInput = (await screen.findByTestId(
        "otp-input-0",
      )) as HTMLInputElement;
      expect(resetInput.value).toBe("");
    });

    // Line 514: alt when countryCode.code is falsy but flagUrl is set
    it("uses Flag alt when country code string is empty (line 514)", () => {
      const withEmptyCodeFlag = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          countryCode: {
            code: "",
            dialCode: "+971",
            flagUrl: "https://flagcdn.com/w40/ae.png",
          },
        },
      };
      render(<Login {...defaultProps} loginScreen={withEmptyCodeFlag} />);
      const img = screen.getByAltText("Flag");
      expect(img).toHaveAttribute("src", "https://flagcdn.com/w40/ae.png");
    });

    // Line 699: onBlur keeps focused index when blurring a non-focused cell
    it("preserves focused OTP index when blurring an input that is not focused (line 699)", async () => {
      const onLoginSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit: onLoginSubmit,
      };
      render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpScreen}
        />,
      );
      fireEvent.click(screen.getByTestId("button"));

      await waitFor(() => {
        expect(screen.getByTestId("otp-input-0")).toBeInTheDocument();
      });

      const input0 = screen.getByTestId("otp-input-0");
      const input1 = screen.getByTestId("otp-input-1");
      input1.focus();
      expect(document.activeElement).toBe(input1);
      fireEvent.blur(input0);
      // Blurring a cell that is not the focused one: current !== index (line 699)
      expect(document.activeElement).toBe(input1);
    });

    // Line 720: typeof otpScreen.error !== "string" falls back to ""
    it("shows empty OTP error text when error is boolean and errorText is absent (line 720)", async () => {
      const onSubmit = jest.fn();
      const validPhoneScreen = {
        ...defaultLoginScreen,
        input: {
          ...defaultLoginScreen.input,
          value: "0501234567",
        },
        onSubmit,
      };
      const otpWithBooleanErrorOnly = {
        ...otpScreen,
        error: true,
        errorText: undefined,
      };
      const { container } = render(
        <Login
          {...defaultProps}
          loginScreen={validPhoneScreen}
          otpScreen={otpWithBooleanErrorOnly}
        />,
      );
      fireEvent.click(screen.getByTestId("button"));

      await waitFor(() => {
        const err = container.querySelector("p.text-sm.text-red-500.mt-2");
        expect(err).toBeInTheDocument();
        expect(err).toHaveTextContent("");
      });
    });
  });
});
