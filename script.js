let num1;
let num2;
let score = 0;

function newQuestion() {
  num1 = Math.floor(Math.random() * 10) + 1;
  num2 = Math.floor(Math.random() * 10) + 1;

  document.getElementById("question").textContent =
    `${num1} × ${num2} = ؟`;

  document.getElementById("answer").value = "";
  document.getElementById("result").textContent = "";

  document.getElementById("answer").focus();
}

function checkAnswer() {
  const answer = Number(document.getElementById("answer").value);
  const result = document.getElementById("result");

  if (answer === num1 * num2) {
    result.textContent = "آفرین! جواب درست است 🎉";
    result.style.color = "green";

    score++;
    document.getElementById("score").textContent = score;
  } else {
    result.textContent = "اشتباهه! دوباره تلاش کن ❌";
    result.style.color = "red";
  }
}

newQuestion();
