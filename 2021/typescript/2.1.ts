
import assert from 'assert';
import { getInput } from './utils';
const inputLines = getInput(2);

const ANSWER = 1815044;

enum Direction {
    FORWARD = "forward",
    DOWN = "down",
    UP = "up"
}
type ShipInstruction = [Direction, number];
type Position = [number, number];

const instructions = inputLines.reduce<ShipInstruction[]>((acc, curr) => {
    const splitInstruction: string[] = curr.split(" ");
    return [...acc, [splitInstruction[0] as Direction, Number(splitInstruction[1])]];
}, []);

const result = instructions.reduce<Position>((acc, curr) => {
    const [horizPos, depth] = acc;
    const [direction, distance] = curr;
    switch (direction) {
        case Direction.FORWARD:
            return [horizPos + distance, depth];
        case Direction.DOWN:
            return [horizPos, depth + distance];
        case Direction.UP:
            return [horizPos, depth - distance];
        default:
            return acc;
    }
}, [0, 0]);

assert(result[0] * result[1] == ANSWER);