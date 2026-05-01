import React from "react";
import Badge from "@cspl/badge";
import LineTitle from "@cspl/line-title";
import Text from "@cspl/text";
import { getIconClass } from "@cspl/theme";
import type { IconName } from "@cspl/theme";
import { cn } from "@/utils/cn";
import type { IconConfig, TextConfig } from "@/utils/content-types";
import { lineTitleWrapperClass } from "@/utils/widget-common-styles";
import {
  fileUploadCardContainerClass,
  fileUploadCardCtaClass,
  fileUploadCardDescriptionClass,
  fileUploadCardDividerClass,
  fileUploadCardItemTitleClass,
  fileUploadCardItemTitleWrapClass,
  fileUploadCardPreviewActionClass,
  fileUploadCardPreviewActionIconClass,
  fileUploadCardPreviewMediaClass,
  fileUploadCardRowClass,
  fileUploadCardRowTextWrapClass,
  fileUploadCardSurfaceClass,
  fileUploadCardUploadButtonClass,
  fileUploadCardUploadContentClass,
  fileUploadCardUploadIconClass,
  fileUploadCardUploadLabelClass,
  fileUploadCardUploadingOverlayClass,
  fileUploadCardUploadingSpinnerClass,
  fileUploadCardUploadingSpinnerWrapClass,
} from "./styles";
import type {
  FileUploadCardIcon,
  FileUploadCardItem,
  FileUploadCardProps,
  FileUploadCardText,
  FileUploadCardVariant,
} from "./types";

const getTextValue = (value?: FileUploadCardText): string => {
  if (!value) return "";
  return typeof value === "string" ? value : value.text;
};

const getTextStyle = (
  value?: FileUploadCardText,
): React.CSSProperties | undefined => {
  if (!value || typeof value === "string") return undefined;

  const config = value as TextConfig;
  return {
    color: config.color,
    fontStyle: config.italics ? "italic" : undefined,
  };
};

const BADGE_VARIANT_BY_ITEM_VARIANT: Record<
  FileUploadCardVariant,
  "neutral" | "success" | "error"
> = {
  pending: "neutral",
  uploading: "neutral",
  uploaded: "success",
  rejected: "error",
};

const getIconName = (
  value: FileUploadCardIcon | undefined,
  fallback: IconName,
): IconName => {
  if (!value) return fallback;
  if (typeof value === "string") return value;

  const iconConfig = value as IconConfig;
  return (iconConfig.name as IconName) ?? fallback;
};

const InlineSpinner: React.FC = () => (
  <svg
    className="h-240 w-240 animate-spin"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    width="24"
    height="24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="3"
    />
    <path
      className="opacity-90"
      fill="currentColor"
      d="m4 12a8 8 0 0 1 8-8V0C5.37 0 0 5.37 0 12h4z"
    />
  </svg>
);

const FileUploadCard: React.FC<FileUploadCardProps> = ({
  widgetHeader,
  configuration,
  items,
  className,
  onUploadClick,
  onViewAllClick,
}) => {
  const {
    backgroundColor,
    borderColor,
    addExtraPadding = false,
    ctaText = "View all",
  } = configuration ?? {};

  const rootStyle = backgroundColor ? { backgroundColor } : undefined;
  const surfaceStyle = borderColor ? { borderColor } : undefined;
  const viewAllText =
    getTextValue(widgetHeader?.cta?.text) ||
    getTextValue(ctaText) ||
    "View all";
  const hasLineTitleContent = Boolean(
    widgetHeader?.title ||
      widgetHeader?.subTitle ||
      widgetHeader?.description ||
      widgetHeader?.tag,
  );

  const handleUploadTrigger = (
    event: React.MouseEvent<HTMLButtonElement>,
    item: FileUploadCardItem,
    index: number,
  ) => {
    onUploadClick?.(event, item, index);
  };

  return (
    <section
      className={cn(
        fileUploadCardContainerClass({ extraPadding: addExtraPadding }),
        className,
      )}
      style={rootStyle}
      data-testid="file-upload-card"
    >
      {hasLineTitleContent ? (
        <div className={lineTitleWrapperClass({ spacing: "normal" })}>
          <LineTitle widgetHeader={{ ...widgetHeader }} />
        </div>
      ) : null}

      <div className={fileUploadCardSurfaceClass()} style={surfaceStyle}>
        {items.map((item: FileUploadCardItem, index: number) => {
          const itemVariant = item.variant ?? "pending";
          const badgeText = getTextValue(item.badgeText ?? "Pending");
          const uploadLabel = getTextValue(item.uploadLabel ?? "Upload");
          const previewUrl = item.previewMedia?.url;
          const showPreview = Boolean(previewUrl);
          const isUploading = itemVariant === "uploading";
          const iconName = getIconName(
            item.uploadIcon,
            "arrow-out-of-box-upload-share-outline",
          );
          const previewActionIcon = getIconName(
            item.previewActionIcon,
            "edit-outline",
          );

          return (
            <div key={item.id} className={fileUploadCardRowClass()}>
              <div className={fileUploadCardRowTextWrapClass()}>
                <div className={fileUploadCardItemTitleWrapClass()}>
                  <Text
                    as="p"
                    text={getTextValue(item.title)}
                    className={fileUploadCardItemTitleClass()}
                    style={getTextStyle(item.title)}
                  />
                  <Badge
                    text={badgeText}
                    size="2xs"
                    variant={BADGE_VARIANT_BY_ITEM_VARIANT[itemVariant]}
                    appearance="subtle"
                    borderRadius="curve"
                  />
                </div>

                <Text
                  as="p"
                  text={getTextValue(item.description)}
                  className={fileUploadCardDescriptionClass()}
                  style={getTextStyle(item.description)}
                />
              </div>

              <button
                type="button"
                className={fileUploadCardUploadButtonClass({
                  variant: itemVariant,
                })}
                disabled={item.disabled || isUploading}
                onClick={(event) => handleUploadTrigger(event, item, index)}
                aria-label={`${uploadLabel} ${getTextValue(item.title)}`}
                data-testid={`upload-action-${index}`}
              >
                {showPreview ? (
                  <img
                    src={previewUrl}
                    alt={item.previewMedia?.alt ?? getTextValue(item.title)}
                    className={fileUploadCardPreviewMediaClass()}
                    loading={item.previewMedia?.lazy ? "lazy" : "eager"}
                    data-testid={`upload-preview-${index}`}
                  />
                ) : null}

                <span className={fileUploadCardUploadContentClass()}>
                  {!showPreview ? (
                    <>
                      <i
                        className={cn(
                          "icon",
                          getIconClass(iconName, "xl"),
                          fileUploadCardUploadIconClass(),
                        )}
                        aria-hidden
                      />
                      <Text
                        as="span"
                        text={uploadLabel}
                        className={fileUploadCardUploadLabelClass()}
                        style={getTextStyle(item.uploadLabel)}
                      />
                    </>
                  ) : null}
                </span>

                {isUploading ? (
                  <>
                    <span
                      className={fileUploadCardUploadingOverlayClass()}
                      aria-hidden
                      data-testid={`upload-overlay-${index}`}
                    />
                    <span className={fileUploadCardUploadingSpinnerWrapClass()}>
                      <span
                        className={fileUploadCardUploadingSpinnerClass()}
                        data-testid={`upload-spinner-${index}`}
                      >
                        <InlineSpinner />
                      </span>
                    </span>
                  </>
                ) : null}

                {itemVariant === "uploaded" && showPreview ? (
                  <span
                    className={fileUploadCardPreviewActionClass()}
                    data-testid={`upload-preview-action-${index}`}
                  >
                    <i
                      className={cn(
                        "icon",
                        getIconClass(previewActionIcon, "sm"),
                        fileUploadCardPreviewActionIconClass(),
                      )}
                      aria-hidden
                    />
                  </span>
                ) : null}
              </button>
            </div>
          );
        })}

        <div className={fileUploadCardDividerClass()} aria-hidden />

        <button
          type="button"
          className={fileUploadCardCtaClass()}
          onClick={onViewAllClick}
          data-testid="file-upload-card-view-all"
        >
          <Text as="span" text={viewAllText} />
        </button>
      </div>
    </section>
  );
};

export default FileUploadCard;

export { FileUploadCard };

export type {
  FileUploadCardConfiguration,
  FileUploadCardItem,
  FileUploadCardProps,
  FileUploadCardText,
  FileUploadCardVariant,
} from "./types";
