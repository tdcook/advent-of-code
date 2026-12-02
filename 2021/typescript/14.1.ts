import assert from 'assert';
import { getInput } from './utils';
const inputLines = getInput(14);

const initial = inputLines[0];
const rules = inputLines.slice(2).reduce<Record<string, string>>((acc, curr) => {
    const [pair, insert] = curr.split(' -> ');
    return {
        ...acc,
        [pair]: insert
    };
}, {});

const initialPairs = [...initial].reduce<Record<string, number>>((acc, curr, i) => {
    if (i == initial.length - 1) return acc;
    const currPair = `${curr}${initial[i+1]}`;
    return {
        ...acc,
        [currPair]: acc[currPair] ? acc[currPair] + 1 : 1
    };
}, {});

let pairs = initialPairs;
for (let step = 0; step < 40; step++) {
    pairs = Object.entries(pairs).reduce<Record<string, number>>((acc, curr) => {
        const [currPair, currNum] = curr;
        const firstNewPair = `${currPair[0]}${rules[currPair]}`;
        const secondNewPair = `${rules[currPair]}${currPair[1]}`;
        return {
            ...acc,
            [firstNewPair]: acc[firstNewPair] ? (acc[firstNewPair] + currNum) : currNum,
            [secondNewPair]: acc[secondNewPair] ? (acc[secondNewPair] + currNum) : currNum
        };
    }, {});
}

const occurrences = Object.entries(pairs).reduce<Record<string, number>>((acc, curr) => {
    const [currPair, currNum] = curr;
    const [firstChar] = currPair.split('');
    return {
        ...acc,
        [firstChar]: acc[firstChar] ? (acc[firstChar] + currNum) : currNum,
    };
}, {
    [initial[initial.length - 1]]: 1
});
const mostCommon = Object.entries(occurrences).reduce<[string, number]>((acc, curr) => {
    const currentNum: number = acc[1];
    const newNum = curr[1];
    return (!currentNum || newNum > currentNum) ? curr : acc;
}, ['', 0])[1];
const leastCommon = Object.entries(occurrences).reduce<[string, number]>((acc, curr) => {
    const currentNum: number = acc[1];
    const newNum = curr[1];
    return (!currentNum || newNum < currentNum) ? curr : acc;
}, ['', 0])[1];
console.log(mostCommon - leastCommon); // 3243771149914