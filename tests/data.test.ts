import { describe, it, expect } from "vitest";
import places from "../src/data/places.json";
import roads from "../src/data/roads.json";

describe("sample data", () => {
  it("has unique place ids", () => {
    const ids = places.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("every road connects two existing places", () => {
    const ids = new Set(places.map((p) => p.id));
    for (const road of roads) {
      expect(ids.has(road.from)).toBe(true);
      expect(ids.has(road.to)).toBe(true);
    }
  });
});
