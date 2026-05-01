import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import ChallanCartList from "./index";
import type { ChallanCartListItem } from "./types";

const meta: Meta<typeof ChallanCartList> = {
  title: "Components/ChallanCartList",
  component: ChallanCartList,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const sheetDetails = { source: "challan-cart", type: "remove" };

const item1 = {
  id: "UP41097522312121213",
  header: {
    label: "Challan #",
    value: "UP41097522312121213",
    cta: {
      text: "Remove",
      action: "REMOVE_CHALLAN_BOTTOM_SHEET",
    },
  },
  title: { text: "Violation of road marking" },
  amount: { text: "₹6,000", value: 6000 },
  extraItems: [
    { label: { text: "Fine:" }, value: { text: "₹4,000", color: "#c10007" } },
    {
      label: { text: "Convenience fee:" },
      value: { text: "₹2,000" },
      icon: { name: "info-outline", action: "LEGAL_FEES_BOTTOM_SHEET" },
      sheetDetails: { title: { text: "Online challan convenience fee" } },
    },
  ],
};

const item2 = {
  id: "DL9876543",
  header: {
    label: "Challan #",
    value: "DL9876543",
    cta: {
      text: "Remove",
      action: "REMOVE_CHALLAN_BOTTOM_SHEET",
    },
  },
  title: { text: "Jumping red light at signal" },
  amount: { text: "₹3,000", value: 3000 },
  extraItems: [
    { label: { text: "Fine:" }, value: { text: "₹3,000", color: "#c10007" } },
  ],
};

const defaultHandlers = {
  onRemoveChallan: (
    id: string,
    sd: Record<string, unknown> | undefined,
    item: ChallanCartListItem,
    ct?: string,
  ) =>
    console.log("onRemoveChallan", {
      id,
      sheetDetails: sd,
      item,
      challanType: ct,
    }),
  onIconClick: (
    action: string,
    sd: Record<string, unknown> | undefined,
    ct?: string,
  ) => alert(`Action: ${action}\nChallanType: ${ct}\n${JSON.stringify(sd)}`),
};

export const SingleItem: Story = {
  args: {
    items: [item1],
    sheetDetails,
    challanType: "COURT_CHALLAN",
    ...defaultHandlers,
  },
};

export const MultipleItems: Story = {
  args: {
    items: [item1, item2],
    sheetDetails,
    challanType: "COURT_CHALLAN",
    ...defaultHandlers,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Two challan items rendered inside a single card with a divider.",
      },
    },
  },
};

export const WithInfoStrip: Story = {
  args: {
    items: [item1, item2],
    infoStrip: {
      label: { text: "2 challans are auto-paid via eNACH mandate" },
    },
    sheetDetails,
    challanType: "COURT_CHALLAN",
    ...defaultHandlers,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Info strip shown at the bottom with layered z-index effect — white card visually overlaps the blue strip.",
      },
    },
  },
};

export const NoInfoStrip: Story = {
  args: {
    items: [item1, item2],
    sheetDetails,
    challanType: "COURT_CHALLAN",
    onRemoveChallan: defaultHandlers.onRemoveChallan,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Two challan items without an info strip, useful for checking that no extra space is reserved at the bottom.",
      },
    },
  },
};

export const SingleItemWithInfoStrip: Story = {
  args: {
    items: [item1],
    infoStrip: {
      label: { text: "1 challan is auto-paid via eNACH mandate" },
    },
    sheetDetails,
    challanType: "COURT_CHALLAN",
    onRemoveChallan: defaultHandlers.onRemoveChallan,
  },
};

export const NoCta: Story = {
  args: {
    items: [
      {
        ...item1,
        header: { label: item1.header.label, value: item1.header.value },
      },
      {
        ...item2,
        header: { label: item2.header.label, value: item2.header.value },
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story: "Items without a remove CTA — header.cta not provided.",
      },
    },
  },
};

export const LongTitle: Story = {
  args: {
    items: [
      {
        ...item1,
        title: {
          text: "Violation of road marking due to improper lane discipline and unauthorized overtaking",
        },
      },
      item2,
    ],
    infoStrip: {
      label: { text: "2 challans are auto-paid via eNACH mandate" },
    },
    sheetDetails,
    challanType: "COURT_CHALLAN",
    onRemoveChallan: defaultHandlers.onRemoveChallan,
  },
  parameters: {
    docs: {
      description: {
        story: "Title truncates to 2 lines when the violation name is long.",
      },
    },
  },
};

export const SkeletonSingleItem: Story = {
  args: {
    items: [item1],
    pendingRemovalIds: [item1.id],
  },
  decorators: [
    (Story) => (
      <div className="w-336">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: "Single challan card in loading/skeleton state.",
      },
    },
  },
};

export const SkeletonMultipleItems: Story = {
  args: {
    items: [item1, item2],
    pendingRemovalIds: [item1.id, item2.id],
  },
  decorators: [
    (Story) => (
      <div className="w-336">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story:
          "Two challan cards in loading/skeleton state — typical list loading.",
      },
    },
  },
};

export const SkeletonWithInfoStrip: Story = {
  args: {
    items: [item1, item2],
    pendingRemovalIds: [item1.id, item2.id],
    infoStrip: {
      label: { text: "2 challans are auto-paid via eNACH mandate" },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-336">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: "Skeleton loading with info strip visible.",
      },
    },
  },
};

export const PendingRemovalSingleItem: Story = {
  args: {
    items: [item1, item2],
    pendingRemovalIds: ["UP41097522312121213"],
  },
  decorators: [
    (Story) => (
      <div className="w-336">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story:
          "Only the pending challan row shows a skeleton, useful for remove-in-flight states.",
      },
    },
  },
};

export const InteractiveRemovePending: Story = {
  render: () => {
    const [pendingIds, setPendingIds] = React.useState<string[]>([]);

    return (
      <div className="w-336">
        <ChallanCartList
          items={[item1, item2]}
          pendingRemovalIds={pendingIds}
          sheetDetails={sheetDetails}
          challanType="COURT_CHALLAN"
          onRemoveChallan={(...[id, , , ct]) => {
            console.log("onRemoveChallan", { id, challanType: ct });
            setPendingIds((current) =>
              current.includes(id) ? current : [...current, id],
            );
          }}
          onIconClick={(action, sd, ct) =>
            alert(
              `Action: ${action}\nChallanType: ${ct}\n${JSON.stringify(sd)}`,
            )
          }
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive remove state. Click `Remove` on any row to preview the pending-removal skeleton for that challan.",
      },
    },
  },
};
