import readlineSync from "readline-sync";
import { normalizeNumberAnswer, generateRandomNumber } from "../utils/utils.js";

const operators = ["+", "-", "*"];
export default class CalcGame {
    checkAnswer(answer, firstRandomNumber, secondRandomNumber, randomOperator) {
        let correctAnswer;

        switch (randomOperator) {
            case "+":
                correctAnswer = firstRandomNumber + secondRandomNumber;
                break;
            case "-":
                correctAnswer = firstRandomNumber - secondRandomNumber;
                break;
            case "*":
                correctAnswer = firstRandomNumber * secondRandomNumber;
                break;
        }

        const normalizedAnswer = normalizeNumberAnswer(answer);
        if (normalizedAnswer === correctAnswer) return { isCorrect: true, correctAnswer };

        return { isCorrect: false, correctAnswer };
    }

    showRules() {
        console.log("What is the result of the expression?");
    }

    askQuestion() {
        const firstRandomNumber = generateRandomNumber();
        const secondRandomNumber = generateRandomNumber();
        const randomOperator = operators[generateRandomNumber(0, operators.length - 1)];

        const answer = readlineSync.question(
            `Question: ${firstRandomNumber} ${randomOperator} ${secondRandomNumber}\nYour answer: `,
        );
        const { isCorrect, correctAnswer } = this.checkAnswer(
            answer,
            firstRandomNumber,
            secondRandomNumber,
            randomOperator,
        );

        return { isCorrect, answer, correctAnswer };
    }
}
