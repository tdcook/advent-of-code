import { getInput } from './utils';
const inputLines = getInput(13);

const folds: string[] = [];
const dotCoords = inputLines.reduce<[number, number][]>((acc, curr) => {
    if (curr.split(',').length > 1) {
        const [x, y] = curr.split(',').map(Number);
        return [...acc, [x, y]];
    } else if (curr.startsWith('fold')) {
        const words = curr.split(' ');
        folds.push(words[words.length - 1]);
    }
    return acc;
}, []);

const maxX = dotCoords.map(([x]) => x).sort((a, b) => a > b ? -1 : 1)[0];
const maxY = dotCoords.map(([_, y]) => y).sort((a, b) => a > b ? -1 : 1)[0];

let grid: string[] = [];

let templateRow = '';
for (let i = 0; i <= maxX; i++) {
    templateRow += '.';
}

for (let i = 0; i <= maxY; i++) {
    grid[i] = templateRow;
}

dotCoords.forEach(([x, y]) => {
    const gridY = [...grid[y]];
    gridY[x] = '#';
    grid[y] = gridY.join('');
});

folds.forEach((fold) => {
    const copyGrid: string[] = [];
    let newGrid: string[] = [];
    grid.forEach((r, y) => copyGrid[y] = [...r].join(''));
    grid = [];
    const [axis, coordStr] = fold.split('=');
    const coord = Number(coordStr);
    if (axis == 'y') {
        newGrid = copyGrid.slice(0, coord);
        copyGrid.slice(coord + 1).forEach((bRow, y) => {
            const mirrorY = coord - y - 1;
            const newRow = [...copyGrid[mirrorY]];
            [...bRow].forEach((c, x) => {
                if (c == '#') {
                    newRow[x] = '#';
                }
            });
            newGrid[mirrorY] = newRow.join('');
        });
    } else {
        copyGrid.forEach((gRow, y) => {
            const newRow = [...gRow.substring(0, coord)];
            [...gRow.substring(coord + 1)].forEach((c, x) => {
                const mirrorX = coord - x - 1;
                if (c == '#') {
                    newRow[mirrorX] = '#';
                }
            });
            newGrid[y] = newRow.join('');
        });
    }
    newGrid.forEach((r, y) => grid[y] = [...r].join(''));
});

const dots = grid.reduce((acc, r) => {
    return acc + [...r].filter(c => c == '#').length;
}, 0);
console.log(dots); // 701 : FPEKBEJL