/* istanbul ignore file */
import React, { useRef, useCallback, useState } from "react";
import Slider from "@cspl/slider";
import ReactPlayer from "react-player";
import type { MediaSliderProps } from "./types";
import { mediaCardClass, controlIconClass } from "./styles";

const MediaSlider: React.FC<MediaSliderProps> = ({
  items,
  configuration,
  onView,
  onWatch,
  ImageLoader,
}) => {
  const { aspectRatioValue = "3/4" } = configuration ?? {};
  const lastReportedThresholdRefs = useRef<Record<string, number>>({});
  const playerRefs = useRef<Record<string, HTMLVideoElement>>({});
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isReady, setIsReady] = useState(false);

  // Create common props for regular images
  const createImageProps = useCallback(
    (item: MediaSliderProps["items"][0], index: number) => ({
      src: item.media.url,
      alt: item.media.alt,
      loading: index === 0 ? ("eager" as const) : ("lazy" as const),
      className: "w-full h-full object-cover",
      onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
        if (item.media.fallbackUrl) {
          e.currentTarget.src = item.media.fallbackUrl;
        }
      },
    }),
    [],
  );

  const renderVideo = useCallback(
    (item: MediaSliderProps["items"][0], index: number) => {
      const isFirstItem = index === 0;

      return (
        <>
          {isFirstItem && (
            <div
              className={`w-full h-full object-cover ${isReady ? "!hidden" : ""}`}
            >
              {ImageLoader ? (
                <ImageLoader {...createImageProps(item, index)} />
              ) : (
                <img {...createImageProps(item, index)} />
              )}
            </div>
          )}
          <ReactPlayer
            ref={(player) => {
              if (player) {
                playerRefs.current[item.id] = player;
              }
            }}
            src={item.media.videoUrl || item.media.url}
            width="100%"
            height="100%"
            playing={index === currentSlideIndex}
            loop={true}
            muted={true}
            controls={false}
            playsInline
            className={`!object-cover ${isReady ? "" : "!hidden"}`}
            onProgress={progressHandler}
            onTimeUpdate={() => handleTimeUpdate(item.id, item)()}
          />
        </>
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [currentSlideIndex, isReady, ImageLoader, createImageProps],
  );

  const handleTimeUpdate = useCallback(
    (itemId: string, item: MediaSliderProps["items"][0]) => () => {
      if (!onWatch) return;

      const player = playerRefs.current[itemId];
      if (!player || !player.duration) return;

      const played = player.currentTime / player.duration;
      const playedPercentage = played * 100;
      const roundedPercentage = Math.floor(playedPercentage / 20) * 20;
      const isEnded = playedPercentage >= 95;
      const thresholdToReport = isEnded ? 100 : roundedPercentage;

      const lastReported = lastReportedThresholdRefs.current[itemId] ?? -1;

      if (
        thresholdToReport !== lastReported &&
        (thresholdToReport > lastReported || lastReported === 100)
      ) {
        lastReportedThresholdRefs.current[itemId] = thresholdToReport;
        onWatch(item, thresholdToReport);
      }
    },
    [onWatch],
  );

  const progressHandler = useCallback(() => {
    if (!isReady) {
      setIsReady(true);
    }
  }, [isReady]);

  return (
    <div className="w-full">
      <Slider
        cardsPerView={1}
        gap="0px"
        showDots={true}
        dotPlacement="inside"
        controls={{
          showControls: true,
          leftIcon: (
            <i
              className={`chevron-right-outline rotate-180 ${controlIconClass}`}
            />
          ),
          rightIcon: (
            <i className={`chevron-right-outline ${controlIconClass}`} />
          ),
        }}
        onView={(index) => {
          setCurrentSlideIndex(index);
          onView?.(items[index], index);
        }}
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            className={mediaCardClass}
            style={{ aspectRatio: aspectRatioValue }}
          >
            {item.media.type === "video" ? (
              renderVideo(item, index)
            ) : ImageLoader ? (
              <ImageLoader {...createImageProps(item, index)} />
            ) : (
              <img {...createImageProps(item, index)} />
            )}
          </div>
        ))}
      </Slider>
    </div>
  );
};

export type { MediaSliderProps, MediaSliderItem } from "./types";
export default MediaSlider;
