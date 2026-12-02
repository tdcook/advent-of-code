import { getInput } from './utils';
const inputLines = getInput(10);

const chunkCloseMap: Record<string, string> = {
    '(': ')',
    '[': ']',
    '{': '}',
    '<': '>',
};
const chunkOpenerPoints: Record<string, number> = {
    '(': 1,
    '[': 2,
    '{': 3,
    '<': 4,
};

const result = inputLines.reduce<Array<number>>((acc, curr) => {
    let foundOpeners: string[] = [];
    let addedPoints = 0;
    const invalidClose = curr.split('').find((c) => {
        if (chunkCloseMap[c]) {
            foundOpeners = [...foundOpeners, c];
            return false;
        }
        const lastOpener = foundOpeners.pop();
        return lastOpener && c != chunkCloseMap[lastOpener];
    });
    if (foundOpeners.length > 0 && !invalidClose) {
        addedPoints = foundOpeners.reverse().reduce((innerAcc, currOpener) => {
            return (innerAcc * 5) + chunkOpenerPoints[currOpener];
        }, 0);
        return [...acc, addedPoints];
    }
    return acc;
}, []).sort((a, b) => a < b ? -1 : 1);

console.log(result[Math.floor(result.length / 2)]);