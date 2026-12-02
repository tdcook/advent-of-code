import { ok } from 'assert';
import { assert } from 'console';
import { getInput } from './utils';
const inputLines = getInput(8);

const ANSWER = 1040429;

const addLetterToMap = (k: string, v: string | undefined, map: Record<string, string>) => {
    if (v) {
        map[k] = v;
    } else {
        throw new Error;
    }
}

const sortString = (str: string) => {
    return [...str].sort().join('');
};

const stringIntersection = (a: string, b: string) => {
    return [...sortString(a)].reduce((acc, curr) => {
        if (acc.indexOf(curr) == -1 && b.includes(curr)) {
            return `${acc}${curr}`;
        } else {
            return acc;
        }
    }, '');
};

const stringDifference = (a?: string, b?: string) => {
    if (!a || !b) {
        throw new Error;
    }
    return [...sortString(a)].filter(l => b.indexOf(l) == -1);
};

const getPatternForLetters = (letters: string, letterMap: Record<string, string>) => {
    return sortString([...letters].map(l => letterMap[l]).sort().join(''));
};

const result = inputLines.reduce((acc, line, i) => {
    const test = i == 0;
    const [signals, outputs] = line.split('|');
    const sortedSignals = signals.trim().split(' ').sort((s, t) => s.length > t.length ? 1 : -1);
    const sortedOutputs = outputs.trim().split(' ').map(sortString);
    const letterMap: Record<string, string> = {};

    // compare 1 to 7 to find "a"
    addLetterToMap("a", stringDifference(sortedSignals[1], sortedSignals[0])[0], letterMap);
    if (test) {
        ok(letterMap.a == 'e', `expected letterMap.a == e, got ${letterMap.a}`);
    }

    // add 4 and "a", find this intersection in 6-length -> 9 and "g"
    const fourAndSeven = sortString(`${sortedSignals[2]}${letterMap.a}`);
    const nine = sortedSignals.find(sig => {
        return sig.length == 6 && stringIntersection(sig, fourAndSeven) == fourAndSeven;
    });
    addLetterToMap("g", stringDifference(nine, fourAndSeven)[0], letterMap);
    if (test) {
        ok(letterMap.g == 'c', `expected letterMap.g == c, got ${letterMap.g}`);
    }

    // subtract 9 from 8 -> "e"
    addLetterToMap("e", stringDifference('abcdefg', nine)[0], letterMap);
    if (test) {
        ok(letterMap.e == 'g', `expected letterMap.e == g, got ${letterMap.e}`);
    }

    // add 1, "a", "e", "g", find this intersection in 6-length -> 0 and "b"
    const patternForZero = sortString(`${sortedSignals[0]}${letterMap.a}${letterMap.e}${letterMap.g}`);
    const zero = sortedSignals.find(sig => {
        return sig.length == 6 && stringIntersection(patternForZero, sig) == patternForZero;
    });
    addLetterToMap("b", stringDifference(zero, patternForZero)[0], letterMap);
    if (test) {
        ok(letterMap.b == 'd', `expected letterMap.b == d, got ${letterMap.b}`);
    }

    // subtract 0 from 8 -> "d"
    addLetterToMap("d", stringDifference('abcdefg', zero)[0], letterMap);
    if (test) {
        ok(letterMap.d == 'a', `expected letterMap.d == a, got ${letterMap.d}`);
    }

    // add "a", "d", "e", and "g", find this intersection in 5-length -> "c" and "f"
    const patternForTwo = sortString(`${letterMap.a}${letterMap.d}${letterMap.e}${letterMap.g}`);
    const two = sortedSignals.find(sig => {
        return sig.length == 5 && stringDifference(sig, patternForTwo).length == 1;
    });
    addLetterToMap("c", stringDifference(two, patternForTwo)[0], letterMap);
    if (test) {
        ok(letterMap.c == 'f', `expected letterMap.c == f, got ${letterMap.c}`);
    }
    const patternForLast = sortString(`${letterMap.a}${letterMap.b}${letterMap.c}${letterMap.d}${letterMap.e}${letterMap.g}`);
    addLetterToMap("f", stringDifference('abcdefg', patternForLast)[0], letterMap);
    if (test) {
        ok(letterMap.f == 'b', `expected letterMap.f == b, got ${letterMap.f}`);
    }

    const patterns = [
        'abcefg',
        'cf',
        'acdeg',
        'acdfg',
        'bcdf',
        'abdfg',
        'abdefg',
        'acf',
        'abcdefg',
        'abcdfg',
    ].map(lets => getPatternForLetters(lets, letterMap));

    const digits = sortedOutputs.reduce((innerAcc, out) => {
        return innerAcc + String(patterns.indexOf(out));
    }, '');

    return acc + parseInt(digits, 10);
}, 0);

assert(result == ANSWER);