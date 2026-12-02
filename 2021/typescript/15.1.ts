import { getInput } from './utils';
const inputLines = getInput(15);

type Coordinate = [number, number];

const nodeTile = inputLines.map((l) => l.split('').map(Number));
const nodes: number[][] = [];

for (let i = 0; i < nodeTile.length * 5; i++) {
    const row = Math.floor(i / nodeTile.length);
    nodes[i] = [];
    const origY = i % nodeTile.length;
    for (let j = 0; j < nodeTile[0].length * 5; j++) {
        const col = Math.floor(j / nodeTile[0].length);
        const origX = j % nodeTile[0].length;
        const addedValue = nodeTile[origY][origX] + col + row;
        nodes[i][j] = (addedValue > 9) ? (addedValue - 9) : addedValue;
    }
}

const distances: number[][] = [];
let queue: Coordinate[] = [];
for (let i = 0; i < nodes.length; i++) {
    distances.push([]);
    for (let j = 0; j < nodes[0].length ; j++) {
        distances[i].push(Infinity);
        queue.push([j, i]);
    }
}

let result = -1;
const start: Coordinate = [0, 0];
const end: Coordinate = [nodes[0].length - 1, nodes.length - 1];
distances[start[1]][start[0]] = 0;

while (queue.length > 0) {
    const [u] = [...queue].sort(([ax, ay], [bx, by]) => {
        return distances[ay][ax] < distances[by][bx] ? -1 : 1;
    });
    const [ux, uy] = u;
    const uIndex = queue.findIndex(([x, y]) => {
        return ux == x && uy == y;
    });
    queue = [...queue.slice(0, uIndex), ...queue.slice(uIndex + 1)];
    if (ux == end[1] && uy == end[0]) {
        result = distances[uy][ux];
        break;
    }

    const neighbors: Coordinate[] = ([
        [ux + 1, uy],
        [ux - 1, uy],
        [ux, uy + 1],
        [ux, uy - 1],
    ] as Coordinate[]).filter(([nx, ny]) => {
        return queue.some(([qx, qy]) => {
            return qx == nx && qy == ny;
        });
    });

    neighbors.forEach(([nx, ny]) => {
        const alt = distances[uy][ux] + nodes[ny][nx];
        if (alt < distances[ny][nx]) {
            distances[ny][nx] = alt;
        }
    });
}
console.log(result); // 2814