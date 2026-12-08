import { describe, it, expect } from "vitest";
import { TripBuilder } from "../src/features/TripBuilder";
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

describe("TripBuilder", () => {
  it("adds stops in order", () => {
    const trip = new TripBuilder();
    trip.addStop(amman);
    trip.addStop(madaba);
    expect(trip.getStops()).toEqual([amman, madaba]);
  });

  it("removes the last stop", () => {
    const trip = new TripBuilder();
    trip.addStop(amman);
    trip.addStop(madaba);
    trip.removeLastStop();
    expect(trip.getStops()).toEqual([amman]);
  });

  it("does nothing when removing from an empty trip", () => {
    const trip = new TripBuilder();
    trip.removeLastStop();
    expect(trip.getStops()).toEqual([]);
  });

  it("undo removes the last added stop", () => {
    const trip = new TripBuilder();
    trip.addStop(amman);
    trip.addStop(madaba);
    trip.undo();
    expect(trip.getStops()).toEqual([amman]);
  });

  it("undo can be repeated", () => {
    const trip = new TripBuilder();
    trip.addStop(amman);
    trip.addStop(madaba);
    trip.undo();
    trip.undo();
    expect(trip.getStops()).toEqual([]);
  });

  it("undo with no history does nothing", () => {
    const trip = new TripBuilder();
    trip.undo();
    expect(trip.getStops()).toEqual([]);
  });

  it("undo brings back a removed stop", () => {
    const trip = new TripBuilder();
    trip.addStop(amman);
    trip.addStop(madaba);
    trip.removeLastStop();
    trip.undo();
    expect(trip.getStops()).toEqual([amman, madaba]);
  });

  it("redo brings back an undone stop", () => {
    const trip = new TripBuilder();
    trip.addStop(amman);
    trip.addStop(madaba);
    trip.undo();
    trip.redo();
    expect(trip.getStops()).toEqual([amman, madaba]);
  });

  it("redo with nothing to redo does nothing", () => {
    const trip = new TripBuilder();
    trip.addStop(amman);
    trip.redo();
    expect(trip.getStops()).toEqual([amman]);
  });

  it("redo re-applies an undone removal", () => {
    const trip = new TripBuilder();
    trip.addStop(amman);
    trip.addStop(madaba);
    trip.removeLastStop();
    trip.undo();
    trip.redo();
    expect(trip.getStops()).toEqual([amman]);
  });

  it("a new action clears the redo history", () => {
    const trip = new TripBuilder();
    trip.addStop(amman);
    trip.undo();
    trip.addStop(madaba);
    trip.redo();
    expect(trip.getStops()).toEqual([madaba]);
  });
});
