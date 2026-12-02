import { getInput } from './utils';
const inputLines = getInput(11);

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

class Octopus {
    private energyLevel: number;
    private hasFlashed: boolean;

    constructor(energyLevel: number) {
        this.energyLevel = energyLevel;
        this.hasFlashed = false;
    }

    incrementEnergyLevel() {
        this.energyLevel += 1;
        if (this.energyLevel > 9) {
            this.hasFlashed = true;
        }
    }

    resetFlash(): boolean {
        this.energyLevel = 0;
        this.hasFlashed = false;
        return true;
    }

    getHasFlashed() {
        return this.hasFlashed;
    }
}

class OctopusGrid {
    private grid: Octopus[][];

    constructor(lines: string[]) {
        this.grid = lines.map(l => {
            return l.split('').map(c => {
                return new Octopus(Number(c));
            });
        });
    }

    gridSize() {
        return this.grid[0].length * this.grid.length;
    }

    simulateStep(): number {
        this.grid.forEach((row, y) => {
            row.forEach((octopus, x) => {
                this.incrementOctopusInGrid(new Coordinate(x, y));
            });
        });
        return this.grid.reduce((acc, row) => {
            return row.filter((oct) => oct.getHasFlashed() && oct.resetFlash()).length + acc;
        }, 0);
    }

    incrementOctopusInGrid(coord: Coordinate) {
        const octopus = this.grid[coord.x][coord.y];
        if (!octopus.getHasFlashed()) {
            octopus.incrementEnergyLevel();
            if (octopus.getHasFlashed()) {
                this.incrementAdjacentOctopi(coord);
            }
        }
    }

    incrementAdjacentOctopi(coord: Coordinate) {
        const adjacentCoords = [
            new Coordinate(coord.x-1, coord.y),
            new Coordinate(coord.x+1, coord.y),
            new Coordinate(coord.x, coord.y+1),
            new Coordinate(coord.x, coord.y-1),
            new Coordinate(coord.x-1, coord.y-1),
            new Coordinate(coord.x-1, coord.y+1),
            new Coordinate(coord.x+1, coord.y-1),
            new Coordinate(coord.x+1, coord.y+1),
        ].filter(coord => {
            return coord.x >= 0 &&
                coord.x < this.grid[0].length &&
                coord.y >= 0 &&
                coord.y < this.grid.length;
        });

        adjacentCoords.forEach((c) => {
            this.incrementOctopusInGrid(c);
        });
    }
}

const myOctopusGrid = new OctopusGrid(inputLines);
let steps = 0;
let flashes = 0;
while (flashes != myOctopusGrid.gridSize()) {
    steps += 1;
    flashes = myOctopusGrid.simulateStep();
}

console.log(steps);
