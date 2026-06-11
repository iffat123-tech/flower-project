const title = document.querySelector("h1");

setInterval(() => {
  title.style.transform = "scale(1.1)";

  setTimeout(() => {
    title.style.transform = "scale(1)";
  }, 500);
}, 1000);
const flower = document.getElementById("flower");
const message = document.getElementById("message");
const heartsContainer = document.getElementById("hearts");

const messages = [
  "I Love You 💖",
  "You clicked me 😳",
  "Stop… I’m blushing",
  "Okay fine, I like you too 🌸",
  "You’re stuck with me now 😌",
];

let index = 0;

// Flower click → hearts explode
flower.addEventListener("click", () => {
  for (let i = 0; i < 10; i++) {
    createHeart();
  }
});

// Text click → message changes
message.addEventListener("click", () => {
  index = (index + 1) % messages.length;
  message.innerText = messages[index];
});

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerText = "💖";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "80vh";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 1000);
}
const btn = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");

btn.addEventListener("click", () => {
  surprise.classList.remove("hidden");
});
