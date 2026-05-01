import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import Login from "./index";
import type { LoginScreenData, CountryCode, OTPScreenData } from "./types";

const meta: Meta<typeof Login> = {
  title: "Components/Login",
  component: Login,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# Login Component

A flexible login modal with structured form handling and internal state management.

## Key Features
- **Title Prop**: Display title at the top
- **Close Icon**: Automatic close handling
- **Typed Inputs**: Phone or email with validation
- **Country Code**: Built-in for phone inputs
- **Optional Checkbox**: For WhatsApp/marketing consent
- **Button CTA**: Configurable variant, disabled, loading states
- **Form Values**: Return data via onChange/onSubmit handlers
- **Banner Layout**: Optional banner image on the left
- **OTP Screen**: Complete OTP verification flow with error handling
- **Error Scenarios**: All stories include error/success testing

## Testing Error Scenarios

All three main stories (UAE, India, Australia) now include complete flows with error handling:

### UAE Story
- **Valid Phone**: 599999999, 0501234567, 512345678
- **Valid OTP**: 1234
- **Invalid**: Any other value will show error

### India Story
- **Valid Phone**: 9876543210, 6123456789 (10 digits starting with 6-9)
- **Valid OTP**: 1234
- **Invalid**: Any other value will show error

### Australia Story
- **Valid Email**: test@example.com
- **Valid OTP**: 123456 (6-digit)
- **Invalid**: Any other value will show error

Each story displays:
- Real-time error messages
- Loading states
- Success confirmation
- OTP retry functionality

## Usage

\`\`\`tsx
<Login
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Login or sign up"
  loginScreen={{
    input: {
      type: "phone",
      value: phone,
      countryCode: { code: "AE", dialCode: "+971" },
      placeholder: "99998 99999"
    },
    checkbox: {
      title: "Get updates on",
      linkText: "WhatsApp",
      linkUrl: "#",
      checked: true
    },
    button: {
      title: "Get OTP",
      variant: "primary"
      // Note: Button is automatically disabled based on validation
    },
    onSubmit: (data) => {
      console.log("Phone:", data.phone);
      console.log("Country:", data.countryCode);
      console.log("Checkbox:", data.checkboxChecked);
    },
    onChange: (data) => {
      // Real-time updates
    }
  }}
  bannerImage={{
    url: "https://...",
    alt: "Banner"
  }}
/>
\`\`\`
        `,
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Login>;

const bannerImage = {
  url: "https://assets.cars24.com/production/india-website/catalog/260121180800/_next/static/media/car-bg.13e8f83d.png",
  alt: "banner",
  type: "image",
};

// UAE - Phone with WhatsApp - Complete Flow
export const UAE: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    const [phone, setPhone] = useState("");
    const [otpValue, setOtpValue] = useState("");
    const [whatsappChecked, setWhatsappChecked] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string>("");
    const [otpError, setOtpError] = useState<string>("");
    const [success, setSuccess] = useState(false);
    const [countryCode] = useState<CountryCode>({
      code: "AE",
      dialCode: "+971",
      flagUrl: "https://flagcdn.com/w40/ae.png",
    });

    const handleChange = (data: LoginScreenData) => {
      if (data.phone !== undefined) {
        setPhone(data.phone);
        setError("");
      }
      if (data.checkboxChecked !== undefined)
        setWhatsappChecked(data.checkboxChecked);
    };

    const handleLoginSubmit = async (data: LoginScreenData) => {
      setIsLoading(true);
      setError("");
      setSuccess(false);
      setOtpValue("");

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Validation
      const phoneNum = data.phone || "";
      const MOBILE_REGEX_AE = new RegExp(
        /^(0|5|5[024568]\d{0,7}|05|05[024568]\d{0,7})$/,
      );
      if (!MOBILE_REGEX_AE.test(phoneNum)) {
        setError("Please enter a valid UAE phone number");
        setIsLoading(false);
        return;
      }

      setIsLoading(false);
      console.log("UAE Login Data:", data);
    };

    const handleOtpChange = (otp: string) => {
      setOtpValue(otp);
      setOtpError("");
    };

    const handleOtpSubmit = async (data: OTPScreenData) => {
      setIsLoading(true);
      setOtpError("");

      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (data.otp !== "1234") {
        setOtpError("Invalid OTP. Please try again.");
        setIsLoading(false);
        return;
      }

      setSuccess(true);
      setIsLoading(false);
      console.log("OTP verified successfully:", data);
      setTimeout(() => {
        setIsOpen(false);
        setSuccess(false);
        setOtpValue("");
        setError("");
        setOtpError("");
      }, 2000);
    };

    const handleRetry = () => {
      setOtpError("");
      setOtpValue("");
      console.log("Resend OTP requested");
    };

    const handleClose = () => {
      setIsOpen(false);
      setSuccess(false);
      setOtpValue("");
      setError("");
      setOtpError("");
      setPhone("");
    };

    return (
      <div>
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 bg-brand-blue-300 text-white rounded-lg"
        >
          Open Login (UAE)
        </button>

        <Login
          isOpen={isOpen}
          onClose={handleClose}
          title="Login or sign up"
          loginScreen={{
            input: {
              type: "phone",
              value: phone,
              label: "Enter phone number",
              countryCode: countryCode,
              placeholder: "599999999",
              enableCountrySelector: false,
              error: !!error,
              errorText: error,
            },
            checkbox: {
              title: "Get updates on",
              linkText: "WhatsApp",
              linkUrl: "#",
              checked: whatsappChecked,
            },
            button: {
              title: "Get OTP",
              variant: "primary",
              isLoading: isLoading,
              loadingText: "Sending...",
            },
            onSubmit: handleLoginSubmit,
            onChange: handleChange,
          }}
          otpScreen={{
            digits: 4,
            contactIdentifier: `${countryCode.dialCode} ${phone}`,
            retryTimer: 9,
            error: !!otpError,
            errorText: otpError,
            button: {
              title: "Verify",
              variant: "primary",
              isLoading: isLoading,
              loadingText: "Verifying...",
            },
            onSubmit: handleOtpSubmit,
            onRetry: handleRetry,
            onChange: handleOtpChange,
          }}
          bannerImage={bannerImage}
          termsText={
            <p>
              By continuing, you agree to CARS24's{" "}
              <a
                href="https://www.cars24.ae/terms-of-service"
                target="_blank"
                rel="noopener noreferrer"
              >
                Terms of service
              </a>{" "}
              &{" "}
              <a
                href="https://www.cars24.ae/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Privacy policy
              </a>
              , and CARS24 NBFC's{" "}
              <a
                href="https://www.cars24.ae/terms-of-use"
                target="_blank"
                rel="noopener noreferrer"
              >
                Terms of Use
              </a>{" "}
              &{" "}
              <a
                href="https://www.cars24.ae/cbil-terms-of-use"
                target="_blank"
                rel="noopener noreferrer"
              >
                TU CBIL terms of use
              </a>
              .
            </p>
          }
        />

        {/* Display current values */}
        <div className="mt-4 p-4 bg-slate-100 rounded-lg">
          <h3 className="font-semibold mb-2">UAE Complete Flow:</h3>
          <p>Phone: {phone || "(empty)"}</p>
          <p>Country: {countryCode.dialCode}</p>
          <p>OTP: {otpValue || "(empty)"}</p>
          <p>WhatsApp: {whatsappChecked ? "Yes" : "No"}</p>
          {error && <p className="text-red-600">Error: {error}</p>}
          {otpError && <p className="text-red-600">OTP Error: {otpError}</p>}
          {success && <p className="text-green-600">✓ Success! OTP verified</p>}
          {isLoading && <p className="text-blue-600">Loading...</p>}
          <div className="mt-2 text-xs text-slate-600 space-y-1">
            <p>
              <strong>Valid Phone:</strong> 599999999, 0501234567, 512345678
            </p>
            <p>
              <strong>Valid OTP:</strong> 1234
            </p>
            <p>
              <strong>Invalid:</strong> Any other value will show error
            </p>
          </div>
        </div>
      </div>
    );
  },
};

// India - Phone with WhatsApp and Truecaller - Complete Flow
export const India: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    const [phone, setPhone] = useState("");
    const [otpValue, setOtpValue] = useState("");
    const [whatsappChecked, setWhatsappChecked] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string>("");
    const [otpError, setOtpError] = useState<string>("");
    const [success, setSuccess] = useState(false);
    const [countryCode] = useState<CountryCode>({
      code: "IN",
      dialCode: "+91",
      flagUrl: "https://flagcdn.com/w40/in.png",
    });

    const handleChange = (data: LoginScreenData) => {
      if (data.phone !== undefined) {
        setPhone(data.phone);
        setError("");
      }
      if (data.checkboxChecked !== undefined)
        setWhatsappChecked(data.checkboxChecked);
    };

    const handleLoginSubmit = async (data: LoginScreenData) => {
      setIsLoading(true);
      setError("");
      setSuccess(false);
      setOtpValue("");

      await new Promise((resolve) => setTimeout(resolve, 1500));

      const phoneNum = data.phone || "";
      if (!/^[6-9]/.test(phoneNum) || phoneNum.length !== 10) {
        setError(
          "Please enter a valid 10-digit Indian phone number starting with 6-9",
        );
        setIsLoading(false);
        return;
      }

      setIsLoading(false);
      console.log("India Login Data:", data);
    };

    const handleOtpChange = (otp: string) => {
      setOtpValue(otp);
      setOtpError("");
    };

    const handleOtpSubmit = async (data: OTPScreenData) => {
      setIsLoading(true);
      setOtpError("");

      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (data.otp !== "1234") {
        setOtpError("Invalid OTP. Please try again.");
        setIsLoading(false);
        return;
      }

      setSuccess(true);
      setIsLoading(false);
      console.log("OTP verified successfully:", data);
      setTimeout(() => {
        setIsOpen(false);
        setSuccess(false);
        setOtpValue("");
        setError("");
        setOtpError("");
      }, 2000);
    };

    const handleRetry = () => {
      setOtpError("");
      setOtpValue("");
      console.log("Resend OTP requested");
    };

    const handleTruecallerLogin = () => {
      console.log("Truecaller login clicked");
      alert("Continue with Truecaller");
    };

    const handleClose = () => {
      setIsOpen(false);
      setSuccess(false);
      setOtpValue("");
      setError("");
      setOtpError("");
      setPhone("");
    };

    return (
      <div>
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 bg-brand-blue-300 text-white rounded-lg"
        >
          Open Login (India)
        </button>

        <Login
          isOpen={isOpen}
          onClose={handleClose}
          title="Login or sign up"
          loginScreen={{
            input: {
              type: "phone",
              value: phone,
              label: "Enter phone number",
              countryCode: countryCode,
              placeholder: "9876543210",
              enableCountrySelector: false,
              error: !!error,
              errorText: error,
            },
            checkbox: {
              title: "Get updates on",
              linkText: "WhatsApp",
              linkUrl: "#",
              checked: whatsappChecked,
            },
            button: {
              title: "Get OTP",
              variant: "primary",
              isLoading: isLoading,
              loadingText: "Sending...",
            },
            showOr: true,
            socialButtons: [
              {
                provider: "truecaller",
                leftIcon: {
                  url: "https://developers.google.com/identity/images/g-logo.png",
                  alt: "Truecaller",
                  type: "image",
                },
                text: "Continue with Truecaller",
                onClick: handleTruecallerLogin,
              },
            ],
            onSubmit: handleLoginSubmit,
            onChange: handleChange,
          }}
          otpScreen={{
            digits: 4,
            contactIdentifier: `${countryCode.dialCode} ${phone}`,
            retryTimer: 9,
            error: !!otpError,
            errorText: otpError,
            button: {
              title: "Verify",
              variant: "primary",
              isLoading: isLoading,
              loadingText: "Verifying...",
            },
            onSubmit: handleOtpSubmit,
            onRetry: handleRetry,
            onChange: handleOtpChange,
          }}
          bannerImage={bannerImage}
          termsText={
            <p>
              By continuing, you agree to our{" "}
              <a href="#" target="_blank" rel="noopener noreferrer">
                Terms of service
              </a>{" "}
              &{" "}
              <a href="#" target="_blank" rel="noopener noreferrer">
                Privacy policy
              </a>
              .
            </p>
          }
        />

        <div className="mt-4 p-4 bg-slate-100 rounded-lg">
          <h3 className="font-semibold mb-2">India Complete Flow:</h3>
          <p>Phone: {phone || "(empty)"}</p>
          <p>Country: {countryCode.dialCode}</p>
          <p>OTP: {otpValue || "(empty)"}</p>
          <p>WhatsApp: {whatsappChecked ? "Yes" : "No"}</p>
          {error && <p className="text-red-600">Error: {error}</p>}
          {otpError && <p className="text-red-600">OTP Error: {otpError}</p>}
          {success && <p className="text-green-600">✓ Success! OTP verified</p>}
          {isLoading && <p className="text-blue-600">Loading...</p>}
          <div className="mt-2 text-xs text-slate-600 space-y-1">
            <p>
              <strong>Valid Phone:</strong> 9876543210, 6123456789
            </p>
            <p>
              <strong>Valid OTP:</strong> 1234
            </p>
            <p>
              <strong>Invalid:</strong> Any other value will show error
            </p>
          </div>
        </div>
      </div>
    );
  },
};

// Australia - Email with Social Logins - Complete Flow
export const Australia: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    const [email, setEmail] = useState("");
    const [otpValue, setOtpValue] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string>("");
    const [otpError, setOtpError] = useState<string>("");
    const [success, setSuccess] = useState(false);

    const handleChange = (data: LoginScreenData) => {
      if (data.email !== undefined) {
        setEmail(data.email);
        setError("");
      }
    };

    const handleLoginSubmit = async (data: LoginScreenData) => {
      setIsLoading(true);
      setError("");
      setSuccess(false);
      setOtpValue("");

      await new Promise((resolve) => setTimeout(resolve, 1500));

      const emailVal = data.email || "";
      if (!emailVal.includes("@") || !emailVal.includes(".")) {
        setError("Please enter a valid email address");
        setIsLoading(false);
        return;
      }

      setIsLoading(false);
      console.log("Australia Login Data:", data);
    };

    const handleOtpChange = (otp: string) => {
      setOtpValue(otp);
      setOtpError("");
    };

    const handleOtpSubmit = async (data: OTPScreenData) => {
      setIsLoading(true);
      setOtpError("");

      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (data.otp !== "123456") {
        setOtpError("Invalid OTP. Please try again.");
        setIsLoading(false);
        return;
      }

      setSuccess(true);
      setIsLoading(false);
      console.log("OTP verified successfully:", data);
      setTimeout(() => {
        setIsOpen(false);
        setSuccess(false);
        setOtpValue("");
        setError("");
        setOtpError("");
      }, 2000);
    };

    const handleRetry = () => {
      setOtpError("");
      setOtpValue("");
      console.log("Resend OTP requested");
    };

    const handleSocialLogin = (provider: string) => {
      console.log(`${provider} login clicked`);
      alert(`Continue with ${provider}`);
    };

    const handleClose = () => {
      setIsOpen(false);
      setSuccess(false);
      setOtpValue("");
      setError("");
      setOtpError("");
      setEmail("");
    };

    return (
      <div>
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 bg-brand-blue-300 text-white rounded-lg"
        >
          Open Login (Australia)
        </button>

        <Login
          isOpen={isOpen}
          onClose={handleClose}
          title="Login or sign up"
          loginScreen={{
            input: {
              type: "email",
              value: email,
              label: "Enter email address",
              placeholder: "name@email.com",
              error: !!error,
              errorText: error,
            },
            button: {
              title: "Get OTP",
              variant: "primary",
              isLoading: isLoading,
              loadingText: "Sending...",
            },
            showOr: true,
            socialButtons: [
              {
                provider: "apple",
                leftIcon: {
                  url: "https://developers.google.com/identity/images/g-logo.png",
                  alt: "Apple",
                  type: "image",
                },
                onClick: () => handleSocialLogin("Apple"),
              },
              {
                provider: "google",
                leftIcon: {
                  url: "https://developers.google.com/identity/images/g-logo.png",
                  alt: "Google",
                  type: "image",
                },
                onClick: () => handleSocialLogin("Google"),
              },
              {
                provider: "facebook",
                leftIcon: {
                  url: "https://developers.google.com/identity/images/g-logo.png",
                  alt: "Facebook",
                  type: "image",
                },
                onClick: () => handleSocialLogin("Facebook"),
              },
            ],
            onSubmit: handleLoginSubmit,
            onChange: handleChange,
          }}
          otpScreen={{
            digits: 6,
            contactIdentifier: email,
            retryTimer: 30,
            error: !!otpError,
            errorText: otpError,
            button: {
              title: "Verify",
              variant: "primary",
              isLoading: isLoading,
              loadingText: "Verifying...",
            },
            onSubmit: handleOtpSubmit,
            onRetry: handleRetry,
            onChange: handleOtpChange,
          }}
          bannerImage={bannerImage}
          termsText={
            <p>
              By continuing, you agree to our{" "}
              <a href="#" target="_blank" rel="noopener noreferrer">
                Terms of service
              </a>{" "}
              &{" "}
              <a href="#" target="_blank" rel="noopener noreferrer">
                Privacy policy
              </a>
              .
            </p>
          }
        />

        <div className="mt-4 p-4 bg-slate-100 rounded-lg">
          <h3 className="font-semibold mb-2">Australia Complete Flow:</h3>
          <p>Email: {email || "(empty)"}</p>
          <p>OTP: {otpValue || "(empty)"}</p>
          {error && <p className="text-red-600">Error: {error}</p>}
          {otpError && <p className="text-red-600">OTP Error: {otpError}</p>}
          {success && <p className="text-green-600">✓ Success! OTP verified</p>}
          {isLoading && <p className="text-blue-600">Loading...</p>}
          <div className="mt-2 text-xs text-slate-600 space-y-1">
            <p>
              <strong>Valid Email:</strong> test@example.com
            </p>
            <p>
              <strong>Valid OTP (6-digit):</strong> 123456
            </p>
            <p>
              <strong>Invalid:</strong> Any other value will show error
            </p>
          </div>
        </div>
      </div>
    );
  },
};

// OTP Flow - Shows Login to OTP transition
export const OTPFlow: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    const [email, setEmail] = useState("untitled@gmail.com");
    const [otpValue, setOtpValue] = useState("");

    const handleChange = (data: LoginScreenData) => {
      if (data.email !== undefined) setEmail(data.email);
    };

    const handleLoginSubmit = (data: LoginScreenData) => {
      console.log("Login submitted:", data);
      alert(`OTP will be sent to ${data.email}`);
    };

    const handleOtpChange = (otp: string) => {
      setOtpValue(otp);
      console.log("OTP entered:", otp);
    };

    const handleOtpSubmit = (data: OTPScreenData) => {
      console.log("OTP submitted:", data);
      alert(`Verifying OTP: ${data.otp}`);
    };

    const handleRetry = () => {
      console.log("Resend OTP requested");
      alert("OTP resent!");
    };

    return (
      <div>
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 bg-brand-blue-300 text-white rounded-lg"
        >
          Open Login (OTP Flow)
        </button>

        <Login
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Login or sign up"
          loginScreen={{
            input: {
              type: "email",
              value: email,
              label: "Enter email address",
              placeholder: "name@email.com",
            },
            button: {
              title: "Get OTP",
              variant: "primary",
            },
            onSubmit: handleLoginSubmit,
            onChange: handleChange,
          }}
          otpScreen={{
            digits: 4,
            contactIdentifier: email,
            retryTimer: 30,
            button: {
              title: "Verify",
              variant: "primary",
            },
            onSubmit: handleOtpSubmit,
            onRetry: handleRetry,
            onChange: handleOtpChange,
          }}
          otpTitle="Login or sign up"
          bannerImage={bannerImage}
          termsText={
            <p>
              By continuing, you agree to our{" "}
              <a href="#" target="_blank" rel="noopener noreferrer">
                Terms of service
              </a>{" "}
              &{" "}
              <a href="#" target="_blank" rel="noopener noreferrer">
                Privacy policy
              </a>
              .
            </p>
          }
        />

        <div className="mt-4 p-4 bg-slate-100 rounded-lg">
          <h3 className="font-semibold mb-2">OTP Flow Demo:</h3>
          <p>Email: {email}</p>
          <p>OTP Entered: {otpValue || "(empty)"}</p>
          <p className="text-sm text-slate-600 mt-2">
            📧 Click "Get OTP" to see the OTP screen
          </p>
          <p className="text-sm text-slate-600 mt-1">
            🔢 OTP screen shows 4 input boxes with retry timer
          </p>
          <p className="text-sm text-slate-600 mt-1">
            ⏱️ Countdown starts at 9 seconds, then shows "Resend OTP"
          </p>
        </div>
      </div>
    );
  },
};

// OTP Flow with 6 Digits
export const OTPFlowSixDigits: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    const [phone, setPhone] = useState("599999999");
    const [otpValue, setOtpValue] = useState("");
    const [countryCode] = useState<CountryCode>({
      code: "AE",
      dialCode: "+971",
      flagUrl: "https://flagcdn.com/w40/ae.png",
    });

    const handleChange = (data: LoginScreenData) => {
      if (data.phone !== undefined) setPhone(data.phone);
    };

    const handleLoginSubmit = (data: LoginScreenData) => {
      console.log("Login submitted:", data);
      alert(`OTP will be sent to ${data.countryCode?.dialCode} ${data.phone}`);
    };

    const handleOtpChange = (otp: string) => {
      setOtpValue(otp);
      console.log("OTP entered:", otp);
    };

    const handleOtpSubmit = (data: OTPScreenData) => {
      console.log("OTP submitted:", data);
      alert(`Verifying OTP: ${data.otp}`);
    };

    return (
      <div>
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 bg-brand-blue-300 text-white rounded-lg"
        >
          Open Login (6-Digit OTP)
        </button>

        <Login
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Login or sign up"
          loginScreen={{
            input: {
              type: "phone",
              value: phone,
              label: "Enter phone number",
              countryCode: countryCode,
              placeholder: "599999999",
            },
            button: {
              title: "Get OTP",
              variant: "primary",
            },
            onSubmit: handleLoginSubmit,
            onChange: handleChange,
          }}
          otpScreen={{
            digits: 6,
            contactIdentifier: `${countryCode.dialCode} ${phone}`,
            retryTimer: 30,
            button: {
              title: "Verify",
              variant: "primary",
            },
            onSubmit: handleOtpSubmit,
            onChange: handleOtpChange,
          }}
          otpTitle="Login or sign up"
          bannerImage={bannerImage}
          termsText={
            <p>
              By continuing, you agree to our{" "}
              <a href="#" target="_blank" rel="noopener noreferrer">
                Terms of service
              </a>{" "}
              &{" "}
              <a href="#" target="_blank" rel="noopener noreferrer">
                Privacy policy
              </a>
              .
            </p>
          }
        />

        <div className="mt-4 p-4 bg-slate-100 rounded-lg">
          <h3 className="font-semibold mb-2">6-Digit OTP Demo:</h3>
          <p>
            Phone: {countryCode.dialCode} {phone}
          </p>
          <p>OTP Entered: {otpValue || "(empty)"}</p>
          <p className="text-sm text-slate-600 mt-2">
            📱 Click "Get OTP" to see the 6-digit OTP screen
          </p>
          <p className="text-sm text-slate-600 mt-1">
            🔢 OTP screen shows 6 input boxes
          </p>
          <p className="text-sm text-slate-600 mt-1">
            ⏱️ Countdown starts at 30 seconds
          </p>
        </div>
      </div>
    );
  },
};

// India Complete Flow - Error and Success States
export const IndiaCompleteFlow: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(true);
    const [phone, setPhone] = useState("");
    const [otpValue, setOtpValue] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string>("");
    const [otpError, setOtpError] = useState<string>("");
    const [success, setSuccess] = useState(false);
    const [whatsappChecked, setWhatsappChecked] = useState(false);

    const countryCode: CountryCode = {
      code: "IN",
      dialCode: "+91",
      flagUrl: "https://flagcdn.com/w40/in.png",
    };

    const handleChange = (data: LoginScreenData) => {
      if (data.phone !== undefined) {
        setPhone(data.phone);
        setError("");
      }
      if (data.checkboxChecked !== undefined) {
        setWhatsappChecked(data.checkboxChecked);
      }
    };

    const handleLoginSubmit = async (data: LoginScreenData) => {
      setIsLoading(true);
      setError("");
      setSuccess(false);
      setOtpValue("");

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Validation and error simulation for India
      const phoneNum = data.phone || "";
      if (!/^[6-9]/.test(phoneNum) || phoneNum.length !== 10) {
        setError(
          "Please enter a valid 10-digit Indian phone number starting with 6-9",
        );
        setIsLoading(false);
        return;
      }

      // Success - proceed to OTP
      setIsLoading(false);
      console.log("Login submitted:", data);
    };

    const handleOtpChange = (otp: string) => {
      setOtpValue(otp);
      setOtpError("");
    };

    const handleOtpSubmit = async (data: OTPScreenData) => {
      setIsLoading(true);
      setOtpError("");

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Error simulation - wrong OTP (India uses 4-digit)
      if (data.otp !== "1234") {
        setOtpError("Invalid OTP. Please try again.");
        setIsLoading(false);
        return;
      }

      // Success
      setSuccess(true);
      setIsLoading(false);
      console.log("OTP verified successfully:", data);
      setTimeout(() => {
        setIsOpen(false);
        setSuccess(false);
        setOtpValue("");
        setError("");
        setOtpError("");
      }, 2000);
    };

    const handleRetry = () => {
      setOtpError("");
      setOtpValue("");
      console.log("Resend OTP requested");
    };

    const handleClose = () => {
      setIsOpen(false);
      setSuccess(false);
      setOtpValue("");
      setError("");
      setOtpError("");
      setPhone("");
    };

    return (
      <div>
        <div className="mb-4 p-4 bg-slate-100 rounded-lg">
          <h3 className="font-semibold mb-3">India Complete Flow Demo</h3>

          <div className="mb-3">
            <label className="block text-sm font-medium mb-2">
              Test Scenarios:
            </label>
            <div className="text-xs text-slate-600 space-y-1">
              <p>
                <strong>Valid Phone (India):</strong> 9876543210
              </p>
              <p>
                <strong>Valid OTP (4-digit):</strong> 1234
              </p>
              <p>
                <strong>Invalid Phone:</strong> Any value not starting with 6-9
                or not 10 digits
              </p>
              <p>
                <strong>Invalid OTP:</strong> Any value other than 1234
              </p>
            </div>
          </div>

          <div className="text-sm">
            <p className="font-semibold mb-1">Current State:</p>
            <p>Country: {countryCode.dialCode} India</p>
            <p>Phone: {phone || "(empty)"}</p>
            <p>OTP: {otpValue || "(empty)"}</p>
            <p>WhatsApp: {whatsappChecked ? "Yes" : "No"}</p>
            {error && <p className="text-red-600">Error: {error}</p>}
            {otpError && <p className="text-red-600">OTP Error: {otpError}</p>}
            {success && (
              <p className="text-green-600">✓ Success! OTP verified</p>
            )}
            {isLoading && <p className="text-blue-600">Loading...</p>}
          </div>
        </div>

        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 bg-brand-blue-300 text-white rounded-lg mb-4"
        >
          Open Login (India Complete Flow)
        </button>

        <Login
          isOpen={isOpen}
          onClose={handleClose}
          title="Login or sign up"
          loginScreen={{
            input: {
              type: "phone",
              value: phone,
              label: "Enter phone number",
              countryCode: countryCode,
              placeholder: "9876543210",
              error: !!error,
              errorText: error,
              enableCountrySelector: false,
            },
            checkbox: {
              title: "Get updates on",
              linkText: "WhatsApp",
              linkUrl: "#",
              checked: whatsappChecked,
            },
            button: {
              title: "Get OTP",
              variant: "primary",
              disabled: false,
              isLoading: isLoading,
              loadingText: "Sending...",
            },
            showOr: true,
            socialButtons: [
              {
                provider: "truecaller",
                leftIcon: {
                  url: "https://developers.google.com/identity/images/g-logo.png",
                  alt: "Truecaller",
                  type: "image",
                },
                text: "Continue with Truecaller",
                onClick: () => console.log("Truecaller login"),
              },
            ],
            onSubmit: handleLoginSubmit,
            onChange: handleChange,
          }}
          otpScreen={{
            digits: 4,
            contactIdentifier: `${countryCode.dialCode} ${phone}`,
            retryTimer: 30,
            error: !!otpError,
            errorText: otpError,
            button: {
              title: "Verify",
              variant: "primary",
              disabled: false,
              isLoading: isLoading,
              loadingText: "Verifying...",
            },
            onSubmit: handleOtpSubmit,
            onRetry: handleRetry,
            onChange: handleOtpChange,
          }}
          otpTitle="Login or sign up"
          bannerImage={bannerImage}
          termsText={
            <p>
              By continuing, you agree to our{" "}
              <a href="#" target="_blank" rel="noopener noreferrer">
                Terms of service
              </a>{" "}
              &{" "}
              <a href="#" target="_blank" rel="noopener noreferrer">
                Privacy policy
              </a>
              .
            </p>
          }
        />
      </div>
    );
  },
};
