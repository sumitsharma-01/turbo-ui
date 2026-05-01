import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import OtpInput from ".";
import type { OtpInputProps } from "./types";

function StatefulOtpInput(props: OtpInputProps) {
  const initialValue = props.configuration?.value ?? "";
  const [value, setValue] = React.useState(initialValue);
  React.useEffect(() => {
    setValue(props.configuration?.value ?? "");
  }, [props.configuration?.value]);
  return (
    <OtpInput
      {...props}
      configuration={{
        ...props.configuration,
        value,
      }}
      onChange={(v) => setValue(v)}
    />
  );
}

const meta: Meta<typeof OtpInput> = {
  title: "Components/OtpInput V2",
  component: OtpInput,
  tags: ["autodocs"],
  parameters: {
    controls: {
      expanded: true,
    },
  },
  argTypes: {
    configuration: {
      control: "object",
      description: "Configuration (value, digits, contactIdentifier, etc.)",
    },
    onChange: {
      action: "changed",
      description: "Callback when OTP value changes",
    },
    onComplete: {
      action: "complete",
      description: "Callback when all digits are filled",
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[360px] mx-auto">
        <Story />
      </div>
    ),
  ],
  render: (args) => <StatefulOtpInput {...args} />,
};

export default meta;
type Story = StoryObj<typeof OtpInput>;

export const Default: Story = {
  args: {
    configuration: {
      value: "",
      digits: 6,
      contactIdentifier: "jasbirsingh1193@gmail.com",
      placeholder: "-",
    },
  },
};

export const Filled: Story = {
  args: {
    configuration: {
      value: "888888",
      digits: 6,
      contactIdentifier: "user@example.com",
      placeholder: "-",
    },
  },
};

export const WithLabel: Story = {
  args: {
    widgetHeader: { title: "Verification code" },
    configuration: {
      value: "",
      digits: 6,
      isRequired: true,
      helperText: "Enter the 6-digit code we sent you.",
    },
  },
};

export const Optional: Story = {
  args: {
    widgetHeader: { title: "Verification code" },
    configuration: {
      value: "",
      digits: 6,
      optionalText: "optional",
      helperText: "Enter the 6-digit code we sent you.",
    },
  },
};

export const ErrorState: Story = {
  args: {
    configuration: {
      value: "123456",
      digits: 6,
      contactIdentifier: "user@example.com",
      error: true,
      errorText: "Invalid OTP. Please try again.",
    },
  },
};

export const Disabled: Story = {
  args: {
    configuration: {
      value: "123456",
      digits: 6,
      contactIdentifier: "user@example.com",
      isDisabled: true,
    },
  },
};

export const FourDigits: Story = {
  args: {
    configuration: {
      value: "",
      digits: 4,
      messageText: "Enter 4-digit PIN",
    },
  },
};
