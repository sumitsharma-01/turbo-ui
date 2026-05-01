import "@testing-library/jest-dom";
import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import FileUploadCard from "./index";
import type { FileUploadCardItem } from "./types";

const items: FileUploadCardItem[] = [
  {
    id: "rc-copy",
    title: { text: "RC Copy" },
    description: {
      text: "Official document issued by the government to register a company",
    },
    badgeText: { text: "Pending" },
    variant: "pending",
  },
  {
    id: "insurance",
    title: { text: "Insurance" },
    description: {
      text: "Insurance copy document",
    },
    badgeText: { text: "Uploaded" },
    variant: "uploaded",
    previewMedia: {
      url: "https://images.example.com/insurance.png",
      alt: "Insurance preview",
      type: "image",
    },
  },
];

describe("FileUploadCard", () => {
  it("renders title, subtitle and item content", () => {
    render(
      <FileUploadCard
        widgetHeader={{
          title: "Upload documents",
          subTitle: "2 documents required",
        }}
        items={items}
      />,
    );

    expect(screen.getByText("Upload documents")).toBeInTheDocument();
    expect(screen.getByText("2 documents required")).toBeInTheDocument();
    expect(screen.getByText("RC Copy")).toBeInTheDocument();
    expect(screen.getByText("Insurance")).toBeInTheDocument();
    expect(screen.getByText("Pending")).toBeInTheDocument();
    expect(screen.getByText("Uploaded")).toBeInTheDocument();
  });

  it("uses figma-matching border and upload tile typography", () => {
    render(<FileUploadCard items={[items[0]]} />);

    const root = screen.getByTestId("file-upload-card");
    expect(
      root.querySelector(".border-hairline.border-slate-200"),
    ).toBeInTheDocument();

    const uploadAction = screen.getByTestId("upload-action-0");
    const uploadIcon = uploadAction.querySelector("i");

    expect(uploadIcon).toHaveClass("icon-xl");
    expect(screen.getByText("Upload")).toHaveClass("text-fs-90", "leading-140");
  });

  it("applies background and border colors from configuration", () => {
    render(
      <FileUploadCard
        items={[items[0]]}
        configuration={{
          backgroundColor: "rgb(245, 248, 255)",
          borderColor: "rgb(200, 200, 200)",
        }}
      />,
    );

    const root = screen.getByTestId("file-upload-card");
    expect(root).toHaveStyle({ backgroundColor: "rgb(245, 248, 255)" });

    const surface = Array.from(root.querySelectorAll("div")).find(
      (el) => (el as HTMLDivElement).style.borderColor !== "",
    );
    expect(surface).toBeDefined();
    expect(surface).toHaveStyle({ borderColor: "rgb(200, 200, 200)" });
  });

  it("uses widgetHeader cta text over configuration ctaText", () => {
    render(
      <FileUploadCard
        items={[items[0]]}
        widgetHeader={{
          cta: {
            text: "Header CTA",
          },
        }}
        configuration={{ ctaText: "Config CTA" }}
      />,
    );

    expect(screen.getByText("Header CTA")).toBeInTheDocument();
    expect(screen.queryByText("Config CTA")).not.toBeInTheDocument();
  });

  it("falls back to configuration ctaText", () => {
    render(
      <FileUploadCard
        items={[items[0]]}
        configuration={{ ctaText: "Continue" }}
      />,
    );

    expect(screen.getByText("Continue")).toBeInTheDocument();
  });

  it("falls back to default view-all text when header and configuration cta text are empty", () => {
    render(
      <FileUploadCard
        items={[items[0]]}
        widgetHeader={{
          cta: { text: "" },
        }}
        configuration={{ ctaText: "" }}
      />,
    );

    expect(screen.getByText("View all")).toBeInTheDocument();
  });

  it("calls onUploadClick with item and index", () => {
    const onUploadClick = jest.fn();

    render(<FileUploadCard items={items} onUploadClick={onUploadClick} />);

    fireEvent.click(screen.getByTestId("upload-action-1"));

    expect(onUploadClick).toHaveBeenCalledTimes(1);
    expect(onUploadClick.mock.calls[0][1].id).toBe("insurance");
    expect(onUploadClick.mock.calls[0][2]).toBe(1);
  });

  it("does not call onUploadClick when item is disabled", () => {
    const onUploadClick = jest.fn();

    render(
      <FileUploadCard
        items={[
          {
            ...items[0],
            disabled: true,
          },
        ]}
        onUploadClick={onUploadClick}
      />,
    );

    fireEvent.click(screen.getByTestId("upload-action-0"));

    expect(onUploadClick).not.toHaveBeenCalled();
  });

  it("does not call onUploadClick when variant is uploading", () => {
    const onUploadClick = jest.fn();

    render(
      <FileUploadCard
        items={[
          {
            ...items[0],
            variant: "uploading",
            badgeText: { text: "Uploading" },
          },
        ]}
        onUploadClick={onUploadClick}
      />,
    );

    fireEvent.click(screen.getByTestId("upload-action-0"));

    expect(onUploadClick).not.toHaveBeenCalled();
  });

  it("calls onViewAllClick when footer cta is clicked", () => {
    const onViewAllClick = jest.fn();

    render(<FileUploadCard items={items} onViewAllClick={onViewAllClick} />);

    fireEvent.click(screen.getByTestId("file-upload-card-view-all"));

    expect(onViewAllClick).toHaveBeenCalledTimes(1);
  });

  it("renders uploaded preview media and preview action", () => {
    render(<FileUploadCard items={items} />);

    expect(screen.getByTestId("upload-preview-1")).toBeInTheDocument();
    expect(screen.getByTestId("upload-preview-action-1")).toBeInTheDocument();
  });

  it("falls back preview image alt to item title when preview alt is missing", () => {
    render(
      <FileUploadCard
        items={[
          {
            id: "preview-no-alt",
            title: { text: "Preview Title" },
            description: { text: "Desc" },
            variant: "uploaded",
            previewMedia: {
              url: "https://example.com/no-alt.png",
              type: "image",
            },
          },
        ]}
      />,
    );

    expect(screen.getByTestId("upload-preview-0")).toHaveAttribute(
      "alt",
      "Preview Title",
    );
  });

  it("renders uploading overlay and spinner", () => {
    render(
      <FileUploadCard
        items={[
          {
            ...items[0],
            variant: "uploading",
            badgeText: { text: "Uploading" },
            previewMedia: {
              url: "https://images.example.com/uploading.png",
              alt: "Uploading preview",
              type: "image",
            },
          },
        ]}
      />,
    );

    expect(screen.getByTestId("upload-overlay-0")).toBeInTheDocument();
    expect(screen.getByTestId("upload-spinner-0")).toBeInTheDocument();
  });

  it("does not render hidden file input", () => {
    render(<FileUploadCard items={[items[0]]} />);

    expect(screen.queryByTestId("upload-input-0")).not.toBeInTheDocument();
  });

  it("uses IconConfig for upload and preview action icons", () => {
    render(
      <FileUploadCard
        items={[
          {
            id: "icon-item",
            title: { text: "Doc", color: "#111", italics: true },
            description: { text: "Desc" },
            variant: "pending",
            uploadIcon: { name: "trash-outline" },
            uploadLabel: { text: "Pick", color: "#222" },
          },
          {
            id: "uploaded-icon",
            title: { text: "Done" },
            description: { text: "D" },
            variant: "uploaded",
            previewMedia: {
              url: "https://example.com/p.png",
              alt: "p",
              type: "image",
              lazy: true,
            },
            previewActionIcon: { name: "eye-outline" },
          },
          {
            id: "fallback-icon",
            title: { text: "F" },
            description: { text: "D" },
            variant: "pending",
            uploadIcon: {},
          },
        ]}
      />,
    );

    expect(screen.getByTestId("upload-action-0")).toBeInTheDocument();
    expect(screen.getByTestId("upload-preview-action-1")).toBeInTheDocument();
    expect(screen.getByTestId("upload-preview-1")).toHaveAttribute(
      "loading",
      "lazy",
    );
    expect(screen.getByTestId("upload-action-2")).toBeInTheDocument();
  });

  it("uses string icon names and pending variant fallback when variant is missing", () => {
    render(
      <FileUploadCard
        items={[
          {
            id: "pending-default",
            title: { text: "Pending default" },
            description: { text: "Desc" },
            uploadIcon: "trash-outline",
          },
          {
            id: "uploaded-string-icon",
            title: { text: "Uploaded item" },
            description: { text: "Desc" },
            variant: "uploaded",
            previewMedia: {
              url: "https://example.com/string-icon-preview.png",
              alt: "String icon preview",
              type: "image",
            },
            previewActionIcon: "edit-outline",
          },
        ]}
      />,
    );

    expect(screen.getByTestId("upload-action-0")).toHaveClass(
      "border-brand-blue-300",
    );
    expect(screen.getAllByText("Pending").length).toBeGreaterThan(0);
    expect(screen.getByTestId("upload-preview-action-1")).toBeInTheDocument();
  });
});
