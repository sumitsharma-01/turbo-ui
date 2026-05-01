/*istanbul ignore file*/
/**
 * Common Code Test - Pure TypeScript utilities
 * Platform-agnostic utilities that can be used in both React and React Native
 */

// ============================================================================
// String Utilities
// ============================================================================

/**
 * Capitalizes the first letter of a string
 */
export const capitalize = (str: string): string => {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Converts a string to title case
 */
export const toTitleCase = (str: string): string => {
  if (!str) return "";
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => capitalize(word))
    .join(" ");
};

/**
 * Truncates a string to a specified length with ellipsis
 */
export const truncate = (
  str: string,
  maxLength: number,
  suffix = "...",
): string => {
  if (!str || str.length <= maxLength) return str;
  return str.slice(0, maxLength - suffix.length) + suffix;
};

/**
 * Converts a string to slug format (kebab-case)
 */
export const toSlug = (str: string): string => {
  if (!str) return "";
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

// ============================================================================
// Number Utilities
// ============================================================================

/**
 * Formats a number with thousand separators
 */
export const formatNumber = (num: number, locale = "en-IN"): string => {
  return new Intl.NumberFormat(locale).format(num);
};

/**
 * Formats a number as currency
 */
export const formatCurrency = (
  amount: number,
  currency = "INR",
  locale = "en-IN",
): string => {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Clamps a number between min and max values
 */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

/**
 * Rounds a number to specified decimal places
 */
export const roundTo = (num: number, decimals: number): number => {
  const factor = Math.pow(10, decimals);
  return Math.round(num * factor) / factor;
};

// ============================================================================
// Array Utilities
// ============================================================================

/**
 * Chunks an array into smaller arrays of specified size
 */
export const chunk = <T>(arr: T[], size: number): T[][] => {
  if (!arr.length || size <= 0) return [];
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
};

/**
 * Returns unique values from an array
 */
export const unique = <T>(arr: T[]): T[] => {
  return [...new Set(arr)];
};

/**
 * Groups array items by a key function
 */
export const groupBy = <T, K extends string | number>(
  arr: T[],
  keyFn: (item: T) => K,
): Record<K, T[]> => {
  return arr.reduce(
    (acc, item) => {
      const key = keyFn(item);
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(item);
      return acc;
    },
    {} as Record<K, T[]>,
  );
};

// ============================================================================
// Object Utilities
// ============================================================================

/**
 * Deep clones an object (simple implementation for JSON-serializable objects)
 */
export const deepClone = <T>(obj: T): T => {
  return JSON.parse(JSON.stringify(obj));
};

/**
 * Checks if a value is empty (null, undefined, empty string, empty array, empty object)
 */
export const isEmpty = (value: unknown): boolean => {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return value.trim() === "";
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === "object") return Object.keys(value).length === 0;
  return false;
};

/**
 * Picks specified keys from an object
 */
export const pick = <T extends object, K extends keyof T>(
  obj: T,
  keys: K[],
): Pick<T, K> => {
  const result = {} as Pick<T, K>;
  keys.forEach((key) => {
    if (key in obj) {
      result[key] = obj[key];
    }
  });
  return result;
};

/**
 * Omits specified keys from an object
 */
export const omit = <T extends object, K extends keyof T>(
  obj: T,
  keys: K[],
): Omit<T, K> => {
  const result = { ...obj };
  keys.forEach((key) => {
    delete result[key];
  });
  return result as Omit<T, K>;
};

// ============================================================================
// Validation Utilities
// ============================================================================

/**
 * Validates an email address format
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates an Indian phone number (10 digits, optionally with +91 prefix)
 */
export const isValidIndianPhone = (phone: string): boolean => {
  const cleaned = phone.replace(/[\s-]/g, "");
  const phoneRegex = /^(\+91)?[6-9]\d{9}$/;
  return phoneRegex.test(cleaned);
};

/**
 * Validates an Indian vehicle registration number
 */
export const isValidIndianRegNo = (regNo: string): boolean => {
  const cleaned = regNo.replace(/[\s-]/g, "").toUpperCase();
  // Format: AA00AA0000 or AA00A0000
  const regNoRegex = /^[A-Z]{2}[0-9]{2}[A-Z]{1,2}[0-9]{4}$/;
  return regNoRegex.test(cleaned);
};

// ============================================================================
// Date Utilities
// ============================================================================

/**
 * Formats a date to a readable string
 */
export const formatDate = (
  date: Date | string | number,
  locale = "en-IN",
  options?: Intl.DateTimeFormatOptions,
): string => {
  const dateObj = date instanceof Date ? date : new Date(date);
  const defaultOptions: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...options,
  };
  return dateObj.toLocaleDateString(locale, defaultOptions);
};

/**
 * Returns relative time string (e.g., "2 days ago", "in 3 hours")
 */
export const getRelativeTime = (
  date: Date | string | number,
  locale = "en",
): string => {
  const dateObj = date instanceof Date ? date : new Date(date);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });

  const intervals: { unit: Intl.RelativeTimeFormatUnit; seconds: number }[] = [
    { unit: "year", seconds: 31536000 },
    { unit: "month", seconds: 2592000 },
    { unit: "week", seconds: 604800 },
    { unit: "day", seconds: 86400 },
    { unit: "hour", seconds: 3600 },
    { unit: "minute", seconds: 60 },
    { unit: "second", seconds: 1 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(Math.abs(diffInSeconds) / interval.seconds);
    if (count >= 1) {
      return rtf.format(diffInSeconds > 0 ? -count : count, interval.unit);
    }
  }

  return rtf.format(0, "second");
};

// ============================================================================
// Async Utilities
// ============================================================================

/**
 * Creates a debounced version of a function
 */
export const debounce = <T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number,
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};

/**
 * Creates a throttled version of a function
 */
export const throttle = <T extends (...args: unknown[]) => unknown>(
  fn: T,
  limit: number,
): ((...args: Parameters<T>) => void) => {
  let inThrottle = false;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
};

/**
 * Delays execution for specified milliseconds
 */
export const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

// ============================================================================
// Type Definitions
// ============================================================================

export interface FormatOptions {
  locale?: string;
  currency?: string;
}

export interface TruncateOptions {
  maxLength: number;
  suffix?: string;
}

// Export all utilities as a namespace for convenience
export const CommonUtils = {
  // String
  capitalize,
  toTitleCase,
  truncate,
  toSlug,
  // Number
  formatNumber,
  formatCurrency,
  clamp,
  roundTo,
  // Array
  chunk,
  unique,
  groupBy,
  // Object
  deepClone,
  isEmpty,
  pick,
  omit,
  // Validation
  isValidEmail,
  isValidIndianPhone,
  isValidIndianRegNo,
  // Date
  formatDate,
  getRelativeTime,
  // Async
  debounce,
  throttle,
  sleep,
} as const;

export default CommonUtils;
