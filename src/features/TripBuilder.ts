import { Stack } from "../data-structures/Stack";
import type { Place } from "../types";

type Action = { type: "add" | "remove"; place: Place };

export class TripBuilder {
  private stops: Place[] = [];
  private undoStack = new Stack<Action>();
  private redoStack = new Stack<Action>();

  addStop(place: Place): void {
    this.stops.push(place);
    this.undoStack.push({ type: "add", place });
    this.redoStack.clear();
  }

  removeLastStop(): void {
    const removedPlace = this.stops.pop();
    if (!removedPlace) return;
    this.undoStack.push({ type: "remove", place: removedPlace });
    this.redoStack.clear();
  }

  getStops(): Place[] {
    return [...this.stops];
  }

  undo(): void {
    const action = this.undoStack.pop();
    if (!action) return;
    if (action.type === "add") this.stops.pop();
    if (action.type === "remove") this.stops.push(action.place);
    this.redoStack.push(action);
  }

  redo(): void {
    const action = this.redoStack.pop();
    if (!action) return;
    if (action.type === "add") this.stops.push(action.place);
    if (action.type === "remove") this.stops.pop();
    this.undoStack.push(action);
  }
}
