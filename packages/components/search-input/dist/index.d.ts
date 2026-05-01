import React from "react";
export interface SearchInputProps {
    /** Placeholder configuration */
    placeholder?: string;
    /** Current search value */
    value?: string;
    /** Input change handler */
    onChange?: (value: string) => void;
    /** Search click handler */
    onSearchClick?: (value: string) => void;
    /** Theme variant */
    theme?: "light" | "dark";
    /** Size variant */
    size?: "small" | "large";
    /** Disabled state */
    disabled?: boolean;
    /** Error state — applies a Race flame/700 border on the input container */
    error?: boolean;
    /** Input name attribute */
    name?: string;
    /** Typing speed in milliseconds per character */
    typingSpeed?: number;
    /** Pause duration after typing completes in milliseconds */
    pauseDuration?: number;
    /** Clearing speed in milliseconds per character */
    clearingSpeed?: number;
    /** Show search icon */
    showIcon?: boolean;
    className?: string;
    leftIcon?: string;
    leftIconClick?: () => void;
    rightIcon?: string;
    rightIconClick?: () => void;
}
declare const SearchInput: React.FC<SearchInputProps>;
export default SearchInput;
//# sourceMappingURL=index.d.ts.map