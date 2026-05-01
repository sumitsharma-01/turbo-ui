import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import BottomActionBar from "./index";

const meta: Meta<typeof BottomActionBar> = {
  title: "Components/BottomActionBar",
  component: BottomActionBar,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    discountedPrice: {
      control: { type: "number" },
      description: "Discounted/final price amount (takes priority over title)",
    },
    originalPrice: {
      control: { type: "number" },
      description: "Original price (shown with strikethrough)",
    },
    label: {
      control: { type: "text" },
      description:
        "Label text to display (shown only if discountedPrice is not present)",
    },
    tag: {
      control: { type: "object" },
      description: "Tag configuration with text and properties",
    },
    widgetHeader: {
      control: { type: "object" },
      description: "Widget header for the price section with title property",
    },
    cta: {
      control: { type: "object" },
      description: "CTA button configuration",
    },
    layout: {
      control: { type: "select" },
      options: ["price-and-action", "action-only"],
      description: "Layout variant for different scenarios",
    },
    sticky: {
      control: { type: "boolean" },
      description: "Sticky positioning",
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          minHeight: "100vh",
          padding: "20px",
          backgroundColor: "#f5f5f5",
        }}
      >
        <div style={{ marginBottom: "400px" }}>
          <p>Scroll down to see the bottom action bar</p>
        </div>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const BasicPriceAndAction: Story = {
  args: {
    discountedPrice: 199,
    cta: {
      text: "Book inspection",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Basic bottom action bar with price display and action button, matching the first scenario from the design.",
      },
    },
  },
};

export const FreeWithTag: Story = {
  args: {
    discountedPrice: 0,
    tag: {
      text: "FREE",
      properties: {
        characterLimit: 8,
      },
    },
    cta: {
      text: "Book inspection",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Bottom action bar with a FREE tag and amount 0 (currency hidden), matching the second scenario from the design.",
      },
    },
  },
};

export const ActionOnly: Story = {
  args: {
    cta: {
      text: "Book FREE inspection",
    },
    layout: "action-only",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Bottom action bar with only the action button, no price display, matching the third scenario from the design.",
      },
    },
  },
};

export const WithOriginalPrice: Story = {
  args: {
    discountedPrice: 99,
    originalPrice: 199,
    tag: {
      text: "DISCOUNTED",
      properties: {
        characterLimit: 12,
      },
    },
    cta: {
      text: "Book inspection",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Bottom action bar showing discounted price with original price strikethrough.",
      },
    },
  },
};

export const WithInfoStrip: Story = {
  args: {
    discountedPrice: 199,
    infoStrip: {
      icon: "check-badge-fill",
      iconColor: "#2A6B4A",
      title: { text: "100% RTO verified data", color: "#90A1B9" },
    },
    cta: { text: "Book inspection" },
  },
  parameters: {
    docs: {
      description: {
        story: "Bottom action bar with an info strip below the action row.",
      },
    },
  },
};

export const InfoStripAlignments: Story = {
  render: (args) => (
    <div className="space-y-4">
      <BottomActionBar
        {...args}
        discountedPrice={199}
        infoStrip={{
          icon: "check-badge-fill",
          iconColor: "#2A6B4A",
          title: { text: "Left aligned (default)", color: "#90A1B9" },
        }}
        cta={{ text: "Book inspection" }}
      />
      <BottomActionBar
        {...args}
        discountedPrice={199}
        infoStrip={{
          icon: "check-badge-fill",
          iconColor: "#2A6B4A",
          alignment: "center",
          title: { text: "100% RTO verified data", color: "#90A1B9" },
        }}
        cta={{ text: "Book inspection" }}
      />
      <BottomActionBar
        {...args}
        discountedPrice={199}
        infoStrip={{
          icon: "check-badge-fill",
          iconColor: "#2A6B4A",
          alignment: "right",
          title: { text: "Right aligned", color: "#90A1B9" },
        }}
        cta={{ text: "Book inspection" }}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Info strip alignment variants — left (default), center, right.",
      },
    },
  },
};

export const WithLeadingIcon: Story = {
  args: {
    discountedPrice: 199,
    cta: {
      text: "Book inspection",
      leadingIcon: "calendar-filled",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Action button with a leading icon on the left side.",
      },
    },
  },
};

export const WithTrailingIcon: Story = {
  args: {
    discountedPrice: 199,
    cta: {
      text: "Continue",
      trailingIcon: "arrow-right-filled",
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Action button with a trailing icon on the right side.",
      },
    },
  },
};

export const WithBothIcons: Story = {
  args: {
    cta: {
      text: "Secure checkout",
      leadingIcon: "lock-private-filled",
      trailingIcon: "arrow-right-filled",
    },
    layout: "action-only",
  },
  parameters: {
    docs: {
      description: {
        story: "Action button with both leading and trailing icons.",
      },
    },
  },
};

export const StickyPosition: Story = {
  args: {
    discountedPrice: 199,
    cta: {
      text: "Book inspection",
    },
    sticky: true,
  },
  parameters: {
    docs: {
      description: {
        story: "Bottom action bar with sticky positioning for mobile devices.",
      },
    },
  },
};

export const CustomWidgetHeader: Story = {
  args: {
    discountedPrice: 299,
    widgetHeader: {
      title: "Service charge",
    },
    cta: {
      text: "Proceed",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          'Bottom action bar with custom widget header instead of "Total amount".',
      },
    },
  },
};

export const WithLabel: Story = {
  args: {
    label: "Starting from ₹25,000",
    widgetHeader: {
      title: "Price range",
    },
    cta: {
      text: "View details",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Bottom action bar with label text instead of discounted price. Useful for displaying custom text like price ranges or promotional messages.",
      },
    },
  },
};

export const LabelWithTag: Story = {
  args: {
    label: "Free consultation",
    tag: {
      text: "LIMITED TIME",
      properties: {
        variant: "success",
        appearance: "solid",
      },
    },
    widgetHeader: {
      title: "Offer",
    },
    cta: {
      text: "Book now",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Bottom action bar with label text and a tag, showing how custom text can be combined with badges.",
      },
    },
  },
};

export const TagVariants: Story = {
  render: (args) => (
    <div className="space-y-4">
      <BottomActionBar
        {...args}
        discountedPrice={0}
        tag={{
          text: "FREE",
          properties: {
            characterLimit: 8,
          },
        }}
        cta={{
          text: "FREE Service",
        }}
      />
      <BottomActionBar
        {...args}
        discountedPrice={199}
        tag={{
          text: "PREMIUM",
          properties: {
            characterLimit: 10,
          },
        }}
        cta={{
          text: "Premium Service",
        }}
      />
      <BottomActionBar
        {...args}
        discountedPrice={199}
        tag={{
          text: "LIMITED TIME",
          properties: {
            characterLimit: 15,
          },
        }}
        cta={{
          text: "Limited Offer",
        }}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Overview of all tag variants available with different character limits.",
      },
    },
  },
};

export const CustomWidgetHeaders: Story = {
  render: (args) => (
    <div className="space-y-4">
      <BottomActionBar
        {...args}
        discountedPrice={199}
        widgetHeader={{
          title: "Service fee",
        }}
        cta={{
          text: "Book now",
        }}
      />
      <BottomActionBar
        {...args}
        discountedPrice={99}
        originalPrice={199}
        tag={{
          text: "DISCOUNT",
          properties: {
            characterLimit: 10,
          },
        }}
        widgetHeader={{
          title: "Final price",
        }}
        cta={{
          text: "Proceed",
        }}
      />
      <BottomActionBar
        {...args}
        discountedPrice={0}
        tag={{
          text: "FREE",
        }}
        widgetHeader={{
          title: "Consultation cost",
        }}
        cta={{
          text: "Book consultation",
        }}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Custom widget header examples showing different price section headers instead of the default "Total amount".',
      },
    },
  },
};

export const PricingScenarios: Story = {
  render: (args) => (
    <div className="space-y-4">
      <BottomActionBar
        {...args}
        discountedPrice={23456}
        originalPrice={23456}
        tag={{
          text: "Free",
        }}
        cta={{
          text: "Book Inspection",
        }}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Example matching the provided JSON structure from the requirements.",
      },
    },
  },
};

export const WithClickHandler: Story = {
  args: {
    discountedPrice: 199,
    originalPrice: 299,
    tag: {
      text: "SPECIAL OFFER",
      properties: {
        characterLimit: 15,
        variant: "success",
        appearance: "solid",
      },
    },
    cta: {
      text: "Book inspection",
    },
    onPrimaryCtaClick: (e, item) => {
      console.log("CTA clicked!", { event: e, item });
      alert(
        `CTA clicked! Price: ₹${item.discountedPrice}, Tag: ${item.tag?.text}`,
      );
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Bottom action bar with onPrimaryCtaClick handler. Click the button to see the event handler in action. Check the console for detailed logs.",
      },
    },
  },
};

export const InteractiveExamples: Story = {
  render: (args) => (
    <div className="space-y-4">
      <div className="p-4 bg-blue-50 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">Price and Action Layout</h3>
        <BottomActionBar
          {...args}
          discountedPrice={199}
          originalPrice={299}
          tag={{
            text: "SAVE 33%",
            properties: {
              variant: "success",
              appearance: "solid",
            },
          }}
          cta={{
            text: "Book now",
          }}
          onPrimaryCtaClick={(e, item) => {
            console.log("Price and Action clicked:", item);
            alert(`Booking service for ₹${item.discountedPrice}`);
          }}
        />
      </div>

      <div className="p-4 bg-green-50 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">Action Only Layout</h3>
        <BottomActionBar
          {...args}
          layout="action-only"
          cta={{
            text: "Get FREE consultation",
          }}
          onPrimaryCtaClick={(e, item) => {
            console.log("Action only clicked:", item);
            alert("Booking FREE consultation!");
          }}
        />
      </div>

      <div className="p-4 bg-yellow-50 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">Disabled CTA</h3>
        <BottomActionBar
          {...args}
          discountedPrice={0}
          tag={{
            text: "COMING SOON",
            properties: {
              variant: "warning",
              appearance: "solid",
            },
          }}
          cta={{
            text: "Notify me",
            disabled: true,
          }}
          onPrimaryCtaClick={() => {
            // This won't be called when disabled
            console.log("This should not be called when disabled");
          }}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Interactive examples showing different layouts and states with click handlers. Each example demonstrates different use cases and event handling scenarios.",
      },
    },
  },
};
