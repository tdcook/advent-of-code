import { getInput } from './utils';
const inputLines = getInput(10);

const chunkCloseMap: Record<string, string> = {
    '(': ')',
    '[': ']',
    '{': '}',
    '<': '>',
};
const chunkClosePoints: Record<string, number> = {
    ')': 3,
    ']': 57,
    '}': 1197,
    '>': 25137,
};

const result = inputLines.reduce((acc, curr) => {
    let foundOpeners: string[] = [];
    const invalidClose = curr.split('').find((c) => {
        if (chunkCloseMap[c]) {
            foundOpeners = [...foundOpeners, c];
            return false;
        }
        const lastOpener = foundOpeners.pop();
        return lastOpener && c != chunkCloseMap[lastOpener];
    });
    return acc + (invalidClose ? chunkClosePoints[invalidClose] : 0);
}, 0);

console.log(result);