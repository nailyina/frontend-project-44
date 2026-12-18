import readlineSync from "readline-sync";
import { normalizeStringAnswer, generateRandomNumber } from "../utils/utils.js";

export default class EvenGame {
    checkAnswer(answer, number) {
        const correctAnswer = number % 2 === 0 ? "yes" : "no";
        const normalizedAnswer = normalizeStringAnswer(answer);

        if (normalizedAnswer === correctAnswer) return { isCorrect: true, correctAnswer };

        return { isCorrect: false, correctAnswer };
    }

    showRules() {
        console.log('Answer "yes" if the number is even, otherwise answer "no".');
    }

    askQuestion() {
        const randomNumber = generateRandomNumber(1, 100);
        const answer = readlineSync.question(`Question: ${randomNumber}\nYour answer: `);
        const { isCorrect, correctAnswer } = this.checkAnswer(answer, randomNumber);

        return { isCorrect, answer, correctAnswer };
    }
}
