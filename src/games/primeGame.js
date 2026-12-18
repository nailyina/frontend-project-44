import readlineSync from "readline-sync";
import { normalizeStringAnswer, generateRandomNumber } from "../utils/utils.js";

const isNumberPrime = (number) => {
    if (number < 2) return false;
    if (number % 2 === 0 && number !== 2) return false;

    for (let i = 3; i <= Math.sqrt(number); i += 1) {
        if (number % i === 0) return false;
    }
    return true;
};

export default class PrimeGame {
    checkAnswer(answer, randomNumber) {
        const correctAnswer = isNumberPrime(randomNumber) ? "yes" : "no";

        const normalizedAnswer = normalizeStringAnswer(answer);
        if (normalizedAnswer === correctAnswer) return { isCorrect: true, correctAnswer };

        return { isCorrect: false, correctAnswer };
    }

    showRules() {
        console.log('Answer "yes" if given number is prime. Otherwise answer "no".');
    }

    askQuestion() {
        const randomNumber = generateRandomNumber(1, 100);

        const answer = readlineSync.question(`Question: ${randomNumber}\nYour answer: `);
        const { isCorrect, correctAnswer } = this.checkAnswer(answer, randomNumber);

        return { isCorrect, answer, correctAnswer };
    }
}
