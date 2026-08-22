/* =========================
   POMODORO SETTINGS
========================= */

const durations = {

    work: 25 * 60,

    short: 5 * 60,

    long: 15 * 60

};


/* =========================
   VARIABLES
========================= */

let currentMode = "work";

let timeLeft = durations.work;

let timerInterval = null;

let isRunning = false;

let sessions = Number(
    localStorage.getItem("pomodoroSessions")
) || 0;

let focusMinutes = Number(
    localStorage.getItem("focusMinutes")
) || 0;

let streak = Number(
    localStorage.getItem("pomodoroStreak")
) || 0;


/* =========================
   DOM ELEMENTS
========================= */

const timer = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");

const resetBtn = document.getElementById("resetBtn");

const skipBtn = document.getElementById("skipBtn");

const modeLabel = document.getElementById("modeLabel");

const sessionText =
    document.getElementById("sessionText");

const sessionCount =
    document.getElementById("sessionCount");

const focusMinutesElement =
    document.getElementById("focusMinutes");

const streakCount =
    document.getElementById("streakCount");

const timerCircle =
    document.querySelector(".timer-circle");

const themeBtn =
    document.getElementById("themeBtn");

const modeButtons =
    document.querySelectorAll(".mode-btn");

const tipText =
    document.getElementById("tipText");


/* =========================
   TIPS
========================= */

const tips = [

    "Put your phone away and focus on one task at a time.",

    "Break large tasks into smaller, manageable steps.",

    "Use your break to stretch, walk or drink some water.",

    "Avoid checking social media during your focus session.",

    "A focused 25 minutes is better than hours of distracted work.",

    "Write down your top priority before starting the timer."

];


let tipIndex = 0;


/* =========================
   FORMAT TIME
========================= */

function formatTime(seconds) {

    const minutes =
        Math.floor(seconds / 60);

    const remainingSeconds =
        seconds % 60;

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0")
    );
}


/* =========================
   UPDATE TIMER
========================= */

function updateTimer() {

    timer.textContent =
        formatTime(timeLeft);


    const totalTime =
        durations[currentMode];

    const progress =
        1 - timeLeft / totalTime;

    const degrees =
        progress * 360;


    timerCircle.style.background =
        `conic-gradient(
            var(--primary) ${degrees}deg,
            rgba(255, 92, 92, 0.15) ${degrees}deg
        )`;


    document.title =
        `${formatTime(timeLeft)} - FocusFlow`;
}


/* =========================
   START TIMER
========================= */

function startTimer() {

    if (isRunning) {

        pauseTimer();

        return;
    }


    isRunning = true;

    startBtn.innerHTML = "⏸ Pause";

    sessionText.textContent =
        currentMode === "work"
        ? "Stay focused..."
        : "Take a relaxing break";


    timerInterval = setInterval(() => {

        if (timeLeft > 0) {

            timeLeft--;

            updateTimer();

        } else {

            completeSession();

        }

    }, 1000);
}


/* =========================
   PAUSE TIMER
========================= */

function pauseTimer() {

    clearInterval(timerInterval);

    timerInterval = null;

    isRunning = false;

    startBtn.innerHTML = "▶ Start";

    sessionText.textContent =
        "Timer paused";
}


/* =========================
   RESET TIMER
========================= */

function resetTimer() {

    clearInterval(timerInterval);

    timerInterval = null;

    isRunning = false;

    timeLeft =
        durations[currentMode];

    startBtn.innerHTML =
        "▶ Start";

    sessionText.textContent =
        currentMode === "work"
        ? "Ready to focus?"
        : "Ready for a break?";

    updateTimer();
}


/* =========================
   COMPLETE SESSION
========================= */

function completeSession() {

    clearInterval(timerInterval);

    timerInterval = null;

    isRunning = false;


    playSound();


    if (currentMode === "work") {

        sessions++;

        focusMinutes += 25;

        streak++;

        localStorage.setItem(
            "pomodoroSessions",
            sessions
        );

        localStorage.setItem(
            "focusMinutes",
            focusMinutes
        );

        localStorage.setItem(
            "pomodoroStreak",
            streak
        );

        updateStats();

        sessionText.textContent =
            "🎉 Focus session completed!";


        alert(
            "🎉 Great job! Your focus session is complete. Time for a break!"
        );


        switchMode("short");

    } else {

        sessionText.textContent =
            "☕ Break completed!";


        alert(
            "☕ Break is over! Ready to focus again?"
        );


        switchMode("work");
    }
}


/* =========================
   SWITCH MODE
========================= */

function switchMode(mode) {

    clearInterval(timerInterval);

    timerInterval = null;

    isRunning = false;

    currentMode = mode;

    timeLeft =
        durations[mode];


    modeButtons.forEach(button => {

        button.classList.remove("active");

        if (button.dataset.mode === mode) {

            button.classList.add("active");
        }

    });


    if (mode === "work") {

        modeLabel.textContent =
            "FOCUS TIME";

        sessionText.textContent =
            "Ready to focus?";

    } else if (mode === "short") {

        modeLabel.textContent =
            "SHORT BREAK";

        sessionText.textContent =
            "Relax for a few minutes";

    } else {

        modeLabel.textContent =
            "LONG BREAK";

        sessionText.textContent =
            "Take a well-deserved break";
    }


    startBtn.innerHTML =
        "▶ Start";


    updateTimer();
}


/* =========================
   SKIP BUTTON
========================= */

function skipSession() {

    if (currentMode === "work") {

        switchMode("short");

    } else {

        switchMode("work");
    }
}


/* =========================
   UPDATE STATS
========================= */

function updateStats() {

    sessionCount.textContent =
        sessions;

    focusMinutesElement.textContent =
        focusMinutes;

    streakCount.textContent =
        streak;
}


/* =========================
   SOUND
========================= */

function playSound() {

    const audioContext =
        new (
            window.AudioContext ||
            window.webkitAudioContext
        )();


    const oscillator =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();


    oscillator.connect(gain);

    gain.connect(audioContext.destination);


    oscillator.frequency.value = 700;

    oscillator.type = "sine";


    gain.gain.setValueAtTime(
        0.3,
        audioContext.currentTime
    );


    oscillator.start();

    oscillator.stop(
        audioContext.currentTime + 0.5
    );
}


/* =========================
   MODE BUTTONS
========================= */

modeButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            switchMode(
                button.dataset.mode
            );

        }
    );

});


/* =========================
   BUTTON EVENTS
========================= */

startBtn.addEventListener(
    "click",
    startTimer
);


resetBtn.addEventListener(
    "click",
    resetTimer
);


skipBtn.addEventListener(
    "click",
    skipSession
);


/* =========================
   DARK MODE
========================= */

themeBtn.addEventListener(
    "click",
    () => {

        document.body.classList.toggle("dark");


        if (
            document.body.classList.contains("dark")
        ) {

            themeBtn.textContent = "☀️";

            localStorage.setItem(
                "theme",
                "dark"
            );

        } else {

            themeBtn.textContent = "🌙";

            localStorage.setItem(
                "theme",
                "light"
            );
        }

    }
);


/* =========================
   LOAD THEME
========================= */

const savedTheme =
    localStorage.getItem("theme");


if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeBtn.textContent = "☀️";
}


/* =========================
   CHANGE TIP
========================= */

setInterval(() => {

    tipIndex =
        (tipIndex + 1) % tips.length;

    tipText.style.opacity = "0";


    setTimeout(() => {

        tipText.textContent =
            tips[tipIndex];

        tipText.style.opacity = "1";

    }, 300);

}, 7000);


/* =========================
   INITIAL LOAD
========================= */

updateTimer();

updateStats();