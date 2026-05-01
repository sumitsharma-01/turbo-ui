import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import RadioButton from "./index";

const meta: Meta<typeof RadioButton> = {
  title: "Components/RadioButton V2",
  component: RadioButton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    checked: {
      control: { type: "boolean" },
      description: "Whether the radio button is selected",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the radio button is disabled",
    },
    label: {
      control: { type: "text" },
      description: "Label text for the radio button",
    },
    required: {
      control: { type: "boolean" },
      description: "Whether to show the required asterisk",
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
      description: "Size of the radio button",
    },
    onChange: {
      action: "changed",
      description:
        "Callback fired when the radio is selected. Receives (checked: boolean, event: Event).",
    },
    onClick: {
      action: "clicked",
      description: "Callback fired when the radio visual is clicked",
    },
    id: {
      control: { type: "text" },
      description: "ID for the radio input",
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

    return <RadioButton {...args} checked={checked} onChange={handleChange} />;
  },
  args: {
    checked: false,
    disabled: false,
    id: "default-radio",
    size: "md",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Basic radio button without any label. Checked state uses a gradient overlay (20% white) over #4E34FF with a white inner dot. On focus, a custom multi-layered box-shadow is applied.",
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

    return <RadioButton {...args} checked={checked} onChange={handleChange} />;
  },
  args: {
    checked: false,
    disabled: false,
    label: "Select this option",
    id: "with-label-radio",
    size: "md",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Radio button with a label text that can be clicked to select the radio. Checked state uses a gradient overlay (20% white) over #4E34FF with a white inner dot. On focus, a custom multi-layered box-shadow is applied.",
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

    return <RadioButton {...args} checked={checked} onChange={handleChange} />;
  },
  args: {
    checked: false,
    disabled: false,
    label: "I accept the terms",
    required: true,
    id: "with-label-required-radio",
    size: "md",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Radio button with a label and required asterisk indicating it's a mandatory field. When selected, it shows the gradient overlay (20% white) over #4E34FF and a white inner dot.",
      },
    },
  },
};

export const Disabled: Story = {
  render: (args) => {
    return (
      <div className="flex flex-col gap-16">
        <RadioButton
          {...args}
          checked={false}
          disabled={true}
          label="Disabled unselected"
          id="disabled-unchecked-radio"
        />
        <RadioButton
          {...args}
          checked={true}
          disabled={true}
          label="Disabled selected"
          id="disabled-checked-radio"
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
          "Disabled radios in unselected and selected states. When disabled and selected, gradient is not applied; it uses a lighter brand blue background.",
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
    });

    const set = (k: keyof typeof states) => (checked: boolean) =>
      setStates((prev) => ({ ...prev, [k]: checked }));

    return (
      <div className="flex flex-col gap-16">
        <RadioButton
          size="sm"
          checked={states.small}
          onChange={set("small")}
          label="Small radio"
          required
          id="small-radio"
        />
        <RadioButton
          size="md"
          checked={states.medium}
          onChange={set("medium")}
          label="Medium radio"
          required
          id="medium-radio"
        />
        <RadioButton
          size="lg"
          checked={states.large}
          onChange={set("large")}
          label="Large radio"
          required
          id="large-radio"
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Different radio sizes (sm, md, lg) with labels and asterisks. Selected state uses the gradient overlay (20% white) over #4E34FF with a white inner dot.",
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
        <RadioButton
          {...args}
          checked={checked}
          onChange={handleChange}
          onClick={handleClick}
          label={`Radio with click handler (clicked ${clickCount} times)`}
          id="click-handler-radio"
        />
        <div className="text-sm text-gray-600">
          <p>Check the browser console to see event objects</p>
          <p>State: {checked ? "Selected" : "Unselected"}</p>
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
          "Radio with both onChange and onClick handlers that demonstrate the event objects being passed. When selected, it shows the gradient overlay (20% white) over #4E34FF with a white inner dot.",
      },
    },
  },
};
