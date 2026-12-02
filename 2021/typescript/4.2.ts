import { assert } from 'console';
import { getInput } from './utils';
const inputLines = getInput(4);

const ANSWER = 16836;

const numberLine = inputLines[0];
const bingoCardLines = inputLines.slice(2);
const bingoNumbers = numberLine.split(',').map(Number);

type BingoSpot = [number, boolean];

let currentCard: BingoSpot[][] = [];
let bingoCards: (BingoSpot[][] | null)[] = bingoCardLines.reduce<BingoSpot[][][]>((acc, curr) => {
    if (curr.length === 0) {
        acc = [...acc, currentCard];
        currentCard = [];
    } else {
        const spots = curr.match(/\s*(\d+)\s*/g)?.map(m => {
            return [Number(m), false] as BingoSpot;
        });
        if (spots) {
            currentCard = [...currentCard, spots];
        }
    }
    return acc;
}, []);

let winningBingoNum = 0;
let lastWinner: BingoSpot[][] = [];
bingoNumbers.forEach((bingoNum) => {
    bingoCards = bingoCards.map(cardRows => {
        if (cardRows == null) return null;
        return cardRows.map(row => {
            return row.map(spot => {
                return [spot[0], spot[1] || (spot[0] == bingoNum)];
            });
        });
    });

    const winningCardIndices = bingoCards.reduce<number[]>((acc, cardRows, i) => {
        if (cardRows == null) return acc;
        const isRowBingo = cardRows.some(row => row.every(spot => spot[1]));
        if (isRowBingo) {
            return [...acc, i];
        }
        const isColBingo = [0, 1, 2, 3, 4].some(col => {
            return [0, 1, 2, 3, 4].every((row) => cardRows[row][col][1]);
        });
        if (isColBingo) {
            return [...acc, i];
        }
        return acc;
    }, []);
    
    if (winningCardIndices.length > 0) {
        winningCardIndices.forEach((cardIndex) => {
            if (bingoCards[cardIndex] != null) {
                // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
                lastWinner = [...bingoCards[cardIndex]!];
                bingoCards[cardIndex] = null;
                winningBingoNum = bingoNum;
            }
        });
    }
}, []);

const winningBingoSum = lastWinner.reduce((acc, row) => {
    return acc + row.reduce((inner, [spotNum, marked]) => {
        return marked ? inner : inner + spotNum;
    }, 0);
}, 0);

const result = winningBingoNum * winningBingoSum;
assert(result == ANSWER);