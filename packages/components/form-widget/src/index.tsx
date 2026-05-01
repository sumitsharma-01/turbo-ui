/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import Button from "@cspl/button";
import Chip from "@cspl/chip";
import LinkButton from "@cspl/link-button";
import TextInput from "@cspl/text-input";
import InputRegNo from "@cspl/input-reg-no";
import { LeafLeftIcon, LeafRightIcon } from "./icons";
import screwIconDefault from "./images/screw.png";
import {
  containerVariants,
  titleVariants,
  chipContainerVariants,
  stateGridVariants,
  brandGridVariants,
  brandSearchGridVariants,
  dividerVariants,
  dividerTextVariants,
  sectionTitleVariants,
  sectionTitleTextVariants,
  viewAllLinkVariants,
  trustBadgeContainerVariants,
  trustBadgeAmountVariants,
  trustBadgeDescriptionVariants,
  barlowCondensedFont,
} from "./styles";
import SearchInput from "@cspl/search-input";
import { Modes } from "@/utils/mode";
import type { FormWidgetProps, FormSubmitData } from "./types";

// Re-export types for external use
export type {
  TextField,
  Redirection,
  CTA,
  RegNumber,
  BrandChoice,
  StateChoice,
  FormWidgetConfiguration,
  FormWidgetCTA,
  RegNumberProps,
  EmailInputProps,
  SelectStateSection,
  BrandSearchSection,
  CarBrandGroup,
  TrustBadgeProps,
  FormSubmitData,
  FormWidgetProps,
  FormWidgetActions,
} from "./types";

const FormWidget: React.FC<FormWidgetProps> = ({
  title,
  typography,
  configuration,
  primaryCta,
  tryWithPhoneNumberCta,
  linkCta,
  regNumber,
  emailInput,
  selectState,
  carBrandGroup,
  brandSearch,
  trustBadge,
  actions,
  className,
  isOpenedInIframe = false,
  ImageLoader,
}) => {
  const {
    theme = Modes.Light,
    isRepeatedUser = false,
    showSeparator = true,
    isStickyPrimaryCta = false,
    hideSearchbar = false,
  } = configuration || {};
  const displayTitle = title || "Unlock your car's best price";
  const shouldBeSticky = isStickyPrimaryCta;

  // Dynamic HTML tag for title (default: h2)
  const TitleTag = (typography || "h2") as keyof JSX.IntrinsicElements;

  // Internal state for form values with pre-selected values
  const [regNumberValue, setRegNumberValue] = React.useState(
    regNumber?.value || "",
  );
  const [emailValue, setEmailValue] = React.useState(emailInput?.value || "");
  const [selectedStateId, setSelectedStateId] = React.useState(
    selectState?.selectedStateId || "",
  );
  const [selectedBrandId, setSelectedBrandId] = React.useState(
    brandSearch?.selectedBrandId || carBrandGroup?.selectedBrandId || "",
  );
  const [brandSearchValue, setBrandSearchValue] = React.useState("");

  // Handle primary CTA click - collect all form data
  const handlePrimaryCtaClick = () => {
    const formData: FormSubmitData = {
      regNumber: regNumberValue || undefined,
      email: emailValue || undefined,
      stateId: selectedStateId || undefined,
      brandId: selectedBrandId || undefined,
      redirection: primaryCta?.redirection,
    };

    actions?.onPrimaryCtaClick?.(formData);
  };

  // Handle brand selection from brand search section
  const handleBrandSearchSelect = (brandId: string) => {
    setSelectedBrandId(brandId);
    const selectedBrand = brandSearch?.brandChoices?.find(
      (brand) => brand.id === brandId,
    );
    if (selectedBrand) {
      actions?.onBrandSearchSelect?.(selectedBrand, selectedBrand?.redirection);
    }
  };

  // Handle brand selection from brand grid section
  const handleBrandSelect = (brandId: string) => {
    setSelectedBrandId(brandId);
    const selectedBrand = carBrandGroup?.brandChoices?.find(
      (brand) => brand.id === brandId,
    );
    if (selectedBrand) {
      actions?.onBrandSelect?.(selectedBrand, selectedBrand?.redirection);
    }
  };

  return (
    <section
      className={cn(
        containerVariants({ theme }),
        shouldBeSticky ? "relative flex flex-col h-full" : "p-240 gap-240",
        className,
      )}
    >
      <div
        className={
          shouldBeSticky
            ? "flex-1 overflow-y-auto p-240 flex flex-col gap-200"
            : "contents"
        }
      >
        {/* Title */}
        {title && (
          <div className="w-full">
            <TitleTag
              className={cn(
                titleVariants({ theme }),
                "text-fs-170 md:text-fs-200 text-left md:text-center",
              )}
            >
              {displayTitle}
            </TitleTag>
          </div>
        )}

        {/* Registration Number Input */}
        {!!regNumber?.isShowRegNumber && regNumber && (
          <InputRegNo
            value={regNumberValue}
            placeholder={regNumber.placeholder}
            leftIcon={
              regNumber.leadingIcon
                ? `${regNumber.leadingIcon} !text-lg`
                : undefined
            }
            leftBgColor={
              regNumber.leadingIcon && regNumber.leadingIconBackgroundColor
                ? regNumber.leadingIconBackgroundColor.replace("bg-", "")
                : undefined
            }
            helperText={regNumber.helperText}
            error={regNumber.isError}
            errorMessage={regNumber.errorMessage}
            onChange={(e) => {
              setRegNumberValue(e.target.value);
              actions?.onRegNumberChange?.(e.target.value);
            }}
            className={cn("text-fs-400 h-18 text-center", barlowCondensedFont)}
            screwIcon={!regNumber.leadingIcon ? screwIconDefault : undefined}
            ImageLoader={ImageLoader}
          />
        )}

        {/* Registration Number Chips (for repeated users) */}
        {isRepeatedUser &&
          regNumber?.regNumberList &&
          regNumber.regNumberList.length > 0 && (
            <div className={chipContainerVariants()}>
              {regNumber.regNumberList.map((reg, index) => (
                <Chip
                  key={index}
                  id={reg.label}
                  label={reg.label}
                  size="default"
                  leadingIcon={reg.media}
                  onChipClick={actions?.onRegistrationChipClick}
                  ImageLoader={ImageLoader}
                />
              ))}
            </div>
          )}

        {/* State Selection */}
        {selectState?.showState &&
          selectState.stateChoices &&
          selectState.stateChoices.length > 0 && (
            <div className="w-full">
              <h3
                className={cn(
                  sectionTitleTextVariants({ theme }),
                  "mb-80 text-left",
                )}
              >
                {selectState.title || "Select state"}
              </h3>
              <div className={stateGridVariants()}>
                {selectState.stateChoices.map((state) => (
                  <Chip
                    key={state.id}
                    id={state.id}
                    label={state.label}
                    size="medium"
                    active={selectedStateId === state.id}
                    onChipClick={(id) => {
                      setSelectedStateId(id);
                      actions?.onStateSelect?.(id, state.label);
                    }}
                  />
                ))}
              </div>
            </div>
          )}

        {/* Email Input */}
        {!!emailInput?.isShowEmail && emailInput && (
          <div className="w-full">
            <TextInput
              configuration={{
                placeholder: emailInput.placeholder || "Enter email address",
                helperText: emailInput.helperText,
                error: emailInput.isError,
                errorText: emailInput.errorMessage,
                value: emailValue || "",
                type: "email",
              }}
              onChange={(e) => {
                setEmailValue(e.target.value);
                actions?.onEmailChange?.(e.target.value);
              }}
            />
          </div>
        )}

        {/* Brand Search Section - with search input and flex-wrap chips */}
        {brandSearch &&
          brandSearch.brandChoices &&
          brandSearch.brandChoices.length > 0 && (
            <div className="w-full flex flex-col gap-200">
              {/* Search Input */}
              {!hideSearchbar && (
                <SearchInput
                  placeholder={
                    brandSearch.searchPlaceholder ||
                    "Search your car model or brand"
                  }
                  value={brandSearchValue}
                  onChange={(value) => {
                    setBrandSearchValue(value);
                    actions?.onBrandSearchChange?.(value);
                  }}
                  theme={Modes.Light}
                  size="large"
                  showIcon={true}
                />
              )}

              {/* Brand Chips Grid with flex-wrap */}
              {(() => {
                const filteredBrands = brandSearch.brandChoices.filter(
                  (brand) => {
                    if (!brandSearchValue) return true;
                    return brand.label
                      .toLowerCase()
                      .includes(brandSearchValue.toLowerCase());
                  },
                );

                if (filteredBrands.length === 0) {
                  return (
                    <div className="w-full text-center py-8 text-slate-500">
                      No brands found matching "{brandSearchValue}"
                    </div>
                  );
                }

                return (
                  <div className={brandSearchGridVariants()}>
                    {filteredBrands.map((brand) => (
                      <Chip
                        key={brand.id}
                        id={brand.id}
                        topIcon={brand.icon || brand.media?.url}
                        label={brand.label}
                        active={selectedBrandId === brand.id}
                        onChipClick={handleBrandSearchSelect}
                        isOpenedInIframe={isOpenedInIframe}
                        size="medium"
                        ImageLoader={ImageLoader}
                      />
                    ))}
                  </div>
                );
              })()}
            </div>
          )}

        {/* Primary CTA - shown when not sticky */}
        {primaryCta?.text && !shouldBeSticky && (
          <div className="w-full">
            <Button
              cta={{
                text: primaryCta.text,
                variant: "primary",
                size: "medium",
              }}
              onClick={handlePrimaryCtaClick}
              disabled={primaryCta.disabled}
            />
          </div>
        )}

        {/* Try with phone number CTA - Button for non-repeated users */}
        {tryWithPhoneNumberCta?.text && !isRepeatedUser && (
          <div className="w-full">
            <Button
              cta={{
                text: tryWithPhoneNumberCta.text,
                variant: "secondary",
                size: "medium",
              }}
              onClick={actions?.onTryWithPhoneNumberClick}
            />
          </div>
        )}

        {/* Try with phone number CTA - Link for repeated users */}
        {tryWithPhoneNumberCta?.text && isRepeatedUser && (
          <div className="w-full flex justify-center items-center gap-80">
            <span className="text-fs-150 font-normal text-slate-900">
              Don't remember?
            </span>
            <LinkButton
              widgetHeader={{
                cta: {
                  text: tryWithPhoneNumberCta.text,
                  redirection: tryWithPhoneNumberCta.redirection,
                  trailingIcon: "chevron-right-outline",
                },
              }}
              size="md"
              tone="brand"
              onLinkClick={actions?.onTryWithPhoneNumberClick}
            />
          </div>
        )}

        {/* Link CTA (e.g., Download Report) */}
        {linkCta?.text && (
          <div className="w-full flex justify-center">
            <LinkButton
              widgetHeader={{
                cta: {
                  text: linkCta.text,
                  redirection: linkCta.redirection,
                  leadingIcon: "arrow-inbox",
                },
              }}
              size="md"
              tone="brand"
              onLinkClick={actions?.onDownloadReportClick}
              underline={true}
            />
          </div>
        )}

        {/* Trust Badge */}
        {trustBadge?.media?.url && (
          <div className={cn(trustBadgeContainerVariants())}>
            {/* Traffic Light Icon/Image */}
            {trustBadge?.media?.url && (
              <div className="flex justify-center mb-80">
                {ImageLoader ? (
                  <ImageLoader
                    src={trustBadge.media.url}
                    alt={trustBadge.media.alt || "trust-badge-icon"}
                    fill={false}
                    width={320}
                    height={128}
                    loading={trustBadge.media.lazy ? "lazy" : undefined}
                    className="h-32 w-full object-cover"
                  />
                ) : (
                  <img
                    src={trustBadge.media.url}
                    alt={trustBadge.media.alt || "trust-badge-icon"}
                    loading={trustBadge.media.lazy ? "lazy" : undefined}
                    className="h-32 w-full object-cover"
                  />
                )}
              </div>
            )}

            {/* Amount with leaves and purple border */}
            <div className="flex items-center justify-center gap-80 -mt-3">
              <LeafLeftIcon className="w-200 h-auto" />
              <h5
                className={cn(trustBadgeAmountVariants())}
                style={{
                  background:
                    "linear-gradient(90deg, #B3AA96 0%, #6A6459 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {trustBadge.amount || "0"}
              </h5>
              <LeafRightIcon className="w-200 h-auto" />
            </div>

            {/* Description */}
            {trustBadge.description && (
              <p className={cn(trustBadgeDescriptionVariants(), "mt-1")}>
                {trustBadge.description}
              </p>
            )}
          </div>
        )}

        {/* Divider - only show if brand section exists and showSeparator is true */}
        {showSeparator &&
          carBrandGroup?.showCarBrandGroup &&
          carBrandGroup.brandChoices &&
          carBrandGroup.brandChoices.length > 0 && (
            <div className={dividerVariants()}>
              <div
                className="flex-1 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, var(--color-white-500) 0%, var(--color-brand-blue-400) 100%)",
                }}
              />
              <span className={dividerTextVariants()}>OR</span>
              <div
                className="flex-1 h-px"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, var(--color-brand-blue-400) 0%, var(--color-white-500) 100%)",
                }}
              />
            </div>
          )}

        {/* Brand Selection */}
        {carBrandGroup?.showCarBrandGroup &&
          carBrandGroup.brandChoices &&
          carBrandGroup.brandChoices.length > 0 && (
            <div className="w-full">
              <div className={sectionTitleVariants()}>
                <h3 className={sectionTitleTextVariants({ theme })}>
                  {carBrandGroup.title || "Select your brand"}
                </h3>
                {carBrandGroup.cta?.text && (
                  <button
                    className={cn(
                      viewAllLinkVariants(),
                      "flex items-center gap-1",
                    )}
                    onClick={actions?.onViewAllBrandsClick}
                  >
                    {carBrandGroup.cta.leftIcon && (
                      <i className={carBrandGroup.cta.leftIcon} />
                    )}
                    {carBrandGroup.cta.text}
                    {carBrandGroup.cta.rightIcon && (
                      <i className={carBrandGroup.cta.rightIcon} />
                    )}
                  </button>
                )}
              </div>
              <div className={brandGridVariants()}>
                {carBrandGroup.brandChoices.map((brand) => (
                  <Chip
                    key={brand.id}
                    id={brand.id}
                    topIcon={brand?.mediaData?.url}
                    label={brand.label}
                    active={selectedBrandId === brand.id}
                    onChipClick={handleBrandSelect}
                    size="medium"
                    ImageLoader={ImageLoader}
                  />
                ))}
              </div>
            </div>
          )}

        {/* Link CTA inside carBrandGroup (e.g., Download report) */}
        {carBrandGroup?.showCarBrandGroup && carBrandGroup.linkCta?.text && (
          <div className="w-full flex justify-center">
            <LinkButton
              widgetHeader={{
                cta: {
                  text: carBrandGroup.linkCta.text,
                  redirection: carBrandGroup.linkCta.redirection,
                  leadingIcon: carBrandGroup.linkCta.leftIcon,
                  trailingIcon: carBrandGroup.linkCta.rightIcon,
                },
              }}
              size="md"
              tone="brand"
              onLinkClick={actions?.onDownloadReportClick}
              underline={true}
            />
          </div>
        )}
      </div>

      {/* Sticky Primary CTA - only shown when brand search exists and no other content */}
      {shouldBeSticky && primaryCta?.text && (
        <div className="sticky bottom-0 w-full py-200 pt-120 px-240 bg-white">
          <Button
            cta={{
              text: primaryCta.text,
              variant: "primary",
              size: isOpenedInIframe ? "large" : "medium",
            }}
            onClick={handlePrimaryCtaClick}
            disabled={primaryCta.disabled}
          />
        </div>
      )}
    </section>
  );
};

export { FormWidget };
export default FormWidget;
