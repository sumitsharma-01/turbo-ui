import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import Accordion from ".";

const meta: Meta<typeof Accordion> = {
  title: "Atoms/Accordion V2",
  component: Accordion,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "The title text for the accordion header",
    },
    description: {
      control: { type: "text" },
      description:
        "The content text that appears when the accordion is expanded",
    },
    isOpen: {
      control: { type: "boolean" },
      description: "Controls whether the accordion is open (controlled mode)",
    },
    defaultOpen: {
      control: { type: "boolean" },
      description: "Sets the initial open state (uncontrolled mode)",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the accordion is disabled",
    },
    theme: {
      control: { type: "select" },
      options: ["light", "dark"],
      description: "The theme variant for the accordion",
    },
    leadingIcon: {
      control: { type: "text" },
      description:
        "Icon class name to display before the accordion title (e.g., 'car-filled', 'calendar-outline')",
    },
    leadingIconColor: {
      control: { type: "color" },
      description:
        "Custom color for the leading icon (supports hex, rgb, or named colors)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "What is React?",
    description:
      "React is a JavaScript library for building user interfaces. It lets you compose complex UIs from small and isolated pieces of code called components.",
  },
};

export const LongContent: Story = {
  args: {
    title: "Accordion with Long Content",
    description:
      "This accordion contains a very long description to demonstrate how the component handles extensive content. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
};

export const Disabled: Story = {
  args: {
    title: "Disabled Accordion",
    description: "This accordion is disabled and cannot be toggled.",
    disabled: true,
  },
};

export const DefaultOpen: Story = {
  args: {
    title: "Default Open Accordion",
    description: "This accordion starts open by default.",
    defaultOpen: true,
  },
};

export const WithLeadingIcon: Story = {
  args: {
    title: "Title left H5 20px",
    description:
      "This area includes important insights that might wrap to accommodate varying lengths of text.",
    leadingIcon: "car-filled",
    leadingIconColor: "#3C8BFB",
  },
};

export const WithLeadingIconNoColor: Story = {
  args: {
    title: "Icon without Custom Color",
    description:
      "This accordion has a leading icon but uses the default text color.",
    leadingIcon: "calendar-outline",
  },
};

export const WithLeadingIconDarkTheme: Story = {
  args: {
    title: "Dark Theme with Icon",
    description:
      "This accordion uses dark theme with a custom colored leading icon.",
    leadingIcon: "calendar-outline",
    leadingIconColor: "#4CAF50",
    theme: "dark",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Accordion with leading icon in dark theme, demonstrating custom icon color.",
      },
    },
  },
};

export const DefaultOpenWithCallback: Story = {
  args: {
    title: "Default Open with Callback",
    description: "This accordion starts open and logs toggle events.",
    defaultOpen: true,
    onToggle: (isOpen: boolean) => {
      console.log("Accordion toggled:", isOpen);
    },
  },
};

export const Controlled: Story = {
  args: {
    title: "Controlled Accordion",
    description:
      "This accordion is controlled externally and starts in an open state.",
    isOpen: true,
  },
};

export const MultipleAccordions: Story = {
  render: () => (
    <div className="space-y-4 w-full max-w-2xl">
      <Accordion
        title="First Question"
        description="This is the answer to the first question."
      />
      <Accordion
        title="Second Question"
        description="This is the answer to the second question with more detailed information."
      />
      <Accordion
        title="Third Question"
        description="This is the answer to the third question."
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Multiple accordions can be used together to create an FAQ-like interface.",
      },
    },
  },
};

export const DarkTheme: Story = {
  args: {
    title: "Dark Theme Accordion",
    description:
      "This accordion uses the dark theme with appropriate colors for dark backgrounds.",
    theme: "dark",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Accordion component with dark theme styling. Perfect for dark mode interfaces.",
      },
    },
  },
};

export const DarkThemeMultiple: Story = {
  render: () => (
    <div className="space-y-4 w-full max-w-2xl bg-neutral-900 p-6 rounded-lg">
      <Accordion
        title="Dark Theme Question 1"
        description="This is the first question in dark theme."
        theme="dark"
      />
      <Accordion
        title="Dark Theme Question 2"
        description="This is the second question with more detailed information in dark theme."
        theme="dark"
        defaultOpen={true}
      />
      <Accordion
        title="Dark Theme Question 3"
        description="This is the third question in dark theme."
        theme="dark"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Multiple dark theme accordions displayed together with a dark background to demonstrate the theme.",
      },
    },
  },
};
