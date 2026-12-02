import { assert } from 'console';
import { getInput } from './utils';
const inputLines = getInput(9);

const ANSWER = 532;

const result = inputLines.reduce((acc, curr, y) => {
    const lowPointsForLine: number[] = [...curr].reduce<number[]>((innerAcc, point, x) => {
        if (
            (!curr[x-1] || curr[x-1] > point) &&
            (!curr[x+1] || curr[x+1] > point) &&
            (!inputLines[y-1] || inputLines[y-1][x] > point) &&
            (!inputLines[y+1] || inputLines[y+1][x] > point)) {
                return [...innerAcc, Number(point)];
            } else {
                return innerAcc;
            }
    }, []);
    return acc + lowPointsForLine.reduce((acc, lp) => acc + 1 + lp, 0);
}, 0);

assert(result == ANSWER);