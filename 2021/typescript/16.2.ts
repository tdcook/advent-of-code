import { getInput } from './utils';
const inputLines = getInput(16);

enum OpType {
    SUM = 0,
    PRODUCT = 1,
    MINIMUM = 2,
    MAXIMUM = 3,
    GREATER_THAN = 5,
    LESS_THAN = 6,
    EQUAL_TO = 7
}

type Operation = [OpType, (number | Operation)[]];

const hexToBinaryString = (hexDigit: string) => {
    return (parseInt(hexDigit, 16) >>> 0).toString(2);
}

const [input] = inputLines;

const bits = input.split('').map(hex => {
    let hexAsBin = hexToBinaryString(hex);
    while (hexAsBin.length < 4) {
        hexAsBin = `0${hexAsBin}`;
    }
    return hexAsBin;
}).join('');

let cursor = 0;

const takeBits = (bitString: string, len: number) => {
    const takenBits = bitString.substring(cursor, cursor+len);
    cursor += len;
    return takenBits;
}

const processPackets = () => {
    takeBits(bits, 3); // version
    const typeId = parseInt(takeBits(bits, 3), 2);
    if (typeId == 4) {
        let done = false;
        let value = '';
        while (!done) {
            done = !parseInt(takeBits(bits, 1), 2);
            value = `${value}${takeBits(bits, 4)}`;
        }
        return parseInt(value, 2);
    } else {
        // operator
        const currOperation: Operation = [typeId, []];
        const lengthTypeId = parseInt(takeBits(bits, 1), 2);
        if (lengthTypeId == 0) {
            // next 15 bits are total length of sub-packets
            const lenSubpackets = parseInt(takeBits(bits, 15), 2);
            const endCursor = cursor + lenSubpackets;
            while (cursor < endCursor) {
                currOperation[1].push(processPackets());
            }
        } else {
            // next 11 bits are number of subpackets
            const numSubpackets = parseInt(takeBits(bits, 11), 2);
            for (let i = 0; i < numSubpackets; i++) {
                currOperation[1].push(processPackets());
            }
        }
        return currOperation;
    }
}

const calculate = (operation: Operation | number): number => {
    if (typeof operation == "number") {
        return operation;
    }
    const opType = operation[0];
    const operands = operation[1].map((o) => {
        if (Array.isArray(o)) {
            return calculate(o);
        }
        return Number(o);
    });
    switch (opType) {
        case OpType.SUM:
            return operands.reduce((acc, o) => {
                return acc + o;
            }, 0);
        case OpType.PRODUCT:
            return operands.reduce((acc, o) => {
                return acc * o;
            }, 1);
        case OpType.MINIMUM:
            return operands.reduce((acc, o) => {
                return o < acc ? o : acc;
            }, Number.MAX_VALUE);
        case OpType.MAXIMUM:
            return operands.reduce((acc, o) => {
                return o > acc ? o : acc;
            }, Number.MIN_VALUE);
        case OpType.GREATER_THAN:
            return operands[0] > operands[1] ? 1 : 0;
        case OpType.LESS_THAN:
            return operands[0] < operands[1] ? 1 : 0;
        case OpType.EQUAL_TO:
            return operands[0] == operands[1] ? 1 : 0;
    }
}

console.log(calculate(processPackets())); // 19348959966392