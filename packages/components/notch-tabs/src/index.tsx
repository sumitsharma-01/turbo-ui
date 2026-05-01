import React, { useRef, useState, useEffect } from "react";
import { cn } from "@/utils/cn";
import { Actions } from "@/utils/action";

export interface Redirection {
  action: "DEEP_LINK" | "BOTTOM_SHEET" | "FULL_PAGE_MODAL";
  data: Record<string, unknown>;
  ga: Record<string, unknown>;
}

export interface Media {
  url: string;
  alt?: string;
  type?: string;
  lazy?: boolean;
}

export interface NotchTabItem {
  id: string;
  key: string;
  text: string;
  media?: Media;
  redirection?: Redirection;
}

export interface NotchTabsProps {
  items: NotchTabItem[];
  /** Selected tab index; omit for no default selection (no blue sliding indicator). */
  activeIndex?: number;
  onTabChange?: (
    index: number,
    item: NotchTabItem,
    event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
  ) => void;
  className?: string;
  showIcon?: boolean;
  animationDuration?: number;
  ImageLoader?: React.ComponentType<
    React.ImgHTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      fill?: boolean;
      width?: number;
      height?: number;
    }
  >;
}

const NotchTabs: React.FC<NotchTabsProps> = ({
  items = [],
  activeIndex,
  onTabChange,
  className,
  showIcon = true,
  animationDuration = 300,
  ImageLoader,
}) => {
  const tabRefs = useRef<(HTMLButtonElement | HTMLAnchorElement | null)[]>([]);
  const [indicatorStyle, setIndicatorStyle] = useState({ width: 0, left: 0 });

  useEffect(() => {
    if (activeIndex === undefined || activeIndex < 0) {
      return;
    }
    const activeEl = tabRefs.current[activeIndex];
    if (activeEl) {
      const { offsetWidth, offsetLeft } = activeEl;
      setIndicatorStyle({ width: offsetWidth, left: offsetLeft });
    }
  }, [activeIndex]);

  const handleClick = (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
    idx: number,
    item: NotchTabItem,
  ) => {
    if (idx !== activeIndex) {
      onTabChange?.(idx, item, e);
    }
  };

  return (
    <div
      className={cn(
        "relative flex overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden w-full gap-auto",
        className,
      )}
    >
      {items?.map((item, idx) => {
        // Extract deepLinkUrl from redirection data (similar to slider-grid pattern)
        const deepLinkUrl =
          item.redirection?.action === Actions.DEEP_LINK
            ? ((item.redirection?.data as unknown as { url?: string })?.url ??
              undefined)
            : undefined;

        // Use anchor tag if deepLinkUrl exists, otherwise button (similar to slider-grid pattern)
        const Container: React.ElementType = deepLinkUrl ? "a" : "button";

        return (
          <Container
            key={item.id || idx}
            ref={(el: HTMLButtonElement | HTMLAnchorElement | null) => {
              tabRefs.current[idx] = el;
            }}
            {...(deepLinkUrl ? { href: deepLinkUrl } : { type: "button" })}
            className={cn(
              "basis-31 flex shrink-0 flex-col items-center justify-center gap-2 outline-none cursor-pointer pt-3 transition-colors duration-300",
              (activeIndex === undefined || idx !== activeIndex) &&
                "border-b-2 border-gray-100 ",
            )}
            onClick={(e) => handleClick(e, idx, item)}
          >
            {showIcon &&
              item.media?.url &&
              (ImageLoader ? (
                <ImageLoader
                  src={item.media.url}
                  alt={item.media.alt || item.text}
                  fill={false}
                  width={64}
                  height={48}
                  className="object-contain h-12 w-16"
                  loading={item.media.lazy ? "lazy" : "eager"}
                  data-testid={`notch-tab-icon-${idx}`}
                />
              ) : (
                <img
                  src={item.media.url}
                  alt={item.media.alt || item.text}
                  width={64}
                  height={48}
                  className="object-contain h-12 w-16"
                  loading={item.media.lazy ? "lazy" : "eager"}
                  data-testid={`notch-tab-icon-${idx}`}
                />
              ))}
            <p
              className="whitespace-nowrap text-slate-900 leading-5! text-center text-base font-medium flex flex-col gap-3"
              data-testid={`notch-tab-title-${idx}`}
            >
              {item.text}
              <span className="h-1 w-full bg-transparent" />
            </p>
          </Container>
        );
      })}

      {/* Sliding Indicator — omit when activeIndex unset (no default selection) */}
      {activeIndex !== undefined && activeIndex >= 0 && (
        <div
          className="absolute bottom-0 h-1 bg-brand-blue-300 rounded-t transition-all"
          style={{
            width: `${indicatorStyle.width}px`,
            left: `${indicatorStyle.left}px`,
            transitionDuration: `${animationDuration}ms`,
          }}
        />
      )}
    </div>
  );
};

export { NotchTabs };
export default NotchTabs;
