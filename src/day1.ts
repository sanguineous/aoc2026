import { readFile } from "node:fs/promises";

const input = await readFile(new URL("../day1/input.txt", import.meta.url), "utf8");
const lines = input === "" ? [] : input.split(/\r\n|\n|\r/);

if(input.endsWith("\n") || input.endsWith("\r")) {
  lines.pop();
}

type Counter = { id: string; count: number };

function sortTopThree(
  first: Counter,
  second: Counter,
  third: Counter,
): [Counter, Counter, Counter] {
  const sorted = [first, second, third].sort((a, b) => b.count - a.count);
  return [sorted[0], sorted[1], sorted[2]];
}

const counters = new Map<string, number>();

let firstMostCommon: Counter = {id: "", count: 0};
let secondMostCommon: Counter = {id: "", count: 0};
let thirdMostCommon: Counter = {id: "", count: 0};

for (const ident of lines) {
 const count = (counters.get(ident) ?? 0) + 1;
 counters.set(ident, count);
 
 if(firstMostCommon.id === "" || ident === firstMostCommon.id) {
    firstMostCommon.count = count;
    firstMostCommon.id = ident;
 } else if(secondMostCommon.id === "" || ident === secondMostCommon.id) {
    secondMostCommon.count = count;
    secondMostCommon.id = ident;
    [firstMostCommon, secondMostCommon, thirdMostCommon] =
      sortTopThree(firstMostCommon, secondMostCommon, thirdMostCommon);
  } else if(thirdMostCommon.id === "" || ident === thirdMostCommon.id) {
    thirdMostCommon.count = count;
    thirdMostCommon.id = ident;
    [firstMostCommon, secondMostCommon, thirdMostCommon] =
      sortTopThree(firstMostCommon, secondMostCommon, thirdMostCommon);
  } else if(count > thirdMostCommon.count) {
    thirdMostCommon = {id: ident, count: count};
    [firstMostCommon, secondMostCommon, thirdMostCommon] =
      sortTopThree(firstMostCommon, secondMostCommon, thirdMostCommon);
  }
}

console.log(firstMostCommon);
console.log(secondMostCommon);
console.log(thirdMostCommon);
const answer = Number(firstMostCommon.id) * Number(secondMostCommon.id) * Number(thirdMostCommon.id);
console.log(answer); // 51261734

let firstLeastCommon: Counter = {id: "", count: Number.MAX_SAFE_INTEGER};
let secondLeastCommon: Counter = {id: "", count: Number.MAX_SAFE_INTEGER};
let thirdLeastCommon: Counter = {id: "", count: Number.MAX_SAFE_INTEGER};

for (const [ident, count] of counters.entries()) {
  console.log(ident, count);
  if(firstLeastCommon.id === "" || count < firstLeastCommon.count) {
    thirdLeastCommon = secondLeastCommon;
    secondLeastCommon = firstLeastCommon;
    firstLeastCommon = {id: ident, count: count};
  } else if(secondLeastCommon.id === "" || 
      count < secondLeastCommon.count && count >= firstLeastCommon.count) {
    thirdLeastCommon = secondLeastCommon;
    secondLeastCommon = {id: ident, count: count};
  } else if(thirdLeastCommon.id === "" || 
      count < thirdLeastCommon.count && count >= secondLeastCommon.count) {
    thirdLeastCommon.count = count;
    thirdLeastCommon.id = ident;
  }
}

console.log(firstLeastCommon);
console.log(secondLeastCommon);
console.log(thirdLeastCommon);
const answer2 = Number(firstLeastCommon.id) * Number(secondLeastCommon.id) * Number(thirdLeastCommon.id);
console.log(answer2);