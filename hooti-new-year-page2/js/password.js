const $ = (id) => document.getElementById(id);
const input = $("password");
const form = $("form");
const error = $("error");

// Fill the page with the text from config.js
$("title").textContent = CONFIG.title;
$("subtitle").textContent = CONFIG.subtitle;
$("button").textContent = CONFIG.button;
input.placeholder = CONFIG.placeholder;
if (/^\d+$/.test(CONFIG.password)) input.inputMode = "numeric"; // number keypad on phones

// Floating hearts
for (let i = 0; i < 18; i++) {
  const heart = document.createElement("span");
  heart.textContent = "♥";
  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = 10 + Math.random() * 20 + "px";
  heart.style.animationDuration = 9 + Math.random() * 10 + "s";
  heart.style.animationDelay = -Math.random() * 18 + "s";
  $("hearts").appendChild(heart);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (input.value.trim() !== CONFIG.password) {
    error.textContent = CONFIG.errorMessage;
    form.classList.remove("shake");
    void form.offsetWidth; // restarts the shake animation
    form.classList.add("shake");
    input.select();
    return;
  }

  error.textContent = "";
  input.blur();
  startMusic(); // must run during his tap, or phones block the sound
  $("page1").classList.remove("is-active");
  $("page2").classList.add("is-active");
  $("page2").focus({ preventScroll: true });
});
