/* istanbul ignore file - added for now */
import Button from "@cspl/button";
import IconButton from "@cspl/icon-button";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

type SnackbarTitle = {
  text: string;
  color: string;
};

type SnackbarCta = {
  leftIcon?: string;
  redirection?: {
    action?: string;
    data?: Record<string, unknown>;
    ga?: {
      eventAction?: string;
      eventLabel?: string;
    };
    pageUrl?: string;
    showBlockingDeferredLoader?: {
      loadingText?: string;
    };
  };
  title?: string;
  text?: string;
};

type SnackbarProps = {
  id?: string;
  title: SnackbarTitle;
  description: string;
  carImage?: string;
  imageAlt?: string;
  themeColor?: string;
  cta?: SnackbarCta;
  onClose?: () => void;
  onAction?: () => void;
  /**
   * Optional tuple of [startColor, endColor] for the bottom accent rail.
   * Colors are injected into a 90deg linear-gradient with fixed stops
   * at 25.96% and 100% respectively.
   */
  linearGradient?: [string, string];
};

const snackbarVariants = cva(
  // Tailwind-only classes using tokens from tailwind.config.ts (no arbitrary values)
  "relative overflow-hidden inline-flex h-800 items-center gap-120 rounded-160 bg-slate-950 pr-100 pl-0 w-full",
);

const railVariants = cva(
  "grid h-800 w-600 shrink-0 place-items-center rounded-s-160 bg-white",
);

const fontBase = "text-3xs font-semibold tracking-wide uppercase";

const Snackbar: React.FC<
  SnackbarProps & VariantProps<typeof snackbarVariants>
> = ({
  title,
  description,
  carImage,
  imageAlt,
  onClose,
  onAction,
  cta,
  // themeColor,
  linearGradient,
}) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={snackbarVariants()}
      style={{
        boxShadow: "0 6px 8px 0 rgba(0, 0, 0, 0.25)",
      }}
    >
      <div data-testid="snackbar-rail" className={railVariants()}>
        {carImage ? (
          <img
            src={carImage}
            alt={imageAlt ?? ""}
            className="h-480 w-480 object-contain"
          />
        ) : (
          <div aria-hidden className="h-20 w-20 rounded-md bg-black/10" />
        )}
      </div>

      <div className="flex flex-col w-full h-full">
        <div className="flex flex-row w-full h-760 gap-140">
          <div className="flex-1 min-w-0 flex flex-col justify-center py-0">
            <div className="break-words text-fs-130 text-white-500 w-full relative">
              <span
                className={`${fontBase} line-clamp-1 absolute -top-20 left-0 translate-y-[-100%]`}
                style={{ color: title?.color }}
              >
                {title?.text}
              </span>
              <p className="line-clamp-2">{description}</p>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-80">
            <div className="flex items-center size-520">
              <Button
                onClick={onAction}
                cta={{
                  text: cta?.text ?? cta?.title ?? "View",
                  variant: "white",
                  size: "small",
                }}
              />
            </div>

            <IconButton
              ariaLabel="Close"
              onClick={onClose}
              showBorder={false}
              icon="cross-large-filled"
            />
          </div>
        </div>

        <div
          aria-hidden
          className="pointer-events-none left-600 h-80 absolute bottom-0 w-full"
          style={{
            backgroundImage: `linear-gradient(90deg, ${
              linearGradient?.[0] ??
              "var(--lego-color-surface-brand-primary-disabled, #C6C1FF)"
            } 25.96%, ${linearGradient?.[1] ?? "#020618"} 100%)`,
          }}
        />
      </div>
    </div>
  );
};

//export default Snackbar;
export default Snackbar;
