// app.js = the LOGIC: what happens when someone taps something.

// ---------- Settings you can safely change ----------
const HARD_HINT_WAIT = 20; // seconds before a hint unlocks on Hard

const FULL_POINTS = 10;    // points for a correct answer with no help
const POINTS_LOST = 2;     // points lost for each hint or wrong try
const LOWEST_POINTS = 2;   // a correct answer always earns at least this

// ---------- What the app remembers while it is open ----------
const LEVELS = ["Easy", "Medium", "Hard"];
const chosen = { age: "6-8", subject: "Maths", level: "Easy" };
let round = [];        // the questions being played now
let position = 0;      // which question we are on (computers count from 0)
let score = 0;
let hintsShown = 0;
let wrongTries = 0;
let pointsWon = 0;     // points for the question on screen
let hintTimer = null;

// A shortcut: find("start-button") gets that item from index.html
function find(id) {
  return document.getElementById(id);
}

// ---------- Moving between screens ----------
function showScreen(name) {
  for (const screen of ["home-screen", "question-screen", "result-screen"]) {
    find(screen).hidden = screen !== name;
  }
  window.scrollTo(0, 0);
}

function goHome() {
  clearInterval(hintTimer);
  drawAllChoices();
  showScreen("home-screen");
}

// ---------- Screen 1: the choices ----------
// Makes one row of buttons and highlights the chosen one
function drawChoices(boxId, options, key) {
  const box = find(boxId);
  box.innerHTML = "";
  for (const option of options) {
    const button = document.createElement("button");
    button.textContent = option;
    button.className = chosen[key] === option ? "chosen" : "";
    button.setAttribute("aria-pressed", chosen[key] === option);
    button.onclick = function () {
      chosen[key] = option;
      for (const other of box.children) {
        other.className = other === button ? "chosen" : "";
        other.setAttribute("aria-pressed", other === button);
      }
    };
    box.appendChild(button);
  }
}

// The ages and subjects are read from questions.js, so new ones appear by themselves
function drawAllChoices() {
  drawChoices("age-choices", Object.keys(QUESTIONS), "age");
  drawChoices("subject-choices", Object.keys(QUESTIONS[chosen.age]), "subject");
  drawChoices("level-choices", LEVELS, "level");
}

// ---------- Screen 2: the questions ----------
function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startRound() {
  round = shuffle(QUESTIONS[chosen.age][chosen.subject][chosen.level]);
  position = 0;
  score = 0;
  showScreen("question-screen");
  showQuestion();
}

function showQuestion() {
  hintsShown = 0;
  wrongTries = 0;
  pointsWon = 0;
  showProgress();
  find("question-text").textContent = round[position].q;
  find("hint-list").innerHTML = "";
  find("feedback").textContent = "";
  find("answer-input").value = "";
  find("answer-form").hidden = false;
  find("answer-box").hidden = true;
  find("thinking-buttons").hidden = false;
  prepareHintButton();
  find("question-text").focus();
}

function showProgress() {
  find("progress").textContent =
    "Question " + (position + 1) + " of " + round.length + " · " + score + " points";
}

// On Hard, the hint button counts down before it unlocks
function prepareHintButton() {
  const button = find("hint-button");
  clearInterval(hintTimer);
  button.hidden = false;
  button.disabled = false;
  button.textContent = "Give me a hint";

  if (chosen.level === "Hard") {
    let secondsLeft = HARD_HINT_WAIT;
    button.disabled = true;
    button.textContent = "Hint in " + secondsLeft + " seconds";
    hintTimer = setInterval(function () {
      secondsLeft = secondsLeft - 1;
      button.textContent = "Hint in " + secondsLeft + " seconds";
      if (secondsLeft <= 0) {
        clearInterval(hintTimer);
        button.disabled = false;
        button.textContent = "Give me a hint";
      }
    }, 1000);
  }
}

function showHint() {
  const hints = round[position].hints;
  const hint = document.createElement("p");
  hint.className = "hint";
  hint.textContent = "Hint: " + hints[hintsShown];
  find("hint-list").appendChild(hint);
  hintsShown = hintsShown + 1;
  find("hint-button").textContent = "Give me another hint";
  find("hint-button").hidden = hintsShown >= hints.length;
}

// ---------- Checking a typed answer ----------
const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven",
  "eight", "nine", "ten", "eleven", "twelve"];

// Makes answers easy to compare: "It's FIVE!" becomes "its 5"
function tidy(text) {
  let result = text.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9=]+/g, " ").trim();
  NUMBER_WORDS.forEach(function (word, number) {
    result = result.replace(new RegExp("\\b" + word + "\\b", "g"), number);
  });
  return result.replace(/\bnineteen\b/g, "19").replace(/\btwenty\b/g, "20").replace(/\bno idea\b/g, "");
}

function isCorrect(typed, okList) {
  const answer = tidy(typed);
  // For sums like "5 - 2 = 3", look only at what comes after the =
  const numbers = answer.split("=").pop().match(/\d+/g) || [];

  return okList.some(function (okText) {
    const ok = tidy(okText);
    if (/^\d+$/.test(ok)) {
      return numbers[0] === ok;
    }
    // Short words must match exactly. Longer ones may have an ending, like float -> floating
    const ending = ok.length < 4 ? "s?\\b" : "";
    return new RegExp("\\b" + ok + ending).test(answer);
  });
}

function pointsAvailable(mistakes) {
  return Math.max(LOWEST_POINTS, FULL_POINTS - POINTS_LOST * mistakes);
}

function checkAnswer(event) {
  event.preventDefault(); // stops the browser from reloading the page
  const typed = find("answer-input").value;
  if (typed.trim() === "") {
    find("feedback").textContent = "Type an answer first.";
    return;
  }
  if (isCorrect(typed, round[position].ok)) {
    showAnswer(pointsAvailable(hintsShown + wrongTries));
  } else {
    wrongTries = wrongTries + 1;
    find("feedback").textContent = "Not quite. Think twice and try again!";
    find("answer-input").select();
  }
}

function showAnswer(points) {
  clearInterval(hintTimer);
  givePoints(points);
  find("verdict").textContent = points > 0 ? "Correct! +" + points + " points" : "The answer is:";
  find("answer-text").textContent = round[position].a;
  find("why-text").textContent = round[position].why;
  find("answer-form").hidden = true;
  find("feedback").textContent = "";
  find("thinking-buttons").hidden = true;
  // The app can't know every wording, so a player who tried can say they were right
  find("same-button").hidden = points > 0 || wrongTries === 0;
  find("next-button").textContent = position + 1 < round.length ? "Next question" : "See my score";
  find("answer-box").hidden = false;
  find("answer-text").focus();
}

function givePoints(points) {
  pointsWon = points;
  score = score + points;
  showProgress();
}

function countAsCorrect() {
  givePoints(pointsAvailable(hintsShown));
  find("verdict").textContent = "Good thinking! +" + pointsWon + " points";
  find("same-button").hidden = true;
}

function nextQuestion() {
  position = position + 1;
  if (position < round.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// ---------- Remembering the best score on this device ----------
function updateBest() {
  const name = "best " + chosen.age + " " + chosen.subject + " " + chosen.level;
  try {
    const best = Math.max(score, Number(localStorage.getItem(name)) || 0);
    localStorage.setItem(name, best);
    return best;
  } catch (error) {
    return score; // some browsers block saving; the game still works
  }
}

// ---------- Screen 3: the score ----------
function showResult() {
  const nextLevel = LEVELS[LEVELS.indexOf(chosen.level) + 1];
  const most = round.length * FULL_POINTS;
  const didWell = score >= most * 0.6;

  find("score-text").textContent = score + " out of " + most + " points";
  find("best-text").textContent = "Your best at this level: " + updateBest() + " points";
  if (didWell && nextLevel) {
    find("result-message").textContent = "Sharp thinking. Ready for " + nextLevel + "?";
  } else if (didWell) {
    find("result-message").textContent = "You did well on the hardest level. Now try these on a grown-up!";
  } else {
    find("result-message").textContent = "Some were sneaky. Try them on someone else and see if they get tricked too.";
  }

  find("next-level-button").hidden = !(didWell && nextLevel);
  find("next-level-button").textContent = "Try " + nextLevel;
  showScreen("result-screen");
  find("score-text").focus();
}

function goToNextLevel() {
  chosen.level = LEVELS[LEVELS.indexOf(chosen.level) + 1];
  startRound();
}

// ---------- Connect each button to what it does ----------
find("start-button").onclick = startRound;
find("quit-button").onclick = goHome;
find("hint-button").onclick = showHint;
find("reveal-button").onclick = function () { showAnswer(0); };
find("answer-form").onsubmit = checkAnswer;
find("same-button").onclick = countAsCorrect;
find("next-button").onclick = nextQuestion;
find("next-level-button").onclick = goToNextLevel;
find("again-button").onclick = startRound;
find("home-button").onclick = goHome;

// Start the app
goHome();
