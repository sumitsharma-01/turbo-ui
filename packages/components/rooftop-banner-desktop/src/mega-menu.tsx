import React, { useEffect, useRef } from "react";
import SliderGrid from "@cspl/slider-grid";
import LinkButton from "@cspl/link-button";
import type {
  MegaMenuProps,
  MegaMenuSection,
  MegaMenuLink,
  Redirection,
} from "./types";

export const MegaMenu: React.FC<MegaMenuProps> = ({
  sections,
  isOpen,
  onMouseEnter,
  onMouseLeave,
}) => {
  // Don't render if not open or if sections is empty
  if (!isOpen || !sections || sections.length === 0) return null;

  return (
    <div
      className="absolute left-0 right-0 top-full z-50 bg-white-500 rounded-b-xl shadow-lg transform-gpu backface-hidden"
      style={{ WebkitBackfaceVisibility: "hidden" }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      data-testid="mega-menu"
    >
      <div className="w-full max-w-[90rem] mx-auto px-120 sm:px-400 lg:px-880 py-6 max-h-[70vh] overflow-auto scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="flex gap-6 flex-wrap">
          {sections.map((section, index) => (
            <MegaMenuSection key={index} section={section} />
          ))}
        </div>
      </div>
    </div>
  );
};

const MegaMenuSection: React.FC<{ section: MegaMenuSection }> = ({
  section,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (section.type !== "links" || !section.linkGroups) return;

    const updateBorders = () => {
      const wrapper = wrapperRef.current;
      /* istanbul ignore next */
      if (!wrapper) {
        return;
      }

      const linkGroups = Array.from(wrapper.children) as HTMLElement[];
      if (linkGroups.length === 0) {
        return;
      }

      const rowMap = new Map<number, HTMLElement[]>();

      linkGroups.forEach((group) => {
        const top = group.offsetTop;
        if (!rowMap.has(top)) {
          rowMap.set(top, []);
        }
        rowMap.get(top)!.push(group);
      });

      linkGroups.forEach((group) => {
        group.style.borderLeft = "";
        group.style.borderRight = "";
        group.style.paddingLeft = "";
        group.style.paddingRight = "";
      });

      rowMap.forEach((rowGroups) => {
        rowGroups.forEach((group, idx) => {
          if (idx === 0) {
            group.style.borderLeft = "none";
            group.style.paddingLeft = "0";
          } else {
            group.style.borderLeft = "1px solid rgb(226 232 240)";
            group.style.paddingLeft = "1.5rem";
          }

          if (idx === rowGroups.length - 1) {
            group.style.paddingRight = "0";
          } else {
            group.style.paddingRight = "1.5rem";
          }
        });
      });
    };

    updateBorders();
    window.addEventListener("resize", updateBorders);
    return () => window.removeEventListener("resize", updateBorders);
  }, [section]);

  if (section.type === "slider" && section?.sliderGridConfig) {
    return (
      <div className="w-full">
        {/* Header with title and view all link */}
        {section?.title && (
          <div className="flex items-center justify-between mb-3">
            <LinkButton
              size="sm"
              tone="neutral"
              widgetHeader={{
                cta: {
                  text: section?.title,
                  trailingIcon: section?.redirection
                    ? "arrow-right-outline -rotate-45"
                    : undefined,
                  redirection: section?.redirection,
                },
              }}
            />
            {section?.viewAllLink && (
              <LinkButton
                size="sm"
                tone="brand"
                widgetHeader={{
                  cta: {
                    text: section?.viewAllLink?.title,
                    trailingIcon: "arrow-right-outline",
                    redirection: section?.viewAllLink?.redirection,
                  },
                }}
                onLinkClick={section?.viewAllLink?.onClick}
              />
            )}
          </div>
        )}

        {/* Slider Grid */}
        <div className="w-full overflow-x-auto scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <SliderGrid
            items={
              section?.sliderGridConfig?.items
                ? [section.sliderGridConfig.items]
                : undefined
            }
            configuration={{
              cardsPerView: section?.sliderGridConfig?.cardsPerView || 12.3,
              gap: section?.sliderGridConfig?.gap || 24,
              aspectRatioValue: section?.sliderGridConfig?.aspectRatio || "1/1",
              textPlacement:
                section?.sliderGridConfig?.textPlacement || "outside",
              theme: "light",
              showPadding: false,
            }}
            onItemClick={
              section?.sliderGridConfig?.onItemClick
                ? (e, item, _rowIndex, itemIndex) => {
                    section.sliderGridConfig?.onItemClick?.(e, item, itemIndex);
                  }
                : undefined
            }
            showSideNavigation={true}
          />
          <div className="w-full h-px bg-slate-300 mt-3" />
        </div>
      </div>
    );
  }

  {
    /* Link Groups */
  }
  if (section.type === "links" && section.linkGroups) {
    const showSectionHeader = Boolean(section.title);

    // Helper to render a single link section (title + links)
    const renderLinkSection = (
      group: {
        title?: string;
        redirection?: Redirection;
        links?: MegaMenuLink[];
      },
      sectionIndex: number,
    ) => (
      <div key={sectionIndex} className="flex flex-col gap-6">
        {group.title && (
          <LinkButton
            size="sm"
            tone={"neutral"}
            widgetHeader={{
              cta: {
                text: group.title,
                trailingIcon: group.redirection
                  ? "arrow-right-outline -rotate-45"
                  : undefined,
                redirection: group.redirection,
              },
            }}
          />
        )}

        {group?.links && group.links.length > 0 && (
          <div className="flex flex-col gap-3">
            {group?.links?.map((link: MegaMenuLink, linkIndex: number) => (
              <LinkButton
                key={linkIndex}
                size="sm"
                tone="grey"
                widgetHeader={{
                  cta: {
                    text: link.title,
                    trailingIcon: "arrow-right-outline -rotate-45",
                    redirection: link.redirection,
                  },
                }}
                onLinkClick={link?.onClick}
              />
            ))}
          </div>
        )}
      </div>
    );

    return (
      <>
        {showSectionHeader && (
          <div className="w-full mb-3">
            <LinkButton
              size="sm"
              tone="neutral"
              widgetHeader={{
                cta: {
                  text: section.title,
                  trailingIcon: section.redirection
                    ? "arrow-right-outline -rotate-45"
                    : undefined,
                  redirection: section.redirection,
                },
              }}
            />
          </div>
        )}
        <div ref={wrapperRef} className="contents">
          {section.linkGroups.map((group, groupIndex) => (
            <div
              key={groupIndex}
              className="flex flex-col gap-6 flex-1 min-w-71.25"
            >
              {/* If sections exist, render them stacked in the same column */}
              {group.sections && group.sections.length > 0
                ? group.sections.map((subSection, subIndex) =>
                    renderLinkSection(subSection, subIndex),
                  )
                : /* Otherwise render the group's own title + links */
                  renderLinkSection(
                    {
                      title: group.title,
                      redirection: group.redirection,
                      links: group.links,
                    },
                    0,
                  )}
            </div>
          ))}
        </div>
      </>
    );
  }

  {
    /* Image Grid */
  }
  if (section.type === "image" && section?.images) {
    return (
      <>
        {section.title && (
          <div className="w-full mb-3">
            <LinkButton
              size="sm"
              tone="neutral"
              widgetHeader={{
                cta: {
                  text: section.title,
                  trailingIcon: section.redirection
                    ? "arrow-right-outline -rotate-45"
                    : undefined,
                  redirection: section.redirection,
                },
              }}
            />
          </div>
        )}
        {section.images.map((image) => (
          <a
            key={image.iid}
            href={(image?.redirection?.data?.url as string) || "#"}
            className="block"
            onClick={(e) => {
              if (!image?.redirection?.data?.url) {
                e.preventDefault();
              }
            }}
          >
            <img
              src={image?.media?.url}
              alt={image?.media?.alt || ""}
              loading={image?.media?.lazy ? "lazy" : undefined}
              className="w-71.25 h-71.25 rounded-3xl object-cover cursor-pointer hover:opacity-90 transition-opacity"
            />
          </a>
        ))}
      </>
    );
  }

  return null;
};
