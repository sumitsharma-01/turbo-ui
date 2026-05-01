import SeoSectionStaticText from "@cspl/seo-section-static-text";
import React from "react";
import {
  containerClass,
  dividerClass,
  headerRowClass,
  headingClass,
} from "./styles";
import type { PageCaptionProps } from "./types";

const PageCaption: React.FC<PageCaptionProps> = ({
  title,
  description,
  isCollapsable = true,
  onReadMoreClick,
  children,
}) => {
  // Check if title contains HTML tags
  const isHtmlTitle = typeof title === "string" && title.trim().startsWith("<");

  return (
    <div className={containerClass}>
      {/* Heading row */}
      {title && (
        <div className={headerRowClass}>
          {isHtmlTitle ? (
            <span
              className={`prose prose-sm max-w-full ${headingClass} prose-p:m-0 prose-h1:m-0 prose-h2:m-0 prose-h3:m-0 prose-h4:m-0 prose-h5:m-0 prose-h6:m-0 *:text-fs-130 *:font-semibold *:text-slate-600`}
              dangerouslySetInnerHTML={{ __html: title }}
            />
          ) : (
            <h1 className={headingClass}>{title}</h1>
          )}
          <div className={dividerClass}>
            <div
              className="absolute inset-0 border-slate-500 border-t-[0.0625rem] border-dashed
            [border-image-source:repeating-linear-gradient(to_right,#94a3b8_0,#94a3b8_0.125rem,transparent_0.125rem,transparent_0.25rem)]
            [border-image-slice:1] [border-image-repeat:round] mask-[linear-gradient(to_right,black_0%,rgba(255,255,255,0.05)_100%)]
            [-webkit-mask-image:linear-gradient(to_right,black_0%,rgba(255,255,255,0.05)_100%)]"
            />
          </div>
        </div>
      )}

      {/* Description - SeoSectionStaticText handles its own padding and link button */}
      {description && (
        <div className="-mx-120 -mt-120">
          <SeoSectionStaticText
            configuration={{
              isCollapsable,
              theme: "light",
              backgroundColor: "transparent",
              lineClamp: 1,
              size: "compact",
            }}
            isInlineButton={true}
            ATF={description}
            onItemClick={onReadMoreClick}
          >
            {children}
          </SeoSectionStaticText>
        </div>
      )}
    </div>
  );
};

export type { PageCaptionProps };
export default PageCaption;
