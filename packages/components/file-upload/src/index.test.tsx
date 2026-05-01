import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { Modes } from "@/utils/mode";
import FileUpload from "./index";

if (typeof window !== "undefined") {
  window.URL.createObjectURL = jest.fn(() => "mock-url");
  window.URL.revokeObjectURL = jest.fn();
}

describe("FileUpload", () => {
  const defaultProps = {
    widgetHeader: { title: "Upload Files" },
    configuration: {
      theme: Modes.Light,
      isRequired: true,
    },
    chipDetail: {
      label: "Add files",
      maximum: 5,
    },
    helperText: "Helper text",
  };

  it("renders with title and helper text", () => {
    render(<FileUpload {...defaultProps} />);
    expect(screen.getByText("Upload Files")).toBeInTheDocument();
    expect(screen.getByTestId("field-label-required")).toBeInTheDocument();
    expect(screen.getByText("Helper text")).toBeInTheDocument();
    expect(screen.getByText("Add files")).toBeInTheDocument();
  });

  it("renders without asterisk when not required", () => {
    render(
      <FileUpload
        {...defaultProps}
        configuration={{ ...defaultProps.configuration, isRequired: false }}
      />,
    );
    expect(screen.getByText("Upload Files")).toBeInTheDocument();
    expect(
      screen.queryByTestId("field-label-required"),
    ).not.toBeInTheDocument();
  });

  it("shows selected files", () => {
    const files = [
      new File(["content"], "file1.pdf", { type: "application/pdf" }),
      new File(["content"], "image1.jpg", { type: "image/jpeg" }),
    ];
    render(<FileUpload {...defaultProps} files={files} />);

    expect(screen.getByLabelText("file1.pdf")).toBeInTheDocument();
    expect(screen.getByAltText("image1.jpg")).toBeInTheDocument();
  });

  it("calls onFilesChange when a file is selected", () => {
    const onFilesChange = jest.fn();
    const { container } = render(
      <FileUpload {...defaultProps} onFilesChange={onFilesChange} />,
    );

    const input = container.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;
    const file = new File(["content"], "test.pdf", { type: "application/pdf" });

    fireEvent.change(input, { target: { files: [file] } });

    expect(onFilesChange).toHaveBeenCalledWith([file]);
  });

  it("calls onFilesChange when a file is removed", () => {
    const onFilesChange = jest.fn();
    const files = [
      new File(["content"], "file1.pdf", { type: "application/pdf" }),
    ];
    render(
      <FileUpload
        {...defaultProps}
        files={files}
        onFilesChange={onFilesChange}
      />,
    );

    const removeButton = screen.getByLabelText("Remove file1.pdf");
    fireEvent.click(removeButton);

    expect(onFilesChange).toHaveBeenCalledWith([]);
  });

  it("hides upload chip when maximum files reached", () => {
    const files = Array.from(
      { length: 5 },
      (_, i) =>
        new File(["content"], `file${i}.pdf`, { type: "application/pdf" }),
    );
    render(<FileUpload {...defaultProps} files={files} />);

    expect(screen.queryByText("Add files")).not.toBeInTheDocument();
  });

  it("handles non-image non-pdf files", () => {
    const files = [
      new File(["content"], "document.txt", { type: "text/plain" }),
    ];
    render(<FileUpload {...defaultProps} files={files} />);

    expect(screen.getByLabelText("Remove document.txt")).toBeInTheDocument();
  });

  it("handles image load error", async () => {
    const files = [new File(["content"], "image.jpg", { type: "image/jpeg" })];
    const { container } = render(
      <FileUpload {...defaultProps} files={files} />,
    );

    const img = container.querySelector("img");
    expect(img).toBeInTheDocument();

    fireEvent.error(img!);

    await waitFor(() => {
      const imgAfterError = container.querySelector("img");
      expect(imgAfterError).not.toBeInTheDocument();
    });
  });

  it("handles video files", async () => {
    const videoFile = new File(["content"], "video.mp4", { type: "video/mp4" });
    const { container } = render(
      <FileUpload {...defaultProps} files={[videoFile]} />,
    );

    await waitFor(() => {
      const video = container.querySelector("video");
      expect(video).toBeInTheDocument();
    });
  });

  it("renders with dark theme", () => {
    render(
      <FileUpload
        {...defaultProps}
        configuration={{ ...defaultProps.configuration, theme: Modes.Dark }}
      />,
    );
    expect(screen.getByTestId("file-upload-container")).toBeInTheDocument();
  });

  it("renders with custom backgroundColor", () => {
    const { container } = render(
      <FileUpload
        {...defaultProps}
        configuration={{
          ...defaultProps.configuration,
          backgroundColor: "#ff0000",
        }}
      />,
    );
    const fileUploadContainer = container.querySelector(
      '[data-testid="file-upload-container"]',
    );
    expect(fileUploadContainer).toHaveStyle({ backgroundColor: "#ff0000" });
  });

  it("renders with addExtraPadding", () => {
    const { container } = render(
      <FileUpload
        {...defaultProps}
        configuration={{
          ...defaultProps.configuration,
          addExtraPadding: true,
        }}
      />,
    );
    expect(
      container.querySelector('[data-testid="file-upload-container"]'),
    ).toBeInTheDocument();
  });

  it("calls onFileRemove when a file is removed", () => {
    const onFileRemove = jest.fn();
    const files = [
      new File(["content"], "file1.pdf", { type: "application/pdf" }),
    ];
    render(
      <FileUpload
        {...defaultProps}
        files={files}
        onFileRemove={onFileRemove}
      />,
    );

    const removeButton = screen.getByLabelText("Remove file1.pdf");
    fireEvent.click(removeButton);

    expect(onFileRemove).toHaveBeenCalledWith(files[0], 0);
  });

  it("renders with custom plusIcon", () => {
    render(
      <FileUpload
        {...defaultProps}
        chipDetail={{ ...defaultProps.chipDetail, plusIcon: "custom-plus" }}
      />,
    );
    expect(screen.getByText("Add files")).toBeInTheDocument();
  });

  it("renders with custom crossIcon", () => {
    const files = [
      new File(["content"], "file1.pdf", { type: "application/pdf" }),
    ];
    render(
      <FileUpload
        {...defaultProps}
        files={files}
        chipDetail={{ ...defaultProps.chipDetail, crossIcon: "custom-cross" }}
      />,
    );
    expect(screen.getByLabelText("Remove file1.pdf")).toBeInTheDocument();
  });

  it("renders without widgetHeader", () => {
    render(<FileUpload {...defaultProps} widgetHeader={undefined} />);
    expect(
      screen.queryByTestId("field-label-container"),
    ).not.toBeInTheDocument();
  });

  it("renders without helperText", () => {
    render(<FileUpload {...defaultProps} helperText={undefined} />);
    expect(screen.queryByText("Helper text")).not.toBeInTheDocument();
  });

  it("handles file selection with maximum limit", () => {
    const onFilesChange = jest.fn();
    const files = Array.from(
      { length: 4 },
      (_, i) =>
        new File(["content"], `file${i}.pdf`, { type: "application/pdf" }),
    );
    const { container } = render(
      <FileUpload
        {...defaultProps}
        files={files}
        onFilesChange={onFilesChange}
        chipDetail={{ ...defaultProps.chipDetail, maximum: 5 }}
      />,
    );

    const input = container.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;
    const newFiles = [
      new File(["content"], "new1.pdf", { type: "application/pdf" }),
      new File(["content"], "new2.pdf", { type: "application/pdf" }),
    ];

    fireEvent.change(input, { target: { files: newFiles } });

    expect(onFilesChange).toHaveBeenCalled();
    const callArgs = onFilesChange.mock.calls[0][0];
    expect(callArgs.length).toBeLessThanOrEqual(5);
  });

  it("handles empty files array", () => {
    render(<FileUpload {...defaultProps} files={[]} />);
    expect(screen.getByText("Add files")).toBeInTheDocument();
  });
});
