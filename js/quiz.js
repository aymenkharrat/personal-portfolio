const correct = ["b", "c", "a", "acd", "b", "b", "d", "a", "ab", "b", "c", "a"];

const form = document.getElementById("quiz-form");
const result = document.getElementById("result");
const resultContent = document.getElementById("result-content");
const retakeButton = document.getElementById("retake");
const fieldsets = form.querySelectorAll("fieldset");

let submitted = false;        // becomes true after the first valid submission

// Text of the options with the given letters, for example "ac" -> "Mars, Venus"
function optionTexts(fieldset, letters) {
  let text = "";
  for (let i = 0; i < letters.length; i++) {
    const option = fieldset.querySelector('input[value="' + letters[i] + '"]');
    if (text !== "") {
      text += ", ";
    }
    text += option.parentElement.textContent.trim();
  }
  return text;
}

// Letters of the options chosen in a question, for example "ac"
function chosenLetters(fieldset) {
  const chosen = fieldset.querySelectorAll("input:checked");
  let letters = "";
  for (let i = 0; i < chosen.length; i++) {
    letters += chosen[i].value;
  }
  return letters;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  if (submitted) {
    return;                   // the quiz was already submitted: do nothing
  }

  // 1. Every question must be answered
  let missing = "";
  for (let i = 0; i < fieldsets.length; i++) {
    if (chosenLetters(fieldsets[i]) === "") {
      missing += (missing === "" ? "" : ", ") + (i + 1);
    }
  }
  if (missing !== "") {
    alert("Please answer all the questions before submitting.\nUnanswered question(s): " + missing);
    return;
  }

  // 2. Calculate the score (only once)
  submitted = true;
  let score = 0;
  let review = "";
  for (let i = 0; i < fieldsets.length; i++) {
    const question = fieldsets[i].querySelector("legend").textContent;
    const chosen = chosenLetters(fieldsets[i]);
    const isRight = chosen === correct[i];
    if (isRight) {
      score++;
    }
    review += '<li class="' + (isRight ? "ok" : "ko") + '">' +
      "<strong>" + question + "</strong>" +
      "<p>Your answer: " + optionTexts(fieldsets[i], chosen) + "</p>" +
      "<p>Correct answer: " + optionTexts(fieldsets[i], correct[i]) + "</p>" +
      '<p class="verdict">' + (isRight ? "&#10004; Correct" : "&#10008; Incorrect") + "</p></li>";
  }

  // 3. Show the results instead of the quiz
  resultContent.innerHTML =
    '<p class="score">' + score + "/" + correct.length + "</p>" +
    '<p class="summary">' +
        '<span class="text-green">Correct answers: ' + score + '</span> | ' +
        '<span class="text-red">Incorrect answers: ' + (correct.length - score) + '</span>' +
      '</p>' +
    "<h3>Review of your answers</h3><ol class=\"review\">" + review + "</ol>";
  form.hidden = true;
  result.hidden = false;
  window.scrollTo(0, 0);
});

// Retake: clear all answers and show the quiz again
retakeButton.addEventListener("click", function () {
  form.reset();
  resultContent.innerHTML = "";
  result.hidden = true;
  form.hidden = false;
  submitted = false;
  window.scrollTo(0, 0);
});