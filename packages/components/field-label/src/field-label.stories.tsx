import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import FieldLabel from "./index";

const meta: Meta<typeof FieldLabel> = {
  title: "Atoms/FieldLabel",
  component: FieldLabel,
  parameters: {
    layout: "centered",
    controls: { expanded: true },
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description: "The label text to display",
    },
    isRequired: {
      control: "boolean",
      description: "Whether the field is required (shows red asterisk)",
    },
    isDisabled: {
      control: "boolean",
      description: "Whether the field is disabled (reduces opacity)",
    },
    info: {
      control: "object",
      description: "Info icon configuration with icon and detail (tooltip)",
    },
  },
  args: {
    label: "Title left 15px",
    isRequired: true,
    isDisabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof FieldLabel>;

export const Basic: Story = {
  args: {
    label: "Title left 15px",
    isRequired: true,
    info: {
      detail: "This field is required",
    },
  },
};

export const Optional: Story = {
  args: {
    label: "Optional Field",
    isRequired: false,
  },
};

export const WithInfoIcon: Story = {
  args: {
    label: "Field Label",
    isRequired: true,
    info: {
      icon: "info-outline",
      detail: "This field is required and must be filled out",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Info icon displays next to the label with a tooltip showing the detail text on hover.",
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled Field",
    isRequired: true,
    isDisabled: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Disabled state reduces opacity to 50% to indicate the field cannot be interacted with.",
      },
    },
  },
};

export const LongLabel: Story = {
  args: {
    label:
      "This is a very long label that demonstrates how the component handles extended text",
    isRequired: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Long labels use whitespace-nowrap to keep text on a single line. Consider truncating very long labels in your design.",
      },
    },
  },
};

export const AllVariations: Story = {
  render: () => (
    <div className="flex flex-col gap-320">
      <div>
        <h4 className="mb-40 text-fs-120 text-slate-500">Basic Required</h4>
        <FieldLabel label="Title left 15px" isRequired={true} />
      </div>
      <div>
        <h4 className="mb-40 text-fs-120 text-slate-500">Optional Field</h4>
        <FieldLabel label="Optional Field" isRequired={false} />
      </div>
      <div>
        <h4 className="mb-40 text-fs-120 text-slate-500">With Info Icon</h4>
        <FieldLabel
          label="Field with Info"
          isRequired={true}
          info={{
            icon: "info-outline",
            detail: "Additional information about this field",
          }}
        />
      </div>
      <div>
        <h4 className="mb-40 text-fs-120 text-slate-500">Disabled State</h4>
        <FieldLabel
          label="Disabled Field"
          isRequired={true}
          isDisabled={true}
        />
      </div>
    </div>
  ),
  decorators: [],
  parameters: {
    docs: {
      description: {
        story:
          "Overview of all available variations: required, optional, with info icon, and disabled states.",
      },
    },
  },
};

export const Interactive: Story = {
  render: (args) => {
    const [isRequired, setIsRequired] = React.useState(args.isRequired);
    const [isDisabled, setIsDisabled] = React.useState(args.isDisabled);

    return (
      <div className="flex flex-col gap-160">
        <div className="p-120 bg-slate-100 rounded-60 text-fs-140 text-slate-500">
          <div className="mb-40">
            <label className="flex items-center gap-80">
              <input
                type="checkbox"
                checked={isRequired}
                onChange={(e) => setIsRequired(e.target.checked)}
              />
              Required
            </label>
          </div>
          <div>
            <label className="flex items-center gap-80">
              <input
                type="checkbox"
                checked={isDisabled}
                onChange={(e) => setIsDisabled(e.target.checked)}
              />
              Disabled
            </label>
          </div>
        </div>
        <FieldLabel {...args} isRequired={isRequired} isDisabled={isDisabled} />
      </div>
    );
  },
  args: {
    label: "Interactive Label",
    info: {
      icon: "info-outline",
      detail: "Hover to see tooltip",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example allowing you to toggle required and disabled states to see how the component responds.",
      },
    },
  },
};
