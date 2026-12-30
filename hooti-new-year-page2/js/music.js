const song = document.getElementById("song");
const musicButton = document.getElementById("music");

function updateButton() {
  musicButton.textContent = song.paused ? "▶ Play music" : "❚❚ Pause music";
}

function showMissingSong() {
  musicButton.textContent = "Song not found: audio/song.mp3";
}

function startMusic() {
  musicButton.hidden = false;
  // If the browser blocks autoplay, the button stays as "Play music"
  song.play().catch(() => {
    if (song.error) showMissingSong();
    else updateButton();
  });
}

musicButton.addEventListener("click", () => {
  if (song.error) song.load(); // try the file again
  if (song.paused) startMusic();
  else song.pause();
});

song.addEventListener("play", updateButton);
song.addEventListener("pause", updateButton);
song.addEventListener("error", showMissingSong);
