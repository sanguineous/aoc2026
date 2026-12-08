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

// 6 * (num of r) + 6 * (num of v) - 1 + 6 * (num of b) - 1 + 6 * (num of g) - 1 + 6 * (num of y) - 1 + 6 * (num of o) - 1
console.log(distance);
