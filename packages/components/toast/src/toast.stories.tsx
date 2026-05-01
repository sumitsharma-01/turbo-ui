import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState } from "react";
import Toast from "./index";

const meta: Meta<typeof Toast> = {
  title: "Components/Toast",
  component: Toast,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Toast component with portal rendering, auto-dismiss functionality, and customizable left/right icons. Based on the image provided, this component displays messages with optional icons and actions.",
      },
    },
  },
  tags: ["autodocs"],
  render: (args) => <Toast {...args} />,
  argTypes: {
    text: {
      control: { type: "text" },
      description:
        "The main text content of the toast (automatically truncated with line-clamp-1)",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "undefined" },
      },
    },
    leftIcon: {
      control: { type: "text" },
      description:
        'Left icon className for informational purposes (e.g., "bell-filled", "car-filled")',
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "undefined" },
      },
    },
    rightIcon: {
      control: { type: "text" },
      description:
        'Right icon className for actions like close (e.g., "cross-large-filled")',
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "undefined" },
      },
    },
    leftIconClick: {
      action: "leftIconClick",
      control: false,
      description: "Click handler for the left icon",
      table: {
        type: { summary: "() => void" },
        defaultValue: { summary: "undefined" },
      },
    },
    rightIconClick: {
      action: "rightIconClick",
      control: false,
      description: "Click handler for the right icon",
      table: {
        type: { summary: "() => void" },
        defaultValue: { summary: "undefined" },
      },
    },
    autoDismiss: {
      control: { type: "boolean" },
      description:
        "Whether the toast should automatically dismiss after dismissDelay",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    dismissDelay: {
      control: {
        type: "number",
        min: 1000,
        max: 10000,
        step: 500,
      },
      description:
        "Delay in milliseconds before auto-dismissing (only works when autoDismiss is true)",
      table: {
        type: { summary: "number" },
        defaultValue: { summary: "4000" },
      },
    },
    isOpen: {
      control: { type: "boolean" },
      description: "Whether the toast is currently visible",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    onClose: {
      action: "onClose",
      control: false,
      description: "Callback when toast is closed/dismissed",
      table: {
        type: { summary: "() => void" },
        defaultValue: { summary: "undefined" },
      },
    },
    id: {
      control: { type: "text" },
      description: "Portal container ID for rendering",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: '"toast-portal"' },
      },
    },
    maxWidth: {
      control: { type: "text" },
      description:
        "Maximum width of the toast. Can be any CSS value (e.g., '90vw', '400px', '50%')",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: '"90vw"' },
      },
    },
    lineClamp: {
      control: { type: "number", min: 1, max: 5 },
      description:
        "Number of lines to show before truncating with ellipsis (1, 2, or 3 recommended)",
      table: {
        type: { summary: "number" },
        defaultValue: { summary: "1" },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive wrapper for stories that need state management
const ToastWrapper: React.FC<{
  children: (props: {
    isOpen: boolean;
    toggle: () => void;
    close: () => void;
  }) => React.ReactNode;
}> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-8">
      <button
        onClick={() => setIsOpen(true)}
        className="mb-4 px-4 py-2 bg-brand-blue-600 text-white rounded-lg hover:bg-brand-blue-700"
      >
        Show Toast
      </button>
      {children({
        isOpen,
        toggle: () => setIsOpen(!isOpen),
        close: () => setIsOpen(false),
      })}
    </div>
  );
};

export const Default: Story = {
  args: {
    text: "Please select a time slot to book inspection",
    isOpen: true,
    autoDismiss: false,
  },
  parameters: {
    docs: {
      description: {
        story: "Basic toast message similar to the image provided.",
      },
    },
  },
};

export const WithLeftIcon: Story = {
  args: {
    text: "Please select a time slot to book inspection",
    leftIcon: "bell-filled",
    isOpen: true,
    autoDismiss: false,
  },
  render: (args) => (
    <Toast
      {...args}
      leftIconClick={() => console.log("Left icon clicked")}
      onClose={() => console.log("Toast closed")}
    />
  ),
  parameters: {
    docs: {
      description: {
        story: "Toast with a clickable left icon for additional context.",
      },
    },
  },
};

export const WithRightIcon: Story = {
  args: {
    text: "Please select a time slot to book inspection",
    rightIcon: "cross-large-filled",
    isOpen: true,
    autoDismiss: false,
  },
  render: (args) => (
    <Toast
      {...args}
      rightIconClick={() => console.log("Right icon clicked")}
      onClose={() => console.log("Toast closed")}
    />
  ),
  parameters: {
    docs: {
      description: {
        story: "Toast with a close button on the right.",
      },
    },
  },
};

export const WithBothIcons: Story = {
  args: {
    text: "Please select a time slot to book inspection",
    leftIcon: "bell-filled",
    rightIcon: "cross-large-filled",
    isOpen: true,
    autoDismiss: false,
  },
  render: (args) => (
    <Toast
      {...args}
      leftIconClick={() => console.log("Bell clicked")}
      rightIconClick={() => console.log("Close clicked")}
      onClose={() => console.log("Toast closed")}
    />
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Toast with both left and right icons - matches the provided image design.",
      },
    },
  },
};

export const WithIcons: Story = {
  render: (args) => (
    <ToastWrapper>
      {({ isOpen, close }) => (
        <Toast
          {...args}
          text="Toast with both left and right icons"
          leftIcon="bell-filled"
          rightIcon="cross-large-filled"
          isOpen={isOpen}
          onClose={close}
          leftIconClick={() => console.log("Bell clicked")}
          rightIconClick={() => close()}
        />
      )}
    </ToastWrapper>
  ),
  parameters: {
    docs: {
      description: {
        story: "Toast with both icons - left for status, right for closing.",
      },
    },
  },
};

export const NoAutoDismiss: Story = {
  render: (args) => (
    <ToastWrapper>
      {({ isOpen, close }) => (
        <Toast
          {...args}
          text="This toast stays until manually closed"
          rightIcon="cross-large-filled"
          autoDismiss={false}
          isOpen={isOpen}
          onClose={close}
          rightIconClick={() => close()}
        />
      )}
    </ToastWrapper>
  ),
  parameters: {
    docs: {
      description: {
        story: "Toast that does not auto-dismiss and requires manual closing.",
      },
    },
  },
};

export const CustomDelay: Story = {
  render: (args) => (
    <ToastWrapper>
      {({ isOpen, close }) => (
        <Toast
          {...args}
          text="This toast dismisses after 8 seconds"
          leftIcon="clock-filled"
          autoDismiss={true}
          dismissDelay={8000}
          isOpen={isOpen}
          onClose={close}
        />
      )}
    </ToastWrapper>
  ),
  parameters: {
    docs: {
      description: {
        story: "Toast with custom dismiss delay of 8 seconds.",
      },
    },
  },
};

export const LongTextTruncation: Story = {
  render: (args) => (
    <ToastWrapper>
      {({ isOpen, close }) => (
        <Toast
          {...args}
          text="This is a very long toast message that should be truncated with line-clamp-1 to show only one line and add ellipsis at the end when it exceeds the available space"
          leftIcon="bell-filled"
          rightIcon="cross-large-filled"
          isOpen={isOpen}
          onClose={close}
          rightIconClick={() => close()}
          autoDismiss={false}
        />
      )}
    </ToastWrapper>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Toast with very long text to demonstrate line-clamp-1 truncation and 90vw max-width behavior.",
      },
    },
  },
};

export const MultiLineText: Story = {
  render: (args) => (
    <ToastWrapper>
      {({ isOpen, close }) => (
        <Toast
          {...args}
          text="Couldn’t fetch car details automatically. Please select your car details manually to continue."
          leftIcon="bell-filled"
          rightIcon="cross-large-filled"
          isOpen={isOpen}
          onClose={close}
          rightIconClick={() => close()}
          autoDismiss={false}
          lineClamp={3}
        />
      )}
    </ToastWrapper>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Toast with lineClamp={3} to allow up to 3 lines of text before truncation.",
      },
    },
  },
};

export const MobileView: Story = {
  render: () => (
    <div
      style={{
        width: "375px",
        height: "667px",
        border: "2px solid #ccc",
        borderRadius: "20px",
        position: "relative",
        backgroundColor: "#f5f5f5",
        margin: "0 auto",
      }}
    >
      {/* Mobile screen mockup */}
      <div
        style={{
          padding: "20px",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "8px",
            padding: "16px",
            marginBottom: "16px",
          }}
        >
          <h3 style={{ margin: "0 0 8px 0", fontSize: "18px" }}>
            Book Inspection
          </h3>
          <p style={{ margin: "0", color: "#666", fontSize: "14px" }}>
            Select your preferred time slot
          </p>
        </div>

        {/* Time slots mockup */}
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "8px",
            padding: "16px",
            flex: 1,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "8px",
              marginBottom: "16px",
            }}
          >
            {["8 PM", "9 PM", "10 PM", "11 PM"].map((time) => (
              <div
                key={time}
                style={{
                  padding: "12px 8px",
                  textAlign: "center",
                  border: "1px solid #e0e0e0",
                  borderRadius: "6px",
                  fontSize: "12px",
                  backgroundColor: time === "10 PM" ? "#f0f0f0" : "white",
                }}
              >
                {time}
              </div>
            ))}
          </div>
          <button
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#4736fe",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            Continue
          </button>
        </div>
      </div>

      {/* Toast will appear here */}
      <ToastWrapper>
        {({ isOpen, close }) => (
          <Toast
            text="Please select a time slot to book inspection"
            leftIcon="bell-filled"
            rightIcon="cross-large-filled"
            isOpen={isOpen}
            onClose={close}
            leftIconClick={() => console.log("Alert icon clicked")}
            rightIconClick={() => close()}
            autoDismiss={false}
            id="mobile-toast-portal"
          />
        )}
      </ToastWrapper>
    </div>
  ),
  parameters: {
    layout: "centered",
    viewport: {
      defaultViewport: "mobile1",
    },
    docs: {
      description: {
        story:
          "Toast positioned on a mobile device mockup (375x667px iPhone SE size). Shows how the toast appears at bottom-center with 100px spacing from bottom edge.",
      },
    },
  },
};

export const CustomMaxWidth: Story = {
  args: {
    text: "This toast has a custom maximum width of 300px",
    leftIcon: "bell-filled",
    rightIcon: "cross-large-filled",
    maxWidth: "300px",
    isOpen: true,
    autoDismiss: false,
  },
  render: (args) => (
    <Toast
      {...args}
      leftIconClick={() => console.log("Left icon clicked")}
      rightIconClick={() => console.log("Right icon clicked")}
      onClose={() => console.log("Toast closed")}
    />
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Toast with custom maxWidth of 300px to demonstrate width control.",
      },
    },
  },
};

export const Playground: Story = {
  args: {
    text: "Please select a time slot to book inspection",
    leftIcon: "bell-filled",
    rightIcon: "cross-large-filled",
    autoDismiss: false,
    dismissDelay: 4000,
    isOpen: true,
    maxWidth: "90vw",
    lineClamp: 1,
  },
  render: (args) => (
    <Toast
      {...args}
      leftIconClick={() => console.log("Left icon clicked")}
      rightIconClick={() => console.log("Right icon clicked")}
      onClose={() => console.log("Toast closed")}
    />
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Interactive playground to test all toast properties. Use the controls below to modify the toast.",
      },
    },
  },
};
