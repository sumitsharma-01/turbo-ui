/* istanbul ignore file */
import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import ChoiceList from "./index";
import type { ChoiceListProps } from "./types";

const meta: Meta<typeof ChoiceList> = {
  title: "Atoms/ChoiceList",
  component: ChoiceList,
  parameters: {
    layout: "centered",
    controls: { expanded: true },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 360, padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    widgetHeader: { control: "object" },
    configuration: { control: "object" },
    items: { control: "object" },
    helperText: { control: "text" },
    cta: { control: "object" },
  },
  args: {
    widgetHeader: {
      title: "Title left 15px",
    },
    configuration: {
      theme: "LIGHT",
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: false,
      selectionType: "CHECKBOX",
    },
    items: [
      {
        id: "1",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
      {
        id: "2",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
    ],
    helperText: "Helper text",
  } as ChoiceListProps,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  render: () => {
    const [items, setItems] = React.useState([
      {
        id: "1",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
      {
        id: "2",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
    ]);

    const handleItemChange = (itemId: string, checked: boolean) => {
      const selectedItem = items.find((item) => item.id === itemId);
      console.log("Item changed:", {
        itemId,
        checked,
        item: selectedItem,
        type: "CHECKBOX",
      });
      setItems((prev) =>
        prev.map((item) => (item.id === itemId ? { ...item, checked } : item)),
      );
    };

    return (
      <ChoiceList
        widgetHeader={{
          title: "Title left 15px",
        }}
        configuration={{
          theme: "LIGHT",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          isRequired: true,
          selectionType: "CHECKBOX",
        }}
        items={items}
        helperText="Helper text"
        onItemChange={handleItemChange}
      />
    );
  },
};

export const WithCTA: Story = {
  render: () => {
    const [items, setItems] = React.useState([
      {
        id: "1",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
      {
        id: "2",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
    ]);

    const handleItemChange = (itemId: string, checked: boolean) => {
      const selectedItem = items.find((item) => item.id === itemId);
      console.log("Item changed:", {
        itemId,
        checked,
        item: selectedItem,
        type: "CHECKBOX",
      });
      setItems((prev) =>
        prev.map((item) => (item.id === itemId ? { ...item, checked } : item)),
      );
    };

    const handleCtaClick = () => {
      const selectedItems = items.filter((item) => item.checked);
      console.log("Primary CTA clicked:", {
        selectedItems,
        selectedIds: selectedItems.map((item) => item.id),
      });
    };

    return (
      <ChoiceList
        widgetHeader={{
          title: "Title left 15px",
        }}
        configuration={{
          theme: "LIGHT",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          isRequired: true,
          selectionType: "CHECKBOX",
        }}
        items={items}
        helperText="Helper text"
        cta={{
          type: "PRIMARY",
          text: "Submit",
          redirection: {
            action: "API_SUBMIT",
            data: {
              endpoint: "/ratings/submit",
            },
          },
        }}
        onItemChange={handleItemChange}
        onPrimaryCtaClick={handleCtaClick}
      />
    );
  },
};

export const RadioType: Story = {
  render: () => {
    const [items, setItems] = React.useState([
      {
        id: "1",
        label: "Loved the service! The process was smooth and super quick.",
        checked: true,
      },
      {
        id: "2",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
    ]);

    const handleItemChange = (itemId: string, checked: boolean) => {
      const selectedItem = items.find((item) => item.id === itemId);
      console.log("Item changed:", {
        itemId,
        checked,
        item: selectedItem,
        type: "RADIO",
      });
      setItems((prev) =>
        prev.map((item) => (item.id === itemId ? { ...item, checked } : item)),
      );
    };

    return (
      <ChoiceList
        widgetHeader={{
          title: "Title left 15px",
        }}
        configuration={{
          theme: "LIGHT",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          isRequired: true,
          selectionType: "RADIO",
        }}
        items={items}
        helperText="Helper text"
        onItemChange={handleItemChange}
      />
    );
  },
};

export const DarkMode: Story = {
  render: () => {
    const [items, setItems] = React.useState([
      {
        id: "1",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
      {
        id: "2",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
    ]);

    const handleItemChange = (itemId: string, checked: boolean) => {
      const selectedItem = items.find((item) => item.id === itemId);
      console.log("Item changed:", {
        itemId,
        checked,
        item: selectedItem,
        type: "CHECKBOX",
      });
      setItems((prev) =>
        prev.map((item) => (item.id === itemId ? { ...item, checked } : item)),
      );
    };

    return (
      <div
        style={{
          width: 360,
          padding: "20px",
          backgroundColor: "#1f2937",
          borderRadius: "8px",
        }}
      >
        <ChoiceList
          widgetHeader={{
            title: "Title left 15px",
          }}
          configuration={{
            theme: "DARK",
            backgroundColor: "#1f2937",
            addExtraPadding: true,
            isRequired: true,
            selectionType: "CHECKBOX",
          }}
          items={items}
          helperText="Helper text"
          onItemChange={handleItemChange}
        />
      </div>
    );
  },
};

export const WithSelectedItems: Story = {
  render: () => {
    const [items, setItems] = React.useState([
      {
        id: "1",
        label: "Loved the service! The process was smooth and super quick.",
        checked: true,
      },
      {
        id: "2",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
    ]);

    const handleItemChange = (itemId: string, checked: boolean) => {
      const selectedItem = items.find((item) => item.id === itemId);
      console.log("Item changed:", {
        itemId,
        checked,
        item: selectedItem,
        type: "CHECKBOX",
      });
      setItems((prev) =>
        prev.map((item) => (item.id === itemId ? { ...item, checked } : item)),
      );
    };

    return (
      <ChoiceList
        widgetHeader={{
          title: "Title left 15px",
        }}
        configuration={{
          theme: "LIGHT",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          isRequired: false,
          selectionType: "CHECKBOX",
        }}
        items={items}
        helperText="Helper text"
        onItemChange={handleItemChange}
      />
    );
  },
};

export const Interactive: Story = {
  render: () => {
    const [items, setItems] = React.useState([
      {
        id: "1",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
      {
        id: "2",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
    ]);

    const handleItemChange = (itemId: string, checked: boolean) => {
      const selectedItem = items.find((item) => item.id === itemId);
      console.log("Item changed:", {
        itemId,
        checked,
        item: selectedItem,
        type: "CHECKBOX",
      });
      setItems((prev) =>
        prev.map((item) => (item.id === itemId ? { ...item, checked } : item)),
      );
    };

    const handleCtaClick = () => {
      const selectedItems = items.filter((item) => item.checked);
      console.log("Primary CTA clicked:", {
        selectedItems,
        selectedIds: selectedItems.map((item) => item.id),
      });
    };

    return (
      <ChoiceList
        widgetHeader={{
          title: "Title left 15px",
        }}
        configuration={{
          theme: "LIGHT",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          isRequired: true,
          selectionType: "CHECKBOX",
        }}
        items={items}
        helperText="Helper text"
        cta={{
          type: "PRIMARY",
          text: "Submit",
          redirection: {
            action: "API_SUBMIT",
            data: {
              endpoint: "/ratings/submit",
            },
          },
        }}
        onItemChange={handleItemChange}
        onPrimaryCtaClick={handleCtaClick}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example demonstrating the onItemChange and onPrimaryCtaClick callbacks. Click items to see visual selection and console logs.",
      },
    },
  },
};

export const InteractiveRadio: Story = {
  render: () => {
    const [items, setItems] = React.useState([
      {
        id: "1",
        label: "Loved the service! The process was smooth and super quick.",
        checked: true,
      },
      {
        id: "2",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
      {
        id: "3",
        label: "It was okay, but could be better.",
        checked: false,
      },
    ]);

    const handleItemChange = (itemId: string, checked: boolean) => {
      const selectedItem = items.find((item) => item.id === itemId);
      console.log("Item changed:", {
        itemId,
        checked,
        item: selectedItem,
        type: "RADIO",
      });
      setItems((prev) =>
        prev.map((item) => (item.id === itemId ? { ...item, checked } : item)),
      );
    };

    const handleCtaClick = () => {
      const selectedItems = items.filter((item) => item.checked);
      console.log("Primary CTA clicked:", {
        selectedItems,
        selectedIds: selectedItems.map((item) => item.id),
      });
    };

    return (
      <ChoiceList
        widgetHeader={{
          title: "Rate your experience",
        }}
        configuration={{
          theme: "LIGHT",
          backgroundColor: "#FFFFFF",
          addExtraPadding: false,
          isRequired: true,
          selectionType: "RADIO",
        }}
        items={items}
        helperText="Please select one option"
        cta={{
          type: "PRIMARY",
          text: "Submit",
          redirection: {
            action: "API_SUBMIT",
            data: {
              endpoint: "/ratings/submit",
            },
          },
        }}
        onItemChange={handleItemChange}
        onPrimaryCtaClick={handleCtaClick}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example for Radio selection. Demonstrates single selection logic.",
      },
    },
  },
};

export const ThemeComparison: Story = {
  render: () => {
    const [lightItems, setLightItems] = React.useState([
      {
        id: "1",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
      {
        id: "2",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
    ]);

    const [darkItems, setDarkItems] = React.useState([
      {
        id: "1",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
      {
        id: "2",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
    ]);

    const handleLightItemChange = (itemId: string, checked: boolean) => {
      const selectedItem = lightItems.find((item) => item.id === itemId);
      console.log("Item changed (Light):", {
        itemId,
        checked,
        item: selectedItem,
        type: "CHECKBOX",
      });
      setLightItems((prev) =>
        prev.map((item) => (item.id === itemId ? { ...item, checked } : item)),
      );
    };

    const handleDarkItemChange = (itemId: string, checked: boolean) => {
      const selectedItem = darkItems.find((item) => item.id === itemId);
      console.log("Item changed (Dark):", {
        itemId,
        checked,
        item: selectedItem,
        type: "CHECKBOX",
      });
      setDarkItems((prev) =>
        prev.map((item) => (item.id === itemId ? { ...item, checked } : item)),
      );
    };

    return (
      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        <div style={{ width: "360px" }}>
          <h3
            style={{
              marginBottom: "1rem",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            Light Theme
          </h3>
          <div
            style={{
              padding: "20px",
              background: "#ffffff",
              borderRadius: "8px",
              border: "1px solid #e5e7eb",
            }}
          >
            <ChoiceList
              widgetHeader={{
                title: "Title left 15px",
              }}
              configuration={{
                theme: "LIGHT",
                backgroundColor: "#FFFFFF",
                addExtraPadding: false,
                isRequired: true,
                selectionType: "CHECKBOX",
              }}
              items={lightItems}
              helperText="Helper text"
              onItemChange={handleLightItemChange}
            />
          </div>
        </div>
        <div style={{ width: "360px" }}>
          <h3
            style={{
              marginBottom: "1rem",
              fontSize: "14px",
              fontWeight: 600,
              color: "white",
            }}
          >
            Dark Theme
          </h3>
          <div
            style={{
              padding: "20px",
              background: "#1f2937",
              borderRadius: "8px",
            }}
          >
            <ChoiceList
              widgetHeader={{
                title: "Title left 15px",
              }}
              configuration={{
                theme: "DARK",
                backgroundColor: "#1f2937",
                addExtraPadding: true,
                isRequired: true,
                selectionType: "CHECKBOX",
              }}
              items={darkItems}
              helperText="Helper text"
              onItemChange={handleDarkItemChange}
            />
          </div>
        </div>
      </div>
    );
  },
  decorators: [],
  parameters: {
    docs: {
      description: {
        story:
          "Comparison of light and dark themes. Dark mode includes 12px extra padding on top and bottom when addExtraPadding is true.",
      },
    },
  },
};

export const InteractiveDark: Story = {
  render: () => {
    const [items, setItems] = React.useState([
      {
        id: "1",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
      {
        id: "2",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
    ]);

    const handleItemChange = (itemId: string, checked: boolean) => {
      const selectedItem = items.find((item) => item.id === itemId);
      console.log("Item changed:", {
        itemId,
        checked,
        item: selectedItem,
        type: "CHECKBOX",
      });
      setItems((prev) =>
        prev.map((item) => (item.id === itemId ? { ...item, checked } : item)),
      );
    };

    const handleCtaClick = () => {
      const selectedItems = items.filter((item) => item.checked);
      console.log("Primary CTA clicked:", {
        selectedItems,
        selectedIds: selectedItems.map((item) => item.id),
      });
    };

    return (
      <div
        style={{
          padding: "20px",
          background: "#1f2937",
          borderRadius: "8px",
        }}
      >
        <ChoiceList
          widgetHeader={{
            title: "Title left 15px",
          }}
          configuration={{
            theme: "DARK",
            backgroundColor: "#1f2937",
            addExtraPadding: true,
            isRequired: true,
            selectionType: "CHECKBOX",
          }}
          items={items}
          helperText="Helper text"
          cta={{
            type: "PRIMARY",
            text: "Submit",
            redirection: {
              action: "API_SUBMIT",
              data: {
                endpoint: "/ratings/submit",
              },
            },
          }}
          onItemChange={handleItemChange}
          onPrimaryCtaClick={handleCtaClick}
        />
      </div>
    );
  },
  decorators: [],
  parameters: {
    docs: {
      description: {
        story: "Interactive example for Checkbox selection in Dark mode.",
      },
    },
  },
};

export const InteractiveRadioDark: Story = {
  render: () => {
    const [items, setItems] = React.useState([
      {
        id: "1",
        label: "Loved the service! The process was smooth and super quick.",
        checked: true,
      },
      {
        id: "2",
        label: "Loved the service! The process was smooth and super quick.",
        checked: false,
      },
      {
        id: "3",
        label: "It was okay, but could be better.",
        checked: false,
      },
    ]);

    const handleItemChange = (itemId: string, checked: boolean) => {
      const selectedItem = items.find((item) => item.id === itemId);
      console.log("Item changed:", {
        itemId,
        checked,
        item: selectedItem,
        type: "RADIO",
      });
      setItems((prev) =>
        prev.map((item) => (item.id === itemId ? { ...item, checked } : item)),
      );
    };

    const handleCtaClick = () => {
      const selectedItems = items.filter((item) => item.checked);
      console.log("Primary CTA clicked:", {
        selectedItems,
        selectedIds: selectedItems.map((item) => item.id),
      });
    };

    return (
      <div
        style={{
          padding: "20px",
          background: "#1f2937",
          borderRadius: "8px",
        }}
      >
        <ChoiceList
          widgetHeader={{
            title: "Rate your experience",
          }}
          configuration={{
            theme: "DARK",
            backgroundColor: "#1f2937",
            addExtraPadding: true,
            isRequired: true,
            selectionType: "RADIO",
          }}
          items={items}
          helperText="Please select one option"
          cta={{
            type: "PRIMARY",
            text: "Submit",
            redirection: {
              action: "API_SUBMIT",
              data: {
                endpoint: "/ratings/submit",
              },
            },
          }}
          onItemChange={handleItemChange}
          onPrimaryCtaClick={handleCtaClick}
        />
      </div>
    );
  },
  decorators: [],
  parameters: {
    docs: {
      description: {
        story: "Interactive example for Radio selection in Dark mode.",
      },
    },
  },
};
