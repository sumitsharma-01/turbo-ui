/* istanbul ignore file */

export const isFileTypeSupported = (
  file: File,
  supportedTypes?: string,
): boolean => {
  if (!supportedTypes) return true;

  const types = supportedTypes.split(",").map((t) => t.trim().toLowerCase());
  const fileExtension = file.name.split(".").pop()?.toLowerCase() || "";
  const fileType = file.type.toLowerCase();

  return (
    types.some((type) => fileType.includes(type)) ||
    types.includes(`.${fileExtension}`) ||
    types.includes(fileExtension)
  );
};

export const getFileName = (file: File): string => {
  const lastDotIndex = file.name.lastIndexOf(".");
  return lastDotIndex > 0 ? file.name.substring(0, lastDotIndex) : file.name;
};

export const canAddMoreFiles = (
  currentCount: number,
  maximum?: number,
): boolean => {
  if (!maximum) return true;
  return currentCount < maximum;
};

export const processFileChange = (
  selectedFiles: File[],
  currentFiles: File[],
  supportedFiles?: string,
  maximum: number = 8,
): File[] => {
  const validFiles = selectedFiles.filter((file) =>
    isFileTypeSupported(file, supportedFiles),
  );

  if (validFiles.length > 0) {
    const remainingSlots = maximum - currentFiles.length;
    const filesToAdd = validFiles.slice(0, remainingSlots);
    return [...currentFiles, ...filesToAdd];
  }
  return currentFiles;
};

export const removeFileAtIndex = (files: File[], index: number): File[] => {
  return files.filter((_, i) => i !== index);
};

export const handleFileChange = (
  e: React.ChangeEvent<HTMLInputElement>,
  currentFiles: File[],
  supportedFiles: string | undefined,
  maximum: number,
  onFilesChange: ((files: File[]) => void) | undefined,
  inputRef: React.RefObject<HTMLInputElement>,
) => {
  const selectedFiles = Array.from(e.target.files || []);
  const newFiles = processFileChange(
    selectedFiles,
    currentFiles,
    supportedFiles,
    maximum,
  );

  if (newFiles !== currentFiles) {
    onFilesChange?.(newFiles);
  }

  if (inputRef.current) {
    inputRef.current.value = "";
  }
};

export const handleFileRemoveClick = (
  index: number,
  currentFiles: File[],
  onFilesChange: ((files: File[]) => void) | undefined,
  onFileRemove: ((file: File, index: number) => void) | undefined,
) => {
  const fileToRemove = currentFiles[index];
  const newFiles = removeFileAtIndex(currentFiles, index);
  onFilesChange?.(newFiles);
  onFileRemove?.(fileToRemove, index);
};

export const handleUploadClick = (
  inputRef: React.RefObject<HTMLInputElement>,
  currentCount: number,
  maximum?: number,
) => {
  if (canAddMoreFiles(currentCount, maximum)) {
    inputRef.current?.click();
  }
};

export const truncateFileName = (
  name: string,
  maxLength: number = 15,
): string => {
  if (name.length <= maxLength) return name;
  const extension = name.split(".").pop();
  const nameWithoutExtension = name.substring(0, name.lastIndexOf("."));
  const truncatedName = nameWithoutExtension.substring(
    0,
    maxLength - (extension?.length || 0) - 3,
  );
  return `${truncatedName}...${extension}`;
};

export const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
};

export const isImageFile = (file: File): boolean => {
  return file.type.startsWith("image/");
};

export const isPdfFile = (file: File): boolean => {
  return (
    file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")
  );
};

export const createFilePreviewUrl = (file: File): string | null => {
  if (isImageFile(file) || isPdfFile(file)) {
    return URL.createObjectURL(file);
  }
  return null;
};

export const getRemainingFileSlots = (
  currentCount: number,
  maximum?: number,
): number => {
  if (!maximum) return Infinity;
  return Math.max(0, maximum - currentCount);
};
