import { assert } from 'console';
import { getInput } from './utils';
const inputLines = getInput(7);

const ANSWER = 99053143;

const positions = inputLines[0].split(',').map(Number);
const [maxPosition] = [...positions].sort((a, b) => a + b);

let result = -1;

for (let i = 0; i <= maxPosition; i++) {
    const fuelForPosition = positions.reduce((acc, curr) => {
        let fuel = 0;
        const distance = Math.abs(curr - i);
        for (let j = distance; j > 0; j--) {
            fuel += j;
        }
        return acc + fuel;
    }, 0);
    if (fuelForPosition < result || result == -1) {
        result = fuelForPosition;
    }
}

assert(result == ANSWER);