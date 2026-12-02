const fs = require("fs");

const input = fs.readFileSync("1-input.txt");
const inputLines = input.toString().trim().split("\n");

inputLines.forEach(first => {
  inputLines.forEach(second => {
    if (first !== second && Number(first) + Number(second) === 2020) {
      console.log(`first: ${first}`);
      console.log(`second: ${second}`);
      console.log(`product: ${Number(first) * Number(second)}`);
    }
  });
});

