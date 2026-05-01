import { mockShowroomCardData } from "./contracts";

describe("mockShowroomCardData", () => {
  it("exports mock data with correct structure", () => {
    expect(mockShowroomCardData).toBeDefined();
    expect(Array.isArray(mockShowroomCardData)).toBe(true);
    expect(mockShowroomCardData.length).toBeGreaterThan(0);
  });

  it("contains valid showroom card data structure", () => {
    const firstItem = mockShowroomCardData[0] as unknown as Record<
      string,
      unknown
    >;

    // Check required properties from ShowroomCardProps
    expect(firstItem).toHaveProperty("id");
    expect(firstItem).toHaveProperty("location");
    expect(firstItem).toHaveProperty("locationRedirection");
    expect(firstItem).toHaveProperty("media");
    expect(firstItem).toHaveProperty("numberOfCars");
    expect(firstItem).toHaveProperty("primaryCta");
    expect(firstItem).toHaveProperty("secondaryCta");
    expect(firstItem).toHaveProperty("showroomStatus");
    expect(firstItem).toHaveProperty("viewGa");
    expect(firstItem).toHaveProperty("title");
    expect(firstItem).toHaveProperty("subTitle");
  });

  it("contains multiple showroom entries", () => {
    expect(mockShowroomCardData.length).toBe(2);

    // Check that each entry has unique id
    const ids = mockShowroomCardData.map(
      (item) => (item as unknown as Record<string, unknown>).id,
    );
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it("has proper data types for key fields", () => {
    const firstItem = mockShowroomCardData[0] as unknown as Record<
      string,
      unknown
    >;

    expect(typeof firstItem.id).toBe("string");
    expect(typeof firstItem.title).toBe("string");
    expect(typeof firstItem.subTitle).toBe("string");
    expect(typeof firstItem.numberOfCars).toBe("string");
    expect(typeof firstItem.location).toBe("object");
    expect(typeof firstItem.media).toBe("object");
    expect(typeof firstItem.primaryCta).toBe("object");
    expect(typeof firstItem.secondaryCta).toBe("object");
  });
});
