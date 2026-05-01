import type { Meta, StoryObj } from "@storybook/react-vite";
import SuggestionCard from "./index";

const meta: Meta<typeof SuggestionCard> = {
  title: "Components/SuggestionCard",
  component: SuggestionCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Title text",
    },
    supportingText: {
      control: "text",
      description: "Supporting text (optional)",
    },
    badgeText: {
      control: "text",
      description: "Badge text (optional)",
    },
    leadingIcon: {
      control: false,
      description:
        "Leading icon as a React node (e.g., <i className='magnifying-glass-outline icon-2xl text-green-500' />). Takes precedence over media.",
    },
    media: {
      control: "object",
      description: "Media object with url and alt for displaying an image.",
    },
    ImageLoader: {
      description: "Optional image loader component for optimized images",
    },
    trailingIcon: {
      control: "text",
      description:
        "Custom trailing icon class name. Defaults to chevron-right-outline if not provided",
    },
    multiLine: {
      control: "boolean",
      description:
        "Whether the title supports multiple lines (max 2 lines). Defaults to false (single line truncation).",
    },
    showBorder: {
      control: "boolean",
      description: "Whether to show the bottom border. Defaults to true.",
    },
  },
};

export default meta;
type Story = StoryObj<typeof SuggestionCard>;

export const MobileVariant: Story = {
  render: () => (
    <div className="w-[360px] bg-white">
      <p className="text-sm font-semibold text-slate-700 mb-2">
        Leading Icon + Badge
      </p>
      <SuggestionCard
        title="Fearless plus (ps) dark edition 1.2 petrol dual edition"
        supportingText="2019-2022"
        badgeText="Top variant"
        leadingIcon={<i className="car-outline icon-2xl text-slate-600" />}
      />

      <p className="text-sm font-semibold text-slate-700 mb-2 mt-4">
        Image + Badge
      </p>
      <SuggestionCard
        title="Fearless plus (ps) dark edition 1.2 petrol dual edition"
        supportingText="2019-2022"
        badgeText="Top variant"
        media={{ url: "https://i.ibb.co/v6C2jv0C/Car-1.png", alt: "Car" }}
      />

      <p className="text-sm font-semibold text-slate-700 mb-2 mt-4">Selected</p>
      <SuggestionCard
        title="Fearless plus (ps) dark edition 1.2 petrol dual edition"
        supportingText="2019-2022"
        badgeText="Top variant"
        leadingIcon={<i className="car-outline icon-2xl text-slate-600" />}
        isSelected
      />

      <p className="text-sm font-semibold text-slate-700 mb-2 mt-4">
        MultiLine
      </p>
      <SuggestionCard
        title="Fearless plus (ps) dark edition 1.2 petrol dual edition"
        supportingText="2019-2022"
        badgeText="Top variant"
        leadingIcon={<i className="car-outline icon-2xl text-slate-600" />}
        multiLine
      />

      <p className="text-sm font-semibold text-slate-700 mb-2 mt-4">
        Title only
      </p>
      <SuggestionCard title="Zeta" />

      <p className="text-sm font-semibold text-slate-700 mb-2 mt-4">
        Custom trailing icon
      </p>
      <SuggestionCard
        title="Edit filters"
        supportingText="Adjust your preferences"
        trailingIcon="edit-outline"
        trailingIconOnClick={() => console.log("Edit icon clicked")}
        onClick={() => console.log("Card clicked")}
      />

      <p className="text-sm font-semibold text-slate-700 mb-2 mt-4">
        No border
      </p>
      <SuggestionCard
        title="Zeta"
        supportingText="2019-2022"
        badgeText="Base variant"
        showBorder={false}
      />
    </div>
  ),
};

export const DesktopVariant: Story = {
  render: () => (
    <div className="w-[618px] bg-white">
      <p className="text-sm font-semibold text-slate-700 mb-2">
        Leading Icon + Badge
      </p>
      <SuggestionCard
        title="Fearless plus (ps) dark edition 1.2 petrol dual edition"
        supportingText="2019-2022"
        badgeText="Top variant"
        leadingIcon={<i className="car-outline icon-2xl text-slate-600" />}
      />

      <p className="text-sm font-semibold text-slate-700 mb-2 mt-4">
        Image + Badge
      </p>
      <SuggestionCard
        title="Fearless plus (ps) dark edition 1.2 petrol dual edition"
        supportingText="2019-2022"
        badgeText="Top variant"
        media={{ url: "https://i.ibb.co/v6C2jv0C/Car-1.png", alt: "Car" }}
      />

      <p className="text-sm font-semibold text-slate-700 mb-2 mt-4">Selected</p>
      <SuggestionCard
        title="Fearless plus (ps) dark edition 1.2 petrol dual edition"
        supportingText="2019-2022"
        badgeText="Top variant"
        leadingIcon={<i className="car-outline icon-2xl text-slate-600" />}
        isSelected
      />

      <p className="text-sm font-semibold text-slate-700 mb-2 mt-4">
        MultiLine
      </p>
      <SuggestionCard
        title="Fearless plus (ps) dark edition 1.2 petrol dual edition"
        supportingText="2019-2022"
        badgeText="Top variant"
        leadingIcon={<i className="car-outline icon-2xl text-slate-600" />}
        multiLine
      />

      <p className="text-sm font-semibold text-slate-700 mb-2 mt-4">
        Title only
      </p>
      <SuggestionCard title="Zeta" />

      <p className="text-sm font-semibold text-slate-700 mb-2 mt-4">
        Custom trailing icon
      </p>
      <SuggestionCard
        title="Edit filters"
        supportingText="Adjust your preferences"
        trailingIcon="edit-outline"
        trailingIconOnClick={() => console.log("Edit icon clicked")}
        onClick={() => console.log("Card clicked")}
      />

      <p className="text-sm font-semibold text-slate-700 mb-2 mt-4">
        No border
      </p>
      <SuggestionCard
        title="Zeta"
        supportingText="2019-2022"
        badgeText="Base variant"
        showBorder={false}
      />
    </div>
  ),
};
