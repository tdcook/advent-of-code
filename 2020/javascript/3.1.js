const fs = require("fs");

const input = fs.readFileSync("3-input.txt");
const inputLines = input.toString().trim().split("\n");

const width = inputLines[0].length;
const height = inputLines.length;

function getTreesForSlope(rowSlope, colSlope) {
  let columnPos = 0;
  let rowPos = 0;
  let trees = 0;

  while (rowPos < height) {
    if (columnPos >= width) {
      columnPos -= width;
    }
    if (inputLines[rowPos][columnPos] === "#") {
      ++trees;
    }
    rowPos += rowSlope;
    columnPos += colSlope;
  }
  return trees;
}

const slopes = [[1, 1], [1, 3], [1, 5], [1, 7], [2, 1]];
const treesForSlopes = slopes.map(([rowSlope, colSlope]) => getTreesForSlope(rowSlope, colSlope));
console.log(`product: ${treesForSlopes.reduce((acc, cur) => acc * cur, 1)}`);
