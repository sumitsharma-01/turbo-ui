import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import AlertDesktop from ".";

const meta: Meta<typeof AlertDesktop> = {
  title: "Components/AlertDesktop",
  component: AlertDesktop,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    status: {
      control: { type: "select" },
      options: ["info", "error", "warning", "success"],
    },
    background: {
      control: { type: "select" },
      options: ["component", "base"],
    },
    showActions: { control: { type: "boolean" } },
    isOpen: { control: { type: "boolean" } },
    autoDismiss: { control: { type: "boolean" } },
    position: {
      control: { type: "select" },
      options: ["left", "center", "right"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultActions = {
  linkButton1: {
    text: "Upgrade",
    onClick: () => console.log("Upgrade clicked"),
  },
  linkButton2: {
    text: "Learn more",
    onClick: () => console.log("Learn more clicked"),
  },
};

export const Default: Story = {
  args: {
    title: "Insert your alert content here!",
    status: "info",
    background: "component",
    showActions: true,
    isOpen: true,
    linkButton2: { text: "Learn more" },
  },
};

export const TitleWithDescription: Story = {
  args: {
    title: "Insert your alert title here!",

    description:
      "Insert the alert description here. It would look better as two lines of text.",

    status: "info",
    background: "component",
    showActions: true,
    onClose: () => console.log("Close clicked"),
    ...defaultActions,
    position: "center",
  },
};

export const AllStatusesTitleLayout: Story = {
  render: () => (
    <div className="flex flex-col gap-160" style={{ width: "440px" }}>
      <AlertDesktop
        title="Insert your alert content here!"
        status="info"
        background="component"
        showActions
        linkButton2={{ text: "Learn more" }}
      />
      <AlertDesktop
        title="Insert your alert content here!"
        status="error"
        background="component"
        showActions
        linkButton2={{ text: "Learn more" }}
      />
      <AlertDesktop
        title="Insert your alert content here!"
        status="warning"
        background="component"
        showActions
        linkButton2={{ text: "Learn more" }}
      />
      <AlertDesktop
        title="Insert your alert content here!"
        status="success"
        background="component"
        showActions
        linkButton2={{ text: "Learn more" }}
      />
    </div>
  ),
};

export const AllStatusesBaseBackground: Story = {
  render: () => (
    <div className="flex flex-col gap-160" style={{ width: "440px" }}>
      <AlertDesktop
        title="Insert your alert content here!"
        status="info"
        background="base"
        showActions
        linkButton2={{ text: "Learn more" }}
      />
      <AlertDesktop
        title="Insert your alert content here!"
        status="error"
        background="base"
        showActions
        linkButton2={{ text: "Learn more" }}
      />
      <AlertDesktop
        title="Insert your alert content here!"
        status="warning"
        background="base"
        showActions
        linkButton2={{ text: "Learn more" }}
      />
      <AlertDesktop
        title="Insert your alert content here!"
        status="success"
        background="base"
        showActions
        linkButton2={{ text: "Learn more" }}
      />
    </div>
  ),
};

export const InteractiveToggle: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            cursor: "pointer",
          }}
        >
          Show Alert
        </button>
        <AlertDesktop
          title="This alert auto-dismisses in 4 seconds!"
          status="success"
          background="base"
          isOpen={isOpen}
          autoDismiss
          onClose={() => setIsOpen(false)}
          showActions
          linkButton2={{ text: "Learn more" }}
        />
      </div>
    );
  },
};

export const PositionVariants: Story = {
  render: () => (
    <div
      className="relative bg-slate-100 rounded-120"
      style={{ width: "600px", height: "400px" }}
    >
      <AlertDesktop
        title="Left positioned alert"
        status="info"
        background="component"
        position="left"
        showActions
        linkButton2={{ text: "Learn more" }}
      />
      <AlertDesktop
        title="Center positioned alert (default)"
        status="success"
        background="base"
        position="center"
        showActions
        linkButton2={{ text: "Learn more" }}
      />
      <AlertDesktop
        title="Right positioned alert"
        status="warning"
        background="component"
        position="right"
        showActions
        linkButton2={{ text: "Learn more" }}
      />
    </div>
  ),
};

export const AllStatusesDescriptionBase: Story = {
  render: () => (
    <div className="flex flex-col gap-160" style={{ maxWidth: "480px" }}>
      <AlertDesktop
        title="Insert your alert title here!"
        description="Insert the alert description here. It would look better as two lines of text."
        status="info"
        background="base"
        showActions
        onClose={() => console.log("Close clicked")}
        {...defaultActions}
      />
      <AlertDesktop
        title="Insert your alert title here!"
        description="Insert the alert description here. It would look better as two lines of text."
        status="error"
        background="base"
        showActions
        onClose={() => console.log("Close clicked")}
        {...defaultActions}
      />
      <AlertDesktop
        title="Insert your alert title here!"
        description="Insert the alert description here. It would look better as two lines of text."
        status="warning"
        background="base"
        showActions
        onClose={() => console.log("Close clicked")}
        {...defaultActions}
      />
      <AlertDesktop
        title="Insert your alert title here!"
        description="Insert the alert description here. It would look better as two lines of text."
        status="success"
        background="base"
        showActions
        onClose={() => console.log("Close clicked")}
        {...defaultActions}
      />
    </div>
  ),
};
