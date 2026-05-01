import type { FC } from "react";
import RegPlate from "@cspl/reg-plate";
import { cn } from "@/utils/cn";
import type { CarPreviewProps } from "./types";
import {
  carPreviewRootClass,
  carPreviewContainerClass,
  carPreviewWrapperClass,
  carPreviewImageClass,
  carPreviewTitleClass,
} from "./styles";

const CarPreview: FC<CarPreviewProps> = ({
  url,
  alt,
  title,
  regNumber,
  backgroundImage,
  ImageLoader,
  className,
}) => {
  return (
    <div
      className={cn(carPreviewRootClass(), className)}
      style={
        backgroundImage
          ? { backgroundImage: `url(${backgroundImage})` }
          : undefined
      }
      data-testid="car-preview-root"
    >
      <div
        className={carPreviewContainerClass()}
        data-testid="car-preview-inner"
      >
        <div className={carPreviewWrapperClass()}>
          {regNumber ? (
            <div data-testid="car-preview-reg-plate">
              <RegPlate size="md" text={regNumber} />
            </div>
          ) : null}
          {ImageLoader ? (
            <ImageLoader
              src={url}
              alt={alt}
              className={carPreviewImageClass()}
            />
          ) : (
            <img src={url} alt={alt} className={carPreviewImageClass()} />
          )}
        </div>
        {title ? (
          <p className={carPreviewTitleClass()} data-testid="car-preview-title">
            {title}
          </p>
        ) : null}
      </div>
    </div>
  );
};

export default CarPreview;

export type { CarPreviewProps } from "./types";

/* eslint-disable react-refresh/only-export-components */
export {
  carPreviewRootClass,
  carPreviewContainerClass,
  carPreviewWrapperClass,
  carPreviewImageClass,
  carPreviewTitleClass,
} from "./styles";
/* eslint-enable react-refresh/only-export-components */
