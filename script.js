const noButton = document.querySelector(".no-button");
const yesButton = document.querySelector(".yes-button");
const cat = document.getElementById("cat");
const loveMsg = document.getElementById("love-msg");
const music = document.getElementById("bg-music");

const noMessages = [
  " .....",
  "Really?",
  "are u sure...!",
  "hehehe",
];
let msgIndex = 0;

function playMusic() {
  music.play();
  cat.classList.add("head-bop");
}

function handleNoClick() {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);

  noButton.style.position = "absolute";
  noButton.style.left = x + "px";
  noButton.style.top = y + "px";

  const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
  yesButton.style.fontSize = (currentSize * 1.2) + "px";

  yesButton.innerText = "Are you sure?";

  const newMsg = document.createElement("p");
  newMsg.innerText = noMessages[msgIndex];
  newMsg.style.color = "#b3005e";
  newMsg.style.fontSize = "18px";
  document.body.appendChild(newMsg);

  msgIndex = (msgIndex + 1) % noMessages.length;
}

function handleYesClick() {
  cat.classList.remove("head-bop");
  cat.src = "cat-shy.gif";

  loveMsg.innerText = "Love you 👉👈💗";
  loveMsg.classList.add("animated");

  yesButton.innerText = "Yes";
}