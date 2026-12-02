import assert from 'assert';
import { getInput } from './utils';
const inputLines = getInput(3).map(s => s.split('').map(Number)) as BinaryDigit[][];

const ANSWER = 738234;

type BinaryDigit = 0 | 1;

const columns = inputLines[0].length;
const mostCommonBits: number[] = [];

for (let i = 0; i < columns; i++) {
    const bitCountForColumn = inputLines.reduce((acc, curr) => {
        return curr[i] === 1 ? acc + 1 : acc - 1;
    }, 0);
    
    mostCommonBits[i] = bitCountForColumn > 0 ? 1 : 0;
}

const gammaRate = parseInt(mostCommonBits.map(String).join(''), 2);
const epsilonRate = parseInt(mostCommonBits.map((bit) => bit == 0 ? '1' : '0').join(''), 2);
const result = gammaRate * epsilonRate;

assert(result == ANSWER);