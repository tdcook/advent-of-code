import assert from 'assert';
import { getInput } from './utils';
const inputLines = getInput(6);

const ANSWER = 1595330616005;

class LanternfishSchool {
    private schoolMembers: Record<number, number>;

    constructor(startingSchool: number[] = []) {
        this.schoolMembers = startingSchool.reduce<Record<number, number>>((acc, curr) => {
            if (acc[curr]) {
                acc[curr] += 1;
            } else {
                acc[curr] = 1;
            }
            return acc;
        }, {});
    }

    getSchoolSize(): number {
        return Object.values(this.schoolMembers).reduce((acc, curr) => acc + curr, 0);
    }

    advanceOneDay() {
        const updatedSchool = {
            8: this.schoolMembers[0] || 0,
            7: this.schoolMembers[8] || 0,
            6: (this.schoolMembers[0] || 0) + (this.schoolMembers[7] || 0),
            5: this.schoolMembers[6] || 0,
            4: this.schoolMembers[5] || 0,
            3: this.schoolMembers[4] || 0,
            2: this.schoolMembers[3] || 0,
            1: this.schoolMembers[2] || 0,
            0: this.schoolMembers[1] || 0,
        };
        this.schoolMembers = updatedSchool;
    }
}

const school = new LanternfishSchool(inputLines[0].split(',').map(Number));
for (let i = 1; i <= 256; i++) {
    school.advanceOneDay();
}

const result = school.getSchoolSize();
assert(result == ANSWER);