document.addEventListener('DOMContentLoaded', function() {
  // Get elements from the page
  var questionEl = document.getElementById('question');
  var choicesEl = document.getElementById('choices');
  var resultEl = document.getElementById('result');
  var scoreEl = document.getElementById('score');
  var restartBtn = document.getElementById('restart');

  // 1) DATA: an array of question objects. Each object has text, choices, and the correct answer.
  var questions = [
    {
      question: 'What is 2 + 2?',
      choices: ['3', '4', '5', '22'],
      answer: '4'
    },
    {
      question: 'What color is the sky?',
      choices: ['Green', 'Blue', 'Red', 'Yellow'],
      answer: 'Blue'
    },
    {
      question: 'What is the capital of France?',
      choices: ['London', 'Paris', 'Rome', 'Berlin'],
      answer: 'Paris'
    }
  ];

  // 2) STATE: track the current question index and the player's score
  var currentIndex = 0;
  var score = 0;

  // 3) FUNCTIONS: small reusable functions

  // show the current question and its choices
  function showQuestion() {
    var q = questions[currentIndex];
    questionEl.textContent = q.question;

    // clear previous choices
    choicesEl.innerHTML = '';

    // 4) LOOP: create a button for each choice
    for (var i = 0; i < q.choices.length; i++) {
      var choice = q.choices[i];
      var button = document.createElement('button');
      button.textContent = choice;

      // when a choice is clicked, check the answer
      button.addEventListener('click', (function(c) {
        return function() { checkAnswer(c); };
      })(choice));

      choicesEl.appendChild(button);
    }

    // clear feedback
    resultEl.textContent = '';
  }

  // check if the selected choice is correct
  function checkAnswer(selected) {
    var correct = questions[currentIndex].answer;

    // 4) CONDITION: decide correct vs wrong
    if (selected === correct) {
      resultEl.textContent = 'Correct!';
      score = score + 1; // update score
    } else {
      resultEl.textContent = 'Wrong! Correct answer: ' + correct;
    }

    // update score display
    scoreEl.textContent = 'Score: ' + score;

    // move to next question after a short delay so the user can read the feedback
    currentIndex = currentIndex + 1;
    if (currentIndex < questions.length) {
      setTimeout(showQuestion, 1000);
    } else {
      setTimeout(endGame, 1000);
    }
  }

  // end the game and show final results
  function endGame() {
    questionEl.textContent = 'Quiz finished!';
    choicesEl.innerHTML = '';
    resultEl.textContent = 'Final score: ' + score + ' out of ' + questions.length;
    restartBtn.style.display = 'inline-block';
  }

  // restart the quiz
  restartBtn.addEventListener('click', function() {
    currentIndex = 0;
    score = 0;
    scoreEl.textContent = 'Score: ' + score;
    restartBtn.style.display = 'none';
    showQuestion();
  });

  // start the quiz
  showQuestion();
});