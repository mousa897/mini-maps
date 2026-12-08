import { Stack } from "../data-structures/Stack";
import type { Place } from "../types";

export function reverseRoute(stops: Place[]): Place[] {
  const routeStack = new Stack<Place>();

  for (const stop of stops) {
    routeStack.push(stop);
  }

  let result = [];

  while (!routeStack.isEmpty()) {
    const place = routeStack.pop();
    if (place) result.push(place);
  }

  return result;
}
