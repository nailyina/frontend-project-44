import readlineSync from "readline-sync";

export default class CalcGame {
    operators = ["+", "-", "*"];

    checkAnswer = (answer, firstRandomNumber, secondRandomNumber, randomOperator) => {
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
        const normalizedAnswer = Number(answer.trim());
        if (normalizedAnswer === correctAnswer) return { isCorrect: true, correctAnswer };

        return { isCorrect: false, correctAnswer };
    };

    showRules() {
        console.log("What is the result of the expression?");
    }

    askQuestion() {
        const firstRandomNumber = Math.floor(Math.random() * 10);
        const secondRandomNumber = Math.floor(Math.random() * 10);
        const randomOperator = this.operators[Math.floor(Math.random() * this.operators.length)];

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
