import { cn } from "./index";

describe("cn utility function", () => {
  it("should merge classes correctly", () => {
    const result = cn("px-2 py-1", "px-4");
    expect(result).toBe("py-1 px-4");
  });

  it("should handle conditional classes", () => {
    const isLarge = false;
    const result = cn("text-sm", isLarge && "text-lg", "font-bold");
    expect(result).toBe("text-sm font-bold");
  });

  it("should handle arrays of classes", () => {
    const result = cn(["text-sm", "font-bold"], "text-blue-500");
    expect(result).toBe("text-sm font-bold text-blue-500");
  });

  it("should handle objects with conditional classes", () => {
    const result = cn({
      "text-sm": true,
      "text-lg": false,
      "font-bold": true,
    });
    expect(result).toBe("text-sm font-bold");
  });

  it("should merge conflicting Tailwind classes correctly", () => {
    const result = cn("bg-red-500", "bg-blue-500");
    expect(result).toBe("bg-blue-500");
  });

  it("should handle empty inputs", () => {
    const result = cn();
    expect(result).toBe("");
  });

  it("should handle undefined and null values", () => {
    const result = cn("text-sm", undefined, null, "font-bold");
    expect(result).toBe("text-sm font-bold");
  });

  it("should handle complex class merging with conflicts", () => {
    const result = cn(
      "px-2 py-1 bg-red-500",
      "px-4 bg-blue-500",
      "hover:bg-green-500"
    );
    expect(result).toBe("py-1 px-4 bg-blue-500 hover:bg-green-500");
  });
});
