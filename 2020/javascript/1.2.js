const fs = require("fs");

const input = fs.readFileSync("1-input.txt");
const inputLines = input.toString().trim().split("\n");

let firstFactor, secondFactor, thirdFactor;

inputLines.forEach(first => {
  if (thirdFactor) return;
  firstFactor = Number(first);
  inputLines.forEach(second => {
    if (thirdFactor) return;
    secondFactor = Number(second);
    if (firstFactor === secondFactor) return;
    inputLines.forEach(third => {
      if (thirdFactor) return;
      const thirdNumber = Number(third);
      if (
        (firstFactor === thirdNumber) ||
        (secondFactor === thirdNumber)
      ) return;
      if (firstFactor + secondFactor + thirdNumber === 2020) thirdFactor = thirdNumber;
    });
  });
});

console.log(`first: ${firstFactor}`);
console.log(`second: ${secondFactor}`);
console.log(`third: ${thirdFactor}`);
console.log(`product: ${firstFactor * secondFactor * thirdFactor}`);
