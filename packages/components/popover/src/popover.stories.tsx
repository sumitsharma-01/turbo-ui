import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState, useRef } from "react";
import { Popover, PopoverTrigger, PopoverHeader, PopoverFooter } from "./index";
import IconButton from "@cspl/icon-button";

const meta: Meta<typeof Popover> = {
  title: "Components/Popover",
  component: Popover,
  parameters: {
    layout: "fullscreen",
    backgrounds: {
      default: "gray",
      values: [{ name: "gray", value: "#f5f5f5" }],
    },
  },
  argTypes: {
    anchorPosition: {
      control: "select",
      options: ["left", "center", "right"],
    },
    position: {
      control: "select",
      options: ["left", "center", "right"],
    },
    showAnchor: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Popover>;

// Sample content component
const SampleContent = ({ items = 5 }: { items?: number }) => (
  <div className="flex flex-col gap-3 p-3">
    {Array.from({ length: items }).map((_, i) => (
      <div
        key={i}
        className="p-4 bg-white-500 rounded-xl border border-slate-200 shadow-sm"
      >
        <p className="font-medium text-slate-900">Activity Item {i + 1}</p>
        <p className="text-sm text-slate-500">
          This is a sample content card for testing
        </p>
      </div>
    ))}
  </div>
);

// Empty state content
const EmptyStateContent = () => (
  <div className="flex items-center justify-center p-8 h-full min-h-70">
    <p className="text-slate-500 text-sm">No recent activity</p>
  </div>
);

/**
 * Default popover with IconButton trigger - similar to Activity Panel
 */
export const WithIconTrigger: Story = {
  args: {
    anchorPosition: "center",
  },

  render: () => (
    <div className="pt-4 px-20">
      <PopoverTrigger
        trigger={
          <IconButton
            icon="bell-outline"
            theme="light"
            size="xl"
            aria-label="Notifications"
          />
        }
        popoverProps={{
          header: {
            title: "My Activity",
            subtitle: "Recent items from your account",
            actionType: "close",
          },
          footer: {
            primaryButton: {
              text: "View All",
              onClick: () => console.log("View All clicked"),
            },
            secondaryButton: {
              text: "Close",
              onClick: () => console.log("Close clicked"),
            },
          },
          anchorPosition: "left",
          position: "left",
        }}
      >
        <SampleContent items={5} />
      </PopoverTrigger>
    </div>
  ),
};

/**
 * Controlled popover with external state management
 */
export const ControlledPopover: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    const buttonRef = useRef<HTMLDivElement>(null);

    return (
      <div className="pt-4 px-20">
        <div ref={buttonRef} className="relative inline-block">
          <IconButton
            icon="activity-outline"
            theme="light"
            size="xl"
            aria-label="Activity"
            onClick={() => setIsOpen(!isOpen)}
          />

          <Popover
            isOpen={isOpen}
            header={{
              title: "My Activity",
              subtitle: "Recent items",
              actionType: "close",
              onActionClick: () => setIsOpen(false),
            }}
            footer={{
              primaryButton: {
                text: "View All",
                onClick: () => console.log("View All"),
              },
              secondaryButton: {
                text: "Close",
                onClick: () => setIsOpen(false),
              },
            }}
            onClose={() => setIsOpen(false)}
            excludeFromClickOutside={buttonRef}
            anchorPosition="left"
            position="left"
          >
            <SampleContent items={3} />
          </Popover>
        </div>
      </div>
    );
  },
};

/**
 * Popover with scrollable content (demonstrates min-h-70 and max-h-108)
 */
export const ScrollableContent: Story = {
  render: () => (
    <div className="pt-4 px-20">
      <PopoverTrigger
        trigger={
          <IconButton
            icon="list-outline"
            theme="light"
            size="xl"
            aria-label="List"
          />
        }
        popoverProps={{
          header: {
            title: "All Activities",
            subtitle: "Scroll to see more",
            actionType: "close",
          },
          footer: {
            primaryButton: { text: "Load More" },
            secondaryButton: { text: "Close" },
          },
          anchorPosition: "left",
          position: "left",
        }}
      >
        <SampleContent items={15} />
      </PopoverTrigger>
    </div>
  ),
};

/**
 * Popover with minimum content height
 */
export const MinimumHeight: Story = {
  render: () => (
    <div className="pt-4 px-20">
      <PopoverTrigger
        trigger={
          <IconButton
            icon="info-outline"
            theme="light"
            size="xl"
            aria-label="Info"
          />
        }
        popoverProps={{
          header: {
            title: "Information",
            actionType: "close",
          },
          footer: {
            primaryButton: { text: "Got it" },
          },
          anchorPosition: "center",
          position: "center",
        }}
      >
        <div className="p-4 flex items-center justify-center h-full">
          <p className="text-slate-600">
            Minimal content - popover maintains min height of 280px
          </p>
        </div>
      </PopoverTrigger>
    </div>
  ),
};

/**
 * Header with Close Icon (default) - Cross button on right
 */
export const HeaderWithCloseIcon: Story = {
  render: () => (
    <div className="pt-4 px-20">
      <PopoverTrigger
        trigger={
          <IconButton
            icon="bell-outline"
            theme="light"
            size="xl"
            aria-label="Notifications"
          />
        }
        popoverProps={{
          header: {
            title: "Notifications",
            subtitle: "Your recent alerts",
            actionType: "close",
          },
          footer: {
            primaryButton: { text: "Mark All Read" },
          },
          anchorPosition: "left",
          position: "left",
        }}
      >
        <SampleContent items={3} />
      </PopoverTrigger>
    </div>
  ),
};

/**
 * Header with Link Button - Text link on right instead of close icon
 */
export const HeaderWithLinkButton: Story = {
  render: () => (
    <div className="pt-4 px-20">
      <PopoverTrigger
        trigger={
          <IconButton
            icon="cart-outline"
            theme="light"
            size="xl"
            aria-label="Cart"
          />
        }
        popoverProps={{
          header: {
            title: "Recent Orders",
            subtitle: "Your order history",
            actionType: "link",
            linkText: "See All",
            onActionClick: () => console.log("See All clicked"),
          },
          footer: {
            primaryButton: { text: "Checkout" },
          },
          anchorPosition: "left",
          position: "left",
        }}
      >
        <SampleContent items={3} />
      </PopoverTrigger>
    </div>
  ),
};

/**
 * Comparison: Close Icon vs Link Button header actions
 */
export const HeaderActionComparison: Story = {
  render: () => (
    <div className="pt-4 px-20 flex gap-32">
      {/* Close Icon */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm text-slate-600 font-medium">Close Icon</span>
        <PopoverTrigger
          trigger={
            <IconButton
              icon="bell-outline"
              theme="light"
              size="xl"
              aria-label="Notifications"
            />
          }
          popoverProps={{
            header: {
              title: "My Activity",
              subtitle: "Recent items",
              actionType: "close",
            },
            footer: {
              primaryButton: { text: "View All" },
            },
            anchorPosition: "center",
            position: "center",
          }}
        >
          <SampleContent items={2} />
        </PopoverTrigger>
      </div>

      {/* Link Button */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm text-slate-600 font-medium">Link Button</span>
        <PopoverTrigger
          trigger={
            <IconButton
              icon="cart-outline"
              theme="light"
              size="xl"
              aria-label="Cart"
            />
          }
          popoverProps={{
            header: {
              title: "Recent Orders",
              subtitle: "Your history",
              actionType: "link",
              linkText: "See All",
              onActionClick: () => console.log("See All clicked"),
            },
            footer: {
              primaryButton: { text: "Checkout" },
            },
            anchorPosition: "center",
            position: "center",
          }}
        >
          <SampleContent items={2} />
        </PopoverTrigger>
      </div>
    </div>
  ),
};

/**
 * Popover with single button (takes 100% width)
 */
export const SingleButton: Story = {
  render: () => (
    <div className="pt-4 px-20">
      <PopoverTrigger
        trigger={
          <IconButton
            icon="check-outline"
            theme="light"
            size="xl"
            aria-label="Confirm"
          />
        }
        popoverProps={{
          header: {
            title: "Confirm Action",
            actionType: "close",
          },
          footer: {
            primaryButton: { text: "Continue" },
          },
          anchorPosition: "center",
          position: "center",
        }}
      >
        <div className="p-4">
          <p className="text-slate-700">
            Are you sure you want to proceed with this action?
          </p>
        </div>
      </PopoverTrigger>
    </div>
  ),
};

/**
 * Popover with vertically stacked buttons
 */
export const VerticalButtons: Story = {
  render: () => (
    <div className="pt-4 px-20">
      <PopoverTrigger
        trigger={
          <IconButton
            icon="settings-outline"
            theme="light"
            size="xl"
            aria-label="Settings"
          />
        }
        popoverProps={{
          header: {
            title: "Choose Option",
            subtitle: "Select your preference",
            actionType: "close",
          },
          footer: {
            primaryButton: { text: "Accept & Continue" },
            secondaryButton: { text: "Maybe Later" },
            buttonStack: "vertical",
          },
          anchorPosition: "left",
          position: "left",
        }}
      >
        <div className="p-4">
          <p className="text-slate-700">
            Choose how you want to proceed with your selection.
          </p>
        </div>
      </PopoverTrigger>
    </div>
  ),
};

/**
 * Popover without header
 */
export const NoHeader: Story = {
  render: () => (
    <div className="pt-4 px-20">
      <PopoverTrigger
        trigger={
          <IconButton
            icon="help-outline"
            theme="light"
            size="xl"
            aria-label="Help"
          />
        }
        popoverProps={{
          footer: {
            primaryButton: { text: "Done" },
          },
          anchorPosition: "center",
          position: "center",
        }}
      >
        <div className="p-4">
          <h4 className="font-semibold text-slate-900 mb-2">Quick Tip</h4>
          <p className="text-slate-700 text-sm">
            This is a popover without a header. Useful for tooltips or quick
            info displays.
          </p>
        </div>
      </PopoverTrigger>
    </div>
  ),
};

/**
 * Popover without footer
 */
export const NoFooter: Story = {
  render: () => (
    <div className="pt-4 px-20">
      <PopoverTrigger
        trigger={
          <IconButton
            icon="info-outline"
            theme="light"
            size="xl"
            aria-label="Info"
          />
        }
        popoverProps={{
          header: {
            title: "Information",
            actionType: "close",
          },
          anchorPosition: "center",
        }}
      >
        <div className="p-4">
          <p className="text-slate-700">
            This popover only has a header and content, no footer buttons.
          </p>
        </div>
      </PopoverTrigger>
    </div>
  ),
};

/**
 * Popover with empty state
 */
export const EmptyState: Story = {
  render: () => (
    <div className="pt-4 px-20">
      <PopoverTrigger
        trigger={
          <IconButton
            icon="bell-outline"
            theme="light"
            size="xl"
            aria-label="Notifications"
          />
        }
        popoverProps={{
          header: {
            title: "My Activity",
            actionType: "close",
          },
          footer: {
            primaryButton: { text: "Explore" },
          },
          anchorPosition: "left",
          position: "left",
        }}
      >
        <EmptyStateContent />
      </PopoverTrigger>
    </div>
  ),
};

/**
 * Right aligned trigger - popover aligns to right edge (typical header nav usage)
 */
export const RightAlignedTrigger: Story = {
  render: () => (
    <div className="pt-4 px-20 flex justify-end">
      <PopoverTrigger
        trigger={
          <IconButton
            icon="bell-outline"
            theme="light"
            size="xl"
            aria-label="Notifications"
          />
        }
        popoverProps={{
          header: {
            title: "Notifications",
            subtitle: "Your recent alerts",
            actionType: "close",
          },
          footer: {
            primaryButton: { text: "View All" },
            secondaryButton: { text: "Close" },
          },
          anchorPosition: "right",
          position: "right",
        }}
      >
        <SampleContent items={3} />
      </PopoverTrigger>
    </div>
  ),
};

/**
 * Left aligned trigger - popover aligns to left edge
 */
export const LeftAlignedTrigger: Story = {
  render: () => (
    <div className="pt-4 px-20">
      <PopoverTrigger
        trigger={
          <IconButton
            icon="menu-outline"
            theme="light"
            size="xl"
            aria-label="Menu"
          />
        }
        popoverProps={{
          header: {
            title: "Menu",
            actionType: "close",
          },
          anchorPosition: "left",
          position: "left",
        }}
      >
        <div className="p-4">
          <p className="text-slate-700">
            Popover positioned to the left of the trigger.
          </p>
        </div>
      </PopoverTrigger>
    </div>
  ),
};

/**
 * Center positioned popover
 */
export const CenterPosition: Story = {
  render: () => (
    <div className="p-20 flex justify-center">
      <PopoverTrigger
        trigger={
          <IconButton
            icon="star-outline"
            theme="light"
            size="xl"
            aria-label="Favorites"
          />
        }
        popoverProps={{
          header: {
            title: "Center Aligned",
            actionType: "close",
          },
          anchorPosition: "center",
          position: "center",
        }}
      >
        <div className="p-4">
          <p className="text-slate-700">Popover centered below the trigger.</p>
        </div>
      </PopoverTrigger>
    </div>
  ),
};

/**
 * Popover without anchor arrow
 */
export const NoAnchor: Story = {
  render: () => (
    <div className="pt-4 px-20">
      <PopoverTrigger
        trigger={
          <IconButton
            icon="more-outline"
            theme="light"
            size="xl"
            aria-label="More"
          />
        }
        popoverProps={{
          header: {
            title: "No Arrow",
            actionType: "close",
          },
          showAnchor: false,
          anchorPosition: "left",
          position: "left",
        }}
      >
        <div className="p-4">
          <p className="text-slate-700">
            This popover has no arrow/anchor pointer.
          </p>
        </div>
      </PopoverTrigger>
    </div>
  ),
};

/**
 * Custom width popover
 */
export const CustomWidth: Story = {
  render: () => (
    <div className="pt-4 px-20">
      <PopoverTrigger
        trigger={
          <IconButton
            icon="expand-outline"
            theme="light"
            size="xl"
            aria-label="Expand"
          />
        }
        popoverProps={{
          header: {
            title: "Wide Popover",
            subtitle: "Custom w-120 width (480px)",
            actionType: "close",
          },
          widthClass: "w-120",
          anchorPosition: "center",
          position: "center",
        }}
      >
        <div className="p-4">
          <p className="text-slate-700">
            This popover has a custom width of w-120 (480px) instead of the
            default w-90 (360px).
          </p>
        </div>
      </PopoverTrigger>
    </div>
  ),
};

/**
 * Standalone PopoverHeader component
 */
export const StandaloneHeader: Story = {
  render: () => (
    <div className="w-96 space-y-4">
      <div className="border rounded-xl overflow-hidden">
        <PopoverHeader
          title="With Close Button"
          subtitle="This has a subtitle"
          actionType="close"
          onActionClick={() => console.log("Close")}
        />
      </div>
      <div className="border rounded-xl overflow-hidden">
        <PopoverHeader
          title="With Link Button"
          actionType="link"
          linkText="View All"
          onActionClick={() => console.log("View All")}
        />
      </div>
      <div className="border rounded-xl overflow-hidden">
        <PopoverHeader
          title="Title Only"
          actionType="close"
          onActionClick={() => console.log("Close")}
        />
      </div>
    </div>
  ),
};

/**
 * Standalone PopoverFooter component
 */
export const StandaloneFooter: Story = {
  render: () => (
    <div className="w-96 space-y-4">
      <div className="border rounded-xl overflow-hidden">
        <PopoverFooter
          primaryButton={{ text: "Primary Only" }}
          buttonStack="horizontal"
        />
      </div>
      <div className="border rounded-xl overflow-hidden">
        <PopoverFooter
          primaryButton={{ text: "Primary" }}
          secondaryButton={{ text: "Secondary" }}
          buttonStack="horizontal"
        />
      </div>
      <div className="border rounded-xl overflow-hidden">
        <PopoverFooter
          primaryButton={{ text: "Primary" }}
          secondaryButton={{ text: "Secondary" }}
          buttonStack="vertical"
        />
      </div>
    </div>
  ),
};

/**
 * Account Profile Popover - demonstrates account/profile popup use case
 * Header: userName as title, userEmail as subtitle, "Edit Profile" link button
 * Content: Menu items (My Orders, My Bookings, Settings)
 * Footer: Logout button
 */
export const AccountProfilePopover: Story = {
  render: () => (
    <div className="pt-4 px-20 flex justify-end">
      <PopoverTrigger
        trigger={
          <button className="w-10 h-10 rounded-full bg-brand-blue-300 text-white-500 font-semibold flex items-center justify-center">
            JD
          </button>
        }
        popoverProps={{
          header: {
            title: "John Doe",
            subtitle: "john.doe@example.com",
            actionType: "link",
            linkText: "Edit Profile",
            onActionClick: () => console.log("Edit Profile clicked"),
          },
          footer: {
            primaryButton: {
              text: "Logout",
              onClick: () => console.log("Logout clicked"),
            },
          },
          anchorPosition: "right",
          position: "right",
        }}
      >
        <div className="p-4">
          <ul className="space-y-1">
            <li>
              <button
                className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded-lg"
                onClick={() => alert("My Orders clicked")}
              >
                My Orders
              </button>
            </li>
            <li>
              <button
                className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded-lg"
                onClick={() => alert("My Bookings clicked")}
              >
                My Bookings
              </button>
            </li>
            <li>
              <button
                className="w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded-lg"
                onClick={() => alert("Settings clicked")}
              >
                Settings
              </button>
            </li>
          </ul>
        </div>
      </PopoverTrigger>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Account profile popover use case. Header displays userName and userEmail with an 'Edit Profile' link button. Content contains menu items. Footer has a 'Logout' button.",
      },
    },
  },
};
