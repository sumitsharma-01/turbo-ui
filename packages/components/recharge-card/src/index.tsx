import React from "react";
import { cn } from "@/utils/cn";
import { widgetContainerClass } from "@/utils/widget-common-styles";
import Text from "@cspl/text";
import Chip from "@cspl/chip";
import TextInput from "@cspl/text-input";
import IconButton from "@cspl/icon-button";
import SuggestionCard from "@cspl/suggestion-card";
import { getIconClass, type IconName } from "@cspl/theme";
import {
  containerClass,
  headerWrapperClass,
  balanceSectionClass,
  balanceTextClass,
  balanceValueWrapperClass,
  balanceIconClass,
  rechargeContentClass,
  chipsWrapperClass,
  errorContentClass,
  errorImageWrapperClass,
  errorImageClass,
  errorTextWrapperClass,
  errorTitleClass,
  errorDescriptionClass,
} from "./styles";

export interface RechargeInfo {
  title: string;
  logo?: string;
  subtitle: string;
  description: string;
}

export interface AmountInputField {
  label: string;
  placeholder: string;
  defaultValue?: number;
  min?: number;
  max?: number;
  errorMessage?: string;
  minErrorMessage?: string;
  maxErrorMessage?: string;
}

export interface PreSetAmountChip {
  amount: number;
}

export interface BalanceInfo {
  label: string;
  balance: number;
  trailingIcon?: string;
  isLowBalance?: boolean;
}

export interface ErrorStateMedia {
  url: string;
  alt?: string;
  fallbackUrl?: string;
  lazy?: boolean;
}

export interface ErrorStateConfiguration {
  aspectRatio?: string;
  objectProperty?: "cover" | "contain" | "fill" | "none" | "scale-down";
}

export interface ErrorState {
  title: string;
  description: string;
  media?: ErrorStateMedia;
  configuration?: ErrorStateConfiguration;
}

export type ImageLoaderProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  alt: string;
};

export interface RechargeCardConfiguration {
  /** Theme for the widget container */
  theme?: "light" | "dark";
  /** Whether to add extra vertical padding */
  addExtraPadding?: boolean;
  /** Custom background color */
  backgroundColor?: string;
  size?: "medium" | "large";
}

export interface RechargeCardProps {
  rechargeInfo: RechargeInfo;
  balanceInfo: BalanceInfo;
  amountInputField: AmountInputField;
  preSetAmountChips: PreSetAmountChip[];
  isError?: boolean;
  errorState?: ErrorState;
  onAmountChange?: (amount: number) => void;
  /** Callback when refresh balance button is clicked */
  onRefreshBalance?: () => void;
  /** Callback when validation error changes */
  onValidationError?: (error: boolean) => void;
  /** Configuration for the widget container */
  configuration?: RechargeCardConfiguration;
  className?: string;
  isRefetching?: boolean;
  ImageLoader?: React.ComponentType<ImageLoaderProps>;
}

const RechargeCard: React.FC<RechargeCardProps> = ({
  rechargeInfo,
  balanceInfo,
  amountInputField,
  preSetAmountChips,
  isError = false,
  errorState,
  onAmountChange,
  onRefreshBalance,
  onValidationError,
  configuration,
  className,
  isRefetching = false,
  ImageLoader,
}) => {
  const [amount, setAmount] = React.useState<number>(
    amountInputField?.defaultValue || 0,
  );
  const [validationError, setValidationError] = React.useState<string>("");

  const validateAmount = React.useCallback(
    (value: number) => {
      if (!value) return amountInputField.errorMessage || "";

      if (amountInputField?.min && value < amountInputField.min) {
        return amountInputField.minErrorMessage || "";
      } else if (amountInputField?.max && value > amountInputField.max) {
        return amountInputField.maxErrorMessage || "";
      }

      return "";
    },
    [amountInputField],
  );

  React.useEffect(() => {
    const initialAmount = amountInputField?.defaultValue || 0;
    const error = validateAmount(initialAmount);
    setValidationError(error);
    onAmountChange?.(initialAmount);
    onValidationError?.(Boolean(error));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isLowBalance = balanceInfo.isLowBalance ?? false;

  const selectedAmount = preSetAmountChips.find(
    (chip) => chip.amount === amount,
  )?.amount;

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target?.value || "";

    if (value?.length > 9) {
      return;
    }

    const newValue = parseInt(value);
    if (isNaN(newValue)) {
      setAmount(0);
      onAmountChange?.(0);
      const error = validateAmount(0);
      setValidationError(error);
      onValidationError?.(Boolean(error));
      return;
    }
    setAmount(newValue);
    onAmountChange?.(newValue);
    const error = validateAmount(newValue);
    setValidationError(error);
    onValidationError?.(Boolean(error));
  };

  const handleChipSelect = (chipAmount: number) => {
    setAmount(chipAmount);
    setValidationError("");
    onValidationError?.(false);
    onAmountChange?.(chipAmount);
  };

  const renderHeader = () => (
    <div className={headerWrapperClass()}>
      <SuggestionCard
        title={rechargeInfo.title}
        supportingText={`${rechargeInfo.subtitle} | ${rechargeInfo.description}`}
        media={
          rechargeInfo.logo
            ? { url: rechargeInfo.logo, alt: rechargeInfo.title }
            : undefined
        }
        trailingIcon={rechargeInfo.title}
        showBorder={true}
      />
    </div>
  );

  const renderBalanceSection = () => (
    <div className={balanceSectionClass()}>
      <Text
        text={balanceInfo.label}
        className={balanceTextClass({ isLowBalance })}
      />
      <div className={balanceValueWrapperClass()}>
        <Text
          text={`₹${balanceInfo.balance.toLocaleString("en-IN")}`}
          className={balanceTextClass({ isLowBalance })}
        />
        {balanceInfo.trailingIcon && (
          <IconButton
            disabled={isRefetching}
            showBorder={false}
            onClick={onRefreshBalance}
            ariaLabel="Refresh balance"
          >
            <i
              className={cn(
                getIconClass(balanceInfo.trailingIcon as IconName, "xl"),
                balanceIconClass(),
              )}
            />
          </IconButton>
        )}
      </div>
    </div>
  );

  const renderRechargeContent = () => (
    <div className={rechargeContentClass()}>
      <TextInput
        configuration={{
          label: amountInputField.label,
          value: amount ? `${amount}` : "",
          placeholder: amountInputField.placeholder,
          errorText: validationError,
          error: !!validationError,
          type: "number",
          isRequired: true,
          leftIcon: "currency-rupees-filled",
          size: configuration?.size || "large",
        }}
        onChange={handleAmountChange}
      />

      <div className={chipsWrapperClass()}>
        {preSetAmountChips.map((chip) => (
          <Chip
            key={chip.amount}
            size="large"
            id={String(chip.amount)}
            label={`₹${chip.amount.toLocaleString("en-IN")}`}
            active={selectedAmount === chip.amount}
            onChipClick={() => handleChipSelect(chip.amount)}
          />
        ))}
      </div>
    </div>
  );

  const errorImageProps = React.useMemo(
    () => ({
      src: errorState?.media?.url || "",
      alt: errorState?.media?.alt || "Error illustration",
      className: errorImageClass({
        objectProperty: errorState?.configuration?.objectProperty || "cover",
      }),
      loading: (errorState?.media?.lazy !== false ? "lazy" : "eager") as
        | "lazy"
        | "eager",
      onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
        if (errorState?.media?.fallbackUrl) {
          e.currentTarget.src = errorState.media.fallbackUrl;
        }
      },
    }),
    [errorState?.media, errorState?.configuration?.objectProperty],
  );

  const errorImageElement = React.useMemo(() => {
    if (!errorState?.media?.url) return null;
    return ImageLoader ? (
      <ImageLoader {...errorImageProps} />
    ) : (
      <img {...errorImageProps} />
    );
  }, [ImageLoader, errorImageProps, errorState?.media?.url]);

  const renderErrorContent = () => (
    <div className={errorContentClass()}>
      {errorImageElement && (
        <div
          className={errorImageWrapperClass()}
          style={{
            aspectRatio: errorState?.configuration?.aspectRatio || "232/148",
          }}
        >
          {errorImageElement}
        </div>
      )}
      <div className={errorTextWrapperClass()}>
        <Text
          text={errorState?.title || "Error"}
          className={errorTitleClass()}
        />
        <Text
          text={
            errorState?.description || "Something went wrong. Please try again."
          }
          className={errorDescriptionClass()}
        />
      </div>
    </div>
  );

  return (
    <section
      className={cn(
        widgetContainerClass({
          theme: configuration?.theme,
          addExtraPadding: configuration?.addExtraPadding,
          padding: "no",
        }),
        className,
      )}
      style={
        configuration?.backgroundColor
          ? { backgroundColor: configuration.backgroundColor }
          : {}
      }
    >
      <div className={containerClass()}>
        {renderHeader()}

        {isError ? (
          renderErrorContent()
        ) : (
          <>
            {renderBalanceSection()}
            {renderRechargeContent()}
          </>
        )}
      </div>
    </section>
  );
};

export default RechargeCard;
