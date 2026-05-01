/* eslint-disable @typescript-eslint/no-explicit-any */
import { cva } from "class-variance-authority";
import { cn } from "@/utils/cn";

interface Props {
  theme: "light" | "dark";
  className: any;
  imageSrc?: string;
}

const slotMainVariants = cva(
  "flex w-[22.5rem] h-[22.5rem] items-center justify-center gap-2.5 p-2.5 relative left-5 border border-dashed",
  {
    variants: {
      theme: {
        light: "top-5 bg-drive-pink-50 border-drive-pink-400",
        dark: "top-[25rem] bg-drive-pink-900 border-drive-pink-200",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

const placeholderVariants = cva(
  "relative w-fit font-mobile-cap-9-regular font-[number:var(--mobile-cap-9-regular-font-weight)] text-[length:var(--mobile-cap-9-regular-font-size)] tracking-[var(--mobile-cap-9-regular-letter-spacing)] leading-[var(--mobile-cap-9-regular-line-height)] whitespace-nowrap [font-style:var(--mobile-cap-9-regular-font-style)]",
  {
    variants: {
      theme: {
        light: "text-drive-pink-700",
        dark: "text-drive-pink-200",
      },
    },
    defaultVariants: {
      theme: "light",
    },
  },
);

export const Slotmain = ({
  theme,
  className,
  imageSrc,
}: Props): JSX.Element => {
  return (
    <div className={cn(slotMainVariants({ theme }), className)}>
      {imageSrc ? (
        <img
          src={imageSrc}
          alt="Stylized page banner image"
          className="w-full h-full object-cover rounded-lg"
          loading="lazy"
        />
      ) : (
        <div className={placeholderVariants({ theme })}>↳ Place image</div>
      )}
    </div>
  );
};
