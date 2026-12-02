import assert from 'assert';
import { getInput } from './utils';
const inputLines = getInput(1);

const ANSWER = 1400;

const result = inputLines.map(Number).reduce((acc, curr, i, arr) => {
    if (i == 0) {
        return 0;
    }
    return curr > arr[i - 1] ? acc + 1 : acc;
}, 0);

assert(result == ANSWER);