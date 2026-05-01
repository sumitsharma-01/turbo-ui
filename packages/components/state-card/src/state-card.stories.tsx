import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import StateCard, { UpperZoneStateCard } from "./index";
import type { StateCardItem } from "./types";

const upperZoneItems: StateCardItem[] = [
  {
    key: "lead_created_progress",
    state: { text: "Lead created" },
    description: { text: "Today, 3:05 PM" },
    status: "success",
    icon: { name: "check-filled", color: "#FFFFFF" },
  },
  {
    key: "kyc_verified_progress",
    state: { text: "KYC verified" },
    description: { text: "Today, 3:18 PM" },
    status: "success",
    icon: { name: "check-filled", color: "#FFFFFF" },
  },
  {
    key: "inspection_slot_booked_progress",
    state: { text: "Inspection slot booked" },
    description: { text: "Today, 3:30 PM" },
    status: "success",
    icon: { name: "check-filled", color: "#FFFFFF" },
  },
  {
    key: "inspector_assigned_progress",
    state: { text: "Inspector assigned" },
    description: { text: "Today, 4:05 PM" },
    status: "success",
    icon: { name: "check-filled", color: "#FFFFFF" },
  },
  {
    key: "inspector_on_the_way_progress",
    state: { text: "Inspector on the way" },
    description: { text: "Today, 4:15 PM" },
    status: "success",
    icon: { name: "check-filled", color: "#FFFFFF" },
  },
  {
    key: "inspection_in_progress",
    state: { text: "Inspection in progress" },
    description: { text: "Today, 4:25 PM" },
    status: "ongoing",
    isActive: true,
    icon: { name: "info-filled", color: "#FFFFFF" },
    cta: {
      title: "Get directions",
      rightIcon: "down-arrow",
    },
    size: "large",
  },
  {
    key: "report_generated_progress",
    state: { text: "Report generated" },
    description: { text: "Today, 4:45 PM" },
    status: "disabled",
    icon: { name: "info-filled", color: "#B4C1D3" },
  },
  {
    key: "offer_released_progress",
    state: { text: "Offer released" },
    description: { text: "Today, 5:00 PM" },
    status: "disabled",
    icon: { name: "info-filled", color: "#B4C1D3" },
  },
];

const prepChecklist = [
  "Keep original RC and insurance documents ready.",
  "Ensure car is parked in an open, well-lit spot.",
  "Carry one valid ID proof for handover verification.",
  "Remove personal belongings from glove box and boot.",
];

const timeline = [
  {
    title: "KYC completed",
    subtitle: "Today, 3:42 PM",
  },
  {
    title: "Inspector assigned",
    subtitle: "Today, 4:10 PM",
  },
  {
    title: "Slot confirmed",
    subtitle: "Today, 4:18 PM",
  },
];

const faqs = [
  {
    title: "Can I reschedule this slot?",
    body: "Yes. Use chat support or call us at least 30 minutes before the visit time.",
  },
  {
    title: "How long does inspection take?",
    body: "A standard home inspection typically takes 35 to 45 minutes.",
  },
  {
    title: "When will I receive the offer?",
    body: "You will get your offer shortly after inspection and report validation.",
  },
];

const upperZoneTransitionBaseArgs = {
  items: upperZoneItems,
  widgetHeader: {
    title: "CURRENT STATUS",
    variant: "small",
    cta: {
      text: "View details",
    },
  },
  configuration: {
    maxCollapsedItems: 3,
    collapsedWindowMode: "previous-current-next",
    backgroundColor: "#4736FE",
  },
} satisfies Partial<React.ComponentProps<typeof UpperZoneStateCard>>;

const renderUpperZoneTransitionPage = (
  args: React.ComponentProps<typeof UpperZoneStateCard>,
) => (
  <div className="w-full min-h-screen bg-slate-50">
    <UpperZoneStateCard {...args} className="mx-auto" />

    <div className="px-120 pb-240 pt-120 flex flex-col gap-120">
      <section className="bg-white-500 border border-slate-200 rounded-120 p-120">
        <h2 className="text-fs-150 font-semibold text-slate-900">
          You are almost done
        </h2>
        <p className="mt-40 text-fs-130 text-slate-500">
          Review inspection details below and keep your documents ready to avoid
          delays during the visit.
        </p>
      </section>

      <section className="bg-white-500 border border-slate-200 rounded-120 p-120">
        <h3 className="text-fs-150 font-semibold text-slate-900">
          Next actions
        </h3>
        <ul className="mt-80 flex flex-col gap-80">
          {prepChecklist.map((item) => (
            <li key={item} className="text-fs-130 text-slate-500">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white-500 border border-slate-200 rounded-120 p-120">
        <h3 className="text-fs-150 font-semibold text-slate-900">
          Inspection details
        </h3>
        <div className="mt-80 flex flex-col gap-80">
          <p className="text-fs-130 text-slate-500">
            Slot: Today, 4:30 PM - 5:00 PM
          </p>
          <p className="text-fs-130 text-slate-500">
            Location: Sector 18, Noida
          </p>
          <p className="text-fs-130 text-slate-500">Contact: +91 9XXXX XXXXX</p>
        </div>
      </section>

      <section className="bg-white-500 border border-slate-200 rounded-120 p-120">
        <h3 className="text-fs-150 font-semibold text-slate-900">
          Recent updates
        </h3>
        <div className="mt-80 flex flex-col">
          {timeline.map((item) => (
            <div
              key={item.title}
              className="py-80 border-b border-slate-200 last:border-0"
            >
              <p className="text-fs-130 text-slate-900">{item.title}</p>
              <p className="mt-40 text-fs-130 text-slate-500">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white-500 border border-slate-200 rounded-120 p-120">
        <h3 className="text-fs-150 font-semibold text-slate-900">
          Frequently asked questions
        </h3>
        <div className="mt-80 flex flex-col gap-80">
          {faqs.map((item) => (
            <article
              key={item.title}
              className="border border-slate-200 rounded-120 p-120"
            >
              <h4 className="text-fs-130 font-semibold text-slate-900">
                {item.title}
              </h4>
              <p className="mt-40 text-fs-130 text-slate-500">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white-500 border border-slate-200 rounded-120 p-120">
        <h3 className="text-fs-150 font-semibold text-slate-900">Support</h3>
        <p className="mt-40 text-fs-130 text-slate-500">
          Need help? Reach us on chat or call support to reschedule your slot.
        </p>
      </section>
    </div>
  </div>
);

const contractItemsCompact: StateCardItem[] = [
  {
    key: "inspection_booked_progress",
    state: { text: "Inspection booked", color: "#0A172F" },
    description: { text: "03/02/2026 at 3:15 PM", color: "#62748E" },
    status: "ongoing",
    isActive: true,
    icon: { name: "info-filled", color: "#FFFFFF" },
    cta: {
      title: "Get directions",
      rightIcon: "down-arrow",
    },
    size: "small",
  },
  {
    key: "expert_assigned_progress",
    state: { text: "Expert assigned", color: "#0A172F" },
    description: { text: "03/02/2026 at 3:25 PM", color: "#62748E" },
    status: "success",
    icon: { name: "check-filled", color: "#FFFFFF" },
    size: "small",
  },
  {
    key: "inspection_completed_progress",
    state: { text: "Inspection completed", color: "#0A172F" },
    description: { text: "Awaiting final report", color: "#62748E" },
    status: "disabled",
    icon: { name: "info-filled", color: "#B4C1D3" },
    size: "small",
  },
];

const contractItemsExpanded: StateCardItem[] = [
  {
    key: "inspection_booked_progress",
    state: { text: "Inspection booked" },
    description: { text: "03/02/2026 at 3:15 PM" },
    status: "ongoing",
    isActive: true,
    icon: { name: "info-filled", color: "#FFFFFF" },
    size: "large",
    cta: {
      title: "Get directions",
      rightIcon: "down-arrow",
    },
  },
  {
    key: "inspection_flagged_progress",
    state: { text: "Issue detected" },
    description: { text: "Please contact support to proceed" },
    status: "error",
    icon: { name: "info-filled", color: "#FFFFFF" },
    size: "small",
  },
];

const meta: Meta<typeof StateCard> = {
  title: "Components/StateCard",
  component: StateCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Vertical stepper with per-step variants and a ThankYou upper-zone expansion transition.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[22.5rem] bg-white-500 p-120 flex justify-center">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    items: {
      control: "object",
    },
    widgetHeader: {
      control: "object",
    },
    configuration: {
      control: "object",
    },
    selectedIndex: {
      control: {
        type: "number",
        min: 0,
      },
    },
    onToggle: {
      action: "toggled",
    },
    onCtaClick: {
      action: "cta-clicked",
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: contractItemsCompact,
    configuration: {
      size: "small",
    },
  },
};

export const LargeWithCta: Story = {
  args: {
    items: contractItemsExpanded,
    configuration: {
      size: "large",
    },
  },
};

export const WarningAndError: Story = {
  args: {
    items: [
      {
        key: "warning-step",
        state: { text: "Pending approval" },
        description: { text: "Assigned at 3:15 PM" },
        status: "warning",
        icon: { name: "info-filled", color: "#FFFFFF" },
      },
      {
        key: "error-step",
        state: { text: "Payment failed" },
        description: { text: "Assigned at 3:20 PM" },
        status: "error",
        icon: { name: "info-filled", color: "#FFFFFF" },
      },
      {
        key: "disabled-step",
        state: { text: "Retry pending" },
        description: { text: "Assigned at 3:30 PM" },
        status: "disabled",
        icon: { name: "info-filled", color: "#B4C1D3" },
      },
    ],
  },
};

export const UpperZoneTransitionN0: Story = {
  args: {
    ...upperZoneTransitionBaseArgs,
    selectedIndex: 0,
  },
  render: (args) => renderUpperZoneTransitionPage(args),
  parameters: {
    docs: {
      description: {
        story:
          "Transition POC with 8 steps and selected index n=0 (window near start of list).",
      },
    },
  },
};

export const UpperZoneTransitionN5: Story = {
  args: {
    ...upperZoneTransitionBaseArgs,
    selectedIndex: 5,
  },
  render: (args) => renderUpperZoneTransitionPage(args),
  parameters: {
    docs: {
      description: {
        story:
          "Transition POC with 8 steps and selected index n=5 (window in middle of list).",
      },
    },
  },
};

export const UpperZoneTransitionN7: Story = {
  args: {
    ...upperZoneTransitionBaseArgs,
    selectedIndex: 7,
  },
  render: (args) => renderUpperZoneTransitionPage(args),
  parameters: {
    docs: {
      description: {
        story:
          "Transition POC with 8 steps and selected index n=7 (window near end of list).",
      },
    },
  },
};
