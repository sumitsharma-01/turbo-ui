import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import OtpInput from "./index";

describe("OtpInput", () => {
  it("renders container with test id", () => {
    render(<OtpInput configuration={{ value: "" }} />);
    expect(screen.getByTestId("otp-input-container")).toBeInTheDocument();
  });

  it("renders 6 slots by default", () => {
    render(<OtpInput configuration={{ value: "" }} />);
    expect(screen.getByTestId("otp-input-slot-0")).toBeInTheDocument();
    expect(screen.getByTestId("otp-input-slot-5")).toBeInTheDocument();
    expect(screen.queryByTestId("otp-input-slot-6")).not.toBeInTheDocument();
  });

  it("renders custom digits count", () => {
    render(<OtpInput configuration={{ value: "", digits: 4 }} />);
    expect(screen.getByTestId("otp-input-slot-0")).toBeInTheDocument();
    expect(screen.getByTestId("otp-input-slot-3")).toBeInTheDocument();
    expect(screen.queryByTestId("otp-input-slot-4")).not.toBeInTheDocument();
  });

  it("displays value across slots", () => {
    render(<OtpInput configuration={{ value: "123456" }} />);
    expect(screen.getByTestId("otp-input-slot-0")).toHaveValue("1");
    expect(screen.getByTestId("otp-input-slot-5")).toHaveValue("6");
  });

  it("shows message when contactIdentifier is provided", () => {
    render(
      <OtpInput
        configuration={{
          value: "",
          contactIdentifier: "user@example.com",
        }}
      />,
    );
    expect(screen.getByTestId("otp-input-message")).toHaveTextContent(
      "OTP sent to user@example.com",
    );
    expect(screen.getByText("user@example.com")).toHaveClass(
      "text-label-2-semibold",
    );
  });

  it("shows custom messageText when provided", () => {
    render(
      <OtpInput
        configuration={{
          value: "",
          messageText: "Enter code sent to your phone",
        }}
      />,
    );
    expect(screen.getByTestId("otp-input-message")).toHaveTextContent(
      "Enter code sent to your phone",
    );
  });

  it("prefers messageText over contactIdentifier", () => {
    render(
      <OtpInput
        configuration={{
          value: "",
          contactIdentifier: "a@b.com",
          messageText: "Custom message",
        }}
      />,
    );
    expect(screen.getByTestId("otp-input-message")).toHaveTextContent(
      "Custom message",
    );
  });

  it("shows label from widgetHeader when no message", () => {
    render(
      <OtpInput
        configuration={{ value: "" }}
        widgetHeader={{ title: "Verification code" }}
      />,
    );
    expect(screen.getByText("Verification code")).toBeInTheDocument();
    expect(screen.queryByTestId("otp-input-message")).not.toBeInTheDocument();
  });

  it("shows required indicator when isRequired", () => {
    render(
      <OtpInput
        configuration={{ value: "", isRequired: true }}
        widgetHeader={{ title: "Code" }}
      />,
    );
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it("shows helper text", () => {
    render(
      <OtpInput
        configuration={{
          value: "",
          helperText: "Check your email",
        }}
      />,
    );
    expect(screen.getByText("Check your email")).toBeInTheDocument();
  });

  it("shows error text when error is true", () => {
    render(
      <OtpInput
        configuration={{
          value: "",
          error: true,
          errorText: "Invalid OTP",
          helperText: "Helper",
        }}
      />,
    );
    expect(screen.getByText("Invalid OTP")).toBeInTheDocument();
    expect(screen.queryByText("Helper")).not.toBeInTheDocument();
  });

  it("calls onChange when digit is entered", () => {
    const onChange = jest.fn();
    render(<OtpInput configuration={{ value: "" }} onChange={onChange} />);
    fireEvent.change(screen.getByTestId("otp-input-slot-0"), {
      target: { value: "5" },
    });
    expect(onChange).toHaveBeenCalledWith("5");
  });

  it("calls onComplete when all digits are filled", () => {
    const onComplete = jest.fn();
    render(
      <OtpInput
        configuration={{ value: "12345", digits: 6 }}
        onComplete={onComplete}
      />,
    );
    fireEvent.change(screen.getByTestId("otp-input-slot-5"), {
      target: { value: "6" },
    });
    expect(onComplete).toHaveBeenCalledWith("123456");
  });

  it("does not call onComplete when not all digits filled", () => {
    const onComplete = jest.fn();
    render(<OtpInput configuration={{ value: "" }} onComplete={onComplete} />);
    fireEvent.change(screen.getByTestId("otp-input-slot-0"), {
      target: { value: "1" },
    });
    expect(onComplete).not.toHaveBeenCalled();
  });

  it("filters non-digits on input", () => {
    const onChange = jest.fn();
    render(<OtpInput configuration={{ value: "" }} onChange={onChange} />);
    fireEvent.change(screen.getByTestId("otp-input-slot-0"), {
      target: { value: "a" },
    });
    expect(onChange).not.toHaveBeenCalled();
  });

  it("moves focus to next slot on digit entry", () => {
    render(<OtpInput configuration={{ value: "" }} />);
    const first = screen.getByTestId("otp-input-slot-0");
    fireEvent.change(first, { target: { value: "1" } });
    expect(document.activeElement).toBe(screen.getByTestId("otp-input-slot-1"));
  });

  it("moves focus to previous slot on backspace when current is empty", () => {
    render(<OtpInput configuration={{ value: "1" }} />);
    const second = screen.getByTestId("otp-input-slot-1");
    second.focus();
    expect(document.activeElement).toBe(second);
    fireEvent.keyDown(second, { key: "Backspace" });
    expect(document.activeElement).toBe(screen.getByTestId("otp-input-slot-0"));
  });

  it("does not move focus on backspace when current has value", () => {
    render(<OtpInput configuration={{ value: "12" }} />);
    const second = screen.getByTestId("otp-input-slot-1");
    second.focus();
    fireEvent.keyDown(second, { key: "Backspace" });
    expect(document.activeElement).toBe(second);
  });

  it("handles paste and fills slots", () => {
    const onChange = jest.fn();
    render(
      <OtpInput configuration={{ value: "", digits: 6 }} onChange={onChange} />,
    );
    const first = screen.getByTestId("otp-input-slot-0");
    fireEvent.paste(first, {
      clipboardData: { getData: () => "123456" },
    });
    expect(onChange).toHaveBeenCalledWith("123456");
  });

  it("filters non-digits on paste", () => {
    const onChange = jest.fn();
    render(
      <OtpInput configuration={{ value: "", digits: 6 }} onChange={onChange} />,
    );
    const first = screen.getByTestId("otp-input-slot-0");
    fireEvent.paste(first, {
      clipboardData: { getData: () => "12a34b56" },
    });
    expect(onChange).toHaveBeenCalledWith("123456");
  });

  it("does not call onChange when disabled and change attempted", () => {
    const onChange = jest.fn();
    render(
      <OtpInput
        configuration={{ value: "", isDisabled: true }}
        onChange={onChange}
      />,
    );
    fireEvent.change(screen.getByTestId("otp-input-slot-0"), {
      target: { value: "1" },
    });
    expect(onChange).not.toHaveBeenCalled();
  });

  it("does not handle paste when disabled", () => {
    const onChange = jest.fn();
    render(
      <OtpInput
        configuration={{ value: "", isDisabled: true }}
        onChange={onChange}
      />,
    );
    const first = screen.getByTestId("otp-input-slot-0");
    fireEvent.paste(first, {
      clipboardData: { getData: () => "123456" },
    });
    expect(onChange).not.toHaveBeenCalled();
  });

  it("disables slots when isDisabled", () => {
    render(<OtpInput configuration={{ value: "", isDisabled: true }} />);
    expect(screen.getByTestId("otp-input-slot-0")).toBeDisabled();
  });

  it("focuses first slot when wrapper is clicked", () => {
    render(<OtpInput configuration={{ value: "" }} />);
    const firstSlot = screen.getByTestId("otp-input-slot-0");
    const wrapper = firstSlot.closest(".cursor-text");
    expect(wrapper).toBeInTheDocument();
    fireEvent.click(wrapper!);
    expect(document.activeElement).toBe(firstSlot);
  });

  it("does not focus when disabled and container clicked", () => {
    render(<OtpInput configuration={{ value: "", isDisabled: true }} />);
    fireEvent.click(screen.getByTestId("otp-input-container"));
    expect(document.activeElement).not.toBe(
      screen.getByTestId("otp-input-slot-0"),
    );
  });

  it("calls onFocus when a slot is focused", () => {
    const onFocus = jest.fn();
    render(<OtpInput configuration={{ value: "" }} onFocus={onFocus} />);
    fireEvent.focus(screen.getByTestId("otp-input-slot-0"));
    expect(onFocus).toHaveBeenCalled();
  });

  it("calls onBlur when a slot loses focus", () => {
    const onBlur = jest.fn();
    render(<OtpInput configuration={{ value: "" }} onBlur={onBlur} />);
    fireEvent.focus(screen.getByTestId("otp-input-slot-0"));
    fireEvent.blur(screen.getByTestId("otp-input-slot-0"));
    expect(onBlur).toHaveBeenCalled();
  });

  it("applies custom className", () => {
    render(<OtpInput configuration={{ value: "" }} className="custom-otp" />);
    expect(screen.getByTestId("otp-input-container")).toHaveClass("custom-otp");
  });

  it("uses custom placeholder", () => {
    render(<OtpInput configuration={{ value: "", placeholder: "0" }} />);
    expect(screen.getByTestId("otp-input-slot-0")).toHaveAttribute(
      "placeholder",
      "0",
    );
  });

  it("takes only last character when multiple digits typed in one slot", () => {
    const onChange = jest.fn();
    render(<OtpInput configuration={{ value: "1" }} onChange={onChange} />);
    fireEvent.change(screen.getByTestId("otp-input-slot-1"), {
      target: { value: "23" },
    });
    expect(onChange).toHaveBeenCalledWith("13");
  });

  it("renders with value longer than digits truncated", () => {
    render(<OtpInput configuration={{ value: "123456789", digits: 6 }} />);
    expect(screen.getByTestId("otp-input-slot-5")).toHaveValue("6");
  });
});
