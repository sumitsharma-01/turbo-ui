import { cn } from "@/utils/cn";
import { cva } from "class-variance-authority";
import React from "react";
import { Column } from "./column";
import { Slotmain } from "./Slotmain";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  LaurelBranchLeftIcon,
  LaurelBranchRightIcon,
} from "./icons";
import type { SingleCarComparisonCardProps, CardContentData } from "./types";

const cardVariants = cva(
  "flex flex-col w-full max-w-[18rem] min-w-[16rem] items-center gap-2 px-3 py-4 relative rounded-3xl overflow-hidden",
  {
    variants: {
      hasCustomGradient: {
        true: "",
        false:
          "bg-[linear-gradient(339deg,rgba(6,6,6,1)_20%,rgba(42,42,42,1)_71%,rgba(81,81,81,1)_100%)]",
      },
    },
    defaultVariants: {
      hasCustomGradient: false,
    },
  },
);

const carModelVariants = cva(
  "relative self-stretch mt-[-1px] font-semibold text-white text-fs-130 line-clamp-2",
);

const carVariantVariants = cva(
  "relative self-stretch font-normal text-white-alpha-70 text-fs-110 line-clamp-2",
);

const highlightPreHeadingVariants = cva(
  "relative self-stretch mt-[-0.49px] font-normal text-white text-fs-110 text-center line-clamp-1",
);

const highlightHeadingVariants = cva(
  "relative self-stretch font-semibold text-white text-fs-170 text-center line-clamp-1",
);

export const SingleCarComparisonCard: React.FC<
  SingleCarComparisonCardProps
> = ({
  backgroundGradientColors = [],
  cardContent,
  comparison,
  description,
  image,
  title,
  className,
}) => {
  const hasCustomGradient = Boolean(backgroundGradientColors?.length);
  const gradientStyle = hasCustomGradient
    ? {
        background: `linear-gradient(339deg, ${backgroundGradientColors?.join(", ")})`,
      }
    : undefined;

  const { imageUrl, altText: imageAlt } = image || {};
  const { title: comparisonTitle, price: comparisonPrice } = comparison || {};

  return (
    <div
      className={cn(cardVariants({ hasCustomGradient }), className)}
      style={gradientStyle}
    >
      {/* Car Header */}
      <div className="flex items-center gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
        <Slotmain
          className="h-[83px] w-[124px]"
          imageUrl={imageUrl}
          imageAlt={imageAlt}
        />

        <div className="flex flex-col items-start justify-center relative flex-1 grow">
          <p className={cn(carModelVariants())}>{title}</p>
          <p className={cn(carVariantVariants())}>{description}</p>
        </div>
      </div>

      {/* Highlight Section */}
      <div className="inline-flex items-end relative flex-[0_0_auto]">
        <ArrowLeftIcon className="relative w-[27.68px] h-[21px] mb-[-0.50px] ml-[-3.68px]" />

        <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
          <LaurelBranchLeftIcon className="relative w-[42.72px] h-[55.94px] mt-[-8.05px] mb-[-7.89px] ml-[-8.42px]" />

          <div className="flex flex-col w-25 items-center justify-center relative">
            <div className={cn(highlightPreHeadingVariants())}>
              {comparisonTitle}
            </div>

            <div className={cn(highlightHeadingVariants())}>
              {comparisonPrice}
            </div>
          </div>

          <LaurelBranchRightIcon className="relative w-[42.72px] h-[55.94px] mt-[-8.05px] mb-[-7.89px] mr-[-8.42px]" />
        </div>

        <ArrowRightIcon className="relative w-[27.68px] h-[21px] mb-[-0.50px] mr-[-3.68px]" />
      </div>

      {/* Columns Section */}
      <div className="flex items-start gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
        {cardContent?.map((column: CardContentData, index: number) => (
          <Column
            key={`column-${index}`}
            className={
              index === 0
                ? "!mt-[-1px] !ml-[-1px] !mb-[-1px]"
                : "!mr-[-1px] !mt-[-1px] !mb-[-1px]"
            }
            {...column}
          />
        ))}
      </div>
    </div>
  );
};

// Default export for convenience
export default SingleCarComparisonCard;
