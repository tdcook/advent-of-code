import assert from 'assert';
import { getInput } from './utils';
const inputLines = getInput(3).map(s => s.split('').map(Number)) as BinaryDigit[][];

const ANSWER = 3969126;

type BinaryDigit = 0 | 1;
type CommonBit = BinaryDigit | -1; // -1 = tie

const columns = inputLines[0].length;

const getMostCommonBitAtPosition = (digs: BinaryDigit[][], pos: number): CommonBit  => {
    const bitCount = digs.reduce((acc, curr) => curr[pos] === 1 ? acc + 1 : acc - 1, 0);
    if (bitCount === 0) {
        return -1;
    } else {
        return bitCount > 0 ? 1 : 0;
    }
};

let mostCommonFiltered: BinaryDigit[][] = [...inputLines];
let leastCommonFiltered: BinaryDigit[][] = [...inputLines];
let currMostCommonBit: CommonBit;

for (let i = 0; i < columns; i++) {
    if (mostCommonFiltered.length > 1) {
        currMostCommonBit = getMostCommonBitAtPosition(mostCommonFiltered, i);
        mostCommonFiltered = mostCommonFiltered.filter((line) => {
            return currMostCommonBit == -1 ? line[i] == 1 : line[i] == currMostCommonBit;
        });
    }

    if (leastCommonFiltered.length > 1) {
        currMostCommonBit = getMostCommonBitAtPosition(leastCommonFiltered, i);
        leastCommonFiltered = leastCommonFiltered.filter((line) => {
            return currMostCommonBit == -1 ? line[i] == 0 : line[i] != currMostCommonBit;
        });
    }
}

const oxygenGeneratorLine: BinaryDigit[] = mostCommonFiltered[0];
const co2ScrubberLine: BinaryDigit[] = leastCommonFiltered[0];

const oxygenGeneratorRating = parseInt(oxygenGeneratorLine.map(String).join(''), 2);
const co2ScrubberRating = parseInt(co2ScrubberLine.map(String).join(''), 2);

const result = oxygenGeneratorRating * co2ScrubberRating;

assert(result == ANSWER);