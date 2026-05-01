import type { Meta, StoryObj } from "@storybook/react-vite";
import ChoiceSelection from "./index";

const meta: Meta<typeof ChoiceSelection> = {
  title: "Components/ChoiceSelection",
  component: ChoiceSelection,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ChoiceSelection>;

export const FigmaDefault: Story = {
  args: {
    type: "CHOICE_SELECTION",
    data: {
      widgetHeader: {
        title: "Title left 15px",
      },
      configuration: {
        theme: "light",
        backgroundColor: "#FFFFFF",
        addExtraPadding: true,
        isRequired: true,
      },
      isMultiple: true,
      items: [
        { id: "1", label: "Chip label" },
        { id: "2", label: "Chip label" },
        { id: "3", label: "Chip label" },
        { id: "4", label: "Chip label" },
        { id: "5", label: "Chip label" },
        { id: "6", label: "Chip label" },
        { id: "7", label: "Chip label" },
      ],
      helperText: "Helper text",
      cta: {
        type: "PRIMARY",
        text: "Primary Button",
      },
    },
    onChipSelection: (selectedChoice, selectedIds) => {
      console.log("Selected choice:", selectedChoice);
      console.log("All selected IDs:", selectedIds);
    },
    onCtaClick: (selectedIds) => {
      console.log("All selected IDs:", selectedIds);
    },
  },
};

export const FigmaDark: Story = {
  args: {
    type: "CHOICE_SELECTION",
    data: {
      widgetHeader: {
        title: "Title left 15px",
      },
      configuration: {
        theme: "dark",
        backgroundColor: "#0F172A",
        addExtraPadding: true,
        isRequired: false,
      },
      isMultiple: true,
      items: [
        { id: "1", label: "Chip label" },
        { id: "2", label: "Chip label" },
        { id: "3", label: "Chip label" },
        { id: "4", label: "Chip label" },
        { id: "5", label: "Chip label" },
        { id: "6", label: "Chip label" },
        { id: "7", label: "Chip label" },
      ],
      helperText: "Helper text",
      cta: {
        type: "PRIMARY",
        text: "Primary Button",
        leadingIcon: "sparkle-filled",
        trailingIcon: "home-round-door-outline",
      },
    },
    onChipSelection: (selectedChoice, selectedIds) => {
      console.log("Selected choice:", selectedChoice);
      console.log("All selected IDs:", selectedIds);
    },
  },
};

export const CharacterLimits: Story = {
  args: {
    type: "CHOICE_SELECTION",
    data: {
      widgetHeader: {
        title:
          "This is a very long title that should be truncated at forty characters to match T1 spec",
      },
      configuration: {
        theme: "light",
        backgroundColor: "#FFFFFF",
        addExtraPadding: true,
        isRequired: true,
      },
      isMultiple: true,
      items: [
        { id: "1", label: "Chip label" },
        { id: "2", label: "Chip label" },
      ],
      helperText:
        "This is a very long helper text that should be truncated at one hundred characters to ensure it fits within the design specifications provided by the user for the ChoiceSelection widget.",
      cta: {
        type: "PRIMARY",
        text: "Submit",
      },
    },
    onChipSelection: (selectedChoice, selectedIds) => {
      console.log("Selected choice:", selectedChoice);
      console.log("All selected IDs:", selectedIds);
    },
  },
};

export const SingleSelection: Story = {
  args: {
    type: "CHOICE_SELECTION",
    data: {
      widgetHeader: {
        title: "Select your preferred contact method",
      },
      configuration: {
        theme: "light",
        backgroundColor: "#F8FAFC",
        addExtraPadding: true,
        isRequired: true,
      },
      isMultiple: false,
      items: [
        { id: "email", label: "Email" },
        { id: "phone", label: "Phone" },
        { id: "whatsapp", label: "WhatsApp" },
      ],
      cta: {
        type: "PRIMARY",
        text: "Continue",
      },
    },
    onChipSelection: (selectedChoice, selectedIds) => {
      console.log("Selected choice:", selectedChoice);
      console.log("All selected IDs:", selectedIds);
    },
  },
};
