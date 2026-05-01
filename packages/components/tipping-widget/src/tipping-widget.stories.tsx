import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import TippingWidget from "./index";
import type { TippingWidgetProps } from "./types";

const meta: Meta<typeof TippingWidget> = {
  title: "Components/TippingWidget",
  component: TippingWidget,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div className="w-336">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    onRatingClick: { action: "rating-clicked" },
    onChipClick: { action: "chip-clicked" },
    onCtaClick: { action: "cta-clicked" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const baseProps: TippingWidgetProps = {
  ratingSection: {
    title: {
      text: "How was your experience?",
    },
    required: true,
    maxRating: 5,
    rating: 4,
  },
  tipSection: {
    media: {
      name: "gift",
    },
    title: {
      text: "Tip your expert",
    },
    subtitle: {
      text: "They will receive 100% of the tip",
    },
    chips: [
      { label: "₹50", value: "50" },
      { label: "₹75", value: "75" },
      { label: "₹100", value: "100" },
      { label: "Other", value: "other" },
    ],
  },
  cta: {
    text: "Pay",
    rightIcon: "arrow-right-outline",
  },
};

export const Default: Story = {
  args: {
    ...baseProps,
    selectedRating: 4,
    selectedChipValue: undefined,
    showCta: false,
  },
};

export const WithSelectedChip: Story = {
  args: {
    ...baseProps,
    selectedRating: 4,
    selectedChipValue: "75",
    showCta: true,
  },
};

export const InteractiveControlled: Story = {
  render: () => {
    const [selectedRating, setSelectedRating] = React.useState(4);
    const [selectedChipValue, setSelectedChipValue] = React.useState<
      string | undefined
    >(undefined);

    return (
      <TippingWidget
        {...baseProps}
        selectedRating={selectedRating}
        selectedChipValue={selectedChipValue}
        showCta={Boolean(selectedChipValue)}
        onRatingClick={(value) => setSelectedRating(value)}
        onChipClick={(chip) => setSelectedChipValue(chip.value)}
        onCtaClick={() => {
          console.log("Submit tip", {
            rating: selectedRating,
            selectedChipValue,
          });
        }}
      />
    );
  },
};
