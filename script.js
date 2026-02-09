let clock = document.getElementById("clock");
let startBtn = document.getElementById("start");
let stopBtn = document.getElementById("stop");
let resetBtn = document.getElementById("reset");

let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

// function to update display
function updateClock() {
    seconds++;

    if (seconds == 100) {
        seconds = 0;
        minutes++;
    }

    if (minutes == 60) {
        minutes = 0;
        hours++;
    }

    let h = String(hours).padStart(2, '0');
    let m = String(minutes).padStart(2, '0');
    let s = String(seconds).padStart(2, '0');

    clock.textContent = `${h}:${m}:${s}`;
}

// start button
startBtn.onclick = function () {
    if (timer !== null) return; // prevents multiple timers
    timer = setInterval(updateClock, 10);
};

// stop button
stopBtn.onclick = function () {
    clearInterval(timer);
    timer = null;
};

// reset button
resetBtn.onclick = function () {
    clearInterval(timer);
    timer = null;

    seconds = 0;
    minutes = 0;
    hours = 0;

    clock.textContent = "00:00:00";
};
