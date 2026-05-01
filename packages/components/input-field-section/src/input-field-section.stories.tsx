import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import InputFieldSection from "./index";
import type { InputFieldSectionConfiguration } from "./types";

const data = {
  key: "CHOICE_LIST+1",
  type: "INPUT_FIELD_SECTION",
  data: {
    widgetHeader: {
      title: "",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: true,
    },
    type: "inputfield/textarea",
    properties: {
      header: {
        info: {
          detail: "This field is optional",
        },
        label: "Label",
        infoText: "(optional)",
      },
      placeholder: "",
      regex: "",
      helperText: "",
      max: 300,
      min: 0,
      errorMessage: "",
    },
  },
  onChange: () => {},
  onFocus: () => {},
  onBlur: () => {},
};

const meta: Meta<typeof InputFieldSection> = {
  title: "Components/InputFieldSection",
  component: InputFieldSection,
  tags: ["autodocs"],
  render: (args) => {
    const storyData = data?.data;
    return (
      <InputFieldSection
        widgetHeader={storyData?.widgetHeader}
        configuration={
          storyData?.configuration as InputFieldSectionConfiguration
        }
        properties={storyData?.properties}
        {...args}
      />
    );
  },
  parameters: {
    controls: {
      expanded: true,
    },
  },
  argTypes: {
    configuration: {
      control: "object",
      description: "Configuration object for the input field section",
    },
    properties: {
      control: "object",
      description: "Properties object for field configuration",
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
type Story = StoryObj<typeof InputFieldSection>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("");

    return (
      <InputFieldSection
        {...args}
        configuration={{
          ...args.configuration,
          value: value,
        }}
        onChange={(e) => {
          setValue(e.target.value);
          args.onChange?.(e);
        }}
        onFocus={args.onFocus}
        onBlur={args.onBlur}
      />
    );
  },
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: true,
      value: "",
    },
    properties: {
      header: {
        label: "Label",
        infoText: "(optional)",
        info: {
          detail: "This field is optional",
        },
      },
      placeholder: "Placeholder",
      helperText: "Helper text",
      max: 300,
    },
  },
};

export const WithValue: Story = {
  render: (args) => {
    const [value, setValue] = React.useState(
      "This is some sample text that demonstrates how the component looks with content.This is some sample text that demonstrates how the component looks with content.",
    );

    return (
      <InputFieldSection
        {...args}
        configuration={{
          ...args.configuration,
          value: value,
        }}
        onChange={(e) => {
          setValue(e.target.value);
          args.onChange?.(e);
        }}
        onFocus={args.onFocus}
        onBlur={args.onBlur}
      />
    );
  },
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: false,
      value:
        "This is some sample text that demonstrates how the component looks with content.This is some sample text that demonstrates how the component looks with content.",
    },
    properties: {
      header: {
        label: "Feedback",
        info: {
          icon: "info-outline",
          detail: "This field is optional",
        },
        infoText: "(optional)",
      },
      placeholder: "Enter your feedback",
      helperText: "Please provide detailed feedback",
      max: 300,
    },
  },
};

export const WithInfoIcon: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("");

    return (
      <InputFieldSection
        {...args}
        configuration={{
          ...args.configuration,
          value: value,
        }}
        onChange={(e) => {
          setValue(e.target.value);
          args.onChange?.(e);
        }}
        onFocus={args.onFocus}
        onBlur={args.onBlur}
      />
    );
  },
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: false,
      value: "",
    },
    properties: {
      header: {
        label: "Label",
        info: {
          icon: "info-outline",
          detail: "This field is optional",
        },
        infoText: "(optional)",
      },
      placeholder: "Placeholder",
      helperText: "Helper text",
      max: 300,
    },
  },
};

export const SingleLine: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("");

    return (
      <InputFieldSection
        {...args}
        configuration={{
          ...args.configuration,
          value: value,
        }}
        onChange={(e) => {
          setValue(e.target.value);
          args.onChange?.(e);
        }}
        onFocus={args.onFocus}
        onBlur={args.onBlur}
      />
    );
  },
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: false,
      value: "",
      inputType: "inputField",
    },
    properties: {
      header: {
        label: "Label",
        info: {
          icon: "info-outline",
          detail: "This field is optional",
        },
        infoText: "(optional)",
      },
      placeholder: "Placeholder",
      helperText: "Helper text",
      max: 26,
      startIcon: "camera-picture-image-outline",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Single-line input variant with a fixed height input field instead of a textarea. Use properties.startIcon for left icon and properties.endIcon for right icon.",
      },
    },
  },
};

export const SingleLineIconRight: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("");

    return (
      <InputFieldSection
        {...args}
        configuration={{
          ...args.configuration,
          value: value,
        }}
        onChange={(e) => {
          setValue(e.target.value);
          args.onChange?.(e);
        }}
        onFocus={args.onFocus}
        onBlur={args.onBlur}
      />
    );
  },
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: false,
      value: "",
      inputType: "inputField",
    },
    properties: {
      header: {
        label: "Label",
        info: {
          icon: "info-outline",
          detail: "This field is optional",
        },
        infoText: "(optional)",
      },
      placeholder: "Placeholder",
      helperText: "Helper text",
      max: 26,
      endIcon: "camera-picture-image-outline",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Single-line input with icon positioned on the right side using properties.endIcon.",
      },
    },
  },
};

export const WithoutLabel: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("");

    return (
      <InputFieldSection
        {...args}
        configuration={{
          ...args.configuration,
          value: value,
        }}
        onChange={(e) => {
          setValue(e.target.value);
          args.onChange?.(e);
        }}
        onFocus={args.onFocus}
        onBlur={args.onBlur}
      />
    );
  },
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      isRequired: false,
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      value: "",
    },
    properties: {
      placeholder: "Enter your message",
      helperText: "Helper text",
      max: 300,
    },
  },
};

export const WithoutHelperText: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("");

    return (
      <InputFieldSection
        {...args}
        configuration={{
          ...args.configuration,
          value: value,
        }}
        onChange={(e) => {
          setValue(e.target.value);
          args.onChange?.(e);
        }}
        onFocus={args.onFocus}
        onBlur={args.onBlur}
      />
    );
  },
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: false,
      value: "",
    },
    properties: {
      header: {
        label: "Comments",
        info: {
          icon: "info-outline",
          detail: "This field is optional",
        },
      },
      placeholder: "Add your comments here",
      max: 300,
    },
  },
};

export const WithoutCharacterCounter: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("");

    return (
      <InputFieldSection
        {...args}
        configuration={{
          ...args.configuration,
          value: value,
        }}
        onChange={(e) => {
          setValue(e.target.value);
          args.onChange?.(e);
        }}
        onFocus={args.onFocus}
        onBlur={args.onBlur}
      />
    );
  },
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      isRequired: false,
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      value: "",
    },
    properties: {
      header: {
        label: "Description",
        info: {
          icon: "info-outline",
          detail: "This field is optional",
        },
      },
      placeholder: "Enter description",
      helperText: "No character limit",
      max: 0,
    },
  },
};

export const WithError: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("Short");

    return (
      <InputFieldSection
        {...args}
        configuration={{
          ...args.configuration,
          value: value,
        }}
        onChange={(e) => {
          setValue(e.target.value);
          args.onChange?.(e);
        }}
        onFocus={args.onFocus}
        onBlur={args.onBlur}
      />
    );
  },
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: false,
      error: true,
      value: "Short",
    },
    properties: {
      header: {
        label: "Feedback",
        info: {
          icon: "info-outline",
          detail: "This field is optional",
        },
        infoText: "(optional)",
      },
      placeholder: "Enter your feedback",
      errorMessage: "Please provide at least 10 characters",
      helperText: "Helper text",
      max: 300,
    },
  },
};

export const Disabled: Story = {
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: false,
      isDisabled: true,
      value: "This field is disabled",
    },
    properties: {
      header: {
        label: "Feedback",
        info: {
          icon: "info-outline",
          detail: "This field is optional",
        },
        infoText: "(optional)",
      },
      placeholder: "Enter your feedback",
      helperText: "Helper text",
      max: 300,
    },
  },
};

export const WithRegex: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("");

    return (
      <InputFieldSection
        {...args}
        configuration={{
          ...args.configuration,
          value: value,
        }}
        onChange={(e) => {
          setValue(e.target.value);
          args.onChange?.(e);
        }}
        onFocus={args.onFocus}
        onBlur={args.onBlur}
      />
    );
  },
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: false,
      value: "",
    },
    properties: {
      header: {
        label: "Email",
        infoText: "(optional)",
      },
      placeholder: "Enter email address",
      regex: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
      helperText: "Enter a valid email address",
      max: 300,
    },
  },
};

export const CustomRows: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("");

    return (
      <InputFieldSection
        {...args}
        configuration={{
          ...args.configuration,
          value: value,
        }}
        onChange={(e) => {
          setValue(e.target.value);
          args.onChange?.(e);
        }}
        onFocus={args.onFocus}
        onBlur={args.onBlur}
      />
    );
  },
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: false,
      value: "",
      rows: 6,
    },
    properties: {
      header: {
        label: "Long Description",
        info: {
          icon: "info-outline",
          detail: "This field is optional",
        },
        infoText: "(optional)",
      },
      placeholder: "Enter a longer description",
      helperText: "Helper text",
      max: 500,
    },
  },
};

export const DarkTheme: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("");

    return (
      <InputFieldSection
        {...args}
        configuration={{
          ...args.configuration,
          value: value,
        }}
        onChange={(e) => {
          setValue(e.target.value);
          args.onChange?.(e);
        }}
        onFocus={args.onFocus}
        onBlur={args.onBlur}
      />
    );
  },
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "dark",
      backgroundColor: "#121217",
      addExtraPadding: false,
      isRequired: false,
      value: "",
    },
    properties: {
      header: {
        label: "Feedback",
        info: {
          icon: "info-outline",
          detail: "This field is optional",
        },
        infoText: "(optional)",
      },
      placeholder: "Enter your feedback",
      helperText: "Helper text",
      max: 300,
    },
  },
};

export const WithExtraPadding: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("");

    return (
      <InputFieldSection
        {...args}
        configuration={{
          ...args.configuration,
          value: value,
        }}
        onChange={(e) => {
          setValue(e.target.value);
          args.onChange?.(e);
        }}
        onFocus={args.onFocus}
        onBlur={args.onBlur}
      />
    );
  },
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: true,
      isRequired: false,
      value: "",
    },
    properties: {
      header: {
        label: "Feedback",
        info: {
          icon: "info-outline",
          detail: "This field is optional",
        },
        infoText: "(optional)",
      },
      placeholder: "Enter your feedback",
      helperText: "Helper text",
      max: 300,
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
        <InputFieldSection
          {...args}
          configuration={{
            ...args.configuration,
            value: value,
          }}
          onChange={(e) => {
            setValue(e.target.value);
            addLog(`Textarea changed: "${e.target.value}"`);
            args.onChange?.(e);
          }}
          onFocus={(e, currentValue) => {
            addLog(`Textarea focused with value: "${currentValue}"`);
            args.onFocus?.(e, currentValue);
          }}
          onBlur={(e, currentValue) => {
            addLog(`Textarea blurred with value: "${currentValue}"`);
            args.onBlur?.(e, currentValue);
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
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: false,
      value: "",
    },
    properties: {
      header: {
        label: "Feedback",
        info: {
          icon: "info-outline",
          detail: "This field is optional",
        },
      },
      placeholder: "Type your feedback here",
      helperText: "Helper text",
      max: 300,
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "This example logs all events to the console. The onChange event fires immediately when the textarea value changes.",
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => (
    <div>
      <div>
        <h3 className="text-fs-150 font-semibold text-slate-900 mb-120">
          Default
        </h3>
        <InputFieldSection
          configuration={{
            theme: "light",
            backgroundColor: "#FFFFFF",
            addExtraPadding: false,
            isRequired: false,
            value: "",
          }}
          properties={{
            header: {
              label: "Label",
              info: {
                detail: "This field is optional",
              },
              infoText: "(optional)",
            },
            placeholder: "Enter text",
            helperText: "Helper text",
            max: 300,
          }}
        />
      </div>
      <div>
        <h3 className="text-fs-150 font-semibold text-slate-900 mb-120">
          Required
        </h3>
        <InputFieldSection
          widgetHeader={{
            title: "Title left 15px",
          }}
          configuration={{
            theme: "light",
            backgroundColor: "#FFFFFF",
            addExtraPadding: false,
            isRequired: true,
            value: "",
          }}
          properties={{
            header: {
              label: "Label ",
              info: {
                detail: "This field is optional",
              },
            },
            placeholder: "Enter text",
            helperText: "Helper text",
            max: 300,
          }}
        />
      </div>
      <div>
        <h3 className="text-fs-150 font-semibold text-slate-900 mb-120">
          With Error
        </h3>
        <InputFieldSection
          widgetHeader={{
            title: "Title left 15px",
          }}
          configuration={{
            theme: "light",
            backgroundColor: "#FFFFFF",
            addExtraPadding: false,
            isRequired: false,
            error: true,
            value: "Invalid input",
          }}
          properties={{
            header: {
              label: "Label",
              info: {
                icon: "info-outline",
                detail: "This field is optional",
              },
            },
            placeholder: "Enter text",
            errorMessage: "This field has an error",
            max: 300,
          }}
        />
      </div>
      <div>
        <h3 className="text-fs-150 font-semibold text-slate-900 mb-120">
          Disabled
        </h3>
        <InputFieldSection
          widgetHeader={{
            title: "Title left 15px",
          }}
          configuration={{
            theme: "light",
            backgroundColor: "#FFFFFF",
            addExtraPadding: false,
            isRequired: false,
            isDisabled: true,
            value: "Disabled value",
          }}
          properties={{
            header: {
              label: "Label",
              info: {
                icon: "info-outline",
                detail: "This field is optional",
              },
            },
            placeholder: "Enter text",
            helperText: "Helper text",
            max: 300,
          }}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Overview of all available states and variants.",
      },
    },
  },
};
