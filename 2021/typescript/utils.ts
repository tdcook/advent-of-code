import { readFileSync } from 'fs';

export const getLinesInFile = (filename: string) => {
    const inputFile = readFileSync(filename);
    return inputFile.toString().trim().split("\n");
};

export const getInput = (day: number) => {
    return getLinesInFile(`./${day}-input.txt`);
}