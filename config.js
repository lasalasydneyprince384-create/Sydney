let step = 0;

// DOM elements
const title = document.getElementById("title");
const question = document.getElementById("question");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const letter = document.getElementById("letter");
const music = document.getElementById("music");

// Set initial content
title.textContent = `Hey ${config.valentineName} 💖`;
question.textContent = config.questions[0].text;
yesBtn.textContent = config.questions[0].yes;
noBtn.textContent = config.questions[0].no;

// Button click handlers
yesBtn.onclick = () => next();
noBtn.onclick = () => next();

function next() {
  step++;

  // Start music on first step
  if (step === 1) {
    music.src = config.musicUrl;
    music.volume = config.musicVolume;
    music.play().catch(() => {});
  }

  // Show next question or final letter
  if (step < config.questions.length) {
    question.textContent = config.questions[step].text;
    yesBtn.textContent = config.questions[step].yes;
    noBtn.textContent = config.questions[step].no;
  } else {
    document.getElementById("question-box").classList.add("hidden");
    letter.classList.remove("hidden");
    letter.textContent = config.finalLetter;
  }
}

// Floating emojis
setInterval(() => {
  const span = document.createElement("span");
  span.className = "floating";
  span.textContent = config.floatingEmojis[Math.floor(Math.random() * config.floatingEmojis.length)];
  span.style.left = Math.random() * 100 + "vw";
  span.style.fontSize = Math.random() * 24 + 16 + "px";
  document.body.appendChild(span);
  setTimeout(() => span.remove(), 18000);
}, 500);