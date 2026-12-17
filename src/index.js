import readlineSync from "readline-sync";

const NUMBER_OF_ROUNDS = 3;

export default (game) => {
    console.log("Welcome to the Brain Games!");
    const name = readlineSync.question("May I have your name? ");

    console.log(`Hello, ${name}!`);

    game.showRules();

    let correctCount = 0;

    while (correctCount < NUMBER_OF_ROUNDS) {
        const { isCorrect, answer, correctAnswer } = game.askQuestion();

        if (isCorrect) {
            console.log("Correct!");
        } else {
            console.log(
                `'${answer}' is the wrong answer ;(. The correct answer was '${correctAnswer}'.\nLet's try again, ${name}!`,
            );
            return;
        }

        correctCount += 1;
    }

    console.log(`Congratulations, ${name}!`);
};
