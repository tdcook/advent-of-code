import { getInput } from './utils';
const inputLines = getInput(16);

const hexToBinaryString = (hexDigit: string): string => {
    return (parseInt(hexDigit, 16) >>> 0).toString(2);
}

const input = inputLines[0];

const bits = input.split('').map(hex => {
    let hexAsBin = hexToBinaryString(hex);
    while (hexAsBin.length < 4) {
        hexAsBin = `0${hexAsBin}`;
    }
    return hexAsBin;
}).join('');

let cursor = 0;
let versionTotal = 0;

const takeBits = (bitString: string, len: number) => {
    const takenBits = bitString.substring(cursor, cursor+len);
    cursor += len;
    return parseInt(takenBits, 2);
}

const processPackets = () => {
    const version = takeBits(bits, 3);
    const typeId = takeBits(bits, 3);
    versionTotal += version;
    if (typeId == 4) {
        let done = false;
        while (!done) {
            done = !takeBits(bits, 1);
            const value = takeBits(bits, 4);
        }
    } else {
        // operator
        const lengthTypeId = takeBits(bits, 1);
        if (lengthTypeId == 0) {
            // next 15 bits are total length of sub-packets
            const lenSubpackets = takeBits(bits, 15);
        } else {
            // next 11 bits are number of subpackets
            const numSubpackets = takeBits(bits, 11);
        }
    }
}

while (cursor < bits.length) {
    processPackets();
}

console.log(versionTotal);