import React from "react";
import LinkButton from "@cspl/link-button";
import {
  fetchedInfoCardVariants,
  itemVariants,
  headerRowVariants,
} from "./styles";
import type { FetchedInfoCardProps, TitleConfig } from "./types";

const FetchedInfoCard: React.FC<FetchedInfoCardProps> = ({
  title,
  items,
  linkButton,
  showHeader = true,
  className,
}) => {
  const renderTitle = () => {
    if (!title) return null;

    // Handle backward compatibility - if title is a string, render as before
    if (typeof title === "string") {
      return (
        <p className="font-semibold text-fs-150 leading-200 text-black w-full truncate">
          {title}
        </p>
      );
    }

    // Handle new TitleConfig structure
    const titleConfig = title as TitleConfig;
    const hasDescription = titleConfig.description;
    const hasLabel = titleConfig.label;

    if (!hasDescription && !hasLabel) return null;

    return (
      <div
        className={`flex flex-col items-start flex-1 py-60 ${titleConfig.className || ""}`}
      >
        {hasDescription && (
          <p
            className={`font-medium text-fs-110 leading-170 text-gray-600 w-full truncate ${titleConfig.descriptionClassName || ""}`}
          >
            {titleConfig.description}
          </p>
        )}
        {hasLabel && (
          <p
            className={`w-full truncate ${titleConfig.labelClassName || "font-semibold text-fs-150 leading-200 text-black"}`}
          >
            {titleConfig.label}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className={fetchedInfoCardVariants({ className })}>
      {showHeader && (
        <div className={headerRowVariants()}>
          {renderTitle()}
          {linkButton && (
            <div className="shrink-0">
              <LinkButton {...linkButton} />
            </div>
          )}
        </div>
      )}
      {items.map((item, index) => {
        const labelClassName =
          index < 2
            ? "font-medium text-fs-130 leading-180 text-black w-full block truncate"
            : "font-medium text-fs-130 leading-180 text-black w-full overflow-hidden line-clamp-2";

        return (
          <div key={index} className={itemVariants()}>
            <div className="flex flex-col gap-20 items-start flex-1 min-w-0">
              <p className="font-medium text-fs-110 leading-170 text-gray-600 w-full truncate">
                {item.description}
              </p>
              <p className={labelClassName}>{item.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FetchedInfoCard;
