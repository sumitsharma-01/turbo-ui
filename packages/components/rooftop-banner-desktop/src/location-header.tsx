import { useRef, useState } from "react";
import { LocationPopupContentHeight, type LocationHeaderProps } from "./types";
import Modal from "@cspl/modal";
import { Popover } from "@cspl/popover";
import { Modes } from "@/utils/mode";
import { cn } from "@/utils/cn";
import {
  locationHeaderContainerVariants,
  locationHeaderVariants,
  cityTextVariants,
  areaTextVariants,
  iconVariants,
  phoneTextVariants,
  phoneIconVariants,
} from "./location-header.styles";
import { Button } from "@cspl/button";
import SearchInput from "@cspl/search-input";

const LOCATION_POPUP_CONTENT_HEIGHTS: Record<
  LocationPopupContentHeight,
  string
> = {
  [LocationPopupContentHeight.Small]: "260px",
  [LocationPopupContentHeight.Medium]: "432px",
  [LocationPopupContentHeight.Large]: "526px",
};

export const LocationHeader = ({
  location,
  call,
  theme,
  ImageLoader,
}: LocationHeaderProps & { theme: typeof Modes.Dark | typeof Modes.Light }) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [internalSearchValue, setInternalSearchValue] = useState("");
  const [internalIsCallPopupOpen, setInternalIsCallPopupOpen] = useState(false);
  const callButtonRef = useRef<HTMLDivElement>(null);

  const {
    flag,
    cityId,
    cityName,
    areaName,
    cities,
    searchPlaceholder = "Search for area, street name",
    searchPopupTitle = "Select a location",
    emptyStateMedia,
    emptyStateText = "No location found",
    searchValue: controlledSearchValue,
    onSearchChange,
    onLocationSelect,
    handleCurrentLocationClick,
    isPopupOpen,
    onPopupStateChange,
    aspectRatio,
    popupContentHeight = LocationPopupContentHeight.Large,
  } = location;
  const isEmptyState = !cities || cities.length === 0;
  const isSmallPopupHeight =
    popupContentHeight === LocationPopupContentHeight.Small;
  const emptyStateMediaUrl = emptyStateMedia?.url;
  const shouldShowEmptyStateMedia = !isSmallPopupHeight && !!emptyStateMediaUrl;

  // Use controlled search value if provided, otherwise use internal state
  const searchValue =
    controlledSearchValue !== undefined
      ? controlledSearchValue
      : internalSearchValue;

  // Use controlled state if provided, otherwise internal state
  const isOpen = isPopupOpen ?? internalIsOpen;
  const hasCallableNumber = Boolean(call?.number?.trim());
  const shouldOpenCallPopup = Boolean(call?.popup && !hasCallableNumber);
  const isCallPopoverControlled = call?.popup?.open !== undefined;
  const isCallPopoverOpen = call?.popup?.open ?? internalIsCallPopupOpen;

  const handleOpen = () => {
    if (onPopupStateChange) {
      onPopupStateChange(true);
    } else {
      setInternalIsOpen(true);
    }
  };

  const handleClose = () => {
    // Reset search value when closing
    if (controlledSearchValue === undefined) {
      setInternalSearchValue("");
    }

    if (onPopupStateChange) {
      onPopupStateChange(false);
    } else {
      setInternalIsOpen(false);
    }
  };

  const handleSearchChange = (value: string) => {
    if (controlledSearchValue === undefined) {
      setInternalSearchValue(value);
    }
    onSearchChange?.(value);
  };

  const handleSearchClear = () => {
    if (controlledSearchValue === undefined) {
      setInternalSearchValue("");
    }
    onSearchChange?.("");
  };

  const handleCallPopoverClose = () => {
    call?.popup?.onClose?.();
    if (!isCallPopoverControlled) {
      setInternalIsCallPopupOpen(false);
    }
  };

  return (
    <div
      className={locationHeaderContainerVariants({ theme })}
      data-testid="rooftop-banner-desktop-location-header"
    >
      <div className={locationHeaderVariants({ theme })}>
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={handleOpen}
        >
          {flag?.url &&
            (ImageLoader ? (
              <ImageLoader
                src={flag.url}
                alt={flag.alt || cityName}
                fill={false}
                width={20}
                height={16}
                className="w-5 h-4 object-contain"
              />
            ) : (
              <img
                src={flag.url}
                alt={flag.alt || cityName}
                className="w-5 h-4"
              />
            ))}
          <p className={cityTextVariants({ theme })}>{cityName}</p>
          <div className="flex items-center gap-1">
            {areaName && (
              <p className={areaTextVariants({ theme })}>{areaName}</p>
            )}
            <i className={iconVariants({ theme })} />
          </div>
        </div>
        {call && (call.label || call.number || call.leftIcon) && (
          <div ref={callButtonRef} className="relative">
            {hasCallableNumber ? (
              <a
                className={`flex items-center gap-1 cursor-pointer border-b border-dashed ${theme === Modes.Light ? "border-slate-500" : "border-b-white-500"}`}
                href={`tel:${call?.number?.replace(/\s+/g, "")}`}
                data-testid="rooftop-banner-desktop-call-link"
                onClick={(e) => call?.onPhoneCallClick?.(call?.number, e)}
              >
                {call.leftIcon && (
                  <i
                    className={`${call.leftIcon} ${phoneIconVariants({ theme })}`}
                  />
                )}
                {(call.label || call.number) && (
                  <p className={phoneTextVariants({ theme })}>
                    {call.label} {call.number}
                  </p>
                )}
              </a>
            ) : (
              <button
                type="button"
                className="flex items-center gap-1 cursor-pointer border-b border-dashed border-b-white-500"
                data-testid="rooftop-banner-desktop-call-link"
                onClick={(e) => {
                  call?.onPhoneCallClick?.(call?.number, e as never);
                  if (shouldOpenCallPopup && !isCallPopoverControlled) {
                    setInternalIsCallPopupOpen((prev) => !prev);
                  }
                }}
              >
                {call.leftIcon && (
                  <i
                    className={`${call.leftIcon} ${phoneIconVariants({ theme })}`}
                  />
                )}
                {(call.label || call.number) && (
                  <p className={phoneTextVariants({ theme })}>
                    {call.label} {call.number}
                  </p>
                )}
              </button>
            )}

            {shouldOpenCallPopup && call?.popup && (
              <Popover
                isOpen={isCallPopoverOpen}
                onClose={handleCallPopoverClose}
                excludeFromClickOutside={callButtonRef}
                position="right"
                anchorPosition="right"
                widthClass="w-90"
                minHeightClass="min-h-0"
                header={call.popup.header}
                footer={call.popup.footer}
                testId="location-header-call-popover"
              >
                {call.popup.children}
              </Popover>
            )}
          </div>
        )}
      </div>

      {isOpen && (
        <Modal
          isOpen={isOpen}
          onClose={handleClose}
          title={searchPopupTitle}
          width="880px"
          contentHeight={LOCATION_POPUP_CONTENT_HEIGHTS[popupContentHeight]}
          contentMaxHeight={LOCATION_POPUP_CONTENT_HEIGHTS[popupContentHeight]}
          childrenClassName={cn(
            "flex h-full flex-col",
            isEmptyState && "overflow-hidden",
          )}
        >
          <div className="flex gap-2 mb-6 shrink-0">
            <SearchInput
              size="small"
              placeholder={searchPlaceholder}
              value={searchValue}
              theme="light"
              onChange={handleSearchChange}
              rightIcon={searchValue ? "cross-large-filled" : undefined}
              rightIconClick={searchValue ? handleSearchClear : undefined}
            />
            <div className="w-fit shrink-0">
              <Button
                cta={{
                  text: "Detect location",
                  variant: "secondary",
                  size: "large",
                  leadingIcon: "gps-filled text-brand-blue-300",
                }}
                onClick={handleCurrentLocationClick}
              />
            </div>
          </div>
          {cities && cities.length > 0 ? (
            <div className="min-h-0 flex-1 overflow-auto">
              <h6 className="text-slate-900 text-base font-semibold mb-3">
                Search by our hub locations
              </h6>
              <div className="grid gap-6 grid-cols-4">
                {cities.map((item, index) => {
                  const isSelected = item.cityId === cityId;
                  return (
                    <div
                      key={index}
                      onClick={() => {
                        onLocationSelect?.(item.cityId, item);
                      }}
                      className={cn(
                        "flex flex-col",
                        onLocationSelect && "cursor-pointer",
                      )}
                    >
                      <div
                        className="relative mb-2"
                        style={{ aspectRatio: aspectRatio || "2.35/1" }}
                      >
                        {ImageLoader ? (
                          <ImageLoader
                            src={item?.cityImageUrl}
                            alt={item?.cityName}
                            fill={false}
                            width={200}
                            height={81}
                            className={cn(
                              "w-full h-[81px] rounded-2xl object-cover",
                              isSelected && "border-2 border-brand-blue-300",
                            )}
                            loading="lazy"
                          />
                        ) : (
                          <img
                            src={item?.cityImageUrl}
                            alt={item?.cityName}
                            className={cn(
                              "w-full h-[81px] rounded-2xl",
                              isSelected && "border-2 border-brand-blue-300",
                            )}
                          />
                        )}
                        {isSelected && (
                          <>
                            <div className="absolute inset-0 bg-brand-blue-300 opacity-40 rounded-2xl z-10 pointer-events-none w-full h-full" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-brand-blue-300 rounded-full flex items-center justify-center z-20">
                              <i className="check-filled text-white text-sm leading-none" />
                            </div>
                          </>
                        )}
                      </div>
                      <h6 className="text-slate-900 text-base font-semibold text-center">
                        {item?.cityName}
                      </h6>
                      <p className="text-xs text-slate-900 text-center">
                        {item?.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-6">
              {shouldShowEmptyStateMedia && emptyStateMediaUrl && (
                <div className="w-[219.71px] h-[166px]">
                  {ImageLoader ? (
                    <ImageLoader
                      src={emptyStateMediaUrl}
                      alt={emptyStateMedia.alt || "No location found"}
                      fill={false}
                      width={220}
                      height={166}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <img
                      src={emptyStateMediaUrl}
                      alt={emptyStateMedia.alt || "No location found"}
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>
              )}
              <p className="text-black text-center text-fs-170 font-semibold leading-130">
                {emptyStateText}
              </p>
            </div>
          )}
        </Modal>
      )}
    </div>
  );
};
