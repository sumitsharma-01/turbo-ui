interface Props {
  className?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export const Slotmain = ({
  className,
  imageUrl,
  imageAlt,
}: Props): JSX.Element => {
  return (
    <div
      className={`flex items-center justify-center rounded-lg overflow-hidde ${className}`}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={imageAlt || "Slot image"}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="flex items-center justify-center w-full h-full">
          <span className="text-white text-xs font-medium">Slot</span>
        </div>
      )}
    </div>
  );
};
