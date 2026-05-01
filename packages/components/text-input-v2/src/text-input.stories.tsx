import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import TextInput from ".";

const meta: Meta<typeof TextInput> = {
  title: "Components/TextInput V2",
  component: TextInput,
  tags: ["autodocs"],
  parameters: {
    controls: {
      expanded: true,
    },
  },
  argTypes: {
    configuration: {
      control: "object",
      description: "Configuration object for the text input",
    },
    onChange: {
      action: "changed",
      description: "Callback when input value changes",
    },
    onFocus: {
      action: "focused",
      description: "Callback when input is focused",
    },
    onBlur: {
      action: "blurred",
      description: "Callback when input loses focus",
    },
    onCtaClick: {
      action: "cta-clicked",
      description: "Callback when CTA button is clicked",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[360px] mx-auto">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TextInput>;

export const Default: Story = {
  args: {
    configuration: {
      label: "Email",
      placeholder: "Enter your email",
      value: "",
    },
  },
};

export const WithLeadingIcon: Story = {
  args: {
    configuration: {
      placeholder: "Search for cars...",
      value: "",
      leftIcon: "arrow-left-outline",
      leftIconClick: () => console.log("Back clicked"),
    },
  },
};

export const WithHelperText: Story = {
  args: {
    configuration: {
      label: "Password",
      placeholder: "Enter your password",
      value: "",
      helperText: "Must be at least 8 characters",
    },
  },
};

export const WithIcons: Story = {
  args: {
    configuration: {
      label: "Search",
      placeholder: "Search for something...",
      value: "",
      leftIcon: "magnifying-glass-outline",
      leftIconClick: () => console.log("Left icon clicked"),
      rightIcon: "cross-large-outline",
      rightIconClick: () => console.log("Right icon clicked"),
      helperText: "Use keywords to find what you're looking for",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example logs all events to the console with both the event object and current value. The onChange event is debounced by 300ms, and a clear icon is shown when the input has a value.",
      },
    },
  },
};

export const WithTrailingIcon: Story = {
  args: {
    configuration: {
      label: "Input with Trailing Icon",
      placeholder: "Type something...",
      value: "",
      rightIcon: "cross-large-outline",
      rightIconClick: () => console.log("Right icon clicked"),
      helperText: "Click the trailing icon to clear or perform an action",
    },
    onChange: (value) => {
      console.log("Value changed (debounced):", value);
    },
  },
};

export const ErrorState: Story = {
  args: {
    configuration: {
      label: "Email",
      placeholder: "example@domain.com",
      value: "",
      isRequired: true,
      error: true,
      errorText: "Please enter a valid email",
    },
  },
};

export const Disabled: Story = {
  args: {
    configuration: {
      label: "Disabled Input",
      placeholder: "This input is disabled",
      value: "Disabled value",
      isDisabled: true,
      helperText: "This field cannot be edited",
    },
  },
};

export const ControlledInput: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("Controlled value");

    return (
      <div className="space-y-4">
        <TextInput
          {...args}
          configuration={{
            ...args.configuration,
            value: value,
          }}
          onChange={(e) => {
            setValue(e.target.value);
            args.onChange?.(e);
          }}
        />
        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            Current value: <strong>"{value}"</strong>
          </p>
          <button
            className="mt-2 px-3 py-1 bg-blue-500 text-white rounded text-sm"
            onClick={() => setValue("")}
          >
            Clear Value
          </button>
        </div>
      </div>
    );
  },
  args: {
    configuration: {
      label: "Controlled Input",
      placeholder: "This is controlled from outside...",
      value: "",
      helperText: "Value is controlled by parent component",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows how to use the TextInput as a controlled component. The value is managed by the parent component and updated via the onChange callback.",
      },
    },
  },
};

export const Interactive: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("Type something...");

    const handleClear = () => {
      setValue("");
      console.log("Clear button clicked");
    };

    return (
      <div className="space-y-4">
        <TextInput
          {...args}
          configuration={{
            ...args.configuration,
            value: value,
            rightIcon: value ? "cross-large-outline" : undefined,
            rightIconClick: value ? handleClear : undefined,
          }}
          onChange={(e) => {
            setValue(e.target.value);
            console.log("onChange event:", e.target.value);
          }}
          onFocus={(e, currentValue) => {
            console.log(
              "onFocus event:",
              e.type,
              "| target:",
              e.currentTarget.tagName,
              "| value:",
              currentValue,
            );
          }}
          onBlur={(e, currentValue) => {
            console.log("onBlur event:", e.type, "| value:", currentValue);
          }}
        />
        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            Current value: <strong>"{value}"</strong>
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Check the console for event logs. Clear icon appears when there's
            text.
          </p>
        </div>
      </div>
    );
  },
  args: {
    configuration: {
      label: "Interactive Input",
      placeholder: "Type to see events and clear functionality",
      value: "", // This gets overridden by the render function
      isRequired: true,
      helperText:
        "All events are logged to console. Clear icon appears when typing.",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example logs all events to the console and shows clear functionality. The onChange event is debounced by 300ms, and a clear icon appears when there's text.",
      },
    },
  },
};

// CTA Stories
export const WithCTA: Story = {
  args: {
    configuration: {
      label: "Input with CTA",
      placeholder: "Enter your message",
      value: "",
      cta: {
        text: "Send",
        leadingIcon: "magnifying-glass-outline",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/send" },
        },
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Input with a Call-to-Action button on the trailing side. The CTA uses LinkButton component and supports all its features.",
      },
    },
  },
};

export const WithCTADisabled: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("");

    return (
      <div className="space-y-4">
        <TextInput
          {...args}
          configuration={{
            ...args.configuration,
            value: value,
            cta: {
              ...args.configuration?.cta,
              isDisabled: value.length === 0,
            },
          }}
          onChange={(e) => {
            setValue(e.target.value);
            args.onChange?.(e);
          }}
        />
        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            CTA is disabled when input is empty. Type something to enable it.
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Current value: <strong>"{value}"</strong>
          </p>
        </div>
      </div>
    );
  },
  args: {
    configuration: {
      label: "Dynamic CTA State",
      placeholder: "Type to enable CTA...",
      value: "",
      helperText: "CTA will be enabled when you type something",
      cta: {
        text: "Submit",
        trailingIcon: "arrow-right-outline",
        isDisabled: true,
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/submit" },
        },
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example showing dynamic CTA disabled state based on input value. The CTA is disabled when input is empty.",
      },
    },
  },
};

export const CTAOverrideIcon: Story = {
  args: {
    configuration: {
      label: "CTA Priority Over Icon",
      placeholder: "CTA takes priority over right icon",
      value: "test value",
      rightIcon: "cross-large-outline",
      rightIconClick: () => console.log("Right icon clicked"),
      cta: {
        text: "Save",
        leadingIcon: "magnifying-glass-outline",
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/save" },
        },
      },
      helperText: "Right icon is hidden when CTA is present",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "When both rightIcon and CTA are configured, the CTA takes priority and the right icon is hidden.",
      },
    },
  },
};

export const CTAVariants: Story = {
  render: () => {
    return (
      <div className="space-y-6">
        <TextInput
          configuration={{
            label: "Leading Icon CTA",
            placeholder: "CTA with leading icon",
            value: "",
            cta: {
              text: "Search",
              leadingIcon: "magnifying-glass-outline",
              redirection: { action: "DEEP_LINK", data: { url: "/search" } },
            },
          }}
        />
        <TextInput
          configuration={{
            label: "Trailing Icon CTA",
            placeholder: "CTA with trailing icon",
            value: "",
            cta: {
              text: "Next",
              trailingIcon: "arrow-right-outline",
              redirection: { action: "DEEP_LINK", data: { url: "/next" } },
            },
          }}
        />
        <TextInput
          configuration={{
            label: "Text Only CTA",
            placeholder: "CTA with text only",
            value: "",
            cta: {
              text: "Done",
              redirection: { action: "DEEP_LINK", data: { url: "/done" } },
            },
          }}
        />
        <TextInput
          configuration={{
            label: "Disabled CTA",
            placeholder: "CTA is disabled",
            value: "",
            cta: {
              text: "Disabled",
              isDisabled: true,
              redirection: { action: "DEEP_LINK", data: { url: "/disabled" } },
            },
          }}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Various CTA configurations showing different icon positions, text-only, and disabled states.",
      },
    },
  },
};

export const CTAInteractive: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("");
    const [logs, setLogs] = React.useState<string[]>([]);

    const addLog = (message: string) => {
      setLogs((prev) => [
        `${new Date().toLocaleTimeString()}: ${message}`,
        ...prev.slice(0, 4),
      ]);
    };

    return (
      <div className="space-y-4">
        <TextInput
          {...args}
          configuration={{
            ...args.configuration,
            value: value,
            cta: {
              ...args.configuration?.cta,
              isDisabled: value.length < 3,
            },
          }}
          onChange={(e) => {
            setValue(e.target.value);
            addLog(`Input changed: "${e.target.value}"`);
          }}
          onCtaClick={(e) => {
            addLog(`CTA clicked with value: "${value}"`);
            args.onCtaClick?.(e);
          }}
          onFocus={(e, currentValue) => {
            addLog(`Input focused with value: "${currentValue}"`);
          }}
          onBlur={(e, currentValue) => {
            addLog(`Input blurred with value: "${currentValue}"`);
          }}
        />
        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-2">
            Event Log (CTA enabled when input has 3+ characters):
          </p>
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {logs.length === 0 ? (
              <p className="text-sm text-gray-400">No events yet...</p>
            ) : (
              logs.map((log, index) => (
                <p key={index} className="text-xs font-mono text-gray-700">
                  {log}
                </p>
              ))
            )}
          </div>
        </div>
      </div>
    );
  },
  args: {
    configuration: {
      label: "Interactive CTA Demo",
      placeholder: "Type at least 3 characters to enable CTA",
      value: "",
      helperText: "CTA requires minimum 3 characters",
      cta: {
        text: "Process",
        trailingIcon: "arrow-right-outline",
        isDisabled: true,
        redirection: {
          action: "DEEP_LINK",
          data: { url: "/process" },
        },
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive demo showing CTA behavior with real-time state updates and event logging.",
      },
    },
  },
};

export const PasswordInput: Story = {
  args: {
    configuration: {
      label: "Password",
      placeholder: "Enter your password",
      value: "",
      type: "password",
      helperText: "Password must be at least 8 characters",
    },
  },
};

export const EmailInput: Story = {
  args: {
    configuration: {
      label: "Email Address",
      placeholder: "example@domain.com",
      value: "",
      type: "email",
      helperText: "We'll never share your email",
    },
  },
};

export const NumberInput: Story = {
  args: {
    configuration: {
      label: "Age",
      placeholder: "Enter your age",
      value: "",
      type: "number",
      helperText: "Enter a number between 1-120",
    },
  },
};

export const PhoneInput: Story = {
  args: {
    configuration: {
      label: "Phone Number",
      placeholder: "+1 (555) 123-4567",
      value: "",
      type: "tel",
      helperText: "Include country code if international",
    },
  },
};

export const SearchInput: Story = {
  args: {
    configuration: {
      label: "Search",
      placeholder: "Search for anything...",
      value: "",
      type: "search",
      leftIcon: "magnifying-glass-outline",
    },
  },
};

// Variant Stories
export const PrimaryVariant: Story = {
  args: {
    configuration: {
      label: "Primary Variant",
      placeholder: "Enter text...",
      value: "",
      variant: "primary",
      helperText: "This uses the primary variant with brand styling",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Primary variant provides a branded look with blue background and border colors. Useful for highlighting important inputs.",
      },
    },
  },
};

export const PrimaryVariantWithIcons: Story = {
  args: {
    configuration: {
      label: "Primary with Icons",
      placeholder: "Search...",
      value: "",
      variant: "primary",
      leftIcon: "magnifying-glass-outline",
      rightIcon: "cross-large-outline",
      helperText: "Primary variant with leading and trailing icons",
    },
  },
};

export const PrimaryVariantLarge: Story = {
  args: {
    configuration: {
      label: "Primary Large",
      placeholder: "Enter text...",
      value: "",
      variant: "primary",
      size: "large",
      helperText: "Combines primary variant with large size",
    },
  },
};

export const VariantComparison: Story = {
  render: () => {
    return (
      <div className="space-y-6">
        <TextInput
          configuration={{
            label: "Default Variant",
            placeholder: "Default styling...",
            value: "",
            variant: "default",
            helperText: "Standard white background with slate border",
          }}
        />
        <TextInput
          configuration={{
            label: "Primary Variant",
            placeholder: "Primary styling...",
            value: "",
            variant: "primary",
            helperText: "Brand blue background with blue border",
          }}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Side-by-side comparison of default and primary variants showing the visual difference in styling.",
      },
    },
  },
};

// Size Variants
export const SizeMedium: Story = {
  args: {
    configuration: {
      label: "Medium Size (Default)",
      placeholder: "Enter text...",
      value: "",
      size: "medium",
      leftIcon: "arrow-left-outline",
      helperText: "This is the default medium size",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Medium size is the default size for text inputs. It provides a good balance between compactness and readability.",
      },
    },
  },
};

export const SizeLarge: Story = {
  args: {
    configuration: {
      label: "Large Size",
      placeholder: "Enter text...",
      value: "",
      size: "large",
      leftIcon: "arrow-left-outline",
      helperText: "This is the large size with more padding",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Large size provides more visual prominence and is easier to tap on mobile devices. Best for primary actions or hero inputs.",
      },
    },
  },
};

export const SizeComparison: Story = {
  render: () => {
    return (
      <div className="space-y-6">
        <TextInput
          configuration={{
            label: "Medium Size Input",
            placeholder: "Medium size...",
            value: "",
            size: "medium",
            leftIcon: "arrow-left-outline",
            rightIcon: "cross-large-outline",
            helperText: "Default medium size with balanced spacing",
          }}
        />
        <TextInput
          configuration={{
            label: "Large Size Input",
            placeholder: "Large size...",
            value: "",
            size: "large",
            leftIcon: "arrow-left-outline",
            rightIcon: "cross-large-outline",
            helperText: "Large size with increased padding and icon size",
          }}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Side-by-side comparison of all available size variants. Notice how the padding, text size, and icon sizes scale appropriately.",
      },
    },
  },
};

// Theme Showcase
const themes = [
  { name: "cars24" as const, label: "Cars24" },
  { name: "carsinfo" as const, label: "CarsInfo" },
  { name: "vehicleinfo" as const, label: "Vehicle Info" },
];

export const ThemeShowcase: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "24px",
      }}
    >
      {themes.map((t) => (
        <div key={t.name} data-theme={t.name} style={{ padding: "20px" }}>
          <div className="space-y-6">
            <p className="text-sm font-semibold text-lego-color-text-brand-primary-rest">
              {t.label}
            </p>
            <TextInput
              configuration={{
                label: "Default",
                placeholder: "Enter text...",
                value: "",
                helperText: "Helper text",
              }}
            />
            <TextInput
              configuration={{
                label: "With Icons",
                placeholder: "Search...",
                value: "Filled value",
                leftIcon: "magnifying-glass-outline",
                rightIcon: "cross-large-outline",
              }}
            />
            <TextInput
              configuration={{
                label: "Primary Variant",
                placeholder: "Primary styling...",
                value: "",
                variant: "primary",
                helperText: "Brand background and border",
              }}
            />
            <TextInput
              configuration={{
                label: "Error State",
                placeholder: "Invalid input",
                value: "bad value",
                error: true,
                errorText: "Please fix this field",
                isRequired: true,
              }}
            />
            <TextInput
              configuration={{
                label: "Disabled",
                placeholder: "Disabled",
                value: "Disabled value",
                isDisabled: true,
              }}
            />
            <TextInput
              configuration={{
                label: "Large Size",
                placeholder: "Large input...",
                value: "",
                size: "large",
                leftIcon: "arrow-left-outline",
                helperText: "Large with icon",
              }}
            />
            <TextInput
              configuration={{
                label: "With CTA",
                placeholder: "Enter message...",
                value: "",
                cta: {
                  text: "Send",
                  trailingIcon: "arrow-right-outline",
                  redirection: {
                    action: "DEEP_LINK",
                    data: { url: "/send" },
                  },
                },
              }}
            />
          </div>
        </div>
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Side-by-side comparison of the TextInput across all three themes: Cars24, CarsInfo, and VehicleInfo. Each theme applies different brand colors and border radii via CSS custom properties.",
      },
    },
  },
};
