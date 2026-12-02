const fs = require("fs");

const inputBuf = fs.readFileSync("2-input.txt");
const inputLines = inputBuf.toString().trim().split("\n");

const valid = inputLines.reduce((acc, cur) => {
  const [criteria, pass] = cur.split(": ");
  const [positions, letter] = criteria.split(" ");
  const [firstPos, secondPos] = positions.split("-");
  console.log(`pass: ${pass}`);
  console.log(`  firstPos: ${firstPos} secondPos: ${secondPos} letter: ${letter}`);
  console.log(`  letter1: ${pass[firstPos-1]}  letter2: ${pass[secondPos-1]}`);
  if ((pass[firstPos-1] === letter || pass[secondPos-1] === letter) &&
    !(pass[firstPos-1] === letter && pass[secondPos-1] === letter)) {
    console.log("  VALID");
    return acc + 1;
  } else {
    console.log("  INVALID");
    return acc;
  }
}, 0);

console.log(`valid: ${valid}`);
