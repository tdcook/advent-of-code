import assert from 'assert';
import { getInput } from './utils';
const inputLines = getInput(4);

const ANSWER = 38913;

const numberLine = inputLines[0];
const bingoCardLines = inputLines.slice(2);
const bingoNumbers = numberLine.split(',').map(Number);

type BingoSpot = [number, boolean];

let currentCard: BingoSpot[][] = [];
let bingoCards = bingoCardLines.reduce<BingoSpot[][][]>((acc, curr) => {
    if (curr.length === 0) {
        acc = [...acc, currentCard];
        currentCard = [];
    } else {
        const spots = curr.match(/\s*(\d+)\s*/g)?.map<BingoSpot>(m => {
            return [new Number(m), false] as BingoSpot;
        });
        if (spots) {
            currentCard = [...currentCard, spots];
        }
    }
    return acc;
}, []);

let winningBingoSum = 0;
const winningBingoNum = bingoNumbers.find((bingoNum) => {
    bingoCards = bingoCards.map((cardRows) => {
        return cardRows.map((row) => {
            return row.map<BingoSpot>((spot) => {
                return [spot[0], spot[1] || spot[0] == bingoNum];
            });
        });
    });

    // check cards for bingo
    const isBingoCard = bingoCards.find((cardRows) => {
        const isRowBingo = cardRows.find((row) => row.every(spot => spot[1]));
        if (isRowBingo) {
            return true;
        }
        const isColBingo = [0, 1, 2, 3, 4].findIndex(col => {
            return [0, 1, 2, 3, 4].every((row) => {
                return cardRows[row][col][1];
            });
        });
        if (isColBingo >= 0) {
            return true;
        }
    });
    
    if (isBingoCard) {
        winningBingoSum = isBingoCard.reduce((acc, row) => {
            return acc + row.reduce((inner, [spotNum, marked]) => {
                return marked ? inner : inner + spotNum;
            }, 0);
        }, 0);
        return true;
    } else {
        return false;
    }
}) || 0;

const result = winningBingoSum * winningBingoNum;
assert(result == ANSWER);