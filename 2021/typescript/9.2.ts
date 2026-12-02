import { assert } from 'console';
import { getInput } from './utils';
const inputLines = getInput(9);

const ANSWER = 1110780;

class Coordinate {
    public x: number;
    public y: number;

    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
    }

    isEqual(coords: Coordinate) {
        return this.x == coords.x && this.y == coords.y;
    }
}

const basinSizes: number[] = [];

const isLowPoint = (grid: string[], coords: Coordinate) => {
    const {x, y} = coords;
    const point = grid[y][x];
    return (!grid[y][x-1] || grid[y][x-1] > point) &&
        (!grid[y][x+1] || grid[y][x+1] > point) &&
        (!grid[y-1] || grid[y-1][x] > point) &&
        (!grid[y+1] || grid[y+1][x] > point);
}

let count = 0;
const basinSearch = (grid: string[], coords: Coordinate, visited: Coordinate[]) => {
    const {x, y} = coords;
    visited.push(coords);
    const gridMaxX = grid[0].length;
    const gridMaxY = grid.length;
    const spotsToSearch = [
        new Coordinate(x-1, y),
        new Coordinate(x+1, y),
        new Coordinate(x, y-1),
        new Coordinate(x, y+1),
    ];
    count += 1;
    spotsToSearch.forEach((curr) => {
        if (
            curr.x >= 0 && curr.x < gridMaxX &&
            curr.y >= 0 && curr.y < gridMaxY &&
            !visited.some(v => v.isEqual(curr)) &&
            grid[curr.y][curr.x] != '9'
        ) {
            basinSearch(grid, curr, visited);
        }
    });
}

inputLines.forEach((line, y) => {
    [...line].forEach((_, x) => {
        const coords = new Coordinate(x, y);
        if (isLowPoint(inputLines, new Coordinate(x, y))) {
            basinSearch(inputLines, coords, []);
            basinSizes.push(count);
            count = 0;
        }
    });
});

const result = basinSizes.sort((a, b) => a > b ? -1 : 1).slice(0, 3).reduce((acc, curr) => acc * curr, 1);
assert(result == ANSWER);