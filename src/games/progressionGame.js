import readlineSync from "readline-sync";
import { normalizeNumberAnswer, generateRandomNumber } from "../utils/utils.js";

const createSequence = (len) => {
    const start = generateRandomNumber();
    const step = generateRandomNumber();
    const sequence = [start];

    for (let index = 1; index < len; index++) {
        sequence.push(start + index * step);
    }
    return sequence;
};

const SEQUENCE_LENGTH = 10;

export default class ProgressionGame {
    showRules() {
        console.log("What number is missing in the progression?");
    }

    askQuestion() {
        const sequence = createSequence(SEQUENCE_LENGTH);
        const randomIndex = generateRandomNumber(0, SEQUENCE_LENGTH - 1);
        const correctAnswer = sequence[randomIndex];
        sequence[randomIndex] = "..";

        const answer = readlineSync.question(`Question: ${sequence.join(" ")}\nYour answer: `);
        const isCorrect = normalizeNumberAnswer(answer) === correctAnswer;

        return { isCorrect, answer, correctAnswer };
    }
}
