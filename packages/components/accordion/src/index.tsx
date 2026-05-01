import { cn } from "@/utils/cn";
import { cva } from "class-variance-authority";
import React, { useState } from "react";

export interface AccordionProps {
  title: string;
  description: React.ReactNode;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onToggle?: (isOpen: boolean) => void;
  disabled?: boolean;
  className?: string;
  theme?: "light" | "dark";
  leadingIcon?: string;
  leadingIconColor?: string;
}

const accordionVariants = cva("border rounded-120 overflow-hidden text-base", {
  variants: {
    theme: {
      light: "border-neutral-200 bg-white-500",
      dark: "border-neutral-700 bg-neutral-800",
    },
    disabled: {
      true: "opacity-50 cursor-not-allowed",
      false: "",
    },
  },
  defaultVariants: {
    theme: "light",
    disabled: false,
  },
});

const headerVariants = cva(
  "w-full text-left p-120 md:py-4 md:px-5 text-base rounded-120 flex items-center justify-between cursor-pointer transition-colors gap-120",
  {
    variants: {
      theme: {
        light: "text-slate-900 hover:bg-neutral-50",
        dark: "text-white hover:bg-neutral-700",
      },
      disabled: {
        true: "cursor-not-allowed hover:bg-transparent",
        false: "",
      },
    },
    defaultVariants: {
      theme: "light",
      disabled: false,
    },
  },
);

const contentVariants = cva("overflow-hidden", {
  variants: {
    theme: {
      light: "text-neutral-600",
      dark: "text-neutral-300",
    },
    isOpen: {
      true: "h-fit opacity-100",
      false: "max-h-0 opacity-0",
    },
  },
  defaultVariants: {
    theme: "light",
    isOpen: false,
  },
});

const Accordion: React.FC<AccordionProps> = ({
  title,
  description,
  isOpen: controlledIsOpen,
  defaultOpen = false,
  onToggle,
  disabled = false,
  className,
  theme = "light",
  leadingIcon,
  leadingIconColor,
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(defaultOpen);

  const isOpen =
    controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;

  const handleToggle = () => {
    if (disabled) /* istanbul ignore file */ return;

    const newIsOpen = !isOpen;

    if (controlledIsOpen === undefined) {
      setInternalIsOpen(newIsOpen);
    }

    onToggle?.(newIsOpen);
  };

  return (
    <div
      className={cn(
        accordionVariants({
          theme,
          disabled,
        }),
        className,
      )}
    >
      <div className={cn(leadingIcon && "grid grid-cols-[auto_1fr] gap-100")}>
        {leadingIcon && (
          <div className="pt-120 pl-120 md:pt-180">
            <i
              className={cn("shrink-0 text-2xl", leadingIcon)}
              style={leadingIconColor ? { color: leadingIconColor } : undefined}
            />
          </div>
        )}
        <div className={cn(!leadingIcon && "col-span-2")}>
          <button
            type="button"
            className={cn(
              headerVariants({
                theme,
                disabled,
              }),
              "clickBlur",
              leadingIcon && "pl-0!",
            )}
            onClick={handleToggle}
            disabled={disabled}
            aria-expanded={isOpen}
            aria-controls={`accordion-content-${title}`}
          >
            <span
              className={
                "font-medium text-left text-fs-150 md:text-fs-200 md:font-semibold"
              }
            >
              {title}
            </span>
            {isOpen ? (
              <svg
                className={cn(
                  "w-200 h-200 shrink-0",
                  theme === "dark" && "text-slate-500",
                )}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 12H4"
                />
              </svg>
            ) : (
              <svg
                className={cn(
                  "w-200 h-200 shrink-0",
                  theme === "dark" && "text-slate-500",
                )}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            )}
          </button>

          <div
            id={`accordion-content-${title}`}
            className={cn(
              contentVariants({
                theme,
                isOpen,
              }),
            )}
          >
            <div
              className={cn(
                "p-120 md:pb-5 md:px-4 pt-0 text-sm md:text-base font-normal",
                leadingIcon && "pl-0!",
                theme === "dark" ? "border-neutral-600" : "border-neutral-100",
              )}
            >
              {description}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accordion;
