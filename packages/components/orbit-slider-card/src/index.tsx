/* istanbul ignore file */

import React from "react";
import type { TagProps } from "@cspl/tag";
import Tag from "@cspl/tag";
import LinkButton from "@cspl/link-button";

export interface OrbitSliderCardProps {
  title?: string;
  caption?: string;
  tag?: TagProps;
  description?: string;
  cta?: {
    text: string;
    redirection?: string;
    rightIcon?: string | undefined;
  };
  onClick?: (
    e: React.MouseEvent<HTMLAnchorElement>,
    cta: { text: string; redirection?: string },
  ) => void;
}

const OrbitSliderCard: React.FC<OrbitSliderCardProps> = ({
  title,
  caption,
  tag,
  description,
  cta,
  onClick,
}) => {
  return (
    <div
      onClick={() =>
        onClick?.(
          undefined as unknown as React.MouseEvent<HTMLAnchorElement>,
          cta ?? { text: "", redirection: "", rightIcon: "" },
        )
      }
      className="rounded-xl bg-white-500 flex flex-col w-36 h-22.5 overflow-hidden"
    >
      <div className="p-80 pb-60 flex flex-col items-start justify-between gap-1">
        <div className="flex items-start justify-between gap-1 w-full">
          <div className="flex flex-col mb-[0.5px]">
            <div className="flex items-center gap-1">
              <p className="font-semibold text-fs-130 text-slate-900 line-clamp-1">
                {title}
              </p>
              {tag && <Tag {...tag} mode="light" size="small" />}
            </div>
            <p className="text-3xs text-slate-500">{caption}</p>
          </div>
        </div>
        <p className="font-semibold text-fs-130 text-slate-900">
          {description}
        </p>
      </div>
      <div className="bg-brand-blue-50 py-2 pl-2 h-240 flex items-center justify-start">
        <LinkButton
          widgetHeader={{
            cta: {
              text: cta?.text,
              trailingIcon: cta?.rightIcon ? "arrow-right-filled" : "",
            },
          }}
          size="sm"
          onLinkClick={(e) =>
            onClick?.(e, cta ?? { text: "", redirection: "", rightIcon: "" })
          }
        />
      </div>
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default OrbitSliderCard;
