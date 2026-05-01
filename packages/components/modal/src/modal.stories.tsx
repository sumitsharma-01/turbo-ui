import type { Meta, StoryObj } from "@storybook/react-vite";
import Modal from "./index";
import React, { useState } from "react";
import type { ModalProps } from "./types";

const meta: Meta<typeof Modal> = {
  title: "Atoms/Modal",
  component: Modal,
  parameters: { layout: "fullscreen" },
  args: {
    isOpen: true,
    title: "Select a location",
    width: "640px",
    contentMaxHeight: "400px",
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  render: (args: ModalProps) => {
    const [open, setOpen] = useState(true);
    return (
      <div className="h-[300px] bg-slate-400 p-10 flex items-center justify-center">
        <button
          className="rounded-md bg-brand-blue-500 px-4 py-2 text-white-500"
          onClick={() => setOpen(true)}
        >
          Open modal
        </button>
        <Modal {...args} isOpen={open} onClose={() => setOpen(false)}>
          <div className="space-y-4">
            <p className="text-sm text-gray-700">
              This modal renders centered with a dimmed backdrop and a close
              icon.
            </p>
            <p className="text-sm text-gray-700">
              Use the controls to adjust width/content height props.
            </p>
          </div>
        </Modal>
      </div>
    );
  },
};
