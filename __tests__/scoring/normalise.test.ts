import {
  normaliseLaneType,
  normaliseLowerIsBetter,
  normaliseSurfaceType,
} from "../../domain/scoring/normalise";

describe("normaliseSurfaceType", () => {
  test("returns score for asphalt", () => {
    expect(normaliseSurfaceType("asphalt")).toBe(1);
  });

  test("returns score for concrete", () => {
    expect(normaliseSurfaceType("concrete")).toBe(0.75);
  });

  test("returns score for gravel", () => {
    expect(normaliseSurfaceType("gravel")).toBe(0.4);
  });

  test("returns score for dirt", () => {
    expect(normaliseSurfaceType("dirt")).toBe(0.2);
  });

  test("returns default score for unknown surface", () => {
    expect(normaliseSurfaceType("sand")).toBe(0.5);
  });
});

describe("normaliseLowerIsBetter", () => {
  test("returns normalised value when max > min", () => {
    const result = normaliseLowerIsBetter(5, 0, 10);

    expect(result).toBe((10 - 5) / (10 - 0));
  });

  test("returns 0.5 when max equals min", () => {
    expect(normaliseLowerIsBetter(5, 5, 5)).toBe(0.5);
  });
});

describe("normaliseLaneType", () => {
  test("returns 1 for dedicated lane", () => {
    expect(normaliseLaneType("dedicated")).toBe(1);
  });

  test("returns 0.6 for shared lane", () => {
    expect(normaliseLaneType("shared")).toBe(0.6);
  });

  test("returns 0.2 for no lane", () => {
    expect(normaliseLaneType("none")).toBe(0.2);
  });

  test("returns default score when lane type unknown", () => {
    expect(normaliseLaneType("painted")).toBe(0.4);
  });

  test("returns default score when lane type undefined", () => {
    expect(normaliseLaneType(undefined)).toBe(0.4);
  });
});
