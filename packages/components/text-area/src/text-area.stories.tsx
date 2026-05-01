import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import TextArea from ".";

const meta: Meta<typeof TextArea> = {
  title: "Components/TextArea",
  component: TextArea,
  tags: ["autodocs"],
  parameters: {
    controls: {
      expanded: true,
    },
  },
  argTypes: {
    configuration: {
      control: "object",
      description: "Configuration object for the text area",
    },
    onChange: {
      action: "changed",
      description: "Callback when textarea value changes",
    },
    onFocus: {
      action: "focused",
      description: "Callback when textarea is focused",
    },
    onBlur: {
      action: "blurred",
      description: "Callback when textarea loses focus",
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
type Story = StoryObj<typeof TextArea>;

export const Default: Story = {
  args: {
    widgetHeader: { title: "Label" },
    configuration: {
      placeholder: "Placeholder",
      value: "",
      helperText: "Helper text",
      showCharacterCounter: true,
      maxLength: 300,
      optionalText: "(optional)",
      isRequired: true,
    },
  },
};

export const FilledState: Story = {
  args: {
    widgetHeader: { title: "Label" },
    configuration: {
      placeholder: "Placeholder",
      value:
        "This is some text that has been entered into the textarea. It can span multiple lines and provides a way for users to input longer form content.",
      helperText: "Helper text",
      showCharacterCounter: true,
      maxLength: 300,
      optionalText: "(optional)",
      isRequired: true,
    },
  },
};

export const DisabledState: Story = {
  args: {
    widgetHeader: { title: "Label" },
    configuration: {
      placeholder: "Placeholder",
      value: "",
      helperText: "Helper text",
      showCharacterCounter: true,
      maxLength: 300,
      optionalText: "(optional)",
      isRequired: true,
      isDisabled: true,
    },
  },
};

export const ErrorState: Story = {
  args: {
    widgetHeader: { title: "Label" },
    configuration: {
      placeholder: "Placeholder",
      value: "",
      errorText: "Helper text",
      helperText: "Helper text",
      showCharacterCounter: true,
      maxLength: 300,
      optionalText: "(optional)",
      isRequired: true,
      error: true,
    },
  },
};

export const ErrorFilledState: Story = {
  args: {
    widgetHeader: { title: "Label" },
    configuration: {
      placeholder: "Placeholder",
      value: "Invalid content that triggered an error state",
      errorText: "Helper text",
      helperText: "Helper text",
      showCharacterCounter: true,
      maxLength: 300,
      optionalText: "(optional)",
      isRequired: true,
      error: true,
    },
  },
};

export const WithoutLabel: Story = {
  args: {
    configuration: {
      placeholder: "Enter your message...",
      value: "",
      helperText: "Maximum 500 characters",
      showCharacterCounter: true,
      maxLength: 500,
    },
  },
};

export const WithoutCharacterCounter: Story = {
  args: {
    widgetHeader: { title: "Comments" },
    configuration: {
      placeholder: "Enter your comments...",
      value: "",
      helperText: "Share your thoughts",
    },
  },
};

export const RequiredOnly: Story = {
  args: {
    widgetHeader: { title: "Feedback" },
    configuration: {
      placeholder: "Please provide your feedback...",
      value: "",
      isRequired: true,
      helperText: "This field is required",
      showCharacterCounter: true,
      maxLength: 200,
    },
  },
};

export const OptionalOnly: Story = {
  args: {
    widgetHeader: { title: "Additional Notes" },
    configuration: {
      placeholder: "Any additional notes...",
      value: "",
      optionalText: "(optional)",
      helperText: "Optional field",
    },
  },
};

export const ControlledTextArea: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("Controlled textarea value");

    return (
      <div className="space-y-4">
        <TextArea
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
          <p className="text-sm text-gray-500 mt-1">
            Character count: {value.length}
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
    widgetHeader: { title: "Controlled TextArea" },
    configuration: {
      placeholder: "This is controlled from outside...",
      value: "",
      helperText: "Value is controlled by parent component",
      showCharacterCounter: true,
      maxLength: 300,
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example shows how to use the TextArea as a controlled component. The value is managed by the parent component and updated via the onChange callback.",
      },
    },
  },
};

export const Interactive: Story = {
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
        <TextArea
          {...args}
          configuration={{
            ...args.configuration,
            value: value,
          }}
          onChange={(e) => {
            setValue(e.target.value);
            addLog(`Value changed: ${e.target.value.length} chars`);
          }}
          onFocus={(e) => {
            addLog(`Focused with value: "${e.target.value.slice(0, 20)}..."`);
          }}
          onBlur={(e) => {
            addLog(`Blurred with value: "${e.target.value.slice(0, 20)}..."`);
          }}
        />
        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-2">Event Log:</p>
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
    widgetHeader: { title: "Interactive TextArea" },
    configuration: {
      placeholder: "Type something to see events...",
      value: "",
      helperText: "All events are logged below",
      showCharacterCounter: true,
      maxLength: 300,
      optionalText: "(optional)",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive demo showing all events (onChange, onFocus, onBlur) with real-time logging.",
      },
    },
  },
};

export const AllStates: Story = {
  render: () => {
    return (
      <div className="space-y-8">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-2">Filled State</p>
          <TextArea
            widgetHeader={{ title: "Label" }}
            configuration={{
              placeholder: "Placeholder",
              value: "Some filled content here",
              helperText: "Helper text",
              showCharacterCounter: true,
              maxLength: 300,
              optionalText: "(optional)",
              isRequired: true,
            }}
          />
        </div>

        <div>
          <p className="text-sm font-medium text-gray-600 mb-2">
            Disabled State
          </p>
          <TextArea
            widgetHeader={{ title: "Label" }}
            configuration={{
              placeholder: "Placeholder",
              value: "",
              helperText: "Helper text",
              showCharacterCounter: true,
              maxLength: 300,
              optionalText: "(optional)",
              isRequired: true,
              isDisabled: true,
            }}
          />
        </div>

        <div>
          <p className="text-sm font-medium text-gray-600 mb-2">
            Error State (Placeholder)
          </p>
          <TextArea
            widgetHeader={{ title: "Label" }}
            configuration={{
              placeholder: "Placeholder",
              value: "",
              errorText: "Helper text",
              showCharacterCounter: true,
              maxLength: 300,
              optionalText: "(optional)",
              isRequired: true,
              error: true,
            }}
          />
        </div>

        <div>
          <p className="text-sm font-medium text-gray-600 mb-2">
            Error State (Filled)
          </p>
          <TextArea
            widgetHeader={{ title: "Label" }}
            configuration={{
              placeholder: "Placeholder",
              value: "Invalid content",
              errorText: "Helper text",
              showCharacterCounter: true,
              maxLength: 300,
              optionalText: "(optional)",
              isRequired: true,
              error: true,
            }}
          />
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Overview of all TextArea states side by side for comparison.",
      },
    },
  },
};
