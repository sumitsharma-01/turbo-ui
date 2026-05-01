import React, { useState, useEffect, useRef } from "react";
import Modal from "@cspl/modal";
import TextInput from "@cspl/text-input";
import Button from "@cspl/button";
import SocialButton from "@cspl/social-button";
import Checkbox from "@cspl/checkbox";
import { cn } from "@/utils/cn";
import type { LoginProps, LoginScreenData, CountryCode } from "./types";

// Available countries for selection
const AVAILABLE_COUNTRIES: CountryCode[] = [
  {
    code: "AE",
    dialCode: "+971",
    flagUrl: "https://flagcdn.com/w40/ae.png",
  },
  {
    code: "IN",
    dialCode: "+91",
    flagUrl: "https://flagcdn.com/w40/in.png",
  },
  {
    code: "AU",
    dialCode: "+61",
    flagUrl: "https://flagcdn.com/w40/au.png",
  },
];

// Internal validation rules
const MOBILE_REGEX_AE = new RegExp(
  /^(0|5|5[024568]\d{0,7}|05|05[024568]\d{0,7})$/,
);

const VALIDATION_RULES = {
  phone: {
    AE: {
      regex: MOBILE_REGEX_AE,
      length: 9,
      message: "Please enter a valid UAE phone number",
    },
    IN: {
      regex: /^[6-9][0-9]{9}$/,
      length: 10,
      message:
        "Please enter a valid 10-digit Indian phone number starting with 6-9",
    },
    AU: {
      regex: /^[4][0-9]{8}$/,
      length: 9,
      message:
        "Please enter a valid 9-digit Australian mobile number starting with 4",
    },
  },
  email: {
    regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Please enter a valid email address",
  },
};

const Login: React.FC<LoginProps> = ({
  isOpen,
  onClose,
  title,
  loginScreen,
  otpScreen,
  otpTitle,
  bannerImage,
  termsText,
  className,
  width = "720px",
  screen: controlledScreen,
  onScreenChange,
  ImageLoader,
}) => {
  // Screen state - "login" or "otp" (controlled or internal)
  const [internalScreen, setInternalScreen] = useState<"login" | "otp">(
    "login",
  );

  // Use controlled screen if provided, otherwise use internal state
  const currentScreen = controlledScreen ?? internalScreen;

  // Update screen (internal or controlled)
  const updateScreen = (newScreen: "login" | "otp") => {
    if (controlledScreen === undefined) {
      // Only update internal state if not controlled
      setInternalScreen(newScreen);
    }
    // Always notify parent of screen change
    onScreenChange?.(newScreen);
  };

  // OTP state
  const [otp, setOtp] = useState<string[]>(
    Array(otpScreen?.digits || 4).fill(""),
  );
  const [retryCountdown, setRetryCountdown] = useState<number>(
    otpScreen?.retryTimer || 0,
  );
  const [focusedOtpIndex, setFocusedOtpIndex] = useState<number | null>(null);
  const previousScreenRef = useRef<typeof currentScreen>(currentScreen);

  // Internal form state
  const [inputValue, setInputValue] = useState(loginScreen.input.value || "");
  const [countryCode, setCountryCode] = useState<CountryCode | undefined>(
    loginScreen.input.countryCode ||
      (loginScreen.input.type === "phone" ? AVAILABLE_COUNTRIES[0] : undefined),
  );
  const [checkboxChecked, setCheckboxChecked] = useState(
    loginScreen.checkbox?.checked || false,
  );
  const [validationError, setValidationError] = useState<string>("");

  // Sync with external changes
  useEffect(() => {
    setInputValue(loginScreen.input.value || "");
  }, [loginScreen.input.value]);

  useEffect(() => {
    setCountryCode(loginScreen.input.countryCode);
  }, [loginScreen.input.countryCode]);

  useEffect(() => {
    setCheckboxChecked(loginScreen.checkbox?.checked || false);
  }, [loginScreen.checkbox?.checked]);

  // Sync internal screen state with controlled screen prop
  useEffect(() => {
    if (controlledScreen !== undefined) {
      setInternalScreen(controlledScreen);
    }
  }, [controlledScreen]);

  // Reset to login screen when modal closes (if not controlled)
  useEffect(() => {
    if (!isOpen && controlledScreen === undefined) {
      setInternalScreen("login");
    }
  }, [isOpen, controlledScreen]);

  // Reset OTP when digits change
  useEffect(() => {
    setOtp(Array(otpScreen?.digits || 4).fill(""));
  }, [otpScreen?.digits]);

  // Retry countdown timer
  useEffect(() => {
    if (currentScreen === "otp" && retryCountdown > 0) {
      const timer = setTimeout(() => {
        setRetryCountdown(retryCountdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [currentScreen, retryCountdown]);

  // Auto-focus first OTP input when OTP screen becomes active
  useEffect(() => {
    if (currentScreen === "otp") {
      // Small delay to ensure DOM is ready
      const timer = setTimeout(() => {
        const firstOtpInput = document.getElementById("otp-input-0");
        firstOtpInput?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  useEffect(() => {
    if (currentScreen !== "otp") {
      setFocusedOtpIndex(null);
    }
  }, [currentScreen]);

  useEffect(() => {
    if (previousScreenRef.current === "otp" && currentScreen === "login") {
      setOtp(Array(otpScreen?.digits || 4).fill(""));
    }
    previousScreenRef.current = currentScreen;
  }, [currentScreen, otpScreen?.digits]);

  // Validation function
  const validateInput = (
    value: string,
  ): { valid: boolean; message?: string } => {
    // If custom validation is provided, use it
    if (loginScreen.input.validate) {
      return loginScreen.input.validate(value, countryCode);
    }

    // Otherwise use internal validation
    if (loginScreen.input.type === "phone") {
      if (!value) {
        return { valid: false, message: "Phone number is required" };
      }
      const countryValidation =
        countryCode?.code &&
        VALIDATION_RULES.phone[
          countryCode.code as keyof typeof VALIDATION_RULES.phone
        ];
      if (countryValidation) {
        // Check regex pattern
        const matchesPattern = countryValidation.regex.test(value);

        // For UAE, the regex allows single digits (0, 5) which should not be valid
        // Require minimum length to ensure it's a complete or near-complete number
        let hasMinimumLength = true;
        if (countryCode.code === "AE") {
          // Single digits (0 or 5) should not be valid
          if (value.length === 1) {
            hasMinimumLength = false;
          }
          // Require at least 7 digits for a valid UAE number
          // This ensures the number is reasonably complete
          else if (value.length < 7) {
            hasMinimumLength = false;
          }
        } else {
          // For other countries, use the length from validation rules
          hasMinimumLength = value.length >= countryValidation.length;
        }

        const isValid = matchesPattern && hasMinimumLength;
        return {
          valid: isValid,
          message: isValid ? undefined : countryValidation.message,
        };
      }
      return { valid: true };
    } else if (loginScreen.input.type === "email") {
      if (!value) {
        return { valid: false, message: "Email is required" };
      }
      const isValid = VALIDATION_RULES.email.regex.test(value);
      return {
        valid: isValid,
        message: isValid ? undefined : VALIDATION_RULES.email.message,
      };
    }
    return { valid: true };
  };

  // Check if button should be disabled based on validation
  const isButtonDisabled = (): boolean => {
    // If explicitly disabled from props, respect that
    if (loginScreen.button.disabled) {
      return true;
    }

    // Check if input is valid
    const validation = validateInput(inputValue);
    return !validation.valid;
  };

  // Gather form data
  const getFormData = (): LoginScreenData => {
    const data: LoginScreenData = {
      checkboxChecked,
    };

    if (loginScreen.input.type === "phone") {
      data.phone = inputValue;
      data.countryCode = countryCode;
    } else {
      data.email = inputValue;
    }

    return data;
  };

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    // For phone input, only allow digits
    if (loginScreen.input.type === "phone") {
      value = value.replace(/\D/g, "");
    }

    setInputValue(value);

    // Clear validation error on change
    if (validationError) {
      setValidationError("");
    }

    if (loginScreen.onChange) {
      const data = getFormData();
      if (loginScreen.input.type === "phone") {
        data.phone = value;
      } else {
        data.email = value;
      }
      loginScreen.onChange(data);
    }
  };

  // Handle checkbox change
  const handleCheckboxChange = (checked: boolean) => {
    setCheckboxChecked(checked);
    if (loginScreen.onChange) {
      const data = getFormData();
      data.checkboxChecked = checked;
      loginScreen.onChange(data);
    }
  };

  // Handle submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate input before submitting
    const validation = validateInput(inputValue);
    if (!validation.valid) {
      setValidationError(validation.message || "Invalid input");
      return;
    }

    loginScreen.onSubmit(getFormData());

    // Switch to OTP screen if configured
    if (otpScreen) {
      updateScreen("otp");
      setRetryCountdown(otpScreen.retryTimer || 0);
      setOtp(Array(otpScreen.digits || 4).fill(""));
    }
  };

  // Handle OTP paste - captures full clipboard content
  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData("text");
    // Extract only digits from pasted content
    const digits = pastedText
      .replace(/\D/g, "")
      .slice(0, otpScreen?.digits || 4);

    if (digits.length > 0) {
      const newOtp = [...otp];
      digits.split("").forEach((char, i) => {
        /* istanbul ignore else - defensive check, digits already sliced to otp length */
        if (i < newOtp.length) {
          newOtp[i] = char;
        }
      });
      setOtp(newOtp);
      if (otpScreen?.onChange) {
        otpScreen.onChange(newOtp.join(""));
      }
      // Focus last filled input or last input if complete
      const lastFilledIndex = Math.min(digits.length - 1, newOtp.length - 1);
      const nextInput = document.getElementById(`otp-input-${lastFilledIndex}`);
      nextInput?.focus();
    }
  };

  // Handle OTP input change
  const handleOtpChange = (index: number, value: string) => {
    // Only allow single digit input (paste is handled by onPaste)
    if (/^\d$/.test(value) || value === "") {
      // Handle single digit
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (otpScreen?.onChange) {
        otpScreen.onChange(newOtp.join(""));
      }
      // Move to next input
      if (value && index < (otpScreen?.digits || 4) - 1) {
        const nextInput = document.getElementById(`otp-input-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  // Handle OTP backspace
  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-input-${index - 1}`);
      prevInput?.focus();
    }
  };

  // Handle OTP submit
  const handleOtpSubmit = () => {
    if (otpScreen) {
      otpScreen.onSubmit({ otp: otp.join("") });
    }
  };

  // Handle retry
  const handleRetry = () => {
    if (otpScreen?.onRetry) {
      otpScreen.onRetry();
      setRetryCountdown(otpScreen.retryTimer || 0);
    }
  };

  // Check if OTP is complete
  const isOtpComplete = otp.every((digit) => digit !== "");

  // Handle close
  const handleClose = () => {
    updateScreen("login");
    setOtp(Array(otpScreen?.digits || 4).fill(""));
    onClose?.();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      width={width}
      childrenClassName="p-0 bg-transparent rounded-none"
      id="login-modal-portal"
    >
      <div
        className={cn(
          "relative bg-white rounded-2xl shadow-xl overflow-hidden flex w-full h-106",
          className,
        )}
        onClick={(e) => e.stopPropagation()}
        data-testid="login-modal-content"
      >
        {/* Left Side - Banner */}
        {bannerImage?.url && (
          <div className="hidden md:flex md:w-90 bg-brand-blue-300 relative overflow-hidden">
            {ImageLoader ? (
              <ImageLoader
                src={bannerImage.url}
                alt={bannerImage.alt || "Login banner"}
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={bannerImage.url}
                alt={bannerImage.alt || "Login banner"}
                className="w-full h-full object-cover"
              />
            )}
          </div>
        )}

        {/* Right Side - Content */}
        <div
          className={cn(
            "flex-1 relative flex flex-col",
            bannerImage?.url ? "md:w-90" : "w-full",
          )}
        >
          {/* Header */}
          <div className="relative px-3 py-4 border-b border-slate-200">
            <div className="flex items-center gap-2">
              {/* Back arrow for OTP screen */}
              {currentScreen === "otp" && (
                <button
                  type="button"
                  aria-label="Back to login"
                  onClick={() => updateScreen("login")}
                  className="text-slate-900 cursor-pointer flex items-center hover:text-slate-600 transition-colors"
                  data-testid="login-back-button"
                >
                  <i className="arrow-left-outline text-xl" />
                </button>
              )}
              <h5 className="text-fs-200 font-semibold text-slate-900">
                {currentScreen === "login" ? title : otpTitle || title}
              </h5>
            </div>
            {/* Close Button */}
            <button
              type="button"
              aria-label="Close modal"
              onClick={handleClose}
              className="absolute top-4 right-3 text-slate-900 cursor-pointer hover:text-slate-600 transition-colors"
              data-testid="login-modal-close"
            >
              <i className="cross-large-outline text-xl" />
            </button>
          </div>

          {/* Content Area */}
          <div className="px-3 py-4 overflow-auto flex-1">
            <div className="flex flex-col gap-3 h-full">
              {currentScreen === "login" ? (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-3 h-full justify-between"
                >
                  <div className="flex flex-col gap-3">
                    {/* Input Field */}
                    <div className="flex flex-col gap-2">
                      {loginScreen.input.type === "phone" && countryCode ? (
                        <div className="flex flex-col gap-2">
                          {loginScreen.input.label && (
                            <label className="text-sm font-medium text-slate-700">
                              {loginScreen.input.label}
                            </label>
                          )}
                          <div className="flex gap-2 w-full">
                            {/* Country Code Display - Read Only (Non-interactive) */}
                            <div className="pointer-events-none inline-flex items-center gap-2">
                              <span className="inline-flex items-center gap-2 rounded-lego-input-lg border border-slate-300 px-120 py-80 text-fs-170 text-slate-900 bg-white">
                                {countryCode.flagUrl && (
                                  <span
                                    data-testid="left-image"
                                    className="inline-flex items-center justify-center"
                                  >
                                    <img
                                      src={countryCode.flagUrl}
                                      alt={
                                        countryCode.code
                                          ? `${countryCode.code} flag`
                                          : "Flag"
                                      }
                                      className="w-4 h-4 object-cover rounded-full"
                                    />
                                  </span>
                                )}
                                <span>{countryCode.dialCode}</span>
                              </span>
                            </div>
                            {/* Phone Number Input */}
                            <div className="flex-1 min-w-0">
                              <TextInput
                                configuration={{
                                  value: loginScreen.input.value || inputValue,
                                  placeholder:
                                    loginScreen.input.placeholder ||
                                    "99998 99999",
                                  error:
                                    loginScreen.input.error ||
                                    !!validationError,
                                  errorText:
                                    loginScreen.input.errorText ||
                                    validationError,
                                  type: "tel",
                                  size: "large",
                                }}
                                onChange={handleInputChange}
                              />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-2">
                          {loginScreen.input.label && (
                            <label className="text-sm font-medium text-slate-700">
                              {loginScreen.input.label}
                            </label>
                          )}
                          <TextInput
                            configuration={{
                              value: loginScreen.input.value || inputValue,
                              placeholder:
                                loginScreen.input.placeholder ||
                                "name@email.com",
                              error:
                                loginScreen.input.error || !!validationError,
                              errorText:
                                loginScreen.input.errorText || validationError,
                              type: "email",
                              size: "large",
                            }}
                            onChange={handleInputChange}
                          />
                        </div>
                      )}
                    </div>

                    {/* Optional Checkbox */}
                    {loginScreen.checkbox && (
                      <div className="flex items-center gap-2">
                        <Checkbox
                          checked={checkboxChecked}
                          onChange={handleCheckboxChange}
                          size="sm"
                          id="login-checkbox"
                        />
                        <label
                          htmlFor="login-checkbox"
                          className="text-sm text-slate-700 cursor-pointer flex-1"
                        >
                          {loginScreen.checkbox.title}{" "}
                          {loginScreen.checkbox.linkText && (
                            <a
                              href={loginScreen.checkbox.linkUrl || "#"}
                              className="text-brand-blue-300 hover:underline"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {loginScreen.checkbox.linkText}
                            </a>
                          )}
                        </label>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-3">
                    {/* Submit Button */}
                    <Button
                      cta={{
                        text: loginScreen.button.title,
                        variant: loginScreen.button.variant || "primary",
                        size: "large",
                        type: "submit",
                      }}
                      disabled={isButtonDisabled()}
                      isLoading={loginScreen.button.isLoading}
                      loadingText={loginScreen.button.loadingText}
                    />

                    {/* OR Divider */}
                    {loginScreen.showOr &&
                      loginScreen.socialButtons &&
                      loginScreen.socialButtons.length > 0 && (
                        <div className="flex items-center gap-4 my-4">
                          <div className="flex-1 h-px bg-slate-200" />
                          <span className="text-sm font-medium text-slate-500">
                            OR
                          </span>
                          <div className="flex-1 h-px bg-slate-200" />
                        </div>
                      )}

                    {/* Social Login Buttons */}
                    {loginScreen.socialButtons &&
                      loginScreen.socialButtons.length > 0 && (
                        <div
                          className={cn(
                            "flex w-full gap-4",
                            loginScreen.socialButtons.length === 1
                              ? "flex-col"
                              : "items-center justify-between",
                          )}
                        >
                          {loginScreen.socialButtons.map((social) => (
                            <SocialButton
                              key={social.provider}
                              cta={{
                                text: social.text || "",
                                variant: "default",
                                size: "large",
                                type: "button",
                                leadingIcon:
                                  social.leftIcon?.url ||
                                  "https://developers.google.com/identity/images/g-logo.png",
                              }}
                              onClick={social.onClick}
                              className={cn(
                                loginScreen.socialButtons?.length === 1
                                  ? ""
                                  : "flex-1",
                                !social.text &&
                                  "justify-center [&_span]:hidden h-12",
                              )}
                            />
                          ))}
                        </div>
                      )}
                    {/* Terms and Conditions */}
                    {termsText && (
                      <div
                        className="[&_p]:text-sm [&_p]:text-slate-500 [&_p]:leading-relaxed [&_a]:text-brand-blue-300 [&_a]:underline [&_a]:hover:text-brand-blue-400 [&_a]:transition-colors"
                        data-testid="login-terms"
                      >
                        {termsText}
                      </div>
                    )}
                  </div>
                </form>
              ) : (
                /* OTP Screen */
                <div className="flex flex-col gap-2">
                  {/* OTP Message */}
                  <p className="text-fs-150 text-slate-900">
                    Enter OTP sent to{" "}
                    <span className="font-semibold">
                      {otpScreen?.contactIdentifier || inputValue}
                    </span>
                  </p>

                  {/* OTP Input Boxes */}
                  <div className="flex items-center border rounded-xl border-slate-200 p-4 h-400">
                    {otp.map((digit, index) => (
                      <React.Fragment key={index}>
                        <div className="relative flex-1 flex justify-center">
                          <input
                            id={`otp-input-${index}`}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            value={digit}
                            onChange={(e) =>
                              handleOtpChange(index, e.target.value)
                            }
                            onKeyDown={(e) => handleOtpKeyDown(index, e)}
                            onPaste={handleOtpPaste}
                            onFocus={() => setFocusedOtpIndex(index)}
                            onBlur={() => {
                              setFocusedOtpIndex((current) =>
                                current === index ? null : current,
                              );
                            }}
                            placeholder={focusedOtpIndex === index ? "" : "-"}
                            className={cn(
                              "w-full text-center text-xl font-semibold bg-transparent placeholder:text-slate-400 focus:outline-none focus:ring-0 transition-colors",
                              otpScreen?.error
                                ? "border-red-500 focus:border-red-500"
                                : "border-slate-300 focus:border-brand-blue-300",
                            )}
                            data-testid={`otp-input-${index}`}
                          />
                        </div>
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Error Message */}
                  {otpScreen?.error && (
                    <p className="text-sm text-red-500 mt-2">
                      {otpScreen.errorText ||
                        (typeof otpScreen.error === "string"
                          ? otpScreen.error
                          : "")}
                    </p>
                  )}

                  {/* Resend OTP Button */}
                  <p className="text-sm text-slate-500 mt-4">
                    {retryCountdown > 0 ? (
                      <>
                        OTP sent. Retry in{" "}
                        <span className="text-green-800 font-semibold">
                          {retryCountdown} seconds{" "}
                        </span>
                      </>
                    ) : (
                      <>
                        Didn't receive OTP?{" "}
                        <button
                          type="button"
                          onClick={handleRetry}
                          className="text-brand-blue-300 font-semibold hover:underline cursor-pointer"
                          data-testid="otp-retry-button"
                        >
                          Resend OTP
                        </button>
                      </>
                    )}
                  </p>

                  {/* Verify Button */}
                  <Button
                    cta={{
                      text: otpScreen?.button.title || "Verify",
                      variant: otpScreen?.button.variant || "primary",
                      size: "large",
                      type: "button",
                    }}
                    disabled={!isOtpComplete || otpScreen?.button.disabled}
                    isLoading={otpScreen?.button.isLoading}
                    loadingText={otpScreen?.button.loadingText}
                    onClick={handleOtpSubmit}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default Login;
export type {
  LoginProps,
  Media,
  LoginScreen,
  LoginScreenData,
  OTPScreen,
  OTPScreenData,
  SocialButton,
  SocialProvider,
} from "./types";
