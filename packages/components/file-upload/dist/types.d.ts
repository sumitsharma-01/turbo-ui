import type { WidgetHeader } from "@/utils/widget-header";
import type { Mode } from "@/utils/mode";
export type FileUploadConfiguration = {
    theme?: Mode;
    backgroundColor?: string;
    addExtraPadding?: boolean;
    isRequired?: boolean;
};
export type ChipDetail = {
    supportedFiles?: string;
    plusIcon?: string;
    label?: string;
    crossIcon?: string;
    maximum?: number;
};
export type FileUploadProps = {
    widgetHeader?: WidgetHeader;
    configuration?: FileUploadConfiguration;
    chipDetail?: ChipDetail;
    helperText?: string;
    files?: File[];
    onFilesChange?: (files: File[]) => void;
    onFileRemove?: (file: File, index: number) => void;
};
//# sourceMappingURL=types.d.ts.map