import * as React from "react";
import { cn } from "@/utils/cn";
import {
  mobileInputVariants,
  flagBoxVariants,
  layoutContainerVariants,
  countryCodeTextVariants,
  inputWidthVariants,
} from "./styles";

export interface MobileInputChangeEvent {
  event: React.ChangeEvent<HTMLInputElement>;
  countryCode?: string;
}

export interface MobileInputProps {
  label?: string;
  required?: boolean;
  disabled?: boolean;
  error?: boolean;
  errorText?: string;
  success?: boolean;
  successText?: string;
  helperText?: string;
  value: string;
  placeholder?: string;
  maxLength?: number;
  name?: string;
  id?: string;
  showCountryCode?: boolean;
  autoFocus?: boolean;
  onChange?: (data: MobileInputChangeEvent) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
}

export type MobileInputHandle = {
  focus: () => void;
  blur: () => void;
  getInput: () => HTMLInputElement | null;
};

const INDIA_COUNTRY_CODE = {
  code: "+91",
  country: "India",
};

const MobileInput = React.forwardRef<MobileInputHandle, MobileInputProps>(
  function MobileInput(
    {
      placeholder = "99998 99999",
      value,
      label,
      required = false,
      disabled = false,
      error = false,
      errorText = "",
      success = false,
      successText = "",
      helperText = "",
      maxLength = 10,
      name,
      id,
      showCountryCode = true,
      autoFocus = false,
      onChange,
      onBlur,
      onFocus,
    }: MobileInputProps,
    ref,
  ) {
    const [isInputFocused, setIsInputFocused] = React.useState(false);
    const inputRef = React.useRef<HTMLInputElement>(null);

    React.useImperativeHandle(
      ref,
      () => ({
        focus: () => inputRef.current?.focus(),
        blur: () => inputRef.current?.blur(),
        getInput: () => inputRef.current,
      }),
      [],
    );

    React.useEffect(() => {
      if (autoFocus && inputRef.current && !disabled) {
        inputRef.current.focus();
      }
    }, [autoFocus, disabled]);

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      if (disabled) return;
      setIsInputFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsInputFocused(false);
      onBlur?.(e);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      // Let HTML attributes handle validation - no manual filtering needed
      onChange?.({
        event: e,
        countryCode: showCountryCode ? INDIA_COUNTRY_CODE.code : undefined,
      });
    };

    const hasErrorAndErrorText = error && errorText;
    const hasSuccessAndSuccessText = success && successText;

    return (
      <React.Fragment>
        {label && (
          <label className="block mb-2 text-slate-900 text-sm font-medium">
            {label}
            {required && <span className="text-race-flame-700 ml-1">*</span>}
          </label>
        )}
        <div className={cn(layoutContainerVariants({ showCountryCode }))}>
          {showCountryCode && (
            <div
              className={cn(
                flagBoxVariants({
                  disabled,
                  error,
                  success,
                  focused: isInputFocused,
                }),
              )}
            >
              <div className="relative w-160 h-160 aspect-[1]">
                <IndianFlagSvg />
              </div>

              <span className={cn(countryCodeTextVariants({ disabled }))}>
                {INDIA_COUNTRY_CODE.code}
              </span>
            </div>
          )}
          <input
            ref={inputRef}
            type="tel"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={maxLength}
            value={value}
            placeholder={placeholder}
            name={name}
            id={id}
            onChange={handleInputChange}
            onBlur={handleBlur}
            onFocus={handleFocus}
            disabled={disabled}
            className={cn(
              mobileInputVariants({
                disabled,
                error,
                success,
                focused: isInputFocused,
              }),
              inputWidthVariants({ showCountryCode }),
            )}
            aria-label="Phone number"
          />
        </div>
        {helperText && (
          <p className="mt-60 text-xs text-slate-500">{helperText}</p>
        )}
        {hasErrorAndErrorText && (
          <p className="mt-60 text-xs text-race text-race-flame-700">
            {errorText}
          </p>
        )}
        {hasSuccessAndSuccessText && (
          <p className="mt-60 text-xs text-green-600">{successText}</p>
        )}
      </React.Fragment>
    );
  },
);

export default MobileInput;

const IndianFlagSvg = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <g clipPath="url(#clip0_764_10262)">
        <path
          d="M8 16C12.4183 16 16 12.4183 16 8C16 3.58172 12.4183 0 8 0C3.58172 0 0 3.58172 0 8C0 12.4183 3.58172 16 8 16Z"
          fill="#F0F0F0"
        />
        <path
          d="M7.99967 10.6663C9.47243 10.6663 10.6663 9.47243 10.6663 7.99967C10.6663 6.52692 9.47243 5.33301 7.99967 5.33301C6.52692 5.33301 5.33301 6.52692 5.33301 7.99967C5.33301 9.47243 6.52692 10.6663 7.99967 10.6663Z"
          fill="#06038D"
        />
        <path
          d="M7.99935 10.3327C9.28801 10.3327 10.3327 9.28801 10.3327 7.99935C10.3327 6.71068 9.28801 5.66602 7.99935 5.66602C6.71068 5.66602 5.66602 6.71068 5.66602 7.99935C5.66602 9.28801 6.71068 10.3327 7.99935 10.3327Z"
          fill="white"
        />
        <path
          d="M7.13639 6.00033C7.22844 6.00033 7.30306 5.92571 7.30306 5.83366C7.30306 5.74161 7.22844 5.66699 7.13639 5.66699C7.04435 5.66699 6.96973 5.74161 6.96973 5.83366C6.96973 5.92571 7.04435 6.00033 7.13639 6.00033Z"
          fill="#06038D"
        />
        <path
          d="M6.60319 6.30013C6.69524 6.30013 6.76986 6.22551 6.76986 6.13346C6.76986 6.04142 6.69524 5.9668 6.60319 5.9668C6.51114 5.9668 6.43652 6.04142 6.43652 6.13346C6.43652 6.22551 6.51114 6.30013 6.60319 6.30013Z"
          fill="#06038D"
        />
        <path
          d="M6.1696 6.73275C6.26164 6.73275 6.33626 6.65813 6.33626 6.56608C6.33626 6.47403 6.26164 6.39941 6.1696 6.39941C6.07755 6.39941 6.00293 6.47403 6.00293 6.56608C6.00293 6.65813 6.07755 6.73275 6.1696 6.73275Z"
          fill="#06038D"
        />
        <path
          d="M5.86979 7.26693C5.96184 7.26693 6.03646 7.19231 6.03646 7.10026C6.03646 7.00821 5.96184 6.93359 5.86979 6.93359C5.77774 6.93359 5.70312 7.00821 5.70312 7.10026C5.70312 7.19231 5.77774 7.26693 5.86979 7.26693Z"
          fill="#06038D"
        />
        <path
          d="M5.7028 7.86654C5.79485 7.86654 5.86947 7.79192 5.86947 7.69987C5.86947 7.60782 5.79485 7.5332 5.7028 7.5332C5.61075 7.5332 5.53613 7.60782 5.53613 7.69987C5.53613 7.79192 5.61075 7.86654 5.7028 7.86654Z"
          fill="#06038D"
        />
        <path
          d="M5.7028 8.46615C5.79485 8.46615 5.86947 8.39153 5.86947 8.29948C5.86947 8.20743 5.79485 8.13281 5.7028 8.13281C5.61075 8.13281 5.53613 8.20743 5.53613 8.29948C5.53613 8.39153 5.61075 8.46615 5.7028 8.46615Z"
          fill="#06038D"
        />
        <path
          d="M5.86979 9.06673C5.96184 9.06673 6.03646 8.99211 6.03646 8.90007C6.03646 8.80802 5.96184 8.7334 5.86979 8.7334C5.77774 8.7334 5.70312 8.80802 5.70312 8.90007C5.70312 8.99211 5.77774 9.06673 5.86979 9.06673Z"
          fill="#06038D"
        />
        <path
          d="M6.1696 9.59993C6.26164 9.59993 6.33626 9.52532 6.33626 9.43327C6.33626 9.34122 6.26164 9.2666 6.1696 9.2666C6.07755 9.2666 6.00293 9.34122 6.00293 9.43327C6.00293 9.52532 6.07755 9.59993 6.1696 9.59993Z"
          fill="#06038D"
        />
        <path
          d="M6.60319 10.0335C6.69524 10.0335 6.76986 9.95891 6.76986 9.86686C6.76986 9.77481 6.69524 9.7002 6.60319 9.7002C6.51114 9.7002 6.43652 9.77481 6.43652 9.86686C6.43652 9.95891 6.51114 10.0335 6.60319 10.0335Z"
          fill="#06038D"
        />
        <path
          d="M7.13639 10.3333C7.22844 10.3333 7.30306 10.2587 7.30306 10.1667C7.30306 10.0746 7.22844 10 7.13639 10C7.04435 10 6.96973 10.0746 6.96973 10.1667C6.96973 10.2587 7.04435 10.3333 7.13639 10.3333Z"
          fill="#06038D"
        />
        <path
          d="M7.7028 10.4661C7.79485 10.4661 7.86947 10.3915 7.86947 10.2995C7.86947 10.2074 7.79485 10.1328 7.7028 10.1328C7.61075 10.1328 7.53613 10.2074 7.53613 10.2995C7.53613 10.3915 7.61075 10.4661 7.7028 10.4661Z"
          fill="#06038D"
        />
        <path
          d="M8.16992 10.3328C8.16992 10.2328 8.23659 10.1661 8.30326 10.1328C8.40326 10.1328 8.46992 10.1995 8.50326 10.2661C8.50326 10.3661 8.43659 10.4328 8.36992 10.4661C8.23659 10.4995 8.16992 10.4328 8.16992 10.3328Z"
          fill="#06038D"
        />
        <path
          d="M8.90299 10.3333C8.99504 10.3333 9.06966 10.2587 9.06966 10.1667C9.06966 10.0746 8.99504 10 8.90299 10C8.81095 10 8.73633 10.0746 8.73633 10.1667C8.73633 10.2587 8.81095 10.3333 8.90299 10.3333Z"
          fill="#06038D"
        />
        <path
          d="M9.4362 10.0335C9.52825 10.0335 9.60286 9.95891 9.60286 9.86686C9.60286 9.77481 9.52825 9.7002 9.4362 9.7002C9.34415 9.7002 9.26953 9.77481 9.26953 9.86686C9.26953 9.95891 9.34415 10.0335 9.4362 10.0335Z"
          fill="#06038D"
        />
        <path
          d="M9.86979 9.59993C9.96184 9.59993 10.0365 9.52532 10.0365 9.43327C10.0365 9.34122 9.96184 9.2666 9.86979 9.2666C9.77774 9.2666 9.70312 9.34122 9.70312 9.43327C9.70312 9.52532 9.77774 9.59993 9.86979 9.59993Z"
          fill="#06038D"
        />
        <path
          d="M10.1696 9.06673C10.2616 9.06673 10.3363 8.99211 10.3363 8.90007C10.3363 8.80802 10.2616 8.7334 10.1696 8.7334C10.0775 8.7334 10.0029 8.80802 10.0029 8.90007C10.0029 8.99211 10.0775 9.06673 10.1696 9.06673Z"
          fill="#06038D"
        />
        <path
          d="M10.3366 8.46615C10.4286 8.46615 10.5033 8.39153 10.5033 8.29948C10.5033 8.20743 10.4286 8.13281 10.3366 8.13281C10.2445 8.13281 10.1699 8.20743 10.1699 8.29948C10.1699 8.39153 10.2445 8.46615 10.3366 8.46615Z"
          fill="#06038D"
        />
        <path
          d="M10.3357 7.86654C10.2357 7.86654 10.1691 7.79987 10.1357 7.7332C10.1357 7.6332 10.2024 7.56654 10.2691 7.5332C10.3691 7.5332 10.4357 7.59987 10.4691 7.66654C10.5024 7.76654 10.4357 7.8332 10.3357 7.86654Z"
          fill="#06038D"
        />
        <path
          d="M10.1696 7.26693C10.2616 7.26693 10.3363 7.19231 10.3363 7.10026C10.3363 7.00821 10.2616 6.93359 10.1696 6.93359C10.0775 6.93359 10.0029 7.00821 10.0029 7.10026C10.0029 7.19231 10.0775 7.26693 10.1696 7.26693Z"
          fill="#06038D"
        />
        <path
          d="M9.86979 6.73275C9.96184 6.73275 10.0365 6.65813 10.0365 6.56608C10.0365 6.47403 9.96184 6.39941 9.86979 6.39941C9.77774 6.39941 9.70312 6.47403 9.70312 6.56608C9.70312 6.65813 9.77774 6.73275 9.86979 6.73275Z"
          fill="#06038D"
        />
        <path
          d="M9.4362 6.30013C9.52825 6.30013 9.60286 6.22551 9.60286 6.13346C9.60286 6.04142 9.52825 5.9668 9.4362 5.9668C9.34415 5.9668 9.26953 6.04142 9.26953 6.13346C9.26953 6.22551 9.34415 6.30013 9.4362 6.30013Z"
          fill="#06038D"
        />
        <path
          d="M9.06947 5.90013C9.03613 6.00013 8.93613 6.03346 8.83613 6.00013C8.73613 5.9668 8.7028 5.8668 8.73613 5.7668C8.76947 5.6668 8.86947 5.63346 8.96947 5.6668C9.06947 5.73346 9.1028 5.83346 9.06947 5.90013Z"
          fill="#06038D"
        />
        <path
          d="M8.46896 5.69988C8.46896 5.79988 8.36896 5.86655 8.26896 5.83321C8.16896 5.83321 8.10229 5.73321 8.13562 5.63321C8.13562 5.53322 8.23562 5.46655 8.33562 5.49988C8.43562 5.53322 8.50229 5.63322 8.46896 5.69988Z"
          fill="#06038D"
        />
        <path
          d="M7.86947 5.66642C7.86947 5.76642 7.8028 5.83308 7.73613 5.86642C7.63613 5.86642 7.56947 5.79975 7.53613 5.73309C7.53613 5.63309 7.6028 5.56642 7.66947 5.53309C7.76947 5.49975 7.86947 5.56642 7.86947 5.66642Z"
          fill="#06038D"
        />
        <path
          d="M8.00293 8.5C8.27907 8.5 8.50293 8.27614 8.50293 8C8.50293 7.72386 8.27907 7.5 8.00293 7.5C7.72679 7.5 7.50293 7.72386 7.50293 8C7.50293 8.27614 7.72679 8.5 8.00293 8.5Z"
          fill="#06038D"
        />
        <path
          d="M8.00319 5.66699L7.93652 7.10033L8.00319 8.00033L8.10319 7.10033L8.00319 5.66699Z"
          fill="#06038D"
        />
        <path
          d="M7.40234 5.7334L7.70234 7.16673L8.00234 8.00007L7.86901 7.10006L7.40234 5.7334Z"
          fill="#06038D"
        />
        <path
          d="M6.83594 5.9668L7.5026 7.2668L8.0026 8.00013L7.63594 7.1668L6.83594 5.9668Z"
          fill="#06038D"
        />
        <path
          d="M6.36914 6.33301L7.33581 7.43301L8.00247 7.99967L7.43581 7.29967L6.36914 6.33301Z"
          fill="#06038D"
        />
        <path
          d="M6.00293 6.83301L7.20293 7.63301L8.00293 7.99967L7.2696 7.46634L6.00293 6.83301Z"
          fill="#06038D"
        />
        <path
          d="M5.76953 7.39941L7.1362 7.83275L8.00286 7.99941L7.16953 7.69941L5.76953 7.39941Z"
          fill="#06038D"
        />
        <path
          d="M5.66992 8.00026L7.13659 8.06693L8.00326 8.00026L7.13659 7.93359L5.66992 8.00026Z"
          fill="#06038D"
        />
        <path
          d="M5.76953 8.6L7.16953 8.3L8.00286 8L7.1362 8.16667L5.76953 8.6Z"
          fill="#06038D"
        />
        <path
          d="M6.00293 9.16667L7.2696 8.53333L8.00293 8L7.20293 8.36667L6.00293 9.16667Z"
          fill="#06038D"
        />
        <path
          d="M6.36914 9.63333L7.43581 8.7L8.00247 8L7.33581 8.56667L6.36914 9.63333Z"
          fill="#06038D"
        />
        <path
          d="M6.83594 10.0333L7.63594 8.8L8.0026 8L7.5026 8.73333L6.83594 10.0333Z"
          fill="#06038D"
        />
        <path
          d="M7.40234 10.2667L7.86901 8.9L8.00234 8L7.70234 8.83333L7.40234 10.2667Z"
          fill="#06038D"
        />
        <path
          d="M8.00319 10.3333L8.10319 8.9L8.00319 8L7.93652 8.9L8.00319 10.3333Z"
          fill="#06038D"
        />
        <path
          d="M8.60293 10.2667L8.33626 8.83333L8.00293 8L8.1696 8.9L8.60293 10.2667Z"
          fill="#06038D"
        />
        <path
          d="M9.1696 10.0333L8.53626 8.73333L8.00293 8L8.40293 8.83333L9.1696 10.0333Z"
          fill="#06038D"
        />
        <path
          d="M9.6696 9.63333L8.70293 8.56667L8.00293 8L8.60293 8.7L9.6696 9.63333Z"
          fill="#06038D"
        />
        <path
          d="M10.0363 9.16667L8.83626 8.36667L8.00293 8L8.73626 8.53333L10.0363 9.16667Z"
          fill="#06038D"
        />
        <path
          d="M10.2696 8.6L8.90293 8.16667L8.00293 8L8.8696 8.3L10.2696 8.6Z"
          fill="#06038D"
        />
        <path
          d="M10.3363 7.99941L8.90293 7.89941L8.00293 7.99941L8.90293 8.06608L10.3363 7.99941Z"
          fill="#06038D"
        />
        <path
          d="M10.2696 7.39941L8.8696 7.69941L8.00293 7.99941L8.90293 7.83275L10.2696 7.39941Z"
          fill="#06038D"
        />
        <path
          d="M10.0363 6.83301L8.73626 7.46634L8.00293 7.99967L8.83626 7.63301L10.0363 6.83301Z"
          fill="#06038D"
        />
        <path
          d="M9.6696 6.36621L8.60293 7.29954L8.00293 7.99954L8.70293 7.43288L9.6696 6.36621Z"
          fill="#06038D"
        />
        <path
          d="M9.1696 5.9668L8.40293 7.20013L8.00293 8.00013L8.53626 7.2668L9.1696 5.9668Z"
          fill="#06038D"
        />
        <path
          d="M8.63626 5.7334L8.1696 7.10006L8.00293 8.00007L8.33626 7.16673L8.63626 5.7334Z"
          fill="#06038D"
        />
        <path
          d="M8.00013 0C4.82845 0 2.08795 1.84578 0.793945 4.52175H15.2063C13.9123 1.84578 11.1718 0 8.00013 0Z"
          fill="#FF9811"
        />
        <path
          d="M8.00013 16.0003C11.1718 16.0003 13.9123 14.1545 15.2063 11.4785H0.793945C2.08795 14.1545 4.82845 16.0003 8.00013 16.0003Z"
          fill="#6DA544"
        />
      </g>
      <defs>
        <clipPath id="clip0_764_10262">
          <rect width="16" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};
