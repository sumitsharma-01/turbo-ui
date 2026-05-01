/**
 * Common Code Test - Pure TypeScript utilities
 * Platform-agnostic utilities that can be used in both React and React Native
 */
/**
 * Capitalizes the first letter of a string
 */
export declare const capitalize: (str: string) => string;
/**
 * Converts a string to title case
 */
export declare const toTitleCase: (str: string) => string;
/**
 * Truncates a string to a specified length with ellipsis
 */
export declare const truncate: (str: string, maxLength: number, suffix?: string) => string;
/**
 * Converts a string to slug format (kebab-case)
 */
export declare const toSlug: (str: string) => string;
/**
 * Formats a number with thousand separators
 */
export declare const formatNumber: (num: number, locale?: string) => string;
/**
 * Formats a number as currency
 */
export declare const formatCurrency: (amount: number, currency?: string, locale?: string) => string;
/**
 * Clamps a number between min and max values
 */
export declare const clamp: (value: number, min: number, max: number) => number;
/**
 * Rounds a number to specified decimal places
 */
export declare const roundTo: (num: number, decimals: number) => number;
/**
 * Chunks an array into smaller arrays of specified size
 */
export declare const chunk: <T>(arr: T[], size: number) => T[][];
/**
 * Returns unique values from an array
 */
export declare const unique: <T>(arr: T[]) => T[];
/**
 * Groups array items by a key function
 */
export declare const groupBy: <T, K extends string | number>(arr: T[], keyFn: (item: T) => K) => Record<K, T[]>;
/**
 * Deep clones an object (simple implementation for JSON-serializable objects)
 */
export declare const deepClone: <T>(obj: T) => T;
/**
 * Checks if a value is empty (null, undefined, empty string, empty array, empty object)
 */
export declare const isEmpty: (value: unknown) => boolean;
/**
 * Picks specified keys from an object
 */
export declare const pick: <T extends object, K extends keyof T>(obj: T, keys: K[]) => Pick<T, K>;
/**
 * Omits specified keys from an object
 */
export declare const omit: <T extends object, K extends keyof T>(obj: T, keys: K[]) => Omit<T, K>;
/**
 * Validates an email address format
 */
export declare const isValidEmail: (email: string) => boolean;
/**
 * Validates an Indian phone number (10 digits, optionally with +91 prefix)
 */
export declare const isValidIndianPhone: (phone: string) => boolean;
/**
 * Validates an Indian vehicle registration number
 */
export declare const isValidIndianRegNo: (regNo: string) => boolean;
/**
 * Formats a date to a readable string
 */
export declare const formatDate: (date: Date | string | number, locale?: string, options?: Intl.DateTimeFormatOptions) => string;
/**
 * Returns relative time string (e.g., "2 days ago", "in 3 hours")
 */
export declare const getRelativeTime: (date: Date | string | number, locale?: string) => string;
/**
 * Creates a debounced version of a function
 */
export declare const debounce: <T extends (...args: unknown[]) => unknown>(fn: T, delay: number) => ((...args: Parameters<T>) => void);
/**
 * Creates a throttled version of a function
 */
export declare const throttle: <T extends (...args: unknown[]) => unknown>(fn: T, limit: number) => ((...args: Parameters<T>) => void);
/**
 * Delays execution for specified milliseconds
 */
export declare const sleep: (ms: number) => Promise<void>;
export interface FormatOptions {
    locale?: string;
    currency?: string;
}
export interface TruncateOptions {
    maxLength: number;
    suffix?: string;
}
export declare const CommonUtils: {
    readonly capitalize: (str: string) => string;
    readonly toTitleCase: (str: string) => string;
    readonly truncate: (str: string, maxLength: number, suffix?: string) => string;
    readonly toSlug: (str: string) => string;
    readonly formatNumber: (num: number, locale?: string) => string;
    readonly formatCurrency: (amount: number, currency?: string, locale?: string) => string;
    readonly clamp: (value: number, min: number, max: number) => number;
    readonly roundTo: (num: number, decimals: number) => number;
    readonly chunk: <T>(arr: T[], size: number) => T[][];
    readonly unique: <T>(arr: T[]) => T[];
    readonly groupBy: <T, K extends string | number>(arr: T[], keyFn: (item: T) => K) => Record<K, T[]>;
    readonly deepClone: <T>(obj: T) => T;
    readonly isEmpty: (value: unknown) => boolean;
    readonly pick: <T extends object, K extends keyof T>(obj: T, keys: K[]) => Pick<T, K>;
    readonly omit: <T extends object, K extends keyof T>(obj: T, keys: K[]) => Omit<T, K>;
    readonly isValidEmail: (email: string) => boolean;
    readonly isValidIndianPhone: (phone: string) => boolean;
    readonly isValidIndianRegNo: (regNo: string) => boolean;
    readonly formatDate: (date: Date | string | number, locale?: string, options?: Intl.DateTimeFormatOptions) => string;
    readonly getRelativeTime: (date: Date | string | number, locale?: string) => string;
    readonly debounce: <T extends (...args: unknown[]) => unknown>(fn: T, delay: number) => ((...args: Parameters<T>) => void);
    readonly throttle: <T extends (...args: unknown[]) => unknown>(fn: T, limit: number) => ((...args: Parameters<T>) => void);
    readonly sleep: (ms: number) => Promise<void>;
};
export default CommonUtils;
//# sourceMappingURL=index.d.ts.map