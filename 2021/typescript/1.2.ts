import assert from 'assert';
import { getInput } from './utils';
const inputLines = getInput(1);

const ANSWER = 1429;

const windowSums = inputLines.map(Number).reduce<number[]>((acc, curr, i, arr) => {
    if (i >= arr.length - 2) {
        return acc;
    }
    return [...acc, curr + arr[i + 1] + arr[i + 2]];
}, []);

const result = windowSums.reduce((acc, curr, i, arr) => {
    if (i == 0) {
        return 0;
    }
    return curr > arr[i - 1] ? acc + 1 : acc;
}, 0);

assert(result == ANSWER);