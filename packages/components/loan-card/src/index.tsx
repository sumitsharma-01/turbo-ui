import RegPlate from "@cspl/reg-plate";
import { getIconClass } from "@/packages/theme/src";
import { cn } from "@/utils/cn";
import React from "react";
import {
  arrowButtonClass,
  containerClass,
  descriptionClass,
  detailLabelClass,
  detailRowClass,
  detailValueClass,
  detailsClass,
  headerClass,
  imageClass,
  separatorClass,
  titleBadgeContainerClass,
  titleClass,
} from "./styles";
import type { LoanCardProps, LoanDetailItem } from "./types";

const DetailRow: React.FC<{ item: LoanDetailItem }> = ({ item }) => (
  <div className={detailRowClass()}>
    <span className={detailLabelClass()}>{item.label}</span>
    <span className={detailValueClass()}>{item.value}</span>
  </div>
);

const LoanCard: React.FC<LoanCardProps> = ({
  image,
  title,
  registrationNumber,
  description,
  details,
  onClick,
  rightIcon,
  className,
  iconButtonClassName,
}) => {
  const hasDetails = details?.length > 0;

  return (
    <div
      className={cn(containerClass(), className)}
      data-testid="loan-card"
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={onClick ? `${title} loan card` : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      <div className={headerClass()}>
        {(image?.url || image?.fallbackUrl) && (
          <img
            src={image.url || image.fallbackUrl}
            alt={image.alt ?? ""}
            className={imageClass()}
            onError={(e) => {
              if (
                image?.fallbackUrl &&
                e.currentTarget.src !== image.fallbackUrl
              ) {
                e.currentTarget.src = image.fallbackUrl;
              }
            }}
          />
        )}

        <div className={titleBadgeContainerClass()}>
          <h5 className={titleClass()}>{title}</h5>
          {registrationNumber && <RegPlate text={String(registrationNumber)} />}
          {!registrationNumber && description && (
            <span className={descriptionClass()}>{description}</span>
          )}
        </div>

        {rightIcon && (
          <button
            type="button"
            className={cn(arrowButtonClass(), iconButtonClassName)}
            tabIndex={-1}
            aria-hidden
            data-testid="loan-card-arrow"
            onClick={(e) => {
              e.stopPropagation();
              onClick?.();
            }}
          >
            <i
              className={cn(
                getIconClass(rightIcon),
                "text-fs-150 text-slate-900",
              )}
              aria-hidden
            />
          </button>
        )}
      </div>

      {hasDetails && (
        <>
          <div className={separatorClass()} />
          <div className={detailsClass()}>
            {details.map((item, index) => (
              <DetailRow key={`detail-${index}`} item={item} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default LoanCard;
export type { LoanCardImage, LoanCardProps, LoanDetailItem } from "./types";
