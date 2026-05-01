/* istanbul ignore file */
import React from "react";
import { cn } from "@/utils/cn";
import { Actions } from "@/utils/action";

export interface BreadcrumbItemRedirection {
  action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
  data: {
    url?: string;
    isSeo?: boolean;
  };
  buTag?: string;
}

export interface BreadcrumbItem {
  id: string;
  text: string;
  redirection?: BreadcrumbItemRedirection;
}

export interface BreadcrumbListProps {
  items: BreadcrumbItem[];
  onItemClick?: (
    e: React.MouseEvent<HTMLAnchorElement | HTMLSpanElement>,
    item: BreadcrumbItem,
    index: number,
  ) => void;
  addSchema?: boolean;
  selectedItemIndex?: number;
  configuration?: {
    theme?: "light" | "dark";
  };
}

const injectJsonLdScript = (id: string, json: string) => {
  if (!json) return null;
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
};

const generateBreadcrumbSchema = (breadCrumbs: BreadcrumbItem[] = []) => {
  const dynamicItemList = breadCrumbs.map((bc, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@id": `${bc.redirection?.data?.url}`,
      name: bc.text,
    },
  }));
  if (dynamicItemList.length > 0) {
    const lastItem = dynamicItemList[dynamicItemList.length - 1];
    if (lastItem?.item && "@id" in lastItem.item) {
      delete (lastItem?.item as Record<string, unknown>)["@id"];
    }
  }

  return JSON.stringify({
    "@context": "http://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: dynamicItemList,
  });
};

const BreadcrumbList: React.FC<BreadcrumbListProps> = ({
  items,
  onItemClick,
  addSchema = true,
  selectedItemIndex = 0,
  configuration,
}) => {
  if (!items || items.length === 0) {
    return null;
  }

  const { theme = "light" } = configuration || {};
  const isDarkMode = theme === "dark";

  const resolvedSelectedItemIndex =
    selectedItemIndex >= 0 ? selectedItemIndex : items.length - 1;

  return (
    <>
      <style>
        {`
          .breadcrumb-scroll-container::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>
      {addSchema &&
        injectJsonLdScript(
          "breadcrumbSchema",
          generateBreadcrumbSchema(items || []),
        )}
      <div
        className={cn(
          "flex flex-col w-full items-start gap-2.5 px-3 py-4 sm:px-400 lg:px-880 md:py-240",
        )}
      >
        <div
          className="breadcrumb-scroll-container inline-flex items-center relative overflow-x-auto overflow-y-hidden w-full"
          style={{
            scrollbarWidth: "none" /* Firefox */,
            msOverflowStyle: "none" /* IE and Edge */,
            WebkitOverflowScrolling: "touch" /* iOS smooth scrolling */,
          }}
        >
          {items.map((item, index) => {
            const isSelected = index === resolvedSelectedItemIndex;
            const hasRedirection =
              item?.redirection?.action === Actions.DEEP_LINK &&
              item?.redirection?.data?.url;

            const textColor = isDarkMode
              ? isSelected
                ? "text-white-alpha-60"
                : "text-white"
              : isSelected
                ? "text-slate-900"
                : "text-slate-500";

            const content = (
              <div
                className={cn(
                  "inline-flex items-center gap-1 relative flex-[0_0_auto]",
                  textColor,
                  "font-normal text-base leading-6 whitespace-nowrap",
                )}
              >
                {hasRedirection ? (
                  <a
                    href={item?.redirection?.data?.url}
                    onClick={(e) => onItemClick?.(e, item, index)}
                    className={cn(
                      "relative flex items-center justify-center w-fit",
                      textColor,
                      "hover:underline cursor-pointer",
                    )}
                  >
                    {item.text}
                  </a>
                ) : (
                  <span className="relative flex items-center justify-center w-fit">
                    {item.text}
                  </span>
                )}
              </div>
            );

            return (
              <React.Fragment key={item.id || index}>
                {content}
                {!isSelected && (
                  <div className="inline-flex flex-col items-center gap-2.5 px-3 py-0 relative flex-[0_0_auto]">
                    <div
                      className={cn(
                        "relative flex items-center justify-center w-fit",
                        "font-normal text-base leading-6 whitespace-nowrap",
                        isDarkMode ? "text-white-alpha-40" : "text-slate-400",
                      )}
                    >
                      /
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default BreadcrumbList;
