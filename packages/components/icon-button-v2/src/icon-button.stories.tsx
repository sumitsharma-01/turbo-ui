import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import IconButton from "./index";

// Example icons
const LocationIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
    <path d="M6 1C3.79 1 2 2.79 2 5c0 3.25 4 6 4 6s4-2.75 4-6c0-2.21-1.79-4-4-4zm0 5.5c-.83 0-1.5-.67-1.5-1.5S5.17 3.5 6 3.5s1.5.67 1.5 1.5S6.83 6.5 6 6.5z" />
  </svg>
);

const NotificationIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
    <path d="M10 2C8.9 2 8 2.9 8 4v1.29C6.11 5.82 4.79 7.36 4.22 9.27 4.08 9.71 4 10.17 4 10.67V14c0 .55-.45 1-1 1s-1-.45-1-1v-.33c0-.36.29-.67.67-.67S3.33 13.31 3.33 13v1c0 .55.45 1 1 1h11.34c.55 0 1-.45 1-1v-1c0 .31-.36.67-.67.67s-.67.31-.67.67V14c0 .55-.45 1-1 1s-1-.45-1-1v-3.33c0-.5-.08-.96-.22-1.4C11.21 7.36 9.89 5.82 8 5.29V4c0-1.1.9-2 2-2s2 .9 2 2v1.29c1.89.53 3.21 2.07 3.78 3.98.14.44.22.9.22 1.4V14c0 .55.45 1 1 1s1-.45 1-1v-3.33c0-.5-.08-.96-.22-1.4C16.21 7.36 14.89 5.82 13 5.29V4c0-1.1-.9-2-2-2z" />
    <path d="M8.5 16.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5" />
  </svg>
);

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path
      d="M12 4L4 12M4 4l8 8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const meta: Meta<typeof IconButton> = {
  title: "Atoms/IconButton V2",
  component: IconButton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    theme: {
      control: { type: "select" },
      options: [
        "light",
        "dark",
        "brand",
        "brand-gradient",
        "black",
        "black-inverse",
        "secondary-outline",
        "secondary-outline-inverse",
        "white",
        "white-inverse",
        "gray",
        "gray-inverse",
        "gray-secondary",
        "gray-secondary-inverse",
        "tertiary",
        "tertiary-inverse",
        "brand-secondary",
        "brand-secondary-inverse",
      ],
      description: "Visual theme of the component",
    },
    size: {
      control: { type: "select" },
      options: ["xs", "sm", "base", "lg", "xl", "2xl", "3xl"],
      description: "Icon size (applies class like icon-base)",
    },
    style: {
      control: { type: "select" },
      options: ["rounded", "square"],
      description: "Button shape",
    },
    showBorder: {
      control: { type: "boolean" },
      description: "Show border/background styling",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the component is disabled",
    },
    ariaLabel: {
      control: { type: "text" },
      description: "Accessibility label for the button",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: <LocationIcon />,
    ariaLabel: "Location",
    style: "rounded",
    size: "base",
  },
};

export const Playground: Story = {
  args: {
    icon: "home-round-door-filled",
    theme: "dark",
    disabled: false,
    ariaLabel: "Home",
    type: "button",
    style: "rounded",
    size: "base",
  },
  render: (args) => {
    const bgColor = args.theme === "dark" ? "bg-[#392BCB]" : "bg-white";
    const textColor = args.theme === "dark" ? "text-white" : "text-slate-900";

    return (
      <div
        className={`${bgColor} p-8 rounded-lg min-w-[200px] flex flex-col items-center gap-4`}
      >
        <div className={`${textColor} text-sm font-medium`}>
          Theme: {args.theme} | Icon: {args.icon} | Size: {args.size}
        </div>
        <IconButton {...args} />
      </div>
    );
  },
  argTypes: {
    icon: {
      control: { type: "select" },
      options: [
        "car-filled",
        "arrow-right-outline",
        "home-round-door-filled",
        "call-filled",
        "magnifying-glass-filled",
        "location-filled",
        "bell-filled",
        "bars-three-filled",
        "plus-large-filled",
        "chevron-right-filled",
        "linkedin-filled",
        "instagram-filled",
        "youtube-filled",
        "facebook-filled",
        "maintenance-filled",
        "key-filled",
      ],
      description: "Icon name from the IcoMoon icon font",
    },
    children: {
      table: { disable: true }, // Hide from controls since it conflicts with icon prop
    },
    onClick: {
      table: { disable: true }, // Hide from controls for cleaner UI
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive playground to test different icon names, themes, and states. The background automatically switches based on the selected theme - dark theme shows black background, light theme shows white background.",
      },
    },
  },
};

export const LightTheme: Story = {
  args: {
    theme: "light",
    children: <NotificationIcon />,
    ariaLabel: "Notifications",
    style: "rounded",
    size: "base",
  },
  render: (args) => (
    <div className="bg-white p-8 rounded-lg">
      <IconButton {...args} />
    </div>
  ),
};

export const DarkTheme: Story = {
  args: {
    theme: "dark",
    children: <NotificationIcon />,
    ariaLabel: "Notifications",
    style: "rounded",
    size: "base",
  },
  render: (args) => (
    <div className="bg-[#392BCB] p-8 rounded-lg">
      <IconButton {...args} />
    </div>
  ),
};

export const BrandTheme: Story = {
  args: {
    theme: "brand",
    children: <NotificationIcon />,
    ariaLabel: "Brand",
    style: "rounded",
    size: "base",
  },
  render: (args) => (
    <div className="bg-white p-8 rounded-lg">
      <IconButton {...args} />
    </div>
  ),
};

export const BrandGradient: Story = {
  args: {
    theme: "brand-gradient",
    children: <NotificationIcon />,
    ariaLabel: "Brand Gradient",
    style: "rounded",
    size: "base",
  },
  render: (args) => (
    <div className="bg-white p-8 rounded-lg">
      <IconButton {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Uses bg-brand-blue-300 as base with a 20% white overlay via background-image.",
      },
    },
  },
};

export const SquareStyle: Story = {
  args: {
    theme: "light",
    children: <NotificationIcon />,
    ariaLabel: "Square style",
    style: "square",
    size: "base",
  },
  render: (args) => (
    <div className="bg-white p-8 rounded-lg">
      <IconButton {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the square style which uses Tailwind's arbitrary value class rounded-[11px] for a precise 11px border radius.",
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    theme: "dark",
    disabled: true,
    children: <LocationIcon />,
    ariaLabel: "Location (disabled)",
    style: "rounded",
    size: "base",
  },
  render: (args) => {
    const bgColor = args.theme === "dark" ? "bg-[#392BCB]" : "bg-white";
    const textColor = args.theme === "dark" ? "text-white" : "text-slate-900";

    return (
      <div
        className={`${bgColor} p-8 rounded-lg min-w-[200px] flex flex-col items-center gap-4`}
      >
        <div className={`${textColor} text-sm font-medium`}>
          Disabled State - {args.theme} theme
        </div>
        <IconButton {...args} />
      </div>
    );
  },
};

export const WithClickHandler: Story = {
  args: {
    theme: "dark",
    children: <NotificationIcon />,
    ariaLabel: "Click me",
    onClick: () => alert("IconButton clicked!"),
    style: "rounded",
    size: "base",
  },
  render: (args) => {
    const bgColor = args.theme === "dark" ? "bg-[#392BCB]" : "bg-white";
    const textColor = args.theme === "dark" ? "text-white" : "text-slate-900";

    return (
      <div
        className={`${bgColor} p-8 rounded-lg min-w-[200px] flex flex-col items-center gap-4`}
      >
        <div className={`${textColor} text-sm font-medium`}>
          Click Handler - {args.theme} theme
        </div>
        <IconButton {...args} />
        <div className={`${textColor} text-xs opacity-75`}>
          Click the button to see alert
        </div>
      </div>
    );
  },
};

export const AllThemes: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">Light Theme Examples</h3>
        <div className="space-x-3">
          <IconButton
            theme="light"
            children={<LocationIcon />}
            ariaLabel="Location"
            style="rounded"
            size="base"
          />
          <IconButton
            theme="light"
            children={<NotificationIcon />}
            ariaLabel="Notifications"
            style="rounded"
            size="base"
          />
          <IconButton
            theme="light"
            children={<CloseIcon />}
            ariaLabel="Close"
            style="rounded"
            size="base"
          />
          <IconButton
            theme="light"
            children={<LocationIcon />}
            ariaLabel="Disabled"
            disabled
            style="rounded"
            size="base"
          />
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Dark Theme Examples</h3>
        <div className="space-x-3">
          <IconButton
            theme="dark"
            children={<LocationIcon />}
            ariaLabel="Location"
            style="rounded"
            size="base"
          />
          <IconButton
            theme="dark"
            children={<NotificationIcon />}
            ariaLabel="Notifications"
            style="rounded"
            size="base"
          />
          <IconButton
            theme="dark"
            children={<CloseIcon />}
            ariaLabel="Close"
            style="rounded"
            size="base"
          />
          <IconButton
            theme="dark"
            children={<LocationIcon />}
            ariaLabel="Disabled"
            disabled
            style="rounded"
            size="base"
          />
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Brand Theme Examples</h3>
        <div className="space-x-3">
          <IconButton
            theme="brand"
            children={<LocationIcon />}
            ariaLabel="Location"
            style="rounded"
            size="base"
          />
          <IconButton
            theme="brand"
            children={<NotificationIcon />}
            ariaLabel="Notifications"
            style="rounded"
            size="base"
          />
          <IconButton
            theme="brand"
            children={<CloseIcon />}
            ariaLabel="Close"
            style="rounded"
            size="base"
          />
          <IconButton
            theme="brand"
            children={<LocationIcon />}
            ariaLabel="Disabled"
            disabled
            style="rounded"
            size="base"
          />
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Brand Gradient Examples</h3>
        <div className="space-x-3">
          <IconButton
            theme="brand-gradient"
            children={<LocationIcon />}
            ariaLabel="Location"
            style="rounded"
            size="base"
          />
          <IconButton
            theme="brand-gradient"
            children={<NotificationIcon />}
            ariaLabel="Notifications"
            style="rounded"
            size="base"
          />
          <IconButton
            theme="brand-gradient"
            children={<CloseIcon />}
            ariaLabel="Close"
            style="rounded"
            size="base"
          />
          <IconButton
            theme="brand-gradient"
            children={<LocationIcon />}
            ariaLabel="Disabled"
            disabled
            style="rounded"
            size="base"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    backgrounds: { default: "gray" }, // Use neutral background for mixed themes
    docs: {
      description: {
        story:
          "Overview of both light and dark themes with all states. Uses a neutral background to showcase both themes side by side.",
      },
    },
  },
};

// CustomStyling story removed - className prop is no longer supported

export const WithNotificationDot: Story = {
  args: {
    theme: "dark",
    children: (
      <span className="relative">
        <span className="absolute flex size-1.5 -top-1 -right-1 shadow-md">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-slate-400 opacity-75"></span>
          <span className="relative inline-flex size-1.5 rounded-full bg-white"></span>
        </span>
        <NotificationIcon />
      </span>
    ),
    ariaLabel: "Notifications with indicator",
    style: "rounded",
    size: "base",
  },
  render: (args) => {
    const bgColor = args.theme === "dark" ? "bg-[#392BCB]" : "bg-white";
    const textColor = args.theme === "dark" ? "text-white" : "text-slate-900";

    return (
      <div
        className={`${bgColor} p-8 rounded-lg min-w-[250px] flex flex-col items-center gap-4`}
      >
        <div className={`${textColor} text-sm font-medium`}>
          Notification Indicator - {args.theme} theme
        </div>
        <IconButton {...args} />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example showing how to add notification indicators to the icon button. Switch between themes using the theme control - the background automatically adjusts for optimal visibility.",
      },
    },
  },
};

export const TTFIconShowcase: Story = {
  args: {
    theme: "dark",
    size: "base",
  },
  render: (args) => {
    const bgColor = args.theme === "dark" ? "bg-[#392BCB]" : "bg-white";
    const textColor = args.theme === "dark" ? "text-white" : "text-slate-900";
    const borderColor =
      args.theme === "dark" ? "border-gray-700" : "border-gray-200";

    return (
      <div className={`${bgColor} p-6 rounded-lg border ${borderColor}`}>
        <div className={`${textColor} text-lg font-semibold mb-6 text-center`}>
          IcoMoon Font Icons - {args.theme} theme · size: {args.size}
        </div>

        <div className="space-y-6">
          <div>
            <div className={`${textColor} text-sm font-medium mb-3`}>
              Core Icons
            </div>
            <div className="flex flex-wrap gap-3">
              <IconButton
                theme={args.theme}
                icon="home-round-door-filled"
                ariaLabel="Home"
                style="rounded"
                size={args.size}
              />
              <IconButton
                theme={args.theme}
                icon="magnifying-glass-filled"
                ariaLabel="Search"
                style="rounded"
                size={args.size}
              />
              <IconButton
                theme={args.theme}
                icon="call-filled"
                ariaLabel="Call"
                style="rounded"
                size={args.size}
              />
              <IconButton
                theme={args.theme}
                icon="location-filled"
                ariaLabel="Location"
                style="rounded"
                size={args.size}
              />
              <IconButton
                theme={args.theme}
                icon="bell-filled"
                ariaLabel="Notifications"
                style="rounded"
                size={args.size}
              />
              <IconButton
                theme={args.theme}
                icon="car-filled"
                ariaLabel="Car"
                style="rounded"
                size={args.size}
              />
            </div>
          </div>

          <div>
            <div className={`${textColor} text-sm font-medium mb-3`}>
              Navigation & UI
            </div>
            <div className="flex flex-wrap gap-3">
              <IconButton
                theme={args.theme}
                icon="arrow-right-filled"
                ariaLabel="Arrow Right"
                style="rounded"
                size={args.size}
              />
              <IconButton
                theme={args.theme}
                icon="chevron-right-filled"
                ariaLabel="Chevron Right"
                style="rounded"
                size={args.size}
              />
              <IconButton
                theme={args.theme}
                icon="plus-large-filled"
                ariaLabel="Add"
                style="rounded"
                size={args.size}
              />
              <IconButton
                theme={args.theme}
                icon="minus-large-filled"
                ariaLabel="Remove"
                style="rounded"
                size={args.size}
              />
              <IconButton
                theme={args.theme}
                icon="bars-three-filled"
                ariaLabel="Menu"
                style="rounded"
                size={args.size}
              />
            </div>
          </div>

          <div>
            <div className={`${textColor} text-sm font-medium mb-3`}>
              Social & Business
            </div>
            <div className="flex flex-wrap gap-3">
              <IconButton
                theme={args.theme}
                icon="linkedin-filled"
                ariaLabel="LinkedIn"
                style="rounded"
                size={args.size}
              />
              <IconButton
                theme={args.theme}
                icon="instagram-filled"
                ariaLabel="Instagram"
                style="rounded"
                size={args.size}
              />
              <IconButton
                theme={args.theme}
                icon="youtube-filled"
                ariaLabel="YouTube"
                style="rounded"
                size={args.size}
              />
              <IconButton
                theme={args.theme}
                icon="facebook-filled"
                ariaLabel="Facebook"
                style="rounded"
                size={args.size}
              />
              <IconButton
                theme={args.theme}
                icon="store-filled"
                ariaLabel="Store"
                style="rounded"
                size={args.size}
              />
              <IconButton
                theme={args.theme}
                icon="maintenance-filled"
                ariaLabel="Maintenance"
                style="rounded"
                size={args.size}
              />
            </div>
          </div>
        </div>

        <div className={`${textColor} text-xs mt-6 space-y-1 opacity-75`}>
          <p>
            🎯 <strong>24+ icons shown</strong> (54 total available)
          </p>
          <p>Switch theme control to see background change automatically</p>
          <p>
            CSS classes: <code>car-filled</code>,{" "}
            <code>home-round-door-filled</code>, etc.
          </p>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          'Showcase of actual IcoMoon font icons available in the design system. Use the theme and size controls to switch styles. Each icon prop generates CSS classes like "car-filled", "home-round-door-filled", etc., and also adds a size class such as "icon-base".',
      },
    },
  },
};

export const Sizes: Story = {
  args: {
    theme: "light",
    icon: "home-round-door-filled",
    ariaLabel: "Home",
    style: "rounded",
  },
  render: (args) => (
    <div className="bg-white p-8 rounded-lg space-y-4">
      <div className="flex items-center gap-3 w-full">
        <span className="text-xs text-slate-600 flex-1">sm</span>
        <IconButton {...args} size="sm" />
      </div>
      <div className="flex items-center gap-3 w-full">
        <span className="text-xs text-slate-600 flex-1">base</span>
        <IconButton {...args} size="base" />
      </div>
      <div className="flex items-center gap-3 w-full">
        <span className="text-xs text-slate-600 flex-1">lg</span>
        <IconButton {...args} size="lg" />
      </div>
      <div className="flex items-center gap-3 w-full">
        <span className="text-xs text-slate-600 flex-1">xl</span>
        <IconButton {...args} size="xl" />
      </div>
      <div className="flex items-center gap-3 w-full">
        <span className="text-xs text-slate-600 flex-1">2xl</span>
        <IconButton {...args} size="2xl" />
      </div>
      <div className="flex items-center gap-3 w-full">
        <span className="text-xs text-slate-600 flex-1">3xl</span>
        <IconButton {...args} size="3xl" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Showcases the size options. Size maps to an icon class like icon-sm, icon-base, icon-lg, etc.",
      },
    },
  },
};
