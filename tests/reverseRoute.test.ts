import { describe, it, expect } from "vitest";
import { reverseRoute } from "../src/algorithms/reverseRoute";
import type { Place } from "../src/types";

const amman: Place = {
  id: 1,
  name: "Amman",
  region: "Amman",
  rating: 4.5,
  distanceFromAmmanKm: 0,
};
const madaba: Place = {
  id: 4,
  name: "Madaba",
  region: "Madaba",
  rating: 4.4,
  distanceFromAmmanKm: 33,
};
const petra: Place = {
  id: 11,
  name: "Petra",
  region: "Maan",
  rating: 4.9,
  distanceFromAmmanKm: 235,
};

describe("reverseRoute", () => {
  it("reverses a route", () => {
    expect(reverseRoute([amman, madaba, petra])).toEqual([
      petra,
      madaba,
      amman,
    ]);
  });

  it("does not change the original array", () => {
    const original = [amman, madaba, petra];
    reverseRoute(original);
    expect(original).toEqual([amman, madaba, petra]);
  });

  it("returns an empty array for an empty route", () => {
    expect(reverseRoute([])).toEqual([]);
  });

  it("returns the same single stop for a one-stop route", () => {
    expect(reverseRoute([amman])).toEqual([amman]);
  });
});
