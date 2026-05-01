import {
  // String utilities
  capitalize,
  toTitleCase,
  truncate,
  toSlug,
  // Number utilities
  formatNumber,
  formatCurrency,
  clamp,
  roundTo,
  // Array utilities
  chunk,
  unique,
  groupBy,
  // Object utilities
  deepClone,
  isEmpty,
  pick,
  omit,
  // Validation utilities
  isValidEmail,
  isValidIndianPhone,
  isValidIndianRegNo,
  // Date utilities
  formatDate,
  getRelativeTime,
  // Async utilities
  debounce,
  throttle,
  sleep,
  // Namespace export
  CommonUtils,
} from "./index";

// ============================================================================
// String Utilities Tests
// ============================================================================

describe("String Utilities", () => {
  describe("capitalize", () => {
    it("capitalizes the first letter of a string", () => {
      expect(capitalize("hello")).toBe("Hello");
      expect(capitalize("world")).toBe("World");
    });

    it("handles empty strings", () => {
      expect(capitalize("")).toBe("");
    });

    it("handles single character strings", () => {
      expect(capitalize("a")).toBe("A");
    });

    it("preserves rest of the string", () => {
      expect(capitalize("hELLO")).toBe("HELLO");
    });
  });

  describe("toTitleCase", () => {
    it("converts string to title case", () => {
      expect(toTitleCase("hello world")).toBe("Hello World");
      expect(toTitleCase("THE QUICK BROWN FOX")).toBe("The Quick Brown Fox");
    });

    it("handles empty strings", () => {
      expect(toTitleCase("")).toBe("");
    });

    it("handles single words", () => {
      expect(toTitleCase("hello")).toBe("Hello");
    });
  });

  describe("truncate", () => {
    it("truncates long strings with ellipsis", () => {
      expect(truncate("Hello World", 8)).toBe("Hello...");
    });

    it("returns original string if within limit", () => {
      expect(truncate("Hello", 10)).toBe("Hello");
    });

    it("handles custom suffix", () => {
      expect(truncate("Hello World", 9, "…")).toBe("Hello Wo…");
    });

    it("handles empty strings", () => {
      expect(truncate("", 10)).toBe("");
    });
  });

  describe("toSlug", () => {
    it("converts string to slug format", () => {
      expect(toSlug("Hello World")).toBe("hello-world");
      expect(toSlug("This is a Test")).toBe("this-is-a-test");
    });

    it("removes special characters", () => {
      expect(toSlug("Hello! World?")).toBe("hello-world");
    });

    it("handles multiple spaces and dashes", () => {
      expect(toSlug("Hello   World")).toBe("hello-world");
      expect(toSlug("Hello---World")).toBe("hello-world");
    });

    it("handles empty strings", () => {
      expect(toSlug("")).toBe("");
    });
  });
});

// ============================================================================
// Number Utilities Tests
// ============================================================================

describe("Number Utilities", () => {
  describe("formatNumber", () => {
    it("formats numbers with Indian locale separators", () => {
      expect(formatNumber(1234567)).toBe("12,34,567");
    });

    it("formats numbers with custom locale", () => {
      expect(formatNumber(1234567, "en-US")).toBe("1,234,567");
    });
  });

  describe("formatCurrency", () => {
    it("formats amount as INR currency", () => {
      const result = formatCurrency(50000);
      expect(result).toContain("50,000");
    });

    it("formats amount with custom currency", () => {
      const result = formatCurrency(1000, "USD", "en-US");
      expect(result).toContain("1,000");
    });
  });

  describe("clamp", () => {
    it("clamps value within range", () => {
      expect(clamp(5, 0, 10)).toBe(5);
      expect(clamp(-5, 0, 10)).toBe(0);
      expect(clamp(15, 0, 10)).toBe(10);
    });

    it("handles edge cases", () => {
      expect(clamp(0, 0, 10)).toBe(0);
      expect(clamp(10, 0, 10)).toBe(10);
    });
  });

  describe("roundTo", () => {
    it("rounds to specified decimal places", () => {
      expect(roundTo(3.14159, 2)).toBe(3.14);
      expect(roundTo(3.14159, 3)).toBe(3.142);
      expect(roundTo(3.14159, 0)).toBe(3);
    });

    it("handles negative numbers", () => {
      expect(roundTo(-3.14159, 2)).toBe(-3.14);
    });
  });
});

// ============================================================================
// Array Utilities Tests
// ============================================================================

describe("Array Utilities", () => {
  describe("chunk", () => {
    it("chunks array into smaller arrays", () => {
      expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
      expect(chunk([1, 2, 3, 4], 2)).toEqual([
        [1, 2],
        [3, 4],
      ]);
    });

    it("handles empty arrays", () => {
      expect(chunk([], 2)).toEqual([]);
    });

    it("handles chunk size larger than array", () => {
      expect(chunk([1, 2], 5)).toEqual([[1, 2]]);
    });

    it("handles invalid chunk size", () => {
      expect(chunk([1, 2, 3], 0)).toEqual([]);
      expect(chunk([1, 2, 3], -1)).toEqual([]);
    });
  });

  describe("unique", () => {
    it("returns unique values from array", () => {
      expect(unique([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
      expect(unique(["a", "b", "a", "c"])).toEqual(["a", "b", "c"]);
    });

    it("handles empty arrays", () => {
      expect(unique([])).toEqual([]);
    });

    it("handles arrays with all unique values", () => {
      expect(unique([1, 2, 3])).toEqual([1, 2, 3]);
    });
  });

  describe("groupBy", () => {
    it("groups array items by key function", () => {
      const items = [
        { type: "fruit", name: "apple" },
        { type: "fruit", name: "banana" },
        { type: "vegetable", name: "carrot" },
      ];
      const result = groupBy(items, (item) => item.type);
      expect(result).toEqual({
        fruit: [
          { type: "fruit", name: "apple" },
          { type: "fruit", name: "banana" },
        ],
        vegetable: [{ type: "vegetable", name: "carrot" }],
      });
    });

    it("handles empty arrays", () => {
      expect(groupBy([], (item: { type: string }) => item.type)).toEqual({});
    });
  });
});

// ============================================================================
// Object Utilities Tests
// ============================================================================

describe("Object Utilities", () => {
  describe("deepClone", () => {
    it("creates a deep copy of an object", () => {
      const original = { a: 1, b: { c: 2 } };
      const cloned = deepClone(original);
      expect(cloned).toEqual(original);
      expect(cloned).not.toBe(original);
      expect(cloned.b).not.toBe(original.b);
    });

    it("handles arrays", () => {
      const original = [1, [2, 3], { a: 4 }];
      const cloned = deepClone(original);
      expect(cloned).toEqual(original);
      expect(cloned).not.toBe(original);
    });
  });

  describe("isEmpty", () => {
    it("returns true for empty values", () => {
      expect(isEmpty(null)).toBe(true);
      expect(isEmpty(undefined)).toBe(true);
      expect(isEmpty("")).toBe(true);
      expect(isEmpty("   ")).toBe(true);
      expect(isEmpty([])).toBe(true);
      expect(isEmpty({})).toBe(true);
    });

    it("returns false for non-empty values", () => {
      expect(isEmpty("hello")).toBe(false);
      expect(isEmpty([1, 2])).toBe(false);
      expect(isEmpty({ a: 1 })).toBe(false);
      expect(isEmpty(0)).toBe(false);
      expect(isEmpty(false)).toBe(false);
    });
  });

  describe("pick", () => {
    it("picks specified keys from object", () => {
      const obj = { a: 1, b: 2, c: 3 };
      expect(pick(obj, ["a", "c"])).toEqual({ a: 1, c: 3 });
    });

    it("ignores non-existent keys", () => {
      const obj = { a: 1, b: 2 };
      expect(pick(obj, ["a", "c" as keyof typeof obj])).toEqual({ a: 1 });
    });
  });

  describe("omit", () => {
    it("omits specified keys from object", () => {
      const obj = { a: 1, b: 2, c: 3 };
      expect(omit(obj, ["b"])).toEqual({ a: 1, c: 3 });
    });

    it("returns copy of object if no keys to omit", () => {
      const obj = { a: 1, b: 2 };
      const result = omit(obj, []);
      expect(result).toEqual(obj);
      expect(result).not.toBe(obj);
    });
  });
});

// ============================================================================
// Validation Utilities Tests
// ============================================================================

describe("Validation Utilities", () => {
  describe("isValidEmail", () => {
    it("validates correct email formats", () => {
      expect(isValidEmail("test@example.com")).toBe(true);
      expect(isValidEmail("user.name@domain.co.in")).toBe(true);
    });

    it("rejects invalid email formats", () => {
      expect(isValidEmail("")).toBe(false);
      expect(isValidEmail("invalid")).toBe(false);
      expect(isValidEmail("invalid@")).toBe(false);
      expect(isValidEmail("@domain.com")).toBe(false);
      expect(isValidEmail("user@domain")).toBe(false);
    });
  });

  describe("isValidIndianPhone", () => {
    it("validates correct Indian phone numbers", () => {
      expect(isValidIndianPhone("9876543210")).toBe(true);
      expect(isValidIndianPhone("+919876543210")).toBe(true);
      expect(isValidIndianPhone("98765 43210")).toBe(true);
    });

    it("rejects invalid phone numbers", () => {
      expect(isValidIndianPhone("")).toBe(false);
      expect(isValidIndianPhone("123456789")).toBe(false); // Too short
      expect(isValidIndianPhone("1234567890")).toBe(false); // Doesn't start with 6-9
      expect(isValidIndianPhone("12345678901")).toBe(false); // Too long
    });
  });

  describe("isValidIndianRegNo", () => {
    it("validates correct Indian registration numbers", () => {
      expect(isValidIndianRegNo("DL01AB1234")).toBe(true);
      expect(isValidIndianRegNo("MH12DE1234")).toBe(true);
      expect(isValidIndianRegNo("KA01A1234")).toBe(true);
    });

    it("handles spaces and dashes", () => {
      expect(isValidIndianRegNo("DL 01 AB 1234")).toBe(true);
      expect(isValidIndianRegNo("DL-01-AB-1234")).toBe(true);
    });

    it("is case insensitive", () => {
      expect(isValidIndianRegNo("dl01ab1234")).toBe(true);
    });

    it("rejects invalid registration numbers", () => {
      expect(isValidIndianRegNo("")).toBe(false);
      expect(isValidIndianRegNo("DL01ABC1234")).toBe(false); // Too many letters
      expect(isValidIndianRegNo("DL01AB12345")).toBe(false); // Too many digits
    });
  });
});

// ============================================================================
// Date Utilities Tests
// ============================================================================

describe("Date Utilities", () => {
  describe("formatDate", () => {
    it("formats date with default options", () => {
      const date = new Date("2024-01-15");
      const result = formatDate(date);
      expect(result).toContain("15");
      expect(result).toContain("2024");
    });

    it("accepts string and number inputs", () => {
      expect(() => formatDate("2024-01-15")).not.toThrow();
      expect(() => formatDate(1705276800000)).not.toThrow();
    });
  });

  describe("getRelativeTime", () => {
    it("returns relative time strings", () => {
      const now = new Date();
      const yesterday = new Date(now.getTime() - 86400000);
      const result = getRelativeTime(yesterday);
      expect(result).toContain("day");
    });
  });
});

// ============================================================================
// Async Utilities Tests
// ============================================================================

describe("Async Utilities", () => {
  describe("sleep", () => {
    it("delays execution for specified time", async () => {
      const start = Date.now();
      await sleep(50);
      const elapsed = Date.now() - start;
      expect(elapsed).toBeGreaterThanOrEqual(45); // Allow some tolerance
    });
  });

  describe("debounce", () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it("debounces function calls", () => {
      const fn = jest.fn();
      const debounced = debounce(fn, 100);

      debounced();
      debounced();
      debounced();

      expect(fn).not.toHaveBeenCalled();

      jest.advanceTimersByTime(100);

      expect(fn).toHaveBeenCalledTimes(1);
    });
  });

  describe("throttle", () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it("throttles function calls", () => {
      const fn = jest.fn();
      const throttled = throttle(fn, 100);

      throttled();
      throttled();
      throttled();

      expect(fn).toHaveBeenCalledTimes(1);

      jest.advanceTimersByTime(100);
      throttled();

      expect(fn).toHaveBeenCalledTimes(2);
    });
  });
});

// ============================================================================
// Namespace Export Tests
// ============================================================================

describe("CommonUtils namespace", () => {
  it("exports all utilities", () => {
    expect(CommonUtils.capitalize).toBe(capitalize);
    expect(CommonUtils.toTitleCase).toBe(toTitleCase);
    expect(CommonUtils.truncate).toBe(truncate);
    expect(CommonUtils.toSlug).toBe(toSlug);
    expect(CommonUtils.formatNumber).toBe(formatNumber);
    expect(CommonUtils.formatCurrency).toBe(formatCurrency);
    expect(CommonUtils.clamp).toBe(clamp);
    expect(CommonUtils.roundTo).toBe(roundTo);
    expect(CommonUtils.chunk).toBe(chunk);
    expect(CommonUtils.unique).toBe(unique);
    expect(CommonUtils.groupBy).toBe(groupBy);
    expect(CommonUtils.deepClone).toBe(deepClone);
    expect(CommonUtils.isEmpty).toBe(isEmpty);
    expect(CommonUtils.pick).toBe(pick);
    expect(CommonUtils.omit).toBe(omit);
    expect(CommonUtils.isValidEmail).toBe(isValidEmail);
    expect(CommonUtils.isValidIndianPhone).toBe(isValidIndianPhone);
    expect(CommonUtils.isValidIndianRegNo).toBe(isValidIndianRegNo);
    expect(CommonUtils.formatDate).toBe(formatDate);
    expect(CommonUtils.getRelativeTime).toBe(getRelativeTime);
    expect(CommonUtils.debounce).toBe(debounce);
    expect(CommonUtils.throttle).toBe(throttle);
    expect(CommonUtils.sleep).toBe(sleep);
  });
});
