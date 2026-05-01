import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import Switch from "./index";

const meta: Meta<typeof Switch> = {
  title: "Components/Switch V2",
  component: Switch,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: { type: "select" },
      options: ["default", "small"],
      description: "Size of the switch component",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the switch is disabled",
    },
    label: {
      control: { type: "text" },
      description: "Optional label text for the switch",
    },
    description: {
      control: { type: "text" },
      description: "Optional description text for the switch",
    },
    checked: {
      control: { type: "boolean" },
      description: "Controlled checked state of the switch",
    },
    defaultChecked: {
      control: { type: "boolean" },
      description: "Initial checked state of the switch (uncontrolled mode)",
    },
    onChecked: {
      action: "checked",
      description: "Callback fired when the switch is toggled",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
};

export const WithLabel: Story = {
  args: {
    label: "Enable notifications",
  },
};

export const WithLabelAndDescription: Story = {
  args: {
    label: "Marketing communications",
    description: "Receive emails about product updates, news and offers",
  },
};

export const Small: Story = {
  args: {
    size: "small",
    label: "Auto-save",
    description: "Automatically save changes",
  },
};

export const SmallWithoutLabel: Story = {
  args: {
    size: "small",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    label: "Disabled switch",
    description: "This switch cannot be toggled",
  },
};

export const DisabledChecked: Story = {
  args: {
    disabled: true,
    defaultChecked: true,
    label: "Disabled checked",
    description: "This switch is checked but disabled",
  },
};

export const AllVariants: Story = {
  render: (args) => (
    <div className="space-y-6 p-4">
      <div className="space-y-3">
        <h3 className="font-semibold text-lg">Default Size</h3>
        <div className="space-y-4">
          <Switch {...args} />
          <Switch {...args} defaultChecked />
          <Switch {...args} disabled />
          <Switch {...args} disabled defaultChecked />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="font-semibold text-lg">Small Size</h3>
        <div className="space-y-4">
          <Switch {...args} size="small" />
          <Switch {...args} size="small" defaultChecked />
          <Switch {...args} size="small" disabled />
          <Switch {...args} size="small" disabled defaultChecked />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="font-semibold text-lg">With Labels</h3>
        <div className="space-y-4">
          <Switch
            {...args}
            label="Push notifications"
            description="Get notified when something happens"
          />
          <Switch
            {...args}
            size="small"
            label="Email notifications"
            description="Receive updates via email"
            defaultChecked
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Overview of all available sizes, states, and configurations.",
      },
    },
  },
};

export const Interactive: Story = {
  render: (args) => {
    return (
      <div className="space-y-6 p-4 max-w-3xl">
        <Switch
          {...args}
          label="Dark Mode"
          description="Toggle between light and dark themes"
          onChecked={(checked) => console.log("Dark mode:", checked)}
        />

        <Switch
          {...args}
          size="small"
          label="Auto-save"
          description="Automatically save your work"
          defaultChecked
          onChecked={(checked) => console.log("Auto-save:", checked)}
        />

        <Switch
          {...args}
          label="Marketing emails"
          description="Receive promotional content and product updates"
          onChecked={(checked) => console.log("Marketing emails:", checked)}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive switches with callback functions. Check the Actions tab to see the events.",
      },
    },
  },
};

export const Controlled: Story = {
  render: (args) => {
    const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(false);
    const [isDarkModeEnabled, setIsDarkModeEnabled] = useState(true);

    return (
      <div className="space-y-6 p-4 max-w-3xl">
        <Switch
          {...args}
          checked={isNotificationsEnabled}
          label="Push Notifications"
          description="Receive push notifications on your device"
          onChecked={setIsNotificationsEnabled}
        />

        <Switch
          {...args}
          checked={isDarkModeEnabled}
          size="small"
          label="Dark Mode"
          description="Use dark theme across the application"
          onChecked={setIsDarkModeEnabled}
        />

        <div className="mt-4 p-4 bg-gray-100 rounded-lg">
          <h4 className="font-semibold">Current State:</h4>
          <p>
            Notifications: {isNotificationsEnabled ? "Enabled" : "Disabled"}
          </p>
          <p>Dark Mode: {isDarkModeEnabled ? "Enabled" : "Disabled"}</p>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Controlled switches where the parent component manages the state. Notice how the parent state updates reflect in the display.",
      },
    },
  },
};

export const AsyncApiSimulation: Story = {
  render: (args) => {
    const [settings, setSettings] = useState({
      emailNotifications: false,
      smsNotifications: true,
      pushNotifications: false,
    });
    const [loading, setLoading] = useState<Record<string, boolean>>({});

    const handleApiCall = async (key: string, newValue: boolean) => {
      setLoading((prev) => ({ ...prev, [key]: true }));

      // Simulate API call
      setTimeout(() => {
        // Simulate 90% success rate
        const success = Math.random() > 0.1;

        if (success) {
          setSettings((prev) => ({ ...prev, [key]: newValue }));
          console.log(`✅ ${key} updated to:`, newValue);
        } else {
          console.log(`❌ Failed to update ${key}`);
        }

        setLoading((prev) => ({ ...prev, [key]: false }));
      }, 1000);
    };

    return (
      <div className="space-y-6 p-4 max-w-3xl">
        <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
          <p className="text-sm text-yellow-800">
            <strong>Note:</strong> These switches simulate API calls with a 10%
            failure rate. Failed calls will revert the switch state.
          </p>
        </div>

        <Switch
          {...args}
          checked={settings.emailNotifications}
          disabled={loading.emailNotifications}
          label="Email Notifications"
          description={
            loading.emailNotifications
              ? "Updating..."
              : "Receive updates via email"
          }
          onChecked={(checked) => handleApiCall("emailNotifications", checked)}
        />

        <Switch
          {...args}
          checked={settings.smsNotifications}
          disabled={loading.smsNotifications}
          size="small"
          label="SMS Notifications"
          description={
            loading.smsNotifications ? "Updating..." : "Receive updates via SMS"
          }
          onChecked={(checked) => handleApiCall("smsNotifications", checked)}
        />

        <Switch
          {...args}
          checked={settings.pushNotifications}
          disabled={loading.pushNotifications}
          label="Push Notifications"
          description={
            loading.pushNotifications
              ? "Updating..."
              : "Receive push notifications"
          }
          onChecked={(checked) => handleApiCall("pushNotifications", checked)}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates controlled switches with async API calls. If the API call fails, the switch automatically reverts to its previous state.",
      },
    },
  },
};

export const MixedControlled: Story = {
  render: (args) => {
    const [globalSetting, setGlobalSetting] = useState(false);

    return (
      <div className="space-y-6 p-4 max-w-3xl">
        <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-800">
            <strong>Controlled vs Uncontrolled:</strong> The first switch is
            controlled by parent state, while the others manage their own state.
          </p>
        </div>

        <Switch
          {...args}
          checked={globalSetting}
          label="Global Setting (Controlled)"
          description="This switch is controlled by the parent component"
          onChecked={setGlobalSetting}
        />

        <Switch
          {...args}
          defaultChecked={false}
          label="Local Setting 1 (Uncontrolled)"
          description="This switch manages its own state"
          onChecked={(checked) => console.log("Local 1:", checked)}
        />

        <Switch
          {...args}
          defaultChecked={true}
          size="small"
          label="Local Setting 2 (Uncontrolled)"
          description="This switch also manages its own state"
          onChecked={(checked) => console.log("Local 2:", checked)}
        />

        <div className="mt-4 p-4 bg-gray-100 rounded-lg">
          <h4 className="font-semibold">Global State:</h4>
          <p>Global Setting: {globalSetting ? "Enabled" : "Disabled"}</p>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates mixing controlled and uncontrolled switches in the same interface.",
      },
    },
  },
};
