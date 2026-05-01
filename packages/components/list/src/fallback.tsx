/* istanbul ignore file */
import React, { useMemo } from "react";
import { cn } from "@/utils/cn";
import type { ListProps, ListSize } from "./types";
import { Modes } from "@/utils/mode";
import {
  rootClass,
  headerTitleClass,
  headerDescriptionClass,
  rowClass,
  contentColClass,
  imageSizeClass,
} from "./styles";

const SkeletonBlock: React.FC<{
  widthClass?: string;
  heightClass?: string;
  roundedClass?: string;
  className?: string;
}> = ({
  widthClass = "w-full",
  heightClass = "h-80",
  roundedClass = "rounded-80",
  className,
}) => (
  <div
    className={cn(
      "animate-pulse bg-slate-200 dark:bg-slate-700",
      widthClass,
      heightClass,
      roundedClass,
      className,
    )}
  />
);

const ListFallback: React.FC<ListProps> = (props) => {
  const { configuration, items } = props;

  const resolvedMode = useMemo(() => {
    const theme = configuration?.theme?.toLowerCase();
    return theme === Modes.Dark ? Modes.Dark : Modes.Light;
  }, [configuration?.theme]);

  const backgroundColor = configuration?.backgroundColor;
  const bgStyle = useMemo(() => {
    const style: React.CSSProperties = backgroundColor
      ? { backgroundColor }
      : {};
    return style;
  }, [backgroundColor]);

  const computedSize: ListSize = useMemo(() => {
    const value = configuration?.aspectRatioValue?.toString();
    return value === "5/1" ? "small" : "large";
  }, [configuration?.aspectRatioValue]);

  const rowCount = (items?.length ?? 0) > 0 ? Math.min(items!.length, 5) : 3;

  return (
    <section
      className={cn(
        rootClass({
          theme: resolvedMode,
          addExtraPadding: !!configuration?.addExtraPadding,
        }),
      )}
      style={bgStyle}
      aria-busy="true"
      aria-live="polite"
    >
      <header className="mb-160">
        <div className="flex items-start gap-120">
          <div className="flex-1 min-w-0">
            <div className={headerTitleClass({ textMode: resolvedMode })}>
              <SkeletonBlock heightClass="h-100" widthClass="w-3/5" />
            </div>
            <div className={headerDescriptionClass({ textMode: resolvedMode })}>
              <SkeletonBlock heightClass="h-80" widthClass="w-2/5" />
            </div>
          </div>
          <div className="flex items-center gap-120 ml-auto">
            <SkeletonBlock heightClass="h-100" widthClass="w-200" />
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-100">
        {Array.from({ length: rowCount }).map((_, idx) => (
          <div
            key={idx}
            className={cn(
              rowClass({ itemMode: resolvedMode, size: computedSize }),
            )}
          >
            <div className="flex items-center justify-center overflow-hidden rounded-l-160 shrink-0 h-full">
              <div className={cn(imageSizeClass())}>
                <SkeletonBlock
                  className="h-full w-full"
                  roundedClass="rounded-0"
                />
              </div>
            </div>
            <div className={contentColClass({ size: computedSize })}>
              <SkeletonBlock heightClass="h-80" widthClass="w-4/5" />
              <SkeletonBlock heightClass="h-80" widthClass="w-2/3" />
            </div>
            <div className="ml-auto shrink-0 p-60">
              <SkeletonBlock
                heightClass="h-120"
                widthClass="w-120"
                roundedClass="rounded-full"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-240">
        <SkeletonBlock
          heightClass="h-160"
          widthClass="w-full"
          roundedClass="rounded-120"
        />
      </div>
    </section>
  );
};

export default ListFallback;
