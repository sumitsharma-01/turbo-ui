import React, { useState, useEffect } from "react";
import { cn } from "@/utils/cn";
import { Modes } from "@/utils/mode";
import { widgetContainerClass } from "@/utils/widget-common-styles";
import Button from "@cspl/button";
import LineTitle from "@cspl/line-title";
import type {
  LoanCalculatorProps,
  LoanCalculatorValues,
  LoanCalculatorFormData,
} from "./types";
import { countryConfigurations, getCurrencySymbol } from "./countryConfig";
import {
  initializeValues,
  computeEstimatedAmount,
  computeBreakdown,
} from "./calculations";
import { renderBreakdownItems, renderCalculatorFields } from "./renderHelpers";
import {
  loanCalculatorContainerClass,
  headerSectionClass,
  dividerClass,
  desktopContentWrapperClass,
  desktopLeftColumnClass,
  desktopRightColumnClass,
  estimatedAmountSectionClass,
  estimatedAmountLabelClass,
  estimatedAmountValueClass,
  currencyIconClass,
  amountTextClass,
  interestRateTextClass,
  breakdownSectionClass,
  calculatorSectionClass,
  disclaimerClass,
  complianceLogoClass,
  desktopFooterClass,
} from "./styles";
import { DollarOutlineIcon, DirhamOutlineIcon } from "./icons";
import RangeInput from "./RangeInput";

const DEFAULT_MIN_LOAN_AMOUNT_AFTER_DEPOSIT = 2000;

const LoanCalculator: React.FC<LoanCalculatorProps> = ({
  configuration,
  widgetHeader,
  countryData,
  onChange,
  onPrimaryCta,
  onSecondaryCta,
  calculateEstimate,
  calculateBreakdown,
  className,
  ImageLoader,
}) => {
  const {
    backgroundPattern,
    showComplianceLogo = true,
    theme,
    backgroundColor,
    backgroundImage,
    addExtraPadding,
  } = configuration;
  const {
    initialValues,
    country,
    primaryCta,
    secondaryCta,
    disclaimer,
    complianceLogo,
    labels,
    currency,
    fields: customFields,
    emiPreset,
    breakdownDisplay,
    minLoanAmountAfterDeposit = DEFAULT_MIN_LOAN_AMOUNT_AFTER_DEPOSIT,
  } = countryData;

  // Get country-specific configuration or use custom fields
  const fields = customFields || countryConfigurations[country];

  const getDepositDefaultValue = (): number | undefined =>
    fields.find((f) => f.key === "depositAmount")?.item_data?.defaultValue;

  // Get labels with defaults based on country
  const estimatedAmountLabel =
    labels?.estimatedAmountLabel ||
    (country === "uae" ? "Max EMI" : "Your repayment amount is");
  const periodText =
    emiPreset?.period || (country === "uae" ? "month" : "week");

  // Get currency icon based on country
  const renderCurrencyIcon = () => {
    if (currency?.currencyIcon) {
      return (
        <i
          className={`${currency.currencyIcon} text-slate-900 text-fs-240 md:text-4xl`}
        />
      );
    }
    switch (country) {
      case "india":
        return (
          <i className="currency-rupees-outline text-slate-900 text-fs-240 md:text-4xl" />
        );
      case "australia":
        return <DollarOutlineIcon className="w-full h-full text-slate-900" />;
      case "uae":
        return <DirhamOutlineIcon className="w-full h-full text-slate-900" />;
      /* istanbul ignore next */
      default:
        return (
          <i className="currency-rupees-outline text-slate-900 text-fs-240 md:text-4xl" />
        );
    }
  };

  // Get currency symbol
  const currencySymbol = currency?.currencyIcon || getCurrencySymbol(country);

  const [values, setValues] = useState<LoanCalculatorValues>(
    initializeValues(country, initialValues, customFields),
  );

  useEffect(() => {
    setValues(initializeValues(country, initialValues, customFields));
  }, [country, initialValues, customFields]);

  // Calculate estimated amount
  const estimatedAmount = computeEstimatedAmount(
    values,
    periodText,
    currencySymbol,
    calculateEstimate,
  );

  // Calculate breakdown
  const breakdown = computeBreakdown(
    values,
    currencySymbol,
    calculateBreakdown,
    breakdownDisplay?.staticRows ?? [],
    fields,
  );

  // Handle value change
  const handleValueChange = (fieldId: string, value: number) => {
    const newValues: LoanCalculatorValues = { ...values, [fieldId]: value };

    // Enforce: loanAmount - depositAmount >= minLoanAmountAfterDeposit
    // If not satisfied, reset depositAmount to its field defaultValue.
    if (fieldId === "loanAmount" || fieldId === "depositAmount") {
      const loanAmount = newValues.loanAmount;
      const depositAmount = newValues.depositAmount;

      if (
        loanAmount != null &&
        depositAmount != null &&
        loanAmount - depositAmount < minLoanAmountAfterDeposit
      ) {
        const depositDefaultValue = getDepositDefaultValue();
        if (depositDefaultValue != null) {
          newValues.depositAmount = depositDefaultValue;
        }
      }
    }

    setValues(newValues);
    onChange?.(newValues);
  };

  // Handle CTA clicks - pass form data to callbacks
  const handlePrimaryCta = (event: React.MouseEvent<HTMLButtonElement>) => {
    const formData: LoanCalculatorFormData = {
      values,
      estimatedAmount,
      breakdown,
      country,
    };
    onPrimaryCta?.(formData, event);
  };

  const handleSecondaryCta = (event: React.MouseEvent<HTMLButtonElement>) => {
    const formData: LoanCalculatorFormData = {
      values,
      estimatedAmount,
      breakdown,
      country,
    };
    onSecondaryCta?.(formData, event);
  };

  // Render Estimated Amount Section
  const renderEstimatedAmount = () => (
    <div className={estimatedAmountSectionClass()}>
      <div className={estimatedAmountLabelClass()}>
        <p className="leading-180 md:leading-180">{estimatedAmountLabel}</p>
      </div>
      <div className={estimatedAmountValueClass()}>
        <div className={currencyIconClass()}>
          <div className="overflow-clip relative size-240 md:size-320">
            {renderCurrencyIcon()}
          </div>
        </div>
        <div className={amountTextClass()}>
          <p>
            <span className="font-semibold leading-600 text-fs-480 md:text-9xl">
              {(estimatedAmount.emiValue ?? 0).toLocaleString()}
            </span>
            <span className="font-medium leading-320 text-slate-500 text-fs-280 md:text-5xl">
              /{periodText}*
            </span>
          </p>
        </div>
      </div>
      <div className={interestRateTextClass()}>
        <p className="leading-160">
          {labels?.estimatedAmountSubtext ||
            (country === "uae"
              ? "based on your budget"
              : `@${estimatedAmount.interestRate}% rate of interest`)}
        </p>
      </div>
    </div>
  );

  // Render Breakdown Section
  const renderBreakdown = () =>
    breakdownDisplay?.show ? (
      <div className={breakdownSectionClass()}>
        {renderBreakdownItems(breakdown)}
      </div>
    ) : null;

  // Render CTAs
  const renderCTAs = () => (
    <div className="flex flex-col gap-120">
      {primaryCta && (
        <Button
          cta={{
            ...primaryCta,
            variant: "primary",
            size: "large",
          }}
          onClick={handlePrimaryCta}
        />
      )}

      {secondaryCta && (
        <Button
          cta={{
            ...secondaryCta,
            variant: "secondary",
            size: "large",
          }}
          onClick={handleSecondaryCta}
        />
      )}
    </div>
  );

  // Render Disclaimer
  const renderDisclaimer = () =>
    disclaimer ? (
      <div className={disclaimerClass()}>
        <p className="leading-170 whitespace-pre-wrap">{disclaimer}</p>
      </div>
    ) : null;

  // Render Compliance Logo
  const renderComplianceLogo = (position: "mobile" | "desktop" = "mobile") =>
    showComplianceLogo && complianceLogo && complianceLogo.url ? (
      <div className={complianceLogoClass({ position })}>
        <div className="h-240 relative" style={{ width: 84.745 }}>
          {ImageLoader ? (
            <ImageLoader
              src={complianceLogo.url}
              alt={complianceLogo.alt || "Compliance logo"}
              className="absolute inset-0 max-w-full! object-50%-50% object-cover pointer-events-none size-full"
            />
          ) : (
            <img
              src={complianceLogo.url}
              alt={complianceLogo.alt || "Compliance logo"}
              className="absolute inset-0 max-w-full! object-50%-50% object-cover pointer-events-none size-full"
            />
          )}
        </div>
      </div>
    ) : null;

  // Desktop content (left column + right column)
  const renderDesktopContent = () => (
    <>
      <div className={desktopLeftColumnClass()}>
        <div className="md:hidden">{renderEstimatedAmount()}</div>
        {breakdownDisplay?.show && (
          <div className="md:hidden">{renderBreakdown()}</div>
        )}
        <div className={calculatorSectionClass()}>
          {renderCalculatorFields(fields, values, handleValueChange)}
        </div>
        {(primaryCta || secondaryCta) && (
          <div className="md:hidden">{renderCTAs()}</div>
        )}
        {!!disclaimer?.length && (
          <div className="md:hidden">{renderDisclaimer()}</div>
        )}
        {showComplianceLogo && complianceLogo?.url && (
          <div className="md:hidden">{renderComplianceLogo("mobile")}</div>
        )}
      </div>
      <div className={cn(desktopRightColumnClass(), "hidden md:flex")}>
        {renderEstimatedAmount()}
        {renderBreakdown()}
        {renderCTAs()}
      </div>
    </>
  );

  // Desktop footer: disclaimer full width when no compliance logo
  const renderDesktopFooter = () => (
    <>
      <div
        className={
          showComplianceLogo && complianceLogo?.url ? "flex-7" : "w-full"
        }
      >
        {renderDisclaimer()}
      </div>
      {showComplianceLogo && complianceLogo?.url && (
        <div className="flex-3">{renderComplianceLogo("desktop")}</div>
      )}
    </>
  );

  return (
    <div
      className={cn(
        widgetContainerClass({
          theme: (theme ?? Modes.Light) as "light" | "dark",
          addExtraPadding,
          padding: "default",
        }),
        className,
      )}
    >
      <div
        className={cn(
          loanCalculatorContainerClass({ country }),
          "relative overflow-hidden p-120 pb-0 md:p-240",
        )}
        style={{
          backgroundColor: backgroundColor,
          backgroundImage: backgroundImage?.url
            ? `url(${backgroundImage?.url})`
            : "linear-gradient(186deg, var(--Bright-Blue-100, #B5DDFF) -75.62%, var(--white, #FFF) 54.31%)",
        }}
      >
        {backgroundPattern && backgroundPattern.url && (
          <div className="absolute left-0 right-0 top-0 pointer-events-none w-full h-[100vw] md:h-full z-0">
            {ImageLoader ? (
              <ImageLoader
                src={backgroundPattern.url}
                alt={backgroundPattern.alt || ""}
                className="absolute inset-0 max-w-full! w-full h-full object-contain md:object-cover right-0 z-0"
              />
            ) : (
              <img
                src={backgroundPattern.url}
                alt={backgroundPattern.alt || ""}
                className="absolute inset-0 max-w-full! w-full h-full object-contain md:object-cover right-0 z-0"
              />
            )}
          </div>
        )}
        <div className="relative w-full h-full z-1">
          {/* Header - Desktop only */}
          {widgetHeader && (
            <div className={headerSectionClass()}>
              <LineTitle
                widgetHeader={widgetHeader}
                mode={theme ?? Modes.Light}
              />
            </div>
          )}

          {/* Divider - Mobile only */}
          <div className={dividerClass()}>
            <div className="border-b border-b-bright-blue-100 w-full" />
          </div>

          {/* Desktop: Two column layout, Mobile: Single column. UAE/Australia: 40px spacing between content and footer. */}
          {country === "uae" || country === "australia" ? (
            <div className="flex flex-col gap-0 w-full">
              <div className={desktopContentWrapperClass()}>
                {renderDesktopContent()}
              </div>
              <div className={cn(desktopFooterClass(), "md:pt-[40px]")}>
                {renderDesktopFooter()}
              </div>
            </div>
          ) : (
            <>
              <div className={desktopContentWrapperClass()}>
                {renderDesktopContent()}
              </div>
              <div className={desktopFooterClass()}>
                {renderDesktopFooter()}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoanCalculator;
export { LoanCalculator, RangeInput };
export type {
  LoanCalculatorProps,
  LoanCalculatorValues,
  EstimatedAmount,
  BreakdownItem,
  LoanCalculatorFormData,
  RangeInputProps,
} from "./types";
export {
  RupeeIcon,
  DollarFilledIcon,
  DollarOutlineIcon,
  DirhamFilledIcon,
  DirhamOutlineIcon,
} from "./icons";
