
import assert from 'assert';
import { getInput } from './utils';
const inputLines = getInput(2);

const ANSWER = 1739283308;

enum Direction {
    FORWARD = "forward",
    DOWN = "down",
    UP = "up"
}
type ShipInstruction = [Direction, number];
type Position = [number, number];

const instructions: ShipInstruction[] = inputLines.reduce<ShipInstruction[]>((acc, curr) => {
    const splitInstruction = curr.split(" ");
    return [...acc, [splitInstruction[0] as Direction, Number(splitInstruction[1])]];
}, []);

let aim = 0;
const result = instructions.reduce<Position>((acc, curr) => {
    const [horizPos, depth] = acc;
    const [direction, distance] = curr;
    switch (direction) {
        case Direction.FORWARD:
            return [horizPos + distance, depth + aim * distance];
        case Direction.DOWN:
            aim += distance;
            return acc;
        case Direction.UP:
            aim -= distance;
            return acc;
        default:
            return acc;
    }
}, [0, 0]);

assert(result[0] * result[1] == ANSWER);