import type { Meta, StoryObj } from "@storybook/react-vite";
import FormBuilder from "./index";

const baseSchema = {
  id: "demoForm",
  fields: [
    {
      id: "acceptTerms",
      type: "checkbox",
      label: "Accept terms",
      configuration: {
        default: false,
        helperText: "Enable this to reveal the next question.",
      },
    },
    {
      id: "extraInfo",
      type: "text",
      label: "Extra info",
      configuration: {
        placeholder: "Tell us more",
        isRequired: true,
        helperText: "Please add at least 3 characters.",
      },
      validation: {
        regex: "^.{3,}$",
        message: "Minimum 3 characters",
      },
    },
    {
      id: "contactMethod",
      type: "radio",
      label: "Preferred contact",
      configuration: {
        default: "email",
        options: [
          { value: "email", label: "Email" },
          { value: "phone", label: "Phone" },
        ],
        helperText: "Choose one option",
      },
    },
    {
      id: "phoneNumber",
      type: "text",
      label: "Phone number",
      configuration: {
        placeholder: "Enter 10 digit phone",
        maxLength: 10,
      },
      validation: {
        regex: "^[0-9]{10}$",
        message: "Enter 10 digit phone",
      },
    },
    {
      id: "notes",
      type: "textarea",
      label: "Notes",
      configuration: {
        placeholder: "Any context?",
        rows: 3,
        helperText: "Disabled until terms are accepted.",
      },
    },
  ],
};

const fieldRules = {
  extraInfo: {
    visibility: {
      when: {
        field: "acceptTerms",
        equals: true,
      },
    },
  },
  phoneNumber: {
    visibility: {
      when: {
        field: "contactMethod",
        equals: "phone",
      },
    },
  },
  notes: {
    disabled: {
      when: {
        field: "acceptTerms",
        equals: false,
      },
    },
  },
} as const;

const meta: Meta<typeof FormBuilder> = {
  title: "Components/FormBuilder",
  component: FormBuilder,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    schema: {
      control: { type: "text" },
      description: "Stringified JSON schema describing the form.",
    },
    clearHiddenFields: {
      control: { type: "boolean" },
      description:
        "Clear hidden field values when visibility conditions hide them.",
    },
    fieldRules: {
      control: { type: "object" },
      description:
        "Cross-field interaction rules keyed by field id (visibility/disabled).",
    },
    primaryCta: {
      control: { type: "object" },
      description: "Primary CTA configuration shown at the bottom.",
    },
    secondaryCta: {
      control: { type: "object" },
      description: "Optional secondary CTA configuration.",
    },
    onPrimaryCtaClick: {
      action: "primaryCtaClick",
    },
    onSecondaryCtaClick: {
      action: "secondaryCtaClick",
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    schema: JSON.stringify(baseSchema, null, 2),
    fieldRules,
    clearHiddenFields: true,
    primaryCta: {
      text: "Submit",
      variant: "primary",
      size: "large",
    },
    secondaryCta: {
      text: "Cancel",
      variant: "secondary",
      size: "large",
    },
  },
  render: (args) => (
    <div style={{ width: 360 }}>
      <FormBuilder {...args} />
    </div>
  ),
};

export const WithoutSecondaryCta: Story = {
  args: {
    schema: JSON.stringify(baseSchema),
    fieldRules,
    primaryCta: {
      text: "Continue",
      variant: "primary",
    },
    secondaryCta: undefined,
  },
  render: (args) => (
    <div style={{ width: 360 }}>
      <FormBuilder {...args} />
    </div>
  ),
};

export const InvalidSchema: Story = {
  args: {
    schema: "{invalid-json}",
  },
  render: (args) => (
    <div style={{ width: 360 }}>
      <FormBuilder {...args} />
    </div>
  ),
};
