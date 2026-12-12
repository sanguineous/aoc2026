import { readFile } from "node:fs/promises";

const input = await readFile(new URL("../day2/input.txt", import.meta.url), "utf8");

const distancesMatrix: number[][] = [
  [6, 1, 2, 3, 4, 5],
  [5, 6, 1, 2, 3, 4],
  [4, 5, 6, 1, 2, 3],
  [3, 4, 5, 6, 1, 2],
  [2, 3, 4, 5, 6, 1],
  [1, 2, 3, 4, 5, 6]
];

let distance = 0;
let actualPosition = 0;

function toDestinationIndex(destination: string): number {
  switch(destination) {
    case "r":
      return 0;
    case "o":
      return 1;
    case "y":
      return 2;
    case "g":
      return 3;
    case "b":
      return 4;
    case "v":
      return 5;
    default:
      throw new Error(`Invalid destination: ${destination}`);
  }
}

for(let programCounter = 0; programCounter < input.length; programCounter++) {
  const destination = toDestinationIndex(input[programCounter]);
  distance += distancesMatrix[actualPosition][destination];
  actualPosition = destination;
}
console.log(distance);

// --- part 2

let rearrengedDistance = 0;
const wayPointCounter = new Map<string, number>();
for(let programCounter = 0; programCounter < input.length; programCounter++) {
  wayPointCounter.set(input[programCounter], (wayPointCounter.get(input[programCounter]) ?? 0) + 1);
}

let currentWayPoint = "r";
wayPointCounter.get("r") && (rearrengedDistance += 6 * wayPointCounter.get("r")!);

wayPointCounter.get("v") && (rearrengedDistance += distancesMatrix[toDestinationIndex(currentWayPoint)][toDestinationIndex("v")] + 6 * (wayPointCounter.get("v")! - 1));
wayPointCounter.get("v") && (currentWayPoint = "v");

wayPointCounter.get("b") && (rearrengedDistance += distancesMatrix[toDestinationIndex(currentWayPoint)][toDestinationIndex("b")] + 6 * (wayPointCounter.get("b")! - 1));
wayPointCounter.get("b") && (currentWayPoint = "b");

wayPointCounter.get("g") && (rearrengedDistance += distancesMatrix[toDestinationIndex(currentWayPoint)][toDestinationIndex("g")] + 6 * (wayPointCounter.get("g")! - 1));
wayPointCounter.get("g") && (currentWayPoint = "g");

wayPointCounter.get("y") && (rearrengedDistance += distancesMatrix[toDestinationIndex(currentWayPoint)][toDestinationIndex("y")] + 6 * (wayPointCounter.get("y")! - 1));
wayPointCounter.get("y") && (currentWayPoint = "y");

wayPointCounter.get("o") && (rearrengedDistance += distancesMatrix[toDestinationIndex(currentWayPoint)][toDestinationIndex("o")] + 6 * (wayPointCounter.get("o")! - 1));

console.log(rearrengedDistance);
