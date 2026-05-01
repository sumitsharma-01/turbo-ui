import React, { useMemo, useState, Suspense, Fragment } from "react";
import { createPortal } from "react-dom";
import SliderGrid, {
  type SliderGridItem,
  type SliderGridProps,
} from "@cspl/slider-grid";

const LazyVideoPlayer = React.lazy(() => import("@cspl/video-player"));

interface StorySliderProps extends SliderGridProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onPrevious?: (e: React.SyntheticEvent, item: any, index: number) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onNext?: (e: React.SyntheticEvent, item: any, index: number) => void;
}

const StorySlider: React.FC<StorySliderProps> = ({
  widgetHeader,
  items,
  configuration,
  // className,
  cta,
  onPrevious,
  onNext,
  onView,
  onItemClick,
}) => {
  const normalizedItems = useMemo<(SliderGridItem | undefined)[][]>(() => {
    if (!items || items.length === 0) return [];

    return Array.isArray(items[0])
      ? (items as (SliderGridItem | undefined)[][])
      : [items as (SliderGridItem | undefined)[]];
  }, [items]);

  const [selectedStory, setSelectedStory] = useState<{
    initialStoryIndex: number;
    title: string;
    description: string;
  } | null>(null);

  const videoEntries = useMemo(() => {
    const entries: { rowIndex: number; itemIndex: number; src: string }[] = [];
    (normalizedItems ?? []).forEach((row, rowIndex) => {
      (row ?? []).forEach((item, itemIndex) => {
        const media = (item?.media ?? {}) as unknown as { videoUrl?: string };
        const src = media?.videoUrl;
        if (typeof src === "string" && src) {
          entries.push({ rowIndex, itemIndex, src });
        }
      });
    });
    return entries;
  }, [normalizedItems]);

  const storySources = useMemo(
    () => videoEntries.map((v) => v.src),
    [videoEntries],
  );

  // Build a flattened items array aligned with storySources for the player
  const videoItemsForPlayer = useMemo(
    () =>
      videoEntries.map(({ rowIndex, itemIndex }) => {
        const item = normalizedItems?.[rowIndex]?.[itemIndex];
        const media = (item?.media ?? {}) as unknown as {
          url?: string;
          fallbackUrl?: string;
          alt?: string;
          type?: string;
          videoUrl?: string;
          thumbnailUrl?: string;
          id?: string;
          lazy?: boolean;
        };
        const safeTitle = item?.title ? { text: item.title.text } : undefined;
        const safeDescription = item?.description
          ? { text: item.description.text }
          : undefined;
        return {
          title: safeTitle,
          description: safeDescription,
          media: {
            url: media?.url,
            fallbackUrl: media?.fallbackUrl,
            alt: media?.alt,
            type: media?.type,
            videoUrl: media?.videoUrl,
            thumbnailUrl: media?.thumbnailUrl,
            id: media?.id ?? "",
            lazy: media?.lazy,
          },
        };
      }),
    [normalizedItems, videoEntries],
  );

  const onClick = (
    _e: React.MouseEvent<HTMLDivElement>,
    item: SliderGridItem,
    rowIndex: number,
    itemIndex: number,
  ) => {
    const matchIndex = videoEntries.findIndex(
      (v) => v.rowIndex === rowIndex && v.itemIndex === itemIndex,
    );
    if (matchIndex === -1) return;

    onItemClick?.(_e, item, matchIndex, matchIndex);

    setSelectedStory({
      initialStoryIndex: matchIndex,
      title: item?.title?.text ?? "",
      description: item?.description?.text ?? "",
    });
  };

  return (
    <Fragment>
      <SliderGrid
        widgetHeader={widgetHeader}
        configuration={configuration}
        items={normalizedItems}
        cta={cta}
        onItemClick={onClick}
        onView={onView}
      />
      {selectedStory &&
        storySources.length > 0 &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 bg-black"
            style={{
              zIndex: 9999,
              height: "100dvh",
              minHeight: "-webkit-fill-available",
            }}
          >
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center text-white"></div>
              }
            >
              <LazyVideoPlayer
                src={storySources}
                items={videoItemsForPlayer}
                variant="fullscreen"
                type="story"
                onClose={() => setSelectedStory(null)}
                videoPlayerProps={{
                  playing: true,
                  controls: false,
                  autoPlay: true,
                }}
                initialStoryIndex={selectedStory.initialStoryIndex}
                onPrev={onPrevious}
                onNext={onNext}
              />
            </Suspense>
          </div>,
          document.body,
        )}
    </Fragment>
  );
};

// Default export for convenience (still tree-shakable)
export default StorySlider;
