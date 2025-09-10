// const prompt = require("prompt-sync")();
// console.log(value, typeof value);
let correctAnswers = 0;
const totalQuestions = 3;

alert("Welcome to the Computer Hardware Quiz!");
const answer1 = prompt("What is the brain of the computer: ");
const correctAnswer1 = "CPU";

if (answer1.toUpperCase().trim() === correctAnswer1) {
    alert("You got it correct");
    correctAnswers++;
} else {
    alert("Wrong");
}

const answer2 = prompt(
    "What is better for a computer?:\nA. 8G RAM\nB. 16G RAM "
);
const correctAnswer2 = "B";

if (answer2.toUpperCase().trim() === correctAnswer2) {
    alert("You got it correct");
    correctAnswers++;
} else {
    alert("Wrong");
}

const answer3 = prompt("What company makes iphones and MacBooks?");
const correctAnswer3 = "B";

if (answer3.toLowerCase().trim().includes("apple")) {
    alert("You got it correct");
    correctAnswers++;
} else {
    alert("Wrong");
}

const percent = Math.round((correctAnswers / totalQuestions) * 100);
alert(`You got ${correctAnswers} answer(s) correct`);
alert(`You score ${percent}%`);