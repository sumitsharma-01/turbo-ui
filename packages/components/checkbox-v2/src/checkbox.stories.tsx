import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import Checkbox from "./index";

const meta: Meta<typeof Checkbox> = {
  title: "Components/Checkbox V2",
  component: Checkbox,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    checked: {
      control: { type: "boolean" },
      description: "Whether the checkbox is checked",
    },
    indeterminate: {
      control: { type: "boolean" },
      description:
        "Whether the checkbox is in an indeterminate state (shows a dash)",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the checkbox is disabled",
    },
    label: {
      control: { type: "text" },
      description: "Label text for the checkbox",
    },
    required: {
      control: { type: "boolean" },
      description: "Whether to show the required asterisk",
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg", "xl"],
      description: "Size of the checkbox",
    },
    onChange: {
      action: "changed",
      description:
        "Callback fired when the checkbox state changes. Receives (checked: boolean, event: Event) as parameters.",
    },
    onClick: {
      action: "clicked",
      description: "Callback fired when the checkbox is clicked",
    },
    id: {
      control: { type: "text" },
      description: "ID for the checkbox input",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(args.checked || false);

    const handleChange = (newChecked: boolean) => {
      setChecked(newChecked);
    };

    return <Checkbox {...args} checked={checked} onChange={handleChange} />;
  },
  args: {
    checked: false,
    disabled: false,
    id: "default-checkbox",
    size: "md",
  },
  parameters: {
    docs: {
      description: {
        story: "Basic checkbox without any label.",
      },
    },
  },
};

export const WithLabel: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(args.checked || false);

    const handleChange = (newChecked: boolean) => {
      setChecked(newChecked);
    };

    return <Checkbox {...args} checked={checked} onChange={handleChange} />;
  },
  args: {
    checked: false,
    disabled: false,
    label: "I agree to the terms and conditions",
    id: "with-label-checkbox",
    size: "md",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Checkbox with a label text that can be clicked to toggle the checkbox.",
      },
    },
  },
};

export const WithLabelRequired: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(args.checked || false);

    const handleChange = (newChecked: boolean) => {
      setChecked(newChecked);
    };

    return <Checkbox {...args} checked={checked} onChange={handleChange} />;
  },
  args: {
    checked: false,
    disabled: false,
    label: "I accept the privacy policy",
    required: true,
    id: "with-label-required-checkbox",
    size: "md",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Checkbox with a label and required asterisk indicating it's a mandatory field.",
      },
    },
  },
};

export const LabelClickDemo: Story = {
  render: () => {
    const [states, setStates] = useState({
      basic: false,
      required: false,
      indeterminate: false,
    });
    const [clickLog, setClickLog] = useState<
      Array<{
        timestamp: string;
        checkbox: string;
        newState: boolean;
        eventType: string;
      }>
    >([]);

    const createHandler =
      (checkboxName: keyof typeof states) =>
      (
        newChecked: boolean,
        event:
          | React.ChangeEvent<HTMLInputElement>
          | React.MouseEvent<HTMLDivElement>,
      ) => {
        setStates((prev) => ({ ...prev, [checkboxName]: newChecked }));

        const logEntry = {
          timestamp: new Date().toLocaleTimeString(),
          checkbox: checkboxName,
          newState: newChecked,
          eventType: event.type,
        };

        setClickLog((prev) => [logEntry, ...prev.slice(0, 4)]); // Keep last 5 entries
      };

    return (
      <div className="flex flex-col gap-24">
        <div className="text-sm text-gray-600">
          <p>
            <strong>Label Click Test:</strong> Click the labels below to verify
            they properly toggle the checkboxes.
          </p>
          <p className="mt-8 text-xs">
            ✅ Label clicks should toggle the checkbox state just like clicking
            the checkbox itself.
          </p>
        </div>

        <div className="flex flex-col gap-16 p-16 border border-gray-200 rounded-8">
          <Checkbox
            checked={states.basic}
            onChange={createHandler("basic")}
            label="Click this label to toggle - Basic checkbox"
            id="label-click-basic"
            size="md"
          />

          <Checkbox
            checked={states.required}
            onChange={createHandler("required")}
            label="Click anywhere on this label text to toggle"
            required
            id="label-click-required"
            size="md"
          />

          <Checkbox
            checked={false}
            indeterminate={states.indeterminate}
            onChange={createHandler("indeterminate")}
            label="Indeterminate state - label click should make it checked"
            id="label-click-indeterminate"
            size="md"
          />
        </div>

        <div className="text-sm">
          <h4 className="font-semibold mb-8">
            Click Log (Label and Checkbox clicks):
          </h4>
          <div className="bg-gray-50 p-12 rounded max-h-12 overflow-auto">
            {clickLog.length === 0 ? (
              <p className="text-gray-500">
                No clicks yet - try clicking the labels or checkboxes above
              </p>
            ) : (
              <ul className="space-y-4 font-mono text-xs">
                {clickLog.map((entry, index) => (
                  <li
                    key={index}
                    className="border-b border-gray-200 pb-4 last:border-b-0"
                  >
                    <div>
                      <strong>Time:</strong> {entry.timestamp}
                    </div>
                    <div>
                      <strong>Checkbox:</strong> {entry.checkbox}
                    </div>
                    <div>
                      <strong>New State:</strong> {entry.newState.toString()}
                    </div>
                    <div>
                      <strong>Event:</strong> {entry.eventType}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="text-xs text-gray-500 space-y-1">
          <p>
            • Basic checkbox: {states.basic ? "✅ Checked" : "❌ Unchecked"}
          </p>
          <p>
            • Required checkbox:{" "}
            {states.required ? "✅ Checked" : "❌ Unchecked"}
          </p>
          <p>
            • Indeterminate checkbox:{" "}
            {states.indeterminate ? "✅ Checked" : "➖ Indeterminate/Unchecked"}
          </p>
        </div>
      </div>
    );
  },
  args: {
    size: "md",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Comprehensive test of label click functionality. Clicking any part of the label text should toggle the checkbox state, demonstrating proper accessibility and user experience.",
      },
    },
  },
};

export const Disabled: Story = {
  render: (args) => {
    return (
      <div className="flex flex-col gap-16">
        <Checkbox
          {...args}
          checked={false}
          disabled={true}
          label="Disabled unchecked"
          id="disabled-unchecked"
        />
        <Checkbox
          {...args}
          checked={true}
          disabled={true}
          label="Disabled checked"
          id="disabled-checked"
        />
        <Checkbox
          {...args}
          indeterminate={true}
          disabled={true}
          label="Disabled indeterminate"
          id="disabled-indeterminate"
        />
      </div>
    );
  },
  args: {
    size: "md",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Disabled checkboxes in different states (unchecked, checked, and indeterminate).",
      },
    },
  },
};

export const Indeterminate: Story = {
  render: (args) => {
    const [state, setState] = useState<
      "unchecked" | "indeterminate" | "checked"
    >("indeterminate");

    const handleChange = (checked: boolean) => {
      setState(checked ? "checked" : "unchecked");
    };

    return (
      <div className="flex flex-col space-y-16">
        <Checkbox
          {...args}
          checked={state === "checked"}
          indeterminate={state === "indeterminate"}
          onChange={handleChange}
          label={`Current state: ${state}`}
        />
        <div className="flex space-x-8">
          <button
            onClick={() => setState("unchecked")}
            className="px-12 py-8 text-xs bg-gray-200 rounded hover:bg-gray-300"
          >
            Unchecked
          </button>
          <button
            onClick={() => setState("indeterminate")}
            className="px-12 py-8 text-xs bg-gray-200 rounded hover:bg-gray-300"
          >
            Indeterminate
          </button>
          <button
            onClick={() => setState("checked")}
            className="px-12 py-8 text-xs bg-gray-200 rounded hover:bg-gray-300"
          >
            Checked
          </button>
        </div>
      </div>
    );
  },
  args: {
    disabled: false,
    id: "indeterminate-checkbox",
    size: "md",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive indeterminate state checkbox. Commonly used for parent checkboxes in tree structures where some children are selected.",
      },
    },
  },
};

export const Sizes: Story = {
  render: () => {
    const [states, setStates] = useState({
      small: false,
      medium: false,
      large: false,
      xlarge: false,
    });

    const handleChange = (size: keyof typeof states) => (checked: boolean) => {
      setStates((prev) => ({ ...prev, [size]: checked }));
    };

    return (
      <div className="flex flex-col gap-16">
        <Checkbox
          size="sm"
          checked={states.small}
          onChange={handleChange("small")}
          label="Small checkbox (16px)"
          required
          id="small-checkbox"
        />
        <Checkbox
          size="md"
          checked={states.medium}
          onChange={handleChange("medium")}
          label="Medium checkbox (20px)"
          required
          id="medium-checkbox"
        />
        <Checkbox
          size="lg"
          checked={states.large}
          onChange={handleChange("large")}
          label="Large checkbox (24px)"
          required
          id="large-checkbox"
        />
        <Checkbox
          size="xl"
          checked={states.xlarge}
          onChange={handleChange("xlarge")}
          label="Extra Large checkbox (32px)"
          required
          id="xlarge-checkbox"
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Different checkbox sizes (sm, md, lg, xl) with labels and required asterisks.",
      },
    },
  },
};

export const WithClickHandler: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(args.checked || false);
    const [clickCount, setClickCount] = useState(0);

    const handleChange = (
      newChecked: boolean,
      event:
        | React.ChangeEvent<HTMLInputElement>
        | React.MouseEvent<HTMLDivElement>,
    ) => {
      setChecked(newChecked);
      console.log("onChange called with:", { newChecked, event });
    };

    const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
      setClickCount((prev) => prev + 1);
      console.log("onClick called with:", {
        event,
        clickCount: clickCount + 1,
      });
    };

    return (
      <div className="flex flex-col gap-16">
        <Checkbox
          {...args}
          checked={checked}
          onChange={handleChange}
          onClick={handleClick}
          label={`Checkbox with click handler (clicked ${clickCount} times)`}
          id="click-handler-checkbox"
        />
        <div className="text-sm text-gray-600">
          <p>Check the browser console to see event objects</p>
          <p>State: {checked ? "Checked" : "Unchecked"}</p>
          <p>Clicks: {clickCount}</p>
        </div>
      </div>
    );
  },
  args: {
    checked: false,
    disabled: false,
    size: "md",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Checkbox with both onChange and onClick handlers that demonstrate the complete event objects being passed to handlers.",
      },
    },
  },
};

export const OnChangeSignature: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(args.checked || false);
    const [eventLog, setEventLog] = useState<
      Array<{
        timestamp: string;
        checked: boolean;
        eventType: string;
        target: string;
      }>
    >([]);

    const handleChange = (
      newChecked: boolean,
      event:
        | React.ChangeEvent<HTMLInputElement>
        | React.MouseEvent<HTMLDivElement>,
    ) => {
      setChecked(newChecked);

      const logEntry = {
        timestamp: new Date().toLocaleTimeString(),
        checked: newChecked,
        eventType: event.type,
        target:
          event.target instanceof HTMLElement
            ? event.target.tagName.toLowerCase()
            : "unknown",
      };

      setEventLog((prev) => [logEntry, ...prev.slice(0, 4)]); // Keep last 5 entries
    };

    return (
      <div className="flex flex-col gap-16">
        <div className="text-sm text-gray-600 mb-8">
          <p>
            <strong>onChange Signature Demo:</strong> This story demonstrates
            the new onChange signature:
            <code className="bg-gray-100 px-2 py-1 rounded text-xs ml-2">
              onChange(checked: boolean, event: Event)
            </code>
          </p>
        </div>

        <Checkbox
          {...args}
          checked={checked}
          onChange={handleChange}
          label="Try clicking or clicking the label"
          id="onchange-demo-checkbox"
        />

        <div className="text-sm">
          <h4 className="font-semibold mb-8">Event Log:</h4>
          <div className="bg-gray-50 p-12 rounded max-h-12 overflow-auto">
            {eventLog.length === 0 ? (
              <p className="text-gray-500">
                No events yet - click the checkbox or label above
              </p>
            ) : (
              <ul className="space-y-4 font-mono text-xs">
                {eventLog.map((entry, index) => (
                  <li
                    key={index}
                    className="border-b border-gray-200 pb-4 last:border-b-0"
                  >
                    <div>
                      <strong>Time:</strong> {entry.timestamp}
                    </div>
                    <div>
                      <strong>Checked:</strong> {entry.checked.toString()}
                    </div>
                    <div>
                      <strong>Event Type:</strong> {entry.eventType}
                    </div>
                    <div>
                      <strong>Target:</strong> {entry.target}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    );
  },
  args: {
    checked: false,
    disabled: false,
    size: "md",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the onChange signature that provides both the new checked state and the triggering event. This is useful for tracking how users interact with the checkbox through clicking.",
      },
    },
  },
};

export const LayoutStabilityDemo: Story = {
  render: () => {
    const [states, setStates] = useState({
      auto1: false,
      auto2: false,
      manual: false,
    });

    // Auto-toggle checkboxes to demonstrate no layout shift
    React.useEffect(() => {
      const interval1 = setInterval(() => {
        setStates((prev) => ({ ...prev, auto1: !prev.auto1 }));
      }, 1000);

      const interval2 = setInterval(() => {
        setStates((prev) => ({ ...prev, auto2: !prev.auto2 }));
      }, 1500);

      return () => {
        clearInterval(interval1);
        clearInterval(interval2);
      };
    }, []);

    return (
      <div className="flex flex-col gap-16">
        <div className="text-sm text-gray-600 mb-8">
          <p>
            <strong>Layout Stability Test:</strong> The checkboxes below toggle
            automatically to demonstrate that there's no layout shift when state
            changes.
          </p>
        </div>

        <div className="border border-gray-200 p-16 rounded-8">
          <div className="flex flex-col gap-12">
            <Checkbox
              checked={states.auto1}
              onChange={() => {}}
              label="Auto-toggle every 1 second"
              id="auto-checkbox-1"
            />
            <Checkbox
              checked={states.auto2}
              onChange={() => {}}
              label="Auto-toggle every 1.5 seconds"
              id="auto-checkbox-2"
            />
            <Checkbox
              checked={states.manual}
              onChange={(checked) =>
                setStates((prev) => ({ ...prev, manual: checked }))
              }
              label="Manual checkbox - click to test"
              id="manual-checkbox"
            />
          </div>
        </div>

        <div className="text-xs text-gray-500">
          <p>
            ✅ Icons use opacity transitions instead of conditional rendering
          </p>
          <p>✅ Both SVG icons are always present in the DOM</p>
          <p>✅ No layout shift occurs during state changes</p>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the layout stability fix. The checkboxes toggle automatically to show that there's no layout shift when the state changes. Both icons are always rendered with opacity transitions.",
      },
    },
  },
};
