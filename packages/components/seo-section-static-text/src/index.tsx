import { cn } from "@/utils/cn";
import { widgetContainerClass } from "@/utils/widget-common-styles";
import LinkButton from "@cspl/link-button";
import React, { useState, useRef, useEffect } from "react";
import type { SeoSectionStaticTextProps } from "./types";

const SeoSectionStaticText: React.FC<SeoSectionStaticTextProps> = ({
  configuration,
  ATF,
  onItemClick,
  isInlineButton = true,
  children,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [needsCollapsing, setNeedsCollapsing] = useState(true);
  const contentRef = useRef<HTMLDivElement>(null);

  // Detect if content is actually being truncated
  useEffect(() => {
    if (configuration?.isCollapsable && contentRef.current) {
      const el = contentRef.current;
      // Only set to false if we can confirm content fits (both values must be non-zero)
      // In JSDOM, both are 0, so we keep the default true to maintain test compatibility
      if (el.scrollHeight > 0 && el.clientHeight > 0) {
        setNeedsCollapsing(el.scrollHeight > el.clientHeight);
      }
    }
  }, [ATF, configuration?.isCollapsable, configuration?.lineClamp]);
  const isDarkTheme = configuration?.theme === "dark";
  const backgroundColor = configuration?.backgroundColor;
  const isCompact = configuration?.size === "compact";
  const className = configuration?.className;

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
    onItemClick?.();
  };

  // Size-based prose classes (Mobile - Default)
  const sizeClasses = isCompact
    ? "prose-h1:text-fs-150 prose-h2:text-fs-150 prose-h3:text-fs-130 prose-h4:text-fs-110 prose-p:text-fs-110 prose-li:text-fs-110"
    : "prose-h1:text-fs-190 prose-h2:text-fs-190 prose-h3:text-fs-150 prose-h4:text-sm prose-p:text-sm prose-li:text-sm";

  const desktopTypography = isCompact
    ? "md:prose-h1:text-3xl md:prose-h2:text-fs-260 md:prose-h3:text-2xl md:prose-h4:text-fs-200 md:prose-p:text-fs-130 md:prose-li:text-fs-130"
    : "md:prose-h1:text-6xl md:prose-h2:text-5xl md:prose-h3:text-4xl md:prose-h4:text-3xl md:prose-p:text-base md:prose-li:text-base";

  // Theme-aware prose classes
  const proseClasses =
    className ??
    cn(
      // Base prose styles (overflow-x-auto lets wide tables scroll within the container)
      "prose prose-sm w-full max-w-full overflow-x-auto",
      // Headings
      "prose-headings:font-semibold prose-headings:mt-0 prose-h2:mb-0",
      // Paragraphs
      "prose-p:mb-[8px] prose-p:mt-0",
      // Lists (ul, ol, li)
      "prose-ul:my-[8px] prose-ul:pl-[20px] prose-ol:my-[8px] prose-ol:pl-[20px] prose-li:mb-[8px] prose-li:mt-0",
      // Strong/Bold
      "prose-strong:font-semibold",
      // Emphasis/Italic
      "prose-em:italic",
      // Anchor tags
      "prose-a:text-brand-blue-300 prose-a:no-underline hover:prose-a:underline",
      // Table styling
      "prose-table:w-full prose-table:border-collapse prose-table:my-[8px] prose-table:border prose-th:p-[8px] prose-th:text-left prose-th:font-semibold prose-th:border prose-td:p-[8px] prose-td:border",
      // Blockquote
      "prose-blockquote:border-l-4 prose-blockquote:pl-[16px] prose-blockquote:my-[8px] prose-blockquote:italic",
      // Code (inline and block)
      "prose-code:px-[4px] prose-code:py-[2px] prose-code:rounded prose-code:text-fs-110 prose-pre:p-[12px] prose-pre:rounded prose-pre:my-[8px] prose-pre:overflow-x-auto",
      // Horizontal rule
      "prose-hr:my-[16px] prose-hr:border-t",
      // Images
      "prose-img:my-[8px] prose-img:max-w-full prose-img:h-auto prose-img:rounded",
      // Figure and figcaption
      "prose-figure:my-[8px] prose-figcaption:text-center prose-figcaption:text-fs-110 prose-figcaption:mt-[4px]",
      // Generic div/element spacing
      "[&>div]:mb-[8px] [&>div]:mt-0 [&>*]:mb-[8px] [&>*]:mt-0",
      sizeClasses,
      desktopTypography,
      isDarkTheme
        ? [
            "prose-invert",
            // Text colors
            "prose-p:text-white prose-li:text-white prose-headings:text-white prose-strong:text-white prose-em:text-white",
            // Anchor
            "prose-a:text-brand-blue-200",
            // Table
            "prose-table:border-gray-700 prose-th:text-white prose-th:border-gray-700 prose-td:text-white prose-td:border-gray-700",
            // Blockquote
            "prose-blockquote:border-gray-600 prose-blockquote:text-gray-300",
            // Code
            "prose-code:bg-gray-800 prose-code:text-gray-200 prose-pre:bg-gray-800 prose-pre:text-gray-200",
            // HR
            "prose-hr:border-gray-700",
            // Figcaption
            "prose-figcaption:text-gray-400",
          ]
        : [
            "prose-neutral",
            // Text colors
            "prose-p:text-slate-500 prose-li:text-slate-500 prose-strong:text-slate-700 prose-em:text-slate-500 md:prose-headings:text-slate-900",
            // Table
            "prose-table:border-gray-200 prose-th:text-slate-700 prose-th:border-gray-200 prose-td:text-slate-500 prose-td:border-gray-200",
            // Blockquote
            "prose-blockquote:border-gray-300 prose-blockquote:text-slate-600",
            // Code
            "prose-code:bg-gray-100 prose-code:text-slate-700 prose-pre:bg-gray-100 prose-pre:text-slate-700",
            // HR
            "prose-hr:border-gray-200",
            // Figcaption
            "prose-figcaption:text-slate-500",
          ],
      className,
    );

  // If not collapsible, always show full content
  if (!configuration?.isCollapsable) {
    return (
      <div
        className={cn(
          widgetContainerClass({
            padding: configuration?.padding || "default",
            theme: isDarkTheme ? "dark" : "light",
          }),
          isDarkTheme ? "bg-black" : "bg-white",
        )}
        style={backgroundColor ? { backgroundColor } : undefined}
      >
        <div
          className={proseClasses}
          dangerouslySetInnerHTML={{ __html: ATF }}
        />
        {children && <div className="w-full">{children}</div>}
      </div>
    );
  }

  // Collapsible functionality
  const buttonElement = (isExpanded: boolean) => {
    return (
      <LinkButton
        size={isCompact ? "xs" : "sm"}
        tone={isDarkTheme ? "inverse" : "brand"}
        widgetHeader={{
          cta: {
            text: isExpanded ? "Read less" : "Read more",
            trailingIcon: "",
            // !isExpanded && isInline
            //   ? "chevron-right-outline text-xs mt-20"
            //   : "",
          },
        }}
        onLinkClick={handleToggle}
      />
    );
  };

  return (
    <div
      className={cn(
        widgetContainerClass({
          padding: configuration?.padding || "default",
          theme: isDarkTheme ? "dark" : "light",
        }),
        isDarkTheme ? "bg-black" : "bg-white",
      )}
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      {isInlineButton && !isExpanded ? (
        // Inline button only when collapsed
        <div className="flex items-start gap-80">
          <div
            ref={contentRef}
            className={cn(
              proseClasses,
              `line-clamp-${configuration?.lineClamp || 2}`,
              "flex-1",
            )}
            dangerouslySetInnerHTML={{ __html: ATF }}
          />
          {needsCollapsing && (
            <div className={cn("shrink-0", isCompact ? "flex" : "self-end")}>
              {buttonElement(isExpanded)}
            </div>
          )}
        </div>
      ) : (
        // Normal layout when expanded or when inlineButton is false
        <>
          <div
            ref={!isExpanded ? contentRef : undefined}
            className={cn(
              proseClasses,
              !isExpanded && `line-clamp-${configuration?.lineClamp || 2}`,
            )}
            dangerouslySetInnerHTML={{ __html: ATF }}
          />
          {children && isExpanded && <div className="mt-80">{children}</div>}
          {needsCollapsing && (
            <div className="mt-80">{buttonElement(isExpanded)}</div>
          )}
        </>
      )}
    </div>
  );
};

export default SeoSectionStaticText;
export type {
  SeoSectionConfiguration,
  SeoSectionContract,
  SeoSectionData,
  SeoSectionStaticTextProps,
} from "./types";
export { SeoSectionStaticText };
