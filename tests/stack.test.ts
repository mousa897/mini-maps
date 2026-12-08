import { describe, it, expect } from "vitest";
import { Stack } from "../src/data-structures/Stack";

describe("Stack", () => {
  it("pops the last pushed item", () => {
    const s = new Stack<string>();
    s.push("Minecraft");
    s.push("Skyrim");
    expect(s.pop()).toBe("Skyrim");
  });

  it("pops items in last-in-first-out order", () => {
    const s = new Stack<number>();
    s.push(1);
    s.push(2);
    s.push(3);
    expect(s.pop()).toBe(3);
    expect(s.pop()).toBe(2);
    expect(s.pop()).toBe(1);
  });

  it("peek returns the top item without removing it", () => {
    const s = new Stack<string>();
    s.push("Doom");
    s.push("Borderlands");
    expect(s.peek()).toBe("Borderlands");
    expect(s.peek()).toBe("Borderlands"); // still there
    expect(s.pop()).toBe("Borderlands");
  });

  it("pop returns undefined on an empty stack", () => {
    const s = new Stack<number>();
    expect(s.pop()).toBeUndefined();
  });

  it("peek returns undefined on an empty stack", () => {
    const s = new Stack<number>();
    expect(s.peek()).toBeUndefined();
  });

  it("isEmpty is true for a new stack", () => {
    const s = new Stack<number>();
    expect(s.isEmpty()).toBe(true);
  });

  it("isEmpty is false after a push", () => {
    const s = new Stack<number>();
    s.push(1);
    expect(s.isEmpty()).toBe(false);
  });

  it("isEmpty is true again after popping everything", () => {
    const s = new Stack<number>();
    s.push(1);
    s.pop();
    expect(s.isEmpty()).toBe(true);
  });

  it("size counts the items", () => {
    const s = new Stack<number>();
    expect(s.size()).toBe(0);
    s.push(1);
    s.push(2);
    expect(s.size()).toBe(2);
  });

  it("clear empties the stack", () => {
    const s = new Stack<number>();
    s.push(1);
    s.push(2);
    s.clear();
    expect(s.isEmpty()).toBe(true);
    expect(s.size()).toBe(0);
  });

  it("search returns the position from the top", () => {
    const s = new Stack<string>();
    s.push("Minecraft");
    s.push("Skyrim");
    s.push("Doom");
    s.push("Borderlands");
    s.push("Final Fantasy 7");
    expect(s.search("Final Fantasy 7")).toBe(1);
    expect(s.search("Borderlands")).toBe(2);
    expect(s.search("Doom")).toBe(3);
    expect(s.search("Skyrim")).toBe(4);
    expect(s.search("Minecraft")).toBe(5);
    expect(s.search("Fallout 76")).toBe(-1);
  });

  it("search finds the topmost match when there are duplicates", () => {
    const s = new Stack<string>();
    s.push("a");
    s.push("b");
    s.push("a");
    expect(s.search("a")).toBe(1);
  });
});
