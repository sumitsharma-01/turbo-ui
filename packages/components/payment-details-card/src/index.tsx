import React from "react";
// import { cn } from "@/utils/cn";
import type { PaymentDetailsCardProps } from "./types";
import {
  containerClass,
  headingClass,
  itemClass,
  sectionClass,
  labelClass,
  separatorClass,
  highlightRowClass,
} from "./styles";
// import Button from "@cspl/button";
import Badge from "@cspl/badge";
import LineTitle from "../../line-title/src";

const PaymentDetailsCard: React.FC<PaymentDetailsCardProps> = ({
  breakupSection = [],
  heading,
  breakupTotal,
  borderColor,
  widgetHeader,
  strip,
  showShadow = true,
}) => {
  return (
    <>
      {widgetHeader && Object.keys(widgetHeader)?.length && (
        <div className="mb-160">
          <LineTitle widgetHeader={widgetHeader} />
        </div>
      )}
      <div
        className={containerClass({ showShadow })}
        style={{ borderColor: borderColor || "var(--color-slate-200)" }}
      >
        <div className="p-120">
          {heading && <h5 className={headingClass()}>{heading}</h5>}

          {breakupSection?.length > 0 &&
            breakupSection?.map((section, sectionIdx) => {
              /* istanbul ignore next  */
              const { list = [] } = section || {};
              if (!list?.length) return null;

              // Show separator only if there's more content below
              const isLastSection = sectionIdx === breakupSection.length - 1;
              const hasMoreContent = !isLastSection || !!breakupTotal?.label;

              return (
                <div key={sectionIdx} className={sectionClass()}>
                  {list?.map((item, itemIdx) => (
                    <div key={itemIdx} className={itemClass()}>
                      {item?.label && <p>{item.label}</p>}
                      {item?.badge ? (
                        <Badge {...item.badge} />
                      ) : (
                        <>
                          {item?.value && (
                            <p className={"text-slate-900"}>{item.value}</p>
                          )}
                        </>
                      )}
                    </div>
                  ))}
                  {hasMoreContent && <div className={separatorClass()} />}
                </div>
              );
            })}

          {breakupTotal?.label && (
            <div className={itemClass()}>
              <div className={labelClass()}>
                <p>{breakupTotal?.label}</p>
                {breakupTotal?.badge && breakupTotal?.value && (
                  <Badge {...breakupTotal.badge} />
                )}
              </div>

              <>
                {breakupTotal?.badge && !breakupTotal?.value ? (
                  <Badge {...breakupTotal.badge} />
                ) : (
                  <>
                    {breakupTotal?.value && (
                      <p className={"text-slate-900"}>{breakupTotal.value}</p>
                    )}
                  </>
                )}
              </>
            </div>
          )}
        </div>
        {strip?.text && (
          <div
            className={highlightRowClass()}
            data-testid="highlight-row"
            style={{
              backgroundColor:
                strip?.background || "var(--color-brand-blue-25)",
            }}
          >
            <div className="relative z-10 flex items-center gap-40 w-full">
              {strip?.icon && (
                <span
                  className={`${strip?.icon} icon-${strip?.icon} text-fs-100 ${strip?.color || "text-brand-blue-300"}`}
                  aria-hidden
                />
              )}
              <span
                className={`${strip?.color || "text-brand-blue-300"} font-medium text-fs-110 leading-snug line-clamp-1 flex-1`}
              >
                {strip?.text}
              </span>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default PaymentDetailsCard;
