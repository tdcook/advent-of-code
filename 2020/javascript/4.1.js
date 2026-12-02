const fs = require("fs");

const ADVENT_DAY = "4";

const input = fs.readFileSync(`${ADVENT_DAY}-input.txt`);
const inputLines = input.toString().split("\n");
const passports = [];

const requiredKeys = ['byr', 'iyr', 'eyr', 'hgt', 'hcl', 'ecl', 'pid'];
const validEcls = ['amb', 'blu', 'brn', 'gry', 'grn', 'hzl', 'oth'];

let newPassport = true;

inputLines.forEach((line) => {
  if (line.trim().length === 0) {
    newPassport = true;
    return;
  }
  let passport;
  if (newPassport) {
    newPassport = false;
    passport = {};
    passports.push(passport);
  } else {
    passport = passports[passports.length - 1];
  }
  const fields = line.split(' ');
  fields.forEach((field) => {
    const [key, value] = field.split(':');
    passport[key] = value.trim();
  });
});

const validateValues = (pass) => {
  const byr = Number(pass.byr);
  if (isNaN(byr) || byr < 1920 || byr > 2002) {
    return false;
  }
  const iyr = Number(pass.iyr);
  if (isNaN(iyr) || iyr < 2010 || iyr > 2020) {
    return false;
  }
  const eyr = Number(pass.eyr);
  if (isNaN(eyr) || eyr < 2020 || eyr > 2030) {
    return false;
  }

  const hgtMatch = pass.hgt.match(/(\d+)(\w+)/);
  if (hgtMatch === null || hgtMatch.length < 3) {
    return false;
  }
  const hgtQ = Number(hgtMatch[1]);
  const hgtU = hgtMatch[2];
  if (isNaN(hgtQ) || (hgtU !== "cm" && hgtU !== "in")) {
    return false;
  }
  if (hgtU === "in" && (hgtQ < 59 || hgtQ > 76)) {
    return false;
  } else if (hgtU === "cm" && (hgtQ < 150 || hgtQ > 193)) {
    return false;
  }

  const hclMatch = pass.hcl.match(/^#([0-9a-f]{6})$/);
  if (hclMatch === null || hclMatch.length < 2) {
    return false;
  }

  if (!validEcls.includes(pass.ecl)) {
    return false;
  }

  if (pass.pid.length !== 9) {
    return false;
  }

  console.log(pass);
  return true;
}

const solution = () => {
  output = passports.reduce((acc, cur) => {
    const keys = Object.keys(cur).filter(key => key !== 'cid');
    if (keys.length === requiredKeys.length && validateValues(cur)) {
      return acc + 1;
    } else {
      return acc;
    }
  }, 0);
  return output;
};

console.log(`solution: ${solution()}`);
