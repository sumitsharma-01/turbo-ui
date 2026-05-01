import {
  headerDescriptionClass,
  headerSubTitleClass,
  headerTitleClass,
  listingContainerClass,
  wrapperClass,
} from "./styles";

describe("Style Classes", () => {
  describe("wrapperClass", () => {
    it("generates correct base classes", () => {
      const result = wrapperClass();
      expect(result).toContain("px-120");
      expect(result).toContain("py-120");
      expect(result).toContain("w-full");
    });

    it("applies light theme classes", () => {
      const result = wrapperClass({ theme: "light" });
      expect(result).toContain("text-slate-900");
    });

    it("applies dark theme classes", () => {
      const result = wrapperClass({ theme: "dark" });
      expect(result).toContain("text-white");
    });

    it("applies px-120 py-120 by default", () => {
      const result = wrapperClass({ theme: "light", addExtraPadding: false });
      expect(result).toContain("px-120");
      expect(result).toContain("py-120");
    });

    it("applies extra margin when specified with light theme", () => {
      const result = wrapperClass({ theme: "light", addExtraPadding: true });
      expect(result).toContain("px-120");
      expect(result).toContain("py-120");
      expect(result).toContain("mt-120");
      expect(result).toContain("mb-120");
    });

    it("applies extra margin when specified with dark theme", () => {
      const result = wrapperClass({ theme: "dark", addExtraPadding: true });
      expect(result).toContain("text-white");
      expect(result).toContain("px-120");
      expect(result).toContain("py-120");
      expect(result).toContain("mt-120");
      expect(result).toContain("mb-120");
    });
  });

  describe("headerTitleClass", () => {
    it("generates correct base classes", () => {
      const result = headerTitleClass();
      expect(result).toContain("text-lg");
      expect(result).toContain("font-semibold");
    });

    it("applies light theme classes", () => {
      const result = headerTitleClass({ theme: "light" });
      expect(result).toContain("text-slate-900");
    });

    it("applies dark theme classes", () => {
      const result = headerTitleClass({ theme: "dark" });
      expect(result).toContain("text-white");
    });
  });

  describe("headerSubTitleClass", () => {
    it("generates correct base classes", () => {
      const result = headerSubTitleClass();
      expect(result).toContain("text-lg");
      expect(result).toContain("font-medium");
    });

    it("applies light theme classes", () => {
      const result = headerSubTitleClass({ theme: "light" });
      expect(result).toContain("text-slate-900");
    });

    it("applies dark theme classes", () => {
      const result = headerSubTitleClass({ theme: "dark" });
      expect(result).toContain("text-white");
    });
  });

  describe("headerDescriptionClass", () => {
    it("generates correct base classes", () => {
      const result = headerDescriptionClass();
      expect(result).toContain("text-sm");
    });

    it("applies light theme classes", () => {
      const result = headerDescriptionClass({ theme: "light" });
      expect(result).toContain("text-slate-700");
    });

    it("applies dark theme classes", () => {
      const result = headerDescriptionClass({ theme: "dark" });
      expect(result).toContain("text-slate-300");
    });
  });

  describe("listingContainerClass", () => {
    it("generates correct classes", () => {
      const result = listingContainerClass();
      expect(result).toContain("w-full");
      expect(result).toContain("max-w-4xl");
      expect(result).toContain("mx-auto");
      expect(result).toContain("flex");
      expect(result).toContain("flex-col");
    });
  });
});
