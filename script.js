let [hours, minutes, seconds] = [0, 0, 0];
let timer = null;
let isRunning = false;

const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const lapsList = document.getElementById("laps");

function updateDisplay() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  display.textContent = `${h}:${m}:${s}`;
}

function startTimer() {
  timer = setInterval(() => {
    seconds++;
    if (seconds === 60) {
      seconds = 0;
      minutes++;
      if (minutes === 60) {
        minutes = 0;
        hours++;
      }
    }
    updateDisplay();
  }, 1000);
}

function stopTimer() {
  clearInterval(timer);
}

startPauseBtn.addEventListener("click", () => {
  if (!isRunning) {
    startTimer();
    isRunning = true;
    startPauseBtn.textContent = "Pause";
  } else {
    stopTimer();
    isRunning = false;
    startPauseBtn.textContent = "Start";
  }
});

resetBtn.addEventListener("click", () => {
  stopTimer();
  [hours, minutes, seconds] = [0, 0, 0];
  updateDisplay();
  isRunning = false;
  startPauseBtn.textContent = "Start";
  lapsList.innerHTML = '';
});

lapBtn.addEventListener("click", () => {
  if (isRunning) {
    const lapTime = display.textContent;
    const li = document.createElement("li");
    li.textContent = `Lap ${lapsList.children.length + 1}: ${lapTime}`;
    lapsList.appendChild(li);
  }
});
