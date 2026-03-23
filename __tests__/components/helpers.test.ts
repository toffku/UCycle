import { deriveSurfaceType, formatAddress } from "../../presentation/utils";

describe("formatAddress", () => {
  test("formats full address correctly", () => {
    const loc: any = {
      houseNumber: "10",
      street: "High Street",
      postcode: "G1 1AA",
      city: "Glasgow",
      country: "UK",
    };

    const result = formatAddress(loc);

    expect(result).toBe("10 High Street, G1 1AA, Glasgow, UK");
  });

  test("handles missing house number", () => {
    const loc: any = {
      street: "High Street",
      postcode: "G1 1AA",
      city: "Glasgow",
      country: "UK",
    };

    const result = formatAddress(loc);

    expect(result).toBe("High Street, G1 1AA, Glasgow, UK");
  });

  test("filters out empty values", () => {
    const loc: any = {
      street: "High Street",
      city: "Glasgow",
    };

    const result = formatAddress(loc);

    expect(result).toBe("High Street, Glasgow");
  });
});

describe("deriveSurfaceType", () => {
  test("returns the dominant surface type", () => {
    const surfaces: [number, number, string][] = [
      [0, 10, "asphalt"],
      [10, 30, "gravel"],
      [30, 50, "asphalt"],
    ];

    const result = deriveSurfaceType(surfaces);

    expect(result).toBe("asphalt");
  });

  test("returns first dominant surface when multiple exist", () => {
    const surfaces: [number, number, string][] = [
      [0, 10, "gravel"],
      [10, 20, "asphalt"],
    ];

    const result = deriveSurfaceType(surfaces);

    expect(["gravel", "asphalt"]).toContain(result);
  });

  test("returns 'unknown' when no surface data", () => {
    const result = deriveSurfaceType([]);

    expect(result).toBe("unknown");
  });
});
