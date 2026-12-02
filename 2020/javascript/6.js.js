const fs = require("fs");

const ADVENT_DAY = "6";

const input = fs.readFileSync(`${ADVENT_DAY}-input.txt`);
const inputLines = input.toString().split("\n");

const solution1 = () => {
  let currentGroup = [];
  return inputLines.reduce((acc, cur) => {
    if (!cur) {
      acc += currentGroup.length;
      currentGroup = [];
    } else {
      [...cur].forEach((letter) => {
        if (!currentGroup.includes(letter)) {
          currentGroup.push(letter);
        }
      });
    }
    return acc;
  }, 0);
};

console.log(`solution1: ${solution1()}`);

const solution2 = () => {
  let currentGroup = {};
  let numInGroup = 0;
  return inputLines.reduce((acc, cur) => {
    if (!cur) {
      Object.keys(currentGroup).forEach((letter) => {
        if (currentGroup[letter] == numInGroup) {
          ++acc;
        }
      });
      currentGroup = {};
      numInGroup = 0;
    } else {
      ++numInGroup;
      [...cur].forEach((letter) => {
        if (!currentGroup[letter]) {
          currentGroup[letter] = 1;
        } else {
          ++currentGroup[letter];
        }
      });
    }
    return acc;
  }, 0);
};

console.log(`solution2: ${solution2()}`);
