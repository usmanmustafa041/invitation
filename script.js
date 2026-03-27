const introScreen = document.getElementById("introScreen");
const introVideo = document.getElementById("introVideo");
const introButton = document.getElementById("introButton");
const backgroundMusic = document.getElementById("backgroundMusic");
const soundToggle = document.getElementById("soundToggle");
const rsvpForm = document.getElementById("rsvpForm");
const rsvpMessage = document.getElementById("rsvpMessage");

let soundEnabled = false;

function openInvitation() {
  if (introVideo) {
    introVideo.play().catch(() => {});
  }
  if (introScreen) {
    setTimeout(() => {
      introScreen.classList.add("is-hidden");
    }, 1200);
  }
}

function toggleSound() {
  if (!backgroundMusic || !soundToggle) {
    return;
  }
  soundEnabled = !soundEnabled;
  backgroundMusic.muted = !soundEnabled;
  soundToggle.textContent = soundEnabled ? "Sound On" : "Sound Off";
  if (soundEnabled) {
    backgroundMusic.play().catch(() => {
      soundEnabled = false;
      backgroundMusic.muted = true;
      soundToggle.textContent = "Sound Off";
    });
  } else {
    backgroundMusic.pause();
  }
}

function saveRsvp(event) {
  if (!rsvpForm || !rsvpMessage) {
    return;
  }
  event.preventDefault();
  const formData = new FormData(rsvpForm);
  const payload = Object.fromEntries(formData.entries());
  localStorage.setItem("asma-haziq-rsvp", JSON.stringify(payload));
  rsvpForm.reset();
  rsvpMessage.classList.remove("hidden");
  rsvpMessage.scrollIntoView({ behavior: "smooth", block: "center" });
}

if (introButton) {
  introButton.addEventListener("click", openInvitation);
}

if (soundToggle) {
  soundToggle.addEventListener("click", toggleSound);
}

if (rsvpForm) {
  rsvpForm.addEventListener("submit", saveRsvp);
}
