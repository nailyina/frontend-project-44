import readlineSync from "readline-sync";
import { normalizeNumberAnswer, generateRandomNumber } from "../utils/utils.js";

const findGcd = (a, b) => {
    if (b === 0) {
        return a;
    }
    return findGcd(b, a % b);
};

export default class GcdGame {
    checkAnswer(answer, firstRandomNumber, secondRandomNumber) {
        const correctAnswer = findGcd(firstRandomNumber, secondRandomNumber);

        const normalizedAnswer = normalizeNumberAnswer(answer);
        if (normalizedAnswer === correctAnswer) return { isCorrect: true, correctAnswer };

        return { isCorrect: false, correctAnswer };
    }

    showRules() {
        console.log("Find the greatest common divisor of given numbers.");
    }

    askQuestion() {
        const firstRandomNumber = generateRandomNumber(0, 50);
        const secondRandomNumber = generateRandomNumber(0, 50);

        const answer = readlineSync.question(
            `Question: ${firstRandomNumber} ${secondRandomNumber}\nYour answer: `,
        );
        const { isCorrect, correctAnswer } = this.checkAnswer(
            answer,
            firstRandomNumber,
            secondRandomNumber,
        );

        return { isCorrect, answer, correctAnswer };
    }
}
