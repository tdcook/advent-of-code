const fs = require("fs");

const inputBuf = fs.readFileSync("2-input.txt");
const inputLines = inputBuf.toString().trim().split("\n");

const valid = inputLines.reduce((acc, cur) => {
  const [criteria, pass] = cur.split(": ");
  const [minMax, letter] = criteria.split(" ");
  const [min, max] = minMax.split("-");
  const occurrences = [...pass].reduce((occAcc, occCur) => {
    if (occCur === letter) {
      return occAcc + 1;
    } else {
      return occAcc;
    }
  }, 0);
  if (occurrences >= min && occurrences <= max) {
    return acc + 1;
  } else {
    return acc;
  }
}, 0);

console.log(`valid: ${valid}`);
