const fs = require("fs");

const ADVENT_DAY = "7";

const input = fs.readFileSync(`${ADVENT_DAY}-input.txt`);
const inputLines = input.toString().trim().split("\n");

const MY_BAG_COLOR = "shiny gold";

const bagRules = {};

const findMyBag = (myBagRules, myNum) => {
  myBagRules.forEach(([_, bagColor]) => {
    if (bagColor === MY_BAG_COLOR) {
      ++myNum;
    } else {
      myNum += findMyBag(bagRules[bagColor], 0);
    }
  });
  return myNum;
};

const solution = () => {
  let output;
  inputLines.forEach((line) => {
    const bagList = line.split(',');
    const [first] = bagList[0].split(' contain ');
    const contained = [...bagList.slice(1, bagList.length), bagList[0].split(' contain ')[1]];
    const [thisBag] = first.split(' bags');
    bagRules[thisBag] = [];
    contained.forEach((contain) => {
      if (contain === "no other bags." || !contain) return;
      let containBagMatch = contain.match(/\s*(\d+) ([\w\s]+)bags?.?$/);
      if (!containBagMatch) {
        console.log(first);
        console.log(contain);
        console.log(containBagMatch);
        throw `Error: ${line}`; 
      }
      let bagNum = containBagMatch[1];
      let bagColor = containBagMatch[2].trim();
      bagRules[thisBag].push([bagNum, bagColor]);
    });
  });
  output = Object.keys(bagRules).reduce((acc, cur) => {
    const thisBagRules = bagRules[cur];
    console.log(acc);
    return acc + findMyBag(thisBagRules, 0);
  }, 0);
  return output;
};

console.log(`solution: ${solution()}`);
