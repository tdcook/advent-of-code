const fs = require("fs");

const ADVENT_DAY = "5";

const input = fs.readFileSync(`${ADVENT_DAY}-input.txt`);
const inputLines = input.toString().split("\n");

let maxSeatId = -1;
const seatIds = [];

const solution = () => {
  let output;
  inputLines.forEach((line) => {
    const rowCode = line.slice(0, 7);
    const columnCode = line.slice(7, 10);
    if (!rowCode || !columnCode) {
      return;
    }
    const rowNum = [...rowCode].reduce((acc, cur) => {
      const [min, max] = acc;
      const half = Math.ceil((max - min) / 2);
      if (cur === "F") {
        return [min, min + half - 1];
      } else {
        return [min + half, max];
      }
    }, [0, 127]);
    const colNum = [...columnCode].reduce((acc, cur) => {
      const [min, max] = acc;
      const half = Math.ceil((max - min) / 2);
      if (cur === "L") {
        return [min, min + half - 1];
      } else {
        return [min + half, max];
      }
    }, [0, 7]);
    if (rowNum[0] !== rowNum[1]) {
      throw `Bad rows: ${rowNum} ${rowCode}`;
    }
    if (colNum[0] !== colNum[1]) {
      throw `Bad cols: ${colNum} ${columnCode}`;
    }
    const seatId = rowNum[0] * 8 + colNum[0];
    seatIds.push(seatId);
    if (seatId > maxSeatId) {
      maxSeatId = seatId;
    }
  });
  return maxSeatId;
};

console.log(`solution: ${solution()}`);

for (let i = 0; i <= maxSeatId; i++) {
  if (!seatIds.includes(i)) {
    console.log(`missing seat id: ${i}`);
  }
}
