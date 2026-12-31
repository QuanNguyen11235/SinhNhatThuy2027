const target = new Date("2027-01-01T00:00:00");
const timeElements = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
};
const message = document.getElementById("message");
const celebrationButton = document.getElementById("showCelebration");
let redirectTimeout;

function goToCelebration() {
  window.location.href = "celebration.html";
}

function updateCountdown() {
  const remaining = Math.max(0, target.getTime() - Date.now());
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining / 3600000) % 24);
  const minutes = Math.floor((remaining / 60000) % 60);
  const seconds = Math.floor((remaining / 1000) % 60);

  timeElements.days.textContent = String(days).padStart(2, "0");
  timeElements.hours.textContent = String(hours).padStart(2, "0");
  timeElements.minutes.textContent = String(minutes).padStart(2, "0");
  timeElements.seconds.textContent = String(seconds).padStart(2, "0");

  if (remaining === 0) {
    celebrationButton.disabled = false;
    message.textContent = "Chúc mừng Sinh nhật Minh Thùy!";
    if (redirectTimeout === undefined) {
      redirectTimeout = window.setTimeout(goToCelebration, 5000);
    }
  }
}

celebrationButton.addEventListener("click", () => {
  if (!celebrationButton.disabled) {
    window.clearTimeout(redirectTimeout);
    goToCelebration();
  }
});

updateCountdown();
setInterval(updateCountdown, 1000);
