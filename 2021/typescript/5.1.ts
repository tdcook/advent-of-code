import { assert } from 'console';
import { getInput } from './utils';
const inputLines = getInput(5);
const ventMap: Record<number, Record<number, number>> = {};

const ANSWER = 22116;

inputLines.forEach((ventLine) => {
    const [start, end] = ventLine.split(' -> ');
    const [ax, ay] = start.split(',').map(Number);
    const [bx, by] = end.split(',').map(Number);
    if (ax != bx && ay != by) {
        const startY = ay < by ? ay : by;
        const endY = startY == ay ? by : ay;
        const startX = startY == ay ? ax : bx;
        const endX = startX == ax ? bx : ax;
        let x = startX;
        for (let y = startY; y <= endY; ++y) {
            if (Array.isArray(ventMap[x])) {
                ventMap[x][y] = ventMap[x][y] ? (ventMap[x][y] as number) + 1 : 1;
            } else {
                ventMap[x] = [];
                ventMap[x][y] = 1;
            }
            startX < endX ? ++x : --x;
        }
    } else if (ay == by) {
        const startX = ax < bx ? ax : bx;
        const endX = startX == ax ? bx : ax;
        for (let i = startX; i <= endX; ++i) {
            if (Array.isArray(ventMap[i])) {
                ventMap[i][ay] = ventMap[i][ay] ? (ventMap[i][ay] as number) + 1 : 1;
            } else {
                ventMap[i] = [];
                ventMap[i][ay] = 1;
            }
        }
    } else if (ax == bx) {
        const startY = ay < by ? ay : by;
        const endY = startY == ay ? by : ay;
        for (let i = startY; i <= endY; ++i) {
            if (Array.isArray(ventMap[ax])) {
                ventMap[ax][i] = ventMap[ax][i] ? (ventMap[ax][i] as number) + 1 : 1;
            } else {
                ventMap[ax] = [];
                ventMap[ax][i] = 1;
            }
        }
    }
});

const result = Object.values(ventMap).reduce((acc, row) => {
    return acc + Object.values(row).filter((val) => val && val >= 2).length;
}, 0);

assert(result == ANSWER);