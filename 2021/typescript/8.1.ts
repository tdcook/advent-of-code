import { assert } from 'console';
import { getInput } from './utils';
const inputLines = getInput(8);

const ANSWER = 488;

const outputLines = inputLines.map((line) => line.split('|')[1].trim());

const result = outputLines.reduce((acc, curr) => {
    const filtered = curr.split(' ').filter((l) => l.length != 5 && l.length != 6);
    return acc + filtered.length;
}, 0);

assert(result == ANSWER);