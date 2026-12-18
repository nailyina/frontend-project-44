export const normalizeNumberAnswer = (answer) => {
    const trimmedAnswer = answer.trim();

    if (!trimmedAnswer) return null;
    if (isNaN(trimmedAnswer)) return null;

    const normalizedAnswer = Number(trimmedAnswer);
    return normalizedAnswer;
};

export const normalizeStringAnswer = (answer) => {
    const trimmedAnswer = answer.trim();

    if (!trimmedAnswer) return null;

    return trimmedAnswer.toLowerCase();
};

export const generateRandomNumber = (min = 1, max = 10) =>
    Math.floor(Math.random() * (max - min + 1)) + min;
