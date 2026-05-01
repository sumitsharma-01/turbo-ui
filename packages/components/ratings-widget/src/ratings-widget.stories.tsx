import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import RatingsWidget from "./index";
import type { RatingsWidgetContract } from "./types";

const meta: Meta<typeof RatingsWidget> = {
  title: "Widgets/RatingsWidget",
  component: RatingsWidget,
  parameters: {
    layout: "centered",
    controls: { expanded: true },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 360, maxWidth: "100%" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    ratingInput: { control: "object" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const ChipRating3Light: Story = {
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: false,
    },
    ratingInput: {
      inputType: "3Rating",
      helperText: "Helper text",
      scale: 3,
      options: [
        {
          label: "Chip label",
          icon: "abs-outline",
          caption: "Cap",
          chipTheme: "Red",
        },
        {
          label: "Chip label",
          icon: "abs-outline",
          caption: "Cap",
          chipTheme: "Yellow",
        },
        {
          label: "Chip label",
          icon: "abs-outline",
          caption: "Cap",
          chipTheme: "Green",
        },
      ],
    },
    cta: {
      type: "PRIMARY",
      text: "Primary Button",
      redirection: {
        action: "API_SUBMIT",
        data: {
          endpoint: "/ratings/submit",
        },
      },
    },
    onRatingChange: (value, ratingType) => {
      console.log("Rating changed:", value, "Type:", ratingType);
    },
    onSubmit: (rating) => {
      console.log("Form submitted:", rating);
    },
  },
};

export const ChipRating2Light: Story = {
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: true,
    },
    ratingInput: {
      inputType: "2Rating",
      helperText: "Helper text",
      scale: 2,
      options: [
        {
          label: "Chip label",
          icon: "abs-outline",
          caption: "Cap",
        },
        {
          label: "Chip label",
          icon: "abs-outline",
          caption: "Cap",
        },
      ],
    },
    cta: {
      type: "PRIMARY",
      text: "Primary Button",
    },
    onRatingChange: (value, ratingType) => {
      console.log("Rating changed:", value, "Type:", ratingType);
    },
    onSubmit: (rating) => {
      console.log("Form submitted:", rating);
    },
  },
};

export const StarRatingLight: Story = {
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: true,
    },
    ratingInput: {
      inputType: "5Rating",
      helperText: "Helper text",
      scale: 5,
      options: [],
    },
    cta: {
      type: "PRIMARY",
      text: "Primary Button",
    },
    onRatingChange: (value, ratingType) => {
      console.log("Rating changed:", value, "Type:", ratingType);
    },
    onSubmit: (rating) => {
      console.log("Form submitted:", rating);
    },
  },
};

export const NPSRatingLight: Story = {
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: true,
    },
    ratingInput: {
      inputType: "10Rating",
      helperText: "Helper text",
      scale: 10,
      options: [],
    },
    cta: {
      type: "PRIMARY",
      text: "Primary Button",
    },
    onRatingChange: (value, ratingType) => {
      console.log("Rating changed:", value, "Type:", ratingType);
    },
    onSubmit: (rating) => {
      console.log("Form submitted:", rating);
    },
  },
};

export const ChipRating3Dark: Story = {
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "dark",
      backgroundColor: "#1f2937",
      addExtraPadding: true,
      isRequired: true,
    },
    ratingInput: {
      inputType: "3Rating",
      helperText: "Helper text",
      scale: 3,
      options: [
        {
          label: "Chip label",
          icon: "abs-outline",
          caption: "Cap",
        },
        {
          label: "Chip label",
          icon: "abs-outline",
          caption: "Cap",
        },
        {
          label: "Chip label",
          icon: "abs-outline",
          caption: "Cap",
        },
      ],
    },
    cta: {
      type: "PRIMARY",
      text: "Primary Button",
    },
    onRatingChange: (value, ratingType) => {
      console.log("Rating changed:", value, "Type:", ratingType);
    },
    onSubmit: (rating) => {
      console.log("Form submitted:", rating);
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          width: 360,
          maxWidth: "100%",
          padding: "20px",
          background: "#1f2937",
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export const StarRatingDark: Story = {
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "dark",
      backgroundColor: "#1f2937",
      addExtraPadding: true,
      isRequired: true,
    },
    ratingInput: {
      inputType: "5Rating",
      helperText: "Helper text",
      scale: 5,
      options: [],
    },
    cta: {
      type: "PRIMARY",
      text: "Primary Button",
    },
    onRatingChange: (value, ratingType) => {
      console.log("Rating changed:", value, "Type:", ratingType);
    },
    onSubmit: (rating) => {
      console.log("Form submitted:", rating);
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          width: 360,
          maxWidth: "100%",
          padding: "20px",
          background: "#1f2937",
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export const NPSRatingDark: Story = {
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "dark",
      backgroundColor: "#1f2937",
      addExtraPadding: true,
      isRequired: true,
    },
    ratingInput: {
      inputType: "10Rating",
      helperText: "Helper text",
      scale: 10,
      options: [],
    },
    cta: {
      type: "PRIMARY",
      text: "Primary Button",
    },
    onRatingChange: (value, ratingType) => {
      console.log("Rating changed:", value, "Type:", ratingType);
    },
    onSubmit: (rating) => {
      console.log("Form submitted:", rating);
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          width: 360,
          maxWidth: "100%",
          padding: "20px",
          background: "#1f2937",
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export const ThemeComparison: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
      <div>
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Light Theme - Chip Rating
        </h3>
        <RatingsWidget
          widgetHeader={{
            title: "Title left 15px",
          }}
          configuration={{
            theme: "light",
            backgroundColor: "#FFFFFF",
            addExtraPadding: false,
            isRequired: true,
          }}
          ratingInput={{
            inputType: "3Rating",
            helperText: "Helper text",
            scale: 3,
            options: [
              {
                label: "Chip label",
                caption: "Cap",
              },
              {
                label: "Chip label",
                caption: "Cap",
              },
              {
                label: "Chip label",
                caption: "Cap",
              },
            ],
          }}
          cta={{
            type: "PRIMARY",
            text: "Primary Button",
          }}
        />
      </div>
      <div>
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Dark Theme - Chip Rating
        </h3>
        <div
          style={{
            padding: "20px",
            background: "#1f2937",
            borderRadius: "8px",
          }}
        >
          <RatingsWidget
            widgetHeader={{
              title: "Title left 15px",
            }}
            configuration={{
              theme: "dark",
              backgroundColor: "#1f2937",
              addExtraPadding: true,
              isRequired: true,
            }}
            ratingInput={{
              inputType: "3Rating",
              helperText: "Helper text",
              scale: 3,
              options: [
                {
                  label: "Chip label",
                  caption: "Cap",
                },
                {
                  label: "Chip label",
                  caption: "Cap",
                },
                {
                  label: "Chip label",
                  caption: "Cap",
                },
              ],
            }}
            cta={{
              type: "PRIMARY",
              text: "Primary Button",
            }}
          />
        </div>
      </div>
    </div>
  ),
  decorators: [],
};

export const Interactive: Story = {
  render: (args) => {
    const [selectedRating, setSelectedRating] = React.useState<
      number | string | undefined
    >();

    return (
      <div>
        <div
          style={{
            marginBottom: "1rem",
            padding: "12px",
            backgroundColor: "#f3f4f6",
            borderRadius: "6px",
            fontSize: "14px",
            color: "#6b7280",
          }}
        >
          Selected Rating:{" "}
          {selectedRating !== undefined ? String(selectedRating) : "None"}
        </div>
        <RatingsWidget
          {...args}
          onRatingChange={(value, ratingType) => {
            setSelectedRating(value);
            console.log("Rating changed:", value, "Type:", ratingType);
          }}
          onSubmit={(rating) => {
            console.log("Form submitted:", rating);
          }}
        />
      </div>
    );
  },
  args: {
    widgetHeader: {
      title: "How would you rate this?",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: true,
    },
    ratingInput: {
      inputType: "5Rating",
      helperText: "Please select a rating from 1 to 5 stars",
      scale: 5,
      options: [],
    },
    cta: {
      type: "PRIMARY",
      text: "Submit Rating",
    },
    onRatingChange: (value, ratingType) => {
      console.log("Rating changed:", value, "Type:", ratingType);
    },
    onSubmit: (rating) => {
      console.log("Form submitted:", rating);
    },
  },
};

export const ChipRatingPreSelectedNumeric: Story = {
  render: (args) => {
    const [selectedRating, setSelectedRating] = React.useState<
      number | string | undefined
    >(2);

    return (
      <div>
        <div
          style={{
            marginBottom: "1rem",
            padding: "12px",
            backgroundColor: "#f3f4f6",
            borderRadius: "6px",
            fontSize: "14px",
            color: "#6b7280",
          }}
        >
          Selected Rating (Numeric):{" "}
          {selectedRating !== undefined ? String(selectedRating) : "None"}
        </div>
        <RatingsWidget
          {...args}
          onRatingChange={(value, ratingType, option) => {
            setSelectedRating(value);
            console.log(
              "Rating changed:",
              value,
              "Type:",
              ratingType,
              "Option:",
              option,
            );
          }}
          onSubmit={(rating) => {
            console.log("Form submitted:", rating);
          }}
        />
      </div>
    );
  },
  args: {
    widgetHeader: {
      title: "Pre-selected Chip Rating (Numeric Value)",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: false,
    },
    ratingInput: {
      inputType: "3Rating",
      helperText: "Second chip is pre-selected with numeric value 2",
      scale: 3,
      options: [
        {
          label: "Poor",
          icon: "abs-outline",
          caption: "Not good",
          chipTheme: "Red",
        },
        {
          label: "Okay",
          icon: "abs-outline",
          caption: "Average",
          chipTheme: "Yellow",
        },
        {
          label: "Great",
          icon: "abs-outline",
          caption: "Excellent",
          chipTheme: "Green",
        },
      ],
    },
    cta: {
      type: "PRIMARY",
      text: "Submit",
    },
  },
};

export const ChipRatingPreSelectedString: Story = {
  render: (args) => {
    const [selectedRating, setSelectedRating] = React.useState<
      number | string | undefined
    >("Great");

    return (
      <div>
        <div
          style={{
            marginBottom: "1rem",
            padding: "12px",
            backgroundColor: "#f3f4f6",
            borderRadius: "6px",
            fontSize: "14px",
            color: "#6b7280",
          }}
        >
          Selected Rating (String):{" "}
          {selectedRating !== undefined ? String(selectedRating) : "None"}
        </div>
        <RatingsWidget
          {...args}
          onRatingChange={(value, ratingType, option) => {
            setSelectedRating(value);
            console.log(
              "Rating changed:",
              value,
              "Type:",
              ratingType,
              "Option:",
              option,
            );
          }}
          onSubmit={(rating) => {
            console.log("Form submitted:", rating);
          }}
        />
      </div>
    );
  },
  args: {
    widgetHeader: {
      title: "Pre-selected Chip Rating (String Value)",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: false,
    },
    ratingInput: {
      inputType: "3Rating",
      helperText: "Third chip is pre-selected by matching label 'Great'",
      scale: 3,
      options: [
        {
          label: "Poor",
          icon: "abs-outline",
          caption: "Not good",
          chipTheme: "Red",
        },
        {
          label: "Okay",
          icon: "abs-outline",
          caption: "Average",
          chipTheme: "Yellow",
        },
        {
          label: "Great",
          icon: "abs-outline",
          caption: "Excellent",
          chipTheme: "Green",
        },
      ],
    },
    cta: {
      type: "PRIMARY",
      text: "Submit",
    },
  },
};

export const NPSRatingWithCustomRanges: Story = {
  args: {
    widgetHeader: {
      title: "NPS Rating with Custom Ranges",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: true,
    },
    ratingInput: {
      inputType: "10Rating",
      helperText:
        "Custom ranges: Negative (1-4), Neutral (5-7), Positive (8-10)",
      scale: 10,
      negativeStart: 1,
      negativeEnd: 4,
      neutralStart: 5,
      neutralEnd: 7,
      positiveStart: 8,
      positiveEnd: 10,
      options: [],
    },
    cta: {
      type: "PRIMARY",
      text: "Submit Rating",
    },
    onRatingChange: (value, ratingType) => {
      console.log("Rating changed:", value, "Type:", ratingType);
    },
    onSubmit: (rating) => {
      console.log("Form submitted:", rating);
    },
  },
};

export const NPSRatingWithDefaultRanges: Story = {
  args: {
    widgetHeader: {
      title: "NPS Rating with Default Ranges",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: true,
    },
    ratingInput: {
      inputType: "10Rating",
      helperText:
        "Using default ranges: Negative (1-5), Neutral (6-8), Positive (9-10)",
      scale: 10,
      options: [],
    },
    cta: {
      type: "PRIMARY",
      text: "Submit Rating",
    },
    onRatingChange: (value, ratingType) => {
      console.log("Rating changed:", value, "Type:", ratingType);
    },
    onSubmit: (rating) => {
      console.log("Form submitted:", rating);
    },
  },
};

export const NPSRatingWithLegacyArrayFormat: Story = {
  args: {
    widgetHeader: {
      title: "NPS Rating with Legacy Array Format (Backward Compatible)",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: true,
    },
    ratingInput: {
      inputType: "10Rating",
      helperText:
        "Using legacy array format: negative: [1,2,3,4], neutral: [5,6,7], positive: [8,9,10]",
      scale: 10,
      negative: [1, 2, 3, 4],
      neutral: [5, 6, 7],
      positive: [8, 9, 10],
      options: [],
    },
    cta: {
      type: "PRIMARY",
      text: "Submit Rating",
    },
    onRatingChange: (value, ratingType) => {
      console.log("Rating changed:", value, "Type:", ratingType);
    },
    onSubmit: (rating) => {
      console.log("Form submitted:", rating);
    },
  },
};

export const NPSRatingNoNeutralRange: Story = {
  args: {
    widgetHeader: {
      title: "NPS Rating with No Neutral Range",
    },
    configuration: {
      theme: "light",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: true,
    },
    ratingInput: {
      inputType: "10Rating",
      helperText:
        "Testing edge case: Negative (1-5), Positive (6-10), No Neutral Range",
      scale: 10,
      negativeStart: 1,
      negativeEnd: 5,
      positiveStart: 6,
      positiveEnd: 10,
      options: [],
    },
    cta: {
      type: "PRIMARY",
      text: "Submit Rating",
    },
    onRatingChange: (value, ratingType) => {
      console.log("Rating changed:", value, "Type:", ratingType);
    },
    onSubmit: (rating) => {
      console.log("Form submitted:", rating);
    },
  },
};

export const NPSRatingContractWithRanges: Story = {
  render: () => {
    // Example contract with editable ranges
    const contract: RatingsWidgetContract = {
      key: "nps-rating-example",
      type: "RATINGS",
      data: {
        widgetHeader: {
          title: "NPS Rating with Editable Ranges",
        },
        configuration: {
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          isRequired: true,
        },
        ratingInput: {
          inputType: "10Rating",
          helperText:
            "Edit ranges in contract: negativeStart/End, neutralStart/End, positiveStart/End",
          scale: 10,
          // Editable range properties in contract
          negativeStart: 1,
          negativeEnd: 4,
          neutralStart: 5,
          neutralEnd: 7,
          positiveStart: 8,
          positiveEnd: 10,
          options: [],
        },
        cta: {
          type: "PRIMARY",
          text: "Submit Rating",
        },
      },
    };

    return (
      <div>
        <div
          style={{
            marginBottom: "1rem",
            padding: "12px",
            backgroundColor: "#f3f4f6",
            borderRadius: "6px",
            fontSize: "12px",
            color: "#6b7280",
            fontFamily: "monospace",
          }}
        >
          <strong>Contract Structure:</strong>
          <pre style={{ marginTop: "8px", fontSize: "11px", overflow: "auto" }}>
            {JSON.stringify(
              {
                ratingInput: {
                  negativeStart: contract.data.ratingInput.negativeStart,
                  negativeEnd: contract.data.ratingInput.negativeEnd,
                  neutralStart: contract.data.ratingInput.neutralStart,
                  neutralEnd: contract.data.ratingInput.neutralEnd,
                  positiveStart: contract.data.ratingInput.positiveStart,
                  positiveEnd: contract.data.ratingInput.positiveEnd,
                },
              },
              null,
              2,
            )}
          </pre>
        </div>
        <RatingsWidget
          widgetHeader={contract.data.widgetHeader}
          configuration={contract.data.configuration}
          ratingInput={contract.data.ratingInput}
          cta={contract.data.cta}
          onRatingChange={(value, ratingType) => {
            console.log("Rating changed:", value, "Type:", ratingType);
          }}
          onSubmit={(rating) => {
            console.log("Form submitted:", rating);
          }}
        />
      </div>
    );
  },
};

export const NPSRatingContractWithLegacyArrayFormat: Story = {
  render: () => {
    // Example contract with legacy array format for backward compatibility
    const contract: RatingsWidgetContract = {
      key: "nps-rating-legacy",
      type: "RATINGS",
      data: {
        widgetHeader: {
          title: "NPS Rating with Legacy Array Format",
        },
        configuration: {
          theme: "light",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          isRequired: true,
        },
        ratingInput: {
          inputType: "10Rating",
          helperText:
            "Using legacy array format in contract: negative, neutral, positive arrays",
          scale: 10,
          // Legacy array format (still supported for backward compatibility)
          negative: [1, 2, 3, 4],
          neutral: [5, 6, 7],
          positive: [8, 9, 10],
          options: [],
        },
        cta: {
          type: "PRIMARY",
          text: "Submit Rating",
        },
      },
    };

    return (
      <div>
        <div
          style={{
            marginBottom: "1rem",
            padding: "12px",
            backgroundColor: "#f3f4f6",
            borderRadius: "6px",
            fontSize: "12px",
            color: "#6b7280",
            fontFamily: "monospace",
          }}
        >
          <strong>Contract Structure (Legacy Format):</strong>
          <pre style={{ marginTop: "8px", fontSize: "11px", overflow: "auto" }}>
            {JSON.stringify(
              {
                ratingInput: {
                  negative: contract.data.ratingInput.negative,
                  neutral: contract.data.ratingInput.neutral,
                  positive: contract.data.ratingInput.positive,
                },
              },
              null,
              2,
            )}
          </pre>
        </div>
        <RatingsWidget
          widgetHeader={contract.data.widgetHeader}
          configuration={contract.data.configuration}
          ratingInput={contract.data.ratingInput}
          cta={contract.data.cta}
          onRatingChange={(value, ratingType) => {
            console.log("Rating changed:", value, "Type:", ratingType);
          }}
          onSubmit={(rating) => {
            console.log("Form submitted:", rating);
          }}
        />
      </div>
    );
  },
};
