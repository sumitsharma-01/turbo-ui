import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import MobileInput from ".";

const meta: Meta<typeof MobileInput> = {
  title: "Components/MobileInput",
  component: MobileInput,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "Label text to display above the input",
    },
    required: {
      control: { type: "boolean" },
      description: "Whether the field is required (shows red asterisk)",
    },
    placeholder: {
      control: { type: "text" },
      description: "Placeholder text for the phone number input",
    },
    value: {
      control: { type: "text" },
      description: "Current phone number value (controlled)",
    },
    onChange: {
      action: "onChange",
      description:
        "Handler for phone number changes - receives { event: React.ChangeEvent<HTMLInputElement>, countryCode?: string }",
    },
    showCountryCode: {
      control: { type: "boolean" },
      description: "Whether to show the country code flag box (default: true)",
    },
    onBlur: {
      action: "onBlur",
      description: "Handler for input blur events",
    },
    onFocus: {
      action: "onFocus",
      description: "Handler for input focus events",
    },
    name: {
      control: { type: "text" },
      description: "Input name attribute for form handling",
    },
    id: {
      control: { type: "text" },
      description: "Input id attribute",
    },
    maxLength: {
      control: { type: "number" },
      description: "Maximum length for phone number (default: 10)",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the component is disabled",
    },
    error: {
      control: { type: "boolean" },
      description: "Whether the input is in error state",
    },
    errorText: {
      control: { type: "text" },
      description: "Error message to display when in error state",
    },
    success: {
      control: { type: "boolean" },
      description: "Whether the input is in success state",
    },
    successText: {
      control: { type: "text" },
      description: "Success message to display when in success state",
    },
    helperText: {
      control: { type: "text" },
      description: "Helper text to display below the input",
    },
    autoFocus: {
      control: { type: "boolean" },
      description:
        "Whether the input should be focused on mount (default: false)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic Examples
export const Default: Story = {
  args: {
    placeholder: "99998 99999",
    value: "",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default mobile input with India country code (+91) and standard placeholder.",
      },
    },
  },
};

export const WithCustomPlaceholder: Story = {
  args: {
    placeholder: "Enter mobile number",
    value: "",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story: "Mobile input with a custom placeholder text.",
      },
    },
  },
};

export const WithValue: Story = {
  args: {
    value: "9876543210",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story: "Mobile input with a pre-filled phone number value.",
      },
    },
  },
};

export const WithMaxLength: Story = {
  args: {
    value: "98765",
    maxLength: 5,
    placeholder: "Only 5 digits",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "Mobile input with custom maximum length (5 digits instead of default 10).",
      },
    },
  },
};

// State Examples
export const ErrorState: Story = {
  args: {
    label: "Mobile Number",
    error: true,
    errorText: "Please enter a valid 10-digit mobile number",
    value: "98765",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "Mobile input with label in error state with validation message displayed below.",
      },
    },
  },
};

export const ErrorWithoutValue: Story = {
  args: {
    error: true,
    errorText: "Mobile number is required",
    placeholder: "Enter your mobile number",
    value: "",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "Mobile input in error state without any value, showing required field validation.",
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    label: "Mobile Number",
    disabled: true,
    value: "9876543210",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "Disabled mobile input with label, grayed-out appearance and no interaction.",
      },
    },
  },
};

export const DisabledEmpty: Story = {
  args: {
    disabled: true,
    placeholder: "Disabled input",
    value: "",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story: "Disabled mobile input without any value.",
      },
    },
  },
};

export const SuccessState: Story = {
  args: {
    label: "Mobile Number",
    success: true,
    successText: "Phone number verified successfully!",
    value: "9876543210",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "Mobile input with label in success state with validation message displayed below in green.",
      },
    },
  },
};

export const WithHelperText: Story = {
  args: {
    helperText: "Enter your 10-digit mobile number",
    placeholder: "99998 99999",
    value: "",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "Mobile input with helper text displayed below to guide the user.",
      },
    },
  },
};

export const HelperTextWithSuccess: Story = {
  args: {
    helperText: "We'll send an OTP to verify this number",
    success: true,
    successText: "Number verified! You can proceed.",
    value: "9876543210",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "Mobile input showing both helper text and success message. Helper text appears first, followed by success message.",
      },
    },
  },
};

export const WithLabel: Story = {
  args: {
    label: "Mobile Number",
    placeholder: "99998 99999",
    value: "",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story: "Mobile input with a label displayed above the input field.",
      },
    },
  },
};

export const RequiredField: Story = {
  args: {
    label: "Mobile Number",
    required: true,
    placeholder: "99998 99999",
    value: "",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "Required mobile input field with label and red asterisk indicator.",
      },
    },
  },
};

export const RequiredWithError: Story = {
  args: {
    label: "Mobile Number",
    required: true,
    error: true,
    errorText: "Mobile number is required",
    placeholder: "99998 99999",
    value: "",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "Required field showing validation error with both asterisk and error message.",
      },
    },
  },
};

export const RequiredWithSuccess: Story = {
  args: {
    label: "Mobile Number",
    required: true,
    success: true,
    successText: "Valid mobile number!",
    value: "9876543210",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "Required field with successful validation showing both asterisk and success message.",
      },
    },
  },
};

export const LabelWithHelperText: Story = {
  args: {
    label: "Mobile Number",
    required: true,
    helperText: "Enter your 10-digit mobile number",
    placeholder: "99998 99999",
    value: "",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "Complete form field with label, required asterisk, and helper text.",
      },
    },
  },
};

// Form Integration Examples
export const WithFormAttributes: Story = {
  args: {
    label: "Phone Number",
    required: true,
    name: "phoneNumber",
    id: "user-phone",
    placeholder: "Enter your mobile number",
    helperText: "We'll use this to send you updates",
    value: "",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "Complete form field with label, required indicator, form attributes, and helper text for proper form integration.",
      },
    },
  },
};

// Interactive Examples
export const InteractiveValidation: Story = {
  render: () => {
    const [phoneNumber, setPhoneNumber] = React.useState("");
    const [hasError, setHasError] = React.useState(false);
    const [hasSuccess, setHasSuccess] = React.useState(false);
    const [isTouched, setIsTouched] = React.useState(false);
    const [countryCode, setCountryCode] = React.useState("");

    const handleChange = ({
      event,
      countryCode: code,
    }: {
      event: React.ChangeEvent<HTMLInputElement>;
      countryCode?: string;
    }) => {
      const value = event.target.value;
      setPhoneNumber(value);
      setCountryCode(code || "");

      // Only show validation states if field has been touched
      if (isTouched) {
        const isValid = value.length === 10;
        const hasInvalidLength = value.length > 0 && value.length < 10;

        setHasError(hasInvalidLength);
        setHasSuccess(isValid);
      }
    };

    const handleBlur = () => {
      setIsTouched(true);
      const isValid = phoneNumber.length === 10;
      const hasInvalidLength =
        phoneNumber.length > 0 && phoneNumber.length < 10;

      setHasError(hasInvalidLength);
      setHasSuccess(isValid);
    };

    const handleFocus = () => {
      // Clear states on focus to improve UX
      if (phoneNumber.length === 0) {
        setHasError(false);
        setHasSuccess(false);
      }
    };

    return (
      <div className="space-y-4 w-96">
        <div>
          <h3 className="text-lg font-semibold mb-2">Real-time Validation</h3>
          <MobileInput
            label="Mobile Number"
            required={true}
            value={phoneNumber}
            onChange={handleChange}
            onBlur={handleBlur}
            onFocus={handleFocus}
            error={hasError}
            errorText={
              hasError
                ? "Please enter a valid 10-digit mobile number"
                : undefined
            }
            success={hasSuccess}
            successText={
              hasSuccess ? "Great! Your mobile number is valid" : undefined
            }
            helperText="Enter your 10-digit mobile number for verification"
            placeholder="Enter your mobile number"
          />
        </div>
        <div className="text-sm text-gray-600 space-y-1">
          <p>
            <strong>Full Number:</strong> {countryCode}
            {phoneNumber ? ` ${phoneNumber}` : ""}
          </p>
          <p>
            <strong>Country Code:</strong> {countryCode || "Not shown"}
          </p>
          <p>
            <strong>Length:</strong> {phoneNumber.length}/10 digits
          </p>
          <p>
            <strong>Valid:</strong>{" "}
            {phoneNumber.length === 10 ? "✅ Valid" : "❌ Invalid"}
          </p>
          <p>
            <strong>State:</strong>{" "}
            {hasSuccess ? "✅ Success" : hasError ? "❌ Error" : "⚪ Neutral"}
          </p>
          <p>
            <strong>Touched:</strong> {isTouched ? "Yes" : "No"}
          </p>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example showing real-time validation with proper onChange event handling.",
      },
    },
  },
};

// Country Code Visibility Examples
export const WithoutCountryCode: Story = {
  args: {
    showCountryCode: false,
    placeholder: "Enter mobile number",
    value: "",
    onChange: () => {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "Mobile input without country code flag box. Takes full width and no country code is passed to onChange.",
      },
    },
  },
};

export const WithoutCountryCodeWithLabel: Story = {
  args: {
    label: "Phone Number",
    showCountryCode: false,
    placeholder: "Enter phone number",
    value: "",
    onChange: () => {},
    helperText: "Enter your phone number without country code",
  },
  parameters: {
    docs: {
      description: {
        story: "Mobile input without country code, with label and helper text.",
      },
    },
  },
};

export const CountryCodeComparison: Story = {
  render: () => {
    const [phoneWithCode, setPhoneWithCode] = React.useState("");
    const [phoneWithoutCode, setPhoneWithoutCode] = React.useState("");
    const [lastChangeData, setLastChangeData] = React.useState<{
      event: React.ChangeEvent<HTMLInputElement>;
      countryCode?: string;
      inputType: string;
    } | null>(null);

    const handleChangeWithCode = (data: {
      event: React.ChangeEvent<HTMLInputElement>;
      countryCode?: string;
    }) => {
      setPhoneWithCode(data.event.target.value);
      setLastChangeData({ ...data, inputType: "with-code" });
    };

    const handleChangeWithoutCode = (data: {
      event: React.ChangeEvent<HTMLInputElement>;
      countryCode?: string;
    }) => {
      setPhoneWithoutCode(data.event.target.value);
      setLastChangeData({ ...data, inputType: "without-code" });
    };

    return (
      <div className="space-y-6 w-96">
        <div>
          <h3 className="text-lg font-semibold mb-2">With Country Code</h3>
          <MobileInput
            label="Mobile Number (with +91)"
            showCountryCode={true}
            value={phoneWithCode}
            onChange={handleChangeWithCode}
            placeholder="99998 99999"
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Without Country Code</h3>
          <MobileInput
            label="Phone Number (no country code)"
            showCountryCode={false}
            value={phoneWithoutCode}
            onChange={handleChangeWithoutCode}
            placeholder="Enter phone number"
          />
        </div>

        <div className="text-sm text-gray-600 space-y-1 p-3 bg-gray-50 rounded">
          <h4 className="font-semibold">Last onChange Event:</h4>
          {lastChangeData ? (
            <>
              <p>
                <strong>Input:</strong> {lastChangeData.inputType}
              </p>
              <p>
                <strong>Value:</strong> {lastChangeData.event.target.value}
              </p>
              <p>
                <strong>Country Code:</strong>{" "}
                {lastChangeData.countryCode || "undefined"}
              </p>
            </>
          ) : (
            <p>No changes yet</p>
          )}
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Comparison between mobile input with and without country code showing different onChange behavior.",
      },
    },
  },
};

// Theme Examples
const themes = [
  { name: "cars24" as const, label: "Cars24" },
  { name: "carsinfo" as const, label: "CarsInfo" },
  { name: "vehicleinfo" as const, label: "Vehicle Info" },
];

export const ThemeShowcase: Story = {
  render: () => {
    const [values, setValues] = React.useState({
      cars24: "",
      carsinfo: "",
      vehicleinfo: "",
    });

    const handleChange =
      (theme: keyof typeof values) =>
      (data: {
        event: React.ChangeEvent<HTMLInputElement>;
        countryCode?: string;
      }) => {
        setValues((prev) => ({ ...prev, [theme]: data.event.target.value }));
      };

    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "24px",
        }}
      >
        {themes.map((t) => (
          <div key={t.name} data-theme={t.name} style={{ padding: "20px" }}>
            <div
              style={{
                marginBottom: "12px",
                fontWeight: 600,
                color: "var(--lego-color-text-brand-primary-rest)",
              }}
            >
              {t.label}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <MobileInput
                label="Default"
                placeholder="99998 99999"
                value={values[t.name]}
                onChange={handleChange(t.name)}
              />
              <MobileInput
                label="With Value"
                value="9876543210"
                onChange={() => {}}
              />
              <MobileInput
                label="Error State"
                error={true}
                errorText="Please enter a valid mobile number"
                value="98765"
                onChange={() => {}}
              />
              <MobileInput
                label="Success State"
                success={true}
                successText="Phone number verified!"
                value="9876543210"
                onChange={() => {}}
              />
              <MobileInput
                label="Disabled"
                disabled={true}
                value="9876543210"
                onChange={() => {}}
              />
              <MobileInput
                label="Without Country Code"
                showCountryCode={false}
                placeholder="Enter phone number"
                value=""
                onChange={() => {}}
              />
            </div>
          </div>
        ))}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Side-by-side comparison of the MobileInput component across all three themes: Cars24, CarsInfo, and VehicleInfo. Each theme applies different brand colors and border radius automatically via CSS custom properties.",
      },
    },
  },
};

// Focus Examples
export const AutoFocused: Story = {
  args: {
    label: "Mobile Number",
    autoFocus: true,
    placeholder: "99998 99999",
    value: "",
    onChange: () => {},
    helperText: "This input is automatically focused when the component mounts",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Mobile input that automatically receives focus when the component mounts. Useful for forms where you want to direct user attention immediately.",
      },
    },
  },
};

export const FocusComparison: Story = {
  render: () => {
    const [phone1, setPhone1] = React.useState("");
    const [phone2, setPhone2] = React.useState("");

    const handleChange1 = (data: {
      event: React.ChangeEvent<HTMLInputElement>;
      countryCode?: string;
    }) => {
      setPhone1(data.event.target.value);
    };

    const handleChange2 = (data: {
      event: React.ChangeEvent<HTMLInputElement>;
      countryCode?: string;
    }) => {
      setPhone2(data.event.target.value);
    };

    return (
      <div className="space-y-6 w-96">
        <div>
          <h3 className="text-lg font-semibold mb-2">Auto-focused Input</h3>
          <MobileInput
            label="Primary Mobile Number"
            autoFocus={true}
            value={phone1}
            onChange={handleChange1}
            placeholder="99998 99999"
            helperText="This input gets focus automatically"
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Regular Input</h3>
          <MobileInput
            label="Secondary Mobile Number"
            autoFocus={false}
            value={phone2}
            onChange={handleChange2}
            placeholder="99998 99999"
            helperText="This input does not get focus automatically"
          />
        </div>

        <div className="text-sm text-gray-600 p-3 bg-gray-50 rounded">
          <p>
            <strong>Note:</strong> The first input should be focused when this
            story loads, while the second one remains unfocused until clicked.
          </p>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Comparison showing the difference between auto-focused and regular mobile inputs. The first input receives focus automatically while the second does not.",
      },
    },
  },
};
