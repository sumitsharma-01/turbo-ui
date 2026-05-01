import React, { useId } from "react";
import Avatar from "@cspl/avatar";
import LinkButton from "@cspl/link-button";
import Text from "@cspl/text";
import { cn } from "@/utils/cn";
import {
  containerClass,
  avatarBlockClass,
  haloVariants,
  ringWrapperVariants,
  ringSvgClass,
  ringTextClass,
  nameClass,
  nameSubtitleGroupClass,
  subtitleTextClass,
  subtitleLinkClass,
} from "./styles";
import type { MemberProfileCardProps } from "./types";

const RING_R = 40;
const TOP_ARC = `M ${50 - RING_R},50 A ${RING_R},${RING_R} 0 0,1 ${50 + RING_R},50`;
const BTM_ARC = `M ${50 + RING_R},50 A ${RING_R},${RING_R} 0 0,1 ${50 - RING_R},50`;

const MemberProfileCard: React.FC<MemberProfileCardProps> = ({
  name,
  subtitle,
  isLink = false,
  subtitleHref,
  subtitleTarget = "_self",
  onSubtitleClick,
  avatarName,
  avatarImageUrl,
  avatarSize = "medium",
  showMemberRing = false,
  memberSinceText,
  showHalo = false,
  haloUrl,
  className,
  ImageLoader,
  theme = "light",
}) => {
  const pathId = useId();
  const trimmedRingText = memberSinceText?.trim();
  const showRing = showMemberRing && Boolean(trimmedRingText);
  const ringText = trimmedRingText?.toUpperCase() ?? "";

  const subtitleNode = (() => {
    if (!subtitle) return null;
    if (!isLink)
      return <Text text={subtitle} as="p" className={subtitleTextClass} />;
    if (subtitleHref)
      return (
        <a
          href={subtitleHref}
          target={subtitleTarget}
          rel={subtitleTarget === "_blank" ? "noreferrer" : undefined}
          className={subtitleLinkClass}
          onClick={(e) => onSubtitleClick?.(e)}
        >
          {subtitle}
        </a>
      );
    return (
      <LinkButton
        widgetHeader={{ cta: { text: subtitle } }}
        onLinkClick={(e) => onSubtitleClick?.(e)}
        size="sm"
        tone="brand"
        className={subtitleLinkClass}
      />
    );
  })();

  const avatar = (
    <Avatar
      name={avatarName || name || "C"}
      imageUrl={avatarImageUrl}
      size="xl"
      ImageLoader={ImageLoader}
      theme={theme}
    />
  );

  return (
    <div
      className={cn(containerClass, className)}
      data-testid="member-profile-card"
    >
      <div className={avatarBlockClass}>
        {showHalo && haloUrl && (
          <img
            src={haloUrl}
            alt=""
            className={haloVariants({ withRing: showRing })}
            data-testid="member-halo"
          />
        )}

        {showRing ? (
          <div
            className={ringWrapperVariants({ size: avatarSize })}
            data-testid="member-ring"
          >
            <svg
              viewBox="0 0 100 100"
              className={ringSvgClass}
              aria-hidden={true}
            >
              <defs>
                <path id={`${pathId}-t`} d={TOP_ARC} />
                <path id={`${pathId}-b`} d={BTM_ARC} />
              </defs>
              <text fontSize="9" fontWeight="600" className={ringTextClass}>
                <textPath
                  href={`#${pathId}-t`}
                  startOffset="50%"
                  textAnchor="middle"
                >
                  {ringText}
                </textPath>
              </text>
              <text fontSize="9" fontWeight="600" className={ringTextClass}>
                <textPath
                  href={`#${pathId}-b`}
                  startOffset="50%"
                  textAnchor="middle"
                >
                  {ringText}
                </textPath>
              </text>
              <text
                fontSize="9"
                fontWeight="600"
                className={ringTextClass}
                x={50 + RING_R}
                y="50"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                {"\u2726"}
              </text>
              <text
                fontSize="9"
                fontWeight="600"
                className={ringTextClass}
                x={50 - RING_R}
                y="50"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                {"\u2726"}
              </text>
            </svg>
            <span className="rounded-full bg-gradient-to-b from-lego-primitive-purple-300 to-lego-primitive-purple-600 p-[2px]">
              {avatar}
            </span>
          </div>
        ) : (
          avatar
        )}
      </div>

      <div className={nameSubtitleGroupClass}>
        <Text text={name} as="h3" className={nameClass} />
        {subtitleNode}
      </div>
    </div>
  );
};

export default MemberProfileCard;
export type { MemberProfileCardProps } from "./types";
