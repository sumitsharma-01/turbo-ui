import React from "react";
export interface InputRegNoProps {
    inputRef?: React.RefObject<HTMLInputElement>;
    label?: string;
    placeholder?: string;
    helperText?: string;
    errorMessage?: string;
    leftIcon?: string;
    leftImage?: string;
    leftBgColor?: string;
    rightIcon?: string;
    isDisabled?: boolean;
    error?: boolean;
    value?: string;
    leftIconClick?: () => void;
    rightIconClick?: () => void;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
    onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
    className?: string;
    screwIcon?: string;
    /** Optional custom image loader for screw icon image */
    ImageLoader?: React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement> & {
        src: string;
        alt: string;
        fill?: boolean;
        width?: number;
        height?: number;
    }>;
}
declare const InputRegNo: React.FC<InputRegNoProps>;
export default InputRegNo;
//# sourceMappingURL=index.d.ts.map