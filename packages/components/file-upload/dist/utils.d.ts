export declare const isFileTypeSupported: (file: File, supportedTypes?: string) => boolean;
export declare const getFileName: (file: File) => string;
export declare const canAddMoreFiles: (currentCount: number, maximum?: number) => boolean;
export declare const processFileChange: (selectedFiles: File[], currentFiles: File[], supportedFiles?: string, maximum?: number) => File[];
export declare const removeFileAtIndex: (files: File[], index: number) => File[];
export declare const handleFileChange: (e: React.ChangeEvent<HTMLInputElement>, currentFiles: File[], supportedFiles: string | undefined, maximum: number, onFilesChange: ((files: File[]) => void) | undefined, inputRef: React.RefObject<HTMLInputElement>) => void;
export declare const handleFileRemoveClick: (index: number, currentFiles: File[], onFilesChange: ((files: File[]) => void) | undefined, onFileRemove: ((file: File, index: number) => void) | undefined) => void;
export declare const handleUploadClick: (inputRef: React.RefObject<HTMLInputElement>, currentCount: number, maximum?: number) => void;
export declare const truncateFileName: (name: string, maxLength?: number) => string;
export declare const formatDuration: (seconds: number) => string;
export declare const isImageFile: (file: File) => boolean;
export declare const isPdfFile: (file: File) => boolean;
export declare const createFilePreviewUrl: (file: File) => string | null;
export declare const getRemainingFileSlots: (currentCount: number, maximum?: number) => number;
//# sourceMappingURL=utils.d.ts.map