/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import { Modes } from "@/utils/mode";
import Chip from "@cspl/chip";
import IconButton from "@cspl/icon-button";
import {
  containerVariants,
  helperTextVariants,
  fileChipContainerVariants,
  fileChipVariants,
  fileChipRemoveButtonVariants,
  chipContainerVariants,
  fileChipPlaceholderVariants,
  videoDurationOverlayVariants,
  videoDurationTextVariants,
  pdfPreviewContainerVariants,
  pdfIconVariants,
  pdfFileNameVariants,
} from "./styles";
import type { FileUploadProps } from "./types";
import {
  canAddMoreFiles,
  handleFileChange,
  handleFileRemoveClick,
  handleUploadClick,
  truncateFileName,
  formatDuration,
} from "./utils";
import FieldLabel from "@cspl/field-label";

const EMPTY_FILES: File[] = [];

const FilePreview: React.FC<{ file: File }> = ({ file }) => {
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
  const [duration, setDuration] = React.useState<string | null>(null);
  const [hasError, setHasError] = React.useState(false);

  React.useEffect(() => {
    const isImage = file.type.startsWith("image/");
    const isVideo = file.type.startsWith("video/");

    if (isImage || isVideo) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);

      if (isVideo) {
        const video = document.createElement("video");
        video.preload = "metadata";
        video.onloadedmetadata = () => {
          setDuration(formatDuration(video.duration));
        };
        video.src = url;
      }

      return () => URL.revokeObjectURL(url);
    }
    return undefined;
  }, [file]);

  const isImage = file.type.startsWith("image/");
  const isPdf =
    file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  const isVideo = file.type.startsWith("video/");

  if (isPdf) {
    return (
      <div className={cn(pdfPreviewContainerVariants())} aria-label={file.name}>
        <span
          className={cn(
            "icon file-text-outline text-fs-240",
            pdfIconVariants(),
          )}
        />
        <span className={cn(pdfFileNameVariants())}>
          {truncateFileName(file.name)}
        </span>
      </div>
    );
  }

  return (
    <div className={cn(fileChipPlaceholderVariants())}>
      {previewUrl && isImage && !hasError ? (
        <img
          src={previewUrl}
          alt={file.name}
          className="w-full h-full object-cover rounded-80"
          onError={() => setHasError(true)}
        />
      ) : previewUrl && isVideo ? (
        <div className="relative w-full h-full">
          <video
            src={previewUrl}
            className="w-full h-full object-cover rounded-80"
          />
          {duration && (
            <div className={cn(videoDurationOverlayVariants())}>
              <span className={cn(videoDurationTextVariants())}>
                {duration}
              </span>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};

const FileUpload: React.FC<FileUploadProps> = ({
  widgetHeader,
  configuration = {},
  chipDetail = {},
  helperText,
  files = EMPTY_FILES,
  onFilesChange,
  onFileRemove,
}) => {
  const {
    theme = Modes.Light,
    backgroundColor,
    addExtraPadding = false,
    isRequired = false,
  } = configuration;

  const {
    supportedFiles,
    plusIcon: plusIconProp,
    label: labelProp,
    crossIcon: crossIconProp,
    maximum = 8,
  } = chipDetail;

  const label = labelProp;
  const plusIcon = plusIconProp;
  const crossIcon = crossIconProp;

  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const themeLower = theme?.toString().toLowerCase();
  const mode = themeLower === Modes.Dark ? Modes.Dark : Modes.Light;

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileChange(
      e,
      files,
      supportedFiles,
      maximum,
      onFilesChange,
      fileInputRef,
    );
  };

  const onFileRemoveClick = (index: number) => {
    handleFileRemoveClick(index, files, onFilesChange, onFileRemove);
  };

  const onUploadClick = () => {
    handleUploadClick(fileInputRef, files.length, maximum);
  };

  const containerStyle = backgroundColor ? { backgroundColor } : undefined;

  return (
    <div
      className={cn(containerVariants({ theme: mode, addExtraPadding }))}
      style={containerStyle}
      data-testid="file-upload-container"
    >
      {widgetHeader?.title && (
        <FieldLabel
          label={widgetHeader.title}
          isRequired={isRequired}
          theme={mode}
        />
      )}

      <div className={cn(chipContainerVariants())}>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={supportedFiles}
          onChange={onFileChange}
          className="hidden"
          aria-hidden="true"
        />

        <div className={cn(fileChipContainerVariants())}>
          {files.map((file, index) => {
            return (
              <div
                key={`${file.name}-${index}`}
                className={cn(
                  fileChipVariants({ theme: mode }),
                  "flex-col relative",
                  "w-26 h-[4.75rem] !p-0",
                )}
              >
                <FilePreview file={file} />
                <div
                  className={cn(
                    fileChipRemoveButtonVariants({ size: "default" }),
                  )}
                >
                  <IconButton
                    icon={crossIcon || "cross-large-outline"}
                    onClick={() => onFileRemoveClick(index)}
                    ariaLabel={`Remove ${file.name}`}
                    theme="black"
                    style="rounded"
                    size="xs"
                    iconSize="xs"
                    showBorder={false}
                  />
                </div>
              </div>
            );
          })}

          {canAddMoreFiles(files.length, maximum) && (
            <Chip
              id="upload-chip"
              label={label}
              topIcon={plusIcon}
              onChipClick={onUploadClick}
              disabled={false}
              size="medium"
              className="w-26 h-[4.75rem]"
            />
          )}
        </div>

        {helperText && (
          <p className={cn(helperTextVariants({ theme: mode }))}>
            {helperText.slice(0, 100)}
          </p>
        )}
      </div>
    </div>
  );
};

export default FileUpload;
export { FileUpload };
