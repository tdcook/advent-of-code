import { getInput } from './utils';
const inputLines = getInput(12);

class Cave {
    public name: string;

    public static START = 'start';
    public static END = 'end';

    constructor(name: string) {
        this.name = name;
    }

    isStart(): boolean {
        return this.name == Cave.START;
    }

    isEnd(): boolean {
        return this.name == Cave.END;
    }

    isSmall(): boolean {
        return !this.isStart() && !this.isEnd() &&
            [...this.name].every(l => l >= 'a' && l <= 'z');
    }

    toString(): string {
        return this.name;
    }
}

class CaveGraph {
    public graphMap: Map<Cave, Cave[]>;

    constructor() {
        this.graphMap = new Map();
    }

    connectCaves(caveA: Cave, caveB: Cave) {
        if (!this.graphMap.get(caveA)) {
            this.graphMap.set(caveA, []);
        }
        if (!this.graphMap.get(caveA)?.includes(caveB)) {
            this.graphMap.get(caveA)?.push(caveB);
        }
        if (!this.graphMap.get(caveB)) {
            this.graphMap.set(caveB, []);
        }
        if (!this.graphMap.get(caveB)?.includes(caveA)) {
            this.graphMap.get(caveB)?.push(caveA);
        }
    }

    getCaveByName(name: string): Cave | null {
        for (const c of this.graphMap.keys()) {
            if (c.name == name) {
                return c;
            }
        }
        return null;
    }

    getConnectionsByName(name: string): Cave[] | null {
        const cave = this.getCaveByName(name);
        return cave && this.graphMap.get(cave) || null;
    }
}

class CavePathFinder {
    public caveGraph: CaveGraph;
    public validPaths: Cave[][];

    constructor(graph: CaveGraph) {
        this.caveGraph = graph;
        this.validPaths = [];
    }

    getValidConnections(startCave: Cave, visited: Cave[]): Cave[] {
        if (startCave.isEnd()) {
            return [];
        }
        const connections = this.caveGraph.graphMap.get(startCave);
        return connections?.filter(c => {
            return c.isEnd() ||
                (!c.isStart() && (!c.isSmall() || this.isSmallCaveOK(c, visited)));
        }) || [];
    }

    isSmallCaveOK(cave: Cave, visited: Cave[]): boolean {
        const isCaveVisited = visited.includes(cave);
        if (!isCaveVisited) {
            return true;
        }
        const allSmallCaves = visited.filter(c => c.isSmall()).sort();
        return !allSmallCaves.some((v, i) => allSmallCaves[i+1]?.name == v.name);
    }

    doSearch(c: Cave, visited: Cave[]) {
        visited.push(c);
        if (c.isEnd()) {
            this.validPaths.push(visited);
            return;
        }
        const connectedCaves = this.getValidConnections(c, visited);
        connectedCaves.forEach(cc => {
            this.doSearch(cc, [...visited]);
        });
    }
}

const myCaveGraph = new CaveGraph();

inputLines.forEach((l) => {
    const [nameA, nameB] = l.split('-');
    const caveA = myCaveGraph.getCaveByName(nameA) || new Cave(nameA);
    const caveB = myCaveGraph.getCaveByName(nameB) || new Cave(nameB);
    myCaveGraph.connectCaves(caveA, caveB);
});

const pathFinder = new CavePathFinder(myCaveGraph);

const startCave = myCaveGraph.getCaveByName(Cave.START);
if (!startCave) {
    throw new Error;
}
pathFinder.doSearch(startCave, []);
console.log(pathFinder.validPaths); // 155477