import React, { useState, useCallback } from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/utils/cn";

export interface SwitchProps {
  size?: "default" | "small";
  disabled?: boolean;
  label?: string;
  description?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChecked?: (checked: boolean) => void;
}

const switchContainerVariants = cva(
  "flex relative items-center transition-all duration-200",
  {
    variants: {
      size: {
        default: "w-fit h-full",
        small: "w-fit h-full",
      },
      hasLabel: {
        true: "items-start gap-2",
        false: "justify-center",
      },
      disabled: {
        true: "cursor-not-allowed",
        false: "cursor-pointer",
      },
    },
    defaultVariants: {
      size: "default",
      hasLabel: false,
      disabled: false,
    },
  },
);

const switchTrackVariants = cva(
  "relative inline-flex items-center rounded-full focus:outline-none",
  {
    variants: {
      size: {
        default: "w-320 h-200",
        small: "w-240 h-160",
      },
      checked: {
        true: "bg-brand-blue-300",
        false: "bg-slate-300",
      },
      disabled: {
        true: "bg-slate-200",
        false: "",
      },
      focus: {
        true: "ring-2 ring-brand-blue-200 ring-offset-2 transition-none",
        false: "",
      },
    },
    compoundVariants: [
      {
        checked: false,
        disabled: false,
        size: "default",
        className: "bg-slate-300",
      },
      {
        checked: false,
        disabled: false,
        size: "small",
        className: "bg-slate-300",
      },
      {
        checked: false,
        disabled: true,
        className: "bg-slate-200",
      },
      {
        checked: true,
        disabled: false,
        className: "bg-brand-blue-300",
      },
      {
        checked: true,
        disabled: true,
        className: "bg-brand-blue-200",
      },
    ],
    defaultVariants: {
      size: "default",
      checked: false,
      disabled: false,
      focus: false,
    },
  },
);

const switchThumbVariants = cva(
  "absolute rounded-full transition-all duration-200 bg-white",
  {
    variants: {
      size: {
        default: "h-4 w-4",
        small: "h-3 w-3",
      },
      checked: {
        true: "",
        false: "",
      },
      disabled: {
        true: "bg-white",
        false: "",
      },
    },
    compoundVariants: [
      {
        size: "default",
        checked: false,
        className: "left-0.5",
      },
      {
        size: "default",
        checked: true,
        className: "left-[14px]",
      },
      {
        size: "small",
        checked: false,
        className: "left-0.5",
      },
      {
        size: "small",
        checked: true,
        className: "left-[10px]",
      },
    ],
    defaultVariants: {
      size: "default",
      checked: false,
      disabled: false,
    },
  },
);

const switchLabelVariants = cva("font-medium", {
  variants: {
    size: {
      default: "text-base",
      small: "text-xs",
    },
    disabled: {
      true: "text-slate-300",
      false: "text-slate-900",
    },
  },
});

const switchDescriptionVariants = cva("", {
  variants: {
    size: {
      default: "text-sm",
      small: "text-xs",
    },
    disabled: {
      true: "text-slate-300",
      false: "text-slate-900",
    },
  },
});

const Switch: React.FC<SwitchProps> = ({
  size = "default",
  disabled = false,
  label,
  description,
  checked: controlledChecked,
  defaultChecked = false,
  onChecked,
}) => {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const [focused, setFocused] = useState(false);

  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked : internalChecked;

  const handleToggle = useCallback(() => {
    if (disabled) return;

    const newChecked = !checked;

    if (!isControlled) {
      setInternalChecked(newChecked);
    }

    onChecked?.(newChecked);

    (document.activeElement as HTMLElement)?.blur();
  }, [checked, disabled, onChecked, isControlled]);

  const hasLabel = Boolean(label);

  return (
    <div
      className={cn(
        switchContainerVariants({
          size,
          hasLabel,
          disabled,
        }),
      )}
      onClick={handleToggle}
    >
      <div
        className={cn(
          switchTrackVariants({
            size,
            checked,
            disabled,
            focus: focused,
          }),
        )}
        role="switch"
        aria-checked={checked}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : 0}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        <div
          className={cn(
            switchThumbVariants({
              size,
              checked,
              disabled,
            }),
          )}
        />
      </div>

      {hasLabel && (
        <div className="flex flex-col gap-1 flex-1">
          {label && (
            <div
              className={cn(
                switchLabelVariants({
                  size,
                  disabled,
                }),
              )}
            >
              {label}
            </div>
          )}

          {description && (
            <p
              className={cn(
                switchDescriptionVariants({
                  size,
                  disabled,
                }),
              )}
            >
              {description}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Switch;
