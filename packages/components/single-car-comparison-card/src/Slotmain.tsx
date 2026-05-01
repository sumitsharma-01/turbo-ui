import { cn } from "@/utils/cn";
import React from "react";

interface SlotmainProps {
  className?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export const Slotmain: React.FC<SlotmainProps> = ({
  className,
  imageUrl,
  imageAlt = "Car image",
}) => {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-lg overflow-hidden",
        className,
      )}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={imageAlt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="flex items-center justify-center w-full h-full">
          <span className="text-white text-xs font-medium">Car Image</span>
        </div>
      )}
    </div>
  );
};
