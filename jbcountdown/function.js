let countdown;
let timeLeft = 60; 
const timerDisplay = document.getElementById('timer');

function updateTimerDisplay() {
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;
  timerDisplay.textContent = 
    `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startCountdown() {
  if (!countdown) {
    countdown = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        updateTimerDisplay();
      } else {
        clearInterval(countdown);
        countdown = null;
        alert("times up!");
        alert("Time's up!");
      }
    }, 1000);
  }
}

function pauseCountdown() {
  clearInterval(countdown);
  countdown = null;
}

function stopCountdown() {
  clearInterval(countdown);
  countdown = null;
  timeLeft = 60; 
  updateTimerDisplay();
}

document.getElementById('startBtn').addEventListener('click', startCountdown);
document.getElementById('pauseBtn').addEventListener('click', pauseCountdown);
document.getElementById('stopBtn').addEventListener('click', stopCountdown);

updateTimerDisplay(); 