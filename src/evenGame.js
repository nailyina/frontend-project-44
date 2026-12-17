import readlineSync from "readline-sync";

const NUMBER_OF_ROUNDS = 3;

const checkAnswer = (answer, number) => {
    const correctAnswer = number % 2 === 0 ? "yes" : "no";
    const normalizedAnswer = answer.trim().toLowerCase();

    if (normalizedAnswer === correctAnswer) return { isCorrect: true, correctAnswer };

    return { isCorrect: false, correctAnswer };
};

export default () => {
    console.log("Welcome to the Brain Games!");
    const name = readlineSync.question("May I have your name? ");

    console.log(`Hello, ${name}!`);
    console.log('Answer "yes" if the number is even, otherwise answer "no".');

    let correctCount = 0;

    while (correctCount < NUMBER_OF_ROUNDS) {
        const randomNumber = Math.floor(Math.random() * 100);
        const answer = readlineSync.question(`Question: ${randomNumber}\nYour answer: `);
        const { isCorrect, correctAnswer } = checkAnswer(answer, randomNumber);

        if (isCorrect) {
            console.log("Correct!");
        } else {
            console.log(
                `'${answer}' is the wrong answer ;(. The correct answer was '${correctAnswer}'.\nLet's try again, ${name}!`,
            );
            break;
        }

        correctCount += 1;
    }

    if (correctCount === NUMBER_OF_ROUNDS) console.log(`Congratulations, ${name}!`);
};
