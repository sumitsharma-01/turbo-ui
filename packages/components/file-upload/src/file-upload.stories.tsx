import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import { Modes } from "../../../../utils/mode";
import FileUpload from "./index";

const meta: Meta<typeof FileUpload> = {
  title: "Components/FileUpload",
  component: FileUpload,
  parameters: {
    layout: "centered",
    controls: { expanded: true },
  },
  decorators: [
    (Story) => (
      <div className="w-full">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    widgetHeader: { control: "object" },
    configuration: { control: "object" },
    chipDetail: { control: "object" },
    helperText: { control: "text" },
  },
  args: {
    widgetHeader: {
      title: "Upload Files",
    },
    configuration: {
      theme: Modes.Light,
      backgroundColor: "#FFFFFF",
      addExtraPadding: false,
      isRequired: true,
    },
    chipDetail: {
      supportedFiles: ".pdf,.jpg,.jpeg,.png",
      plusIcon: "circle-plus-filled",
      label: "Chip label",
      crossIcon: "cross-large-outline",
      maximum: 8,
    },
    helperText: "Helper text",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    widgetHeader: {
      title: "Title Left 15px",
    },
    configuration: {
      theme: Modes.Light,
      isRequired: true,
    },
    chipDetail: {
      plusIcon: "plus-large-filled",
      label: "Chip label",
      maximum: 5,
      supportedFiles: ".pdf",
    },
    helperText: "Helper text",
  },
};

export const WithFiles: Story = {
  render: (args) => {
    const [files, setFiles] = React.useState<File[]>([]);

    React.useEffect(() => {
      const createImageFile = (name: string, type: string) => {
        const canvas = document.createElement("canvas");
        canvas.width = 200;
        canvas.height = 200;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#ffe8f7";
          ctx.fillRect(0, 0, 200, 200);
          ctx.fillStyle = "#fd49c0";
          ctx.font = "16px Arial";
          ctx.fillText("Image", 70, 100);
        }
        return new Promise<File>((resolve) => {
          canvas.toBlob((blob) => {
            if (blob) {
              resolve(new File([blob], name, { type }));
            } else {
              resolve(new File(["content"], name, { type }));
            }
          }, type);
        });
      };

      Promise.all([createImageFile("image1.jpg", "image/jpeg")]).then(
        (mockFiles) => {
          setFiles(mockFiles);
        },
      );
    }, []);

    return (
      <FileUpload
        {...args}
        files={files}
        onFilesChange={setFiles}
        onFileRemove={(file, index) => {
          console.log("File removed:", file.name, index);
        }}
      />
    );
  },
  args: {
    widgetHeader: {
      title: "Upload Documents",
    },
    configuration: {
      theme: Modes.Light,
      isRequired: true,
    },
    chipDetail: {
      label: "chip label",
      maximum: 8,
      plusIcon: "plus-large-filled",
    },
    helperText: "You can upload up to 8 files",
  },
};

export const Dark: Story = {
  args: {
    widgetHeader: {
      title: "Upload Files",
    },
    configuration: {
      theme: Modes.Dark,
      backgroundColor: "#1f2937",
      isRequired: false,
    },
    chipDetail: {
      label: "Add files",
      maximum: 8,
    },
    helperText: "Helper text for dark theme",
  },
};

export const RequiredField: Story = {
  args: {
    widgetHeader: {
      title: "Required Upload",
    },
    configuration: {
      theme: Modes.Light,
      isRequired: true,
    },
    chipDetail: {
      supportedFiles: ".pdf",
      plusIcon: "plus-large-filled",
      label: "Chip label",
      maximum: 3,
    },
    helperText: "This field is required",
  },
};

export const ThemeComparison: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
      <div style={{ width: "300px" }}>
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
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
          <FileUpload
            widgetHeader={{ title: "Upload Files" }}
            configuration={{
              theme: Modes.Light,
              isRequired: true,
            }}
            chipDetail={{
              label: "Add files",
              maximum: 5,
            }}
            helperText="Helper text"
          />
        </div>
      </div>
      <div style={{ width: "300px" }}>
        <h3 style={{ marginBottom: "1rem", fontSize: "14px", fontWeight: 600 }}>
          Dark Theme
        </h3>
        <div
          style={{
            padding: "20px",
            background: "#1f2937",
            borderRadius: "8px",
          }}
        >
          <FileUpload
            widgetHeader={{ title: "Upload Files" }}
            configuration={{
              theme: Modes.Dark,
              isRequired: true,
            }}
            chipDetail={{
              label: "Add files",
              maximum: 5,
            }}
            helperText="Helper text"
          />
        </div>
      </div>
    </div>
  ),
  decorators: [],
  parameters: {
    docs: {
      description: {
        story:
          "Comparison of light and dark themes showing identical content with different styling.",
      },
    },
  },
};

export const WithExtraPadding: Story = {
  args: {
    widgetHeader: {
      title: "Upload Files",
    },
    configuration: {
      theme: Modes.Light,
      addExtraPadding: true,
      isRequired: false,
    },
    chipDetail: {
      label: "Add files",
      maximum: 8,
    },
    helperText: "Component with extra padding",
  },
};

export const CustomFileTypes: Story = {
  args: {
    widgetHeader: {
      title: "Upload Images Only",
    },
    configuration: {
      theme: Modes.Light,
      isRequired: true,
    },
    chipDetail: {
      supportedFiles: ".jpg,.jpeg,.png,.gif,.webp",
      label: "Add images",
      maximum: 10,
    },
    helperText: "Only image files are supported (JPG, PNG, GIF, WEBP)",
  },
};
