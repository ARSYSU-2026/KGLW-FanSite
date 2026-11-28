// Array of questions, choices, right answers, and custom correct messages
const quiz = [
  {
    question: "Where is King Gizzard and the Lizard Wizard from?",
    choices: ["England", "France", "Australia", "Ohio"],
    answer: "Australia",
    correct: "Correct! King Gizzard and the Lizard Wizard is from Melbourne, Australia."
  },
  {
    question: "Which one of these people is not a member of King Gizzard and the Lizard Wizard?",
    choices: ["Stu Mackenzie", "Joey Walker", "Ambrose Kenny-Smith", "Mike Portnoy"],
    answer: "Mike Portnoy",
    correct: "Correct! Mike Portnoy is not a member of King Gizzard and the Lizard Wizard. He is the drummer for the band Dream Theater."
  },
  {
    question: "Which of these is not a King Gizzard and the Lizard Wizard album?",
    choices: ["Sgt. Pepper's Lonely Hearts Club Band", "Flying Microtonal Banana", "Gumboot Soup", "Omnium Gatherum"],
    answers: "Sgt. Pepper's Lonely Hearts Club Band",
    answer: "Sgt. Pepper's Lonely Hearts Club Band",
    correct: "Correct! Sgt. Pepper's Lonely Hearts Club Band is an album by The Beatles, not King Gizzard and the Lizard Wizard."
  },
  {
    question: "Which album was released in the public domain?",
    choices: ["Polygondwanaland", "Nonagon Infinity", "Infest the Rats' Nest", "Ice, Death, Planets, Lungs, Mushrooms and Lava"],
    answer: "Polygondwanaland",
    correct: "Correct! Polygondwanaland was released in the public domain, and is completely free to sell, publish, and distribute."
  },
  {
    question: "Which of these people is the lead singer of King Gizzard and the Lizard Wizard?",
    choices: ["Stu Mackenzie", "Joey Walker", "Ambrose Kenny-Smith", "Michael Cavanagh"],
    answer: "Stu Mackenzie",
    correct: "Correct! Stu Mackenzie is the lead singer of King Gizzard and the Lizard Wizard."
  },
  {
    question: "Which of these is not a KGLW song?",
    choices: ["Rattlesnake", "Buddy Holly", "Gila Monster", "The River"],
    answer: "Buddy Holly",
    correct: "Correct! Buddy Holly is a song by Weezer, not King Gizzard and the Lizard Wizard."
  }
];

// Variables for parts of the page that will be updated during the quiz
const questionBox = document.querySelector("#question");
const choicesBox = document.querySelector("#choices");
const resultBox = document.querySelector("#result");

let step = 0;
let score = 0;

// Clears the choices box of any buttons or text.
function clear() {
  while (choicesBox.firstChild) {
    choicesBox.removeChild(choicesBox.firstChild);
  }
}

// Displays the current question and creates buttons for each choice.
function show() {
  const item = quiz[step];
  questionBox.textContent = item.question;
  choicesBox.classList.add("answer-grid");
  clear();

  // Loop through the choices and create a button for each one
  for (let index = 0; index < item.choices.length; index++) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = item.choices[index];
    button.addEventListener("click", pick);
    choicesBox.appendChild(button);
  }
}

// Checks the picked answer, updates the message and score, and moves on.
function pick(event) {
  const button = event.target;
  const item = quiz[step];

  // Check if the picked answer is correct and update the score and message accordingly
  if (button.textContent === item.answer) {
    score++;
    resultBox.textContent = item.correct;
  } else {
    resultBox.textContent = `Wrong! The correct answer was ${item.answer}.`;
  }

  step++; // Move to the next question

  // If there are more questions, show the next one; otherwise, end the quiz
  if (step < quiz.length) {
    show();
  } else {
    end();
  }
}

// Shows the final score when all questions are finished.
function end() {
  questionBox.textContent = "Quiz Completed!";
  choicesBox.classList.remove("answer-grid");
  clear();

  const text = document.createElement("p");
  text.textContent = `Your score: ${score}/${quiz.length}`;
  choicesBox.appendChild(text);

// Added retry button to restart the quiz
  const retryButton = document.createElement("button"); 
  retryButton.type = "button";
  retryButton.textContent = "Retry";
  retryButton.addEventListener("click", () => {
    step = 0;
    score = 0;
    resultBox.textContent = "";
    show();
  });
  choicesBox.appendChild(retryButton);
}
// Starts the quiz
show();