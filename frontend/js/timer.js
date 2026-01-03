// Workout Timer

let timerMode = 'stopwatch'; // stopwatch, countdown, interval
let timerRunning = false;
let timerInterval = null;
let timeElapsed = 0; // in milliseconds
let countdownTime = 60; // in seconds
let intervalCurrentRound = 1;
let intervalPhase = 'work'; // work or rest
let intervalSettings = {
    workTime: 45,
    restTime: 15,
    rounds: 8
};

// Stats tracking
let stats = {
    totalSets: 0,
    totalTime: 0,
    restTimes: []
};

function initTimer() {
    setupModeButtons();
    loadIntervalSettings();
}

function setupModeButtons() {
    const modeButtons = document.querySelectorAll('.mode-btn');
    modeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            modeButtons.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            btn.classList.add('active');
            // Change mode
            timerMode = btn.dataset.mode;
            // Reset and update UI
            resetTimer();
            updateUIForMode();
        });
    });
}

function updateUIForMode() {
    const presetTimers = document.getElementById('presetTimers');
    const intervalSettings = document.getElementById('intervalSettings');
    const intervalInfo = document.getElementById('intervalInfo');
    const timerLabel = document.getElementById('timerLabel');
    const timerStats = document.getElementById('timerStats');

    // Hide everything first
    presetTimers.style.display = 'none';
    intervalSettings.classList.remove('show');
    intervalInfo.style.display = 'none';
    timerStats.style.display = 'none';

    switch(timerMode) {
        case 'stopwatch':
            timerLabel.textContent = 'Stopwatch';
            timerStats.style.display = 'grid';
            break;
        case 'countdown':
            timerLabel.textContent = 'Rest Timer';
            presetTimers.style.display = 'block';
            break;
        case 'interval':
            timerLabel.textContent = 'Interval Timer (HIIT)';
            intervalSettings.classList.add('show');
            intervalInfo.style.display = 'block';
            updateIntervalDisplay();
            break;
    }
}

function startTimer() {
    if (timerRunning) return;

    timerRunning = true;
    document.getElementById('startBtn').style.display = 'none';
    document.getElementById('pauseBtn').style.display = 'block';

    if (timerMode === 'stopwatch') {
        startStopwatch();
    } else if (timerMode === 'countdown') {
        startCountdown();
    } else if (timerMode === 'interval') {
        startInterval();
    }
}

function pauseTimer() {
    timerRunning = false;
    document.getElementById('startBtn').style.display = 'block';
    document.getElementById('pauseBtn').style.display = 'none';

    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function resetTimer() {
    pauseTimer();
    timeElapsed = 0;
    intervalCurrentRound = 1;
    intervalPhase = 'work';

    const display = document.getElementById('timerDisplay');
    display.classList.remove('running', 'warning');

    if (timerMode === 'stopwatch') {
        display.textContent = '00:00:00';
    } else if (timerMode === 'countdown') {
        display.textContent = formatTime(countdownTime * 1000);
    } else if (timerMode === 'interval') {
        loadIntervalSettings();
        timeElapsed = intervalSettings.workTime * 1000;
        display.textContent = formatTime(timeElapsed);
        updateIntervalDisplay();
    }
}

// Stopwatch Mode
function startStopwatch() {
    const display = document.getElementById('timerDisplay');
    display.classList.add('running');

    const startTime = Date.now() - timeElapsed;

    timerInterval = setInterval(() => {
        timeElapsed = Date.now() - startTime;
        display.textContent = formatTime(timeElapsed);

        // Update stats
        stats.totalTime = timeElapsed;
        updateStats();
    }, 10);
}

// Countdown Mode
function startCountdown() {
    const display = document.getElementById('timerDisplay');
    display.classList.add('running');

    if (timeElapsed === 0) {
        timeElapsed = countdownTime * 1000;
    }

    timerInterval = setInterval(() => {
        timeElapsed -= 10;

        if (timeElapsed <= 0) {
            timeElapsed = 0;
            display.textContent = '00:00:00';
            display.classList.remove('running');
            display.classList.add('warning');
            pauseTimer();
            playBeep();
            showToast('Rest time complete!', 'success');
            return;
        }

        // Warning in last 5 seconds
        if (timeElapsed <= 5000 && !display.classList.contains('warning')) {
            display.classList.add('warning');
        }

        display.textContent = formatTime(timeElapsed);
    }, 10);
}

// Interval Mode
function startInterval() {
    const display = document.getElementById('timerDisplay');
    display.classList.add('running');

    if (intervalCurrentRound === 1 && intervalPhase === 'work' && timeElapsed === intervalSettings.workTime * 1000) {
        // Starting fresh
        timeElapsed = intervalSettings.workTime * 1000;
    }

    timerInterval = setInterval(() => {
        timeElapsed -= 10;

        if (timeElapsed <= 0) {
            // Phase complete
            if (intervalPhase === 'work') {
                // Switch to rest
                intervalPhase = 'rest';
                timeElapsed = intervalSettings.restTime * 1000;
                playBeep();
                showToast('Rest!', 'success');
                stats.totalSets++;
            } else {
                // Rest complete, next round
                intervalCurrentRound++;

                if (intervalCurrentRound > intervalSettings.rounds) {
                    // Workout complete!
                    display.textContent = '00:00:00';
                    display.classList.remove('running');
                    pauseTimer();
                    playBeep();
                    playBeep();
                    setTimeout(() => playBeep(), 300);
                    showToast('🎉 Interval workout complete!', 'success');
                    return;
                }

                intervalPhase = 'work';
                timeElapsed = intervalSettings.workTime * 1000;
                playBeep();
                showToast(`Round ${intervalCurrentRound} - Work!`, 'success');
            }

            updateIntervalDisplay();
        }

        // Warning in last 3 seconds
        if (timeElapsed <= 3000 && !display.classList.contains('warning')) {
            display.classList.add('warning');
        } else if (timeElapsed > 3000) {
            display.classList.remove('warning');
        }

        display.textContent = formatTime(timeElapsed);
        updateStats();
    }, 10);
}

function updateIntervalDisplay() {
    document.getElementById('roundCounter').textContent = `Round ${intervalCurrentRound} / ${intervalSettings.rounds}`;
    document.getElementById('phaseLabel').textContent = intervalPhase.toUpperCase();
    document.getElementById('phaseLabel').style.color = intervalPhase === 'work' ? '#51cf66' : '#fab005';
}

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = Math.floor((ms % 1000) / 10);

    if (hours > 0) {
        return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    } else {
        return `${pad(minutes)}:${pad(seconds)}:${pad(milliseconds)}`;
    }
}

function pad(num) {
    return num.toString().padStart(2, '0');
}

function setPreset(seconds) {
    countdownTime = seconds;
    timeElapsed = seconds * 1000;
    document.getElementById('timerDisplay').textContent = formatTime(timeElapsed);
}

function loadIntervalSettings() {
    intervalSettings.workTime = parseInt(document.getElementById('workTime').value) || 45;
    intervalSettings.restTime = parseInt(document.getElementById('restTime').value) || 15;
    intervalSettings.rounds = parseInt(document.getElementById('rounds').value) || 8;

    timeElapsed = intervalSettings.workTime * 1000;

    // Add listeners to update on change
    document.getElementById('workTime').addEventListener('change', loadIntervalSettings);
    document.getElementById('restTime').addEventListener('change', loadIntervalSettings);
    document.getElementById('rounds').addEventListener('change', loadIntervalSettings);
}

function updateStats() {
    if (timerMode !== 'stopwatch') return;

    document.getElementById('totalSets').textContent = stats.totalSets;
    document.getElementById('totalTime').textContent = formatTime(stats.totalTime).substring(0, 5);

    if (stats.restTimes.length > 0) {
        const avgRest = stats.restTimes.reduce((a, b) => a + b, 0) / stats.restTimes.length;
        document.getElementById('avgRest').textContent = formatTime(avgRest).substring(0, 5);
    }
}

function playBeep() {
    const beep = document.getElementById('beepSound');
    if (beep) {
        beep.currentTime = 0;
        beep.play().catch(e => console.log('Audio play failed:', e));
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        if (timerRunning) {
            pauseTimer();
        } else {
            startTimer();
        }
    } else if (e.code === 'KeyR') {
        e.preventDefault();
        resetTimer();
    }
});

// Initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTimer);
} else {
    initTimer();
}
