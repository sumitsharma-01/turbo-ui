import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import CarPreview from "@cspl/car-preview";
import VerticalStepper from "./index";
import type { StepItem } from "./types";

const mmvySteps: StepItem[] = [
  { id: "step-1", title: "Car details" },
  { id: "step-2", title: "Price estimate" },
  { id: "step-3", title: "Book inspection" },
  { id: "step-4", title: "Price discovery" },
  { id: "step-5", title: "Deal closure" },
  { id: "step-6", title: "Car handover" },
];

const carImageUrl =
  "https://static-cdn.cars24.com/qa/cms/2026/03/16/c298156f-b9bd-4bba-9fce-0949ce0724a1car_placeholder1.svg";
const backgroundUrl =
  "https://static-cdn.cars24.com/qa/cms/2026/03/16/f6a07baa-1805-4d4c-a567-3bc8e174e9ffCar%20context.svg";

const carPreviewHeaderContent = (
  <CarPreview
    url={carImageUrl}
    alt="2021 Maruti Suzuki Swift"
    title="2021 Maruti Suzuki Swift"
    regNumber="DL10CQ7291"
    backgroundImage={backgroundUrl}
  />
);

/** Example header — in apps, replace with a dedicated preview component passed as `headerContent` */
const sampleHeaderContent = (
  <div
    className="flex flex-col gap-80 bg-no-repeat bg-cover w-full"
    style={{ backgroundImage: `url(${backgroundUrl})` }}
  >
    <div className="flex flex-col gap-80 items-center px-160 pt-160 w-full">
      <div className="flex flex-col gap-80 items-center w-full">
        <div
          className="rounded-100 border border-slate-400 px-120 py-40 text-fs-130 font-medium text-slate-900"
          aria-label="Registration number"
        >
          DL10CQ7291
        </div>
        <img
          src={carImageUrl}
          alt="2021 Maruti Suzuki Swift"
          className="w-1800 h-1440 object-cover"
        />
      </div>
      <p className="font-semibold text-slate-900 text-center w-full">
        2021 Maruti Suzuki Swift
      </p>
    </div>
  </div>
);

const sampleHeaderContentNoRegPlate = (
  <div
    className="flex flex-col gap-80 bg-no-repeat bg-cover w-full"
    style={{ backgroundImage: `url(${backgroundUrl})` }}
  >
    <div className="flex flex-col gap-80 items-center px-160 pt-160 w-full">
      <div className="flex flex-col gap-80 items-center w-full">
        <img
          src={carImageUrl}
          alt="2021 Maruti Suzuki Swift"
          className="w-1800 h-1440 object-cover"
        />
      </div>
      <p className="font-semibold text-slate-900 text-center w-full">
        2021 Maruti Suzuki Swift
      </p>
    </div>
  </div>
);

const meta: Meta<typeof VerticalStepper> = {
  title: "Components/VerticalStepper",
  component: VerticalStepper,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    currentIndex: {
      control: { type: "number", min: 0, max: 5 },
      description:
        "Zero-based index of the currently active step. The step at this index is active, all others are inactive.",
    },
  },
  decorators: [
    (Story) => (
      <div className="p-200 w-336">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    steps: mmvySteps,
    currentIndex: 0,
    headerContent: sampleHeaderContent,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default vertical stepper matching the Figma design. First step (Car details) is active, all others are inactive.",
      },
    },
  },
};

export const MidJourney: Story = {
  args: {
    steps: mmvySteps,
    currentIndex: 2,
    headerContent: sampleHeaderContent,
  },
  parameters: {
    docs: {
      description: {
        story: "Stepper mid-journey with Book inspection as the active step.",
      },
    },
  },
};

export const LastStepActive: Story = {
  args: {
    steps: mmvySteps,
    currentIndex: 5,
    headerContent: sampleHeaderContent,
  },
  parameters: {
    docs: {
      description: {
        story: "Stepper at the final step (Car handover) active.",
      },
    },
  },
};

export const WithDescriptions: Story = {
  args: {
    steps: [
      {
        id: "s1",
        title: "Car details",
        description: "Enter your vehicle information",
      },
      {
        id: "s2",
        title: "Price estimate",
        description: "Get an instant price quote",
      },
      {
        id: "s3",
        title: "Book inspection",
        description: "Schedule a free doorstep inspection",
      },
      {
        id: "s4",
        title: "Price discovery",
        description: "Final price after inspection",
      },
      {
        id: "s5",
        title: "Deal closure",
        description: "Accept the offer and sign documents",
      },
      {
        id: "s6",
        title: "Car handover",
        description: "Hand over keys and get paid",
      },
    ],
    currentIndex: 1,
    headerContent: sampleHeaderContent,
  },
  parameters: {
    docs: {
      description: {
        story: "Stepper with optional description text below each title.",
      },
    },
  },
};

export const WithClickHandler: Story = {
  args: {
    steps: mmvySteps,
    currentIndex: 0,
    headerContent: sampleHeaderContent,
    onStepClick: (index, step) => {
      alert(`Clicked step ${index + 1}: ${step.title}`);
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Stepper with click handler on each step.",
      },
    },
  },
};

export const WithHeaderContent: Story = {
  args: {
    steps: mmvySteps,
    currentIndex: 0,
    headerContent: carPreviewHeaderContent,
  },
  parameters: {
    docs: {
      description: {
        story:
          "`headerContent` is `@cspl/car-preview` — reg plate (via `@cspl/reg-plate`), hero image, title, and optional background. Matches the Figma card (node 3656:116295). You can pass any other `ReactNode` as `headerContent` instead.",
      },
    },
  },
};

export const WithHeaderContentNoRegPlate: Story = {
  args: {
    steps: mmvySteps,
    currentIndex: 2,
    headerContent: sampleHeaderContentNoRegPlate,
  },
  parameters: {
    docs: {
      description: {
        story: "Stepper with header content and title but without RegPlate.",
      },
    },
  },
};

export const WithoutHeaderContent: Story = {
  args: {
    steps: mmvySteps,
    currentIndex: 2,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Stepper without header — only the step list is rendered when `headerContent` is not provided.",
      },
    },
  },
};

export const WithoutHeaderContentClickable: Story = {
  args: {
    steps: mmvySteps,
    currentIndex: 1,
    onStepClick: (index, step) => {
      alert(`Clicked step ${index + 1}: ${step.title}`);
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Stepper without header and with click handler — the entire row is clickable.",
      },
    },
  },
};

export const ThreeSteps: Story = {
  args: {
    steps: [
      { id: "s1", title: "Personal Details" },
      { id: "s2", title: "Verify Identity" },
      { id: "s3", title: "Get Offer" },
    ],
    currentIndex: 1,
    headerContent: sampleHeaderContent,
  },
  parameters: {
    docs: {
      description: {
        story: "A compact 3-step stepper.",
      },
    },
  },
};
