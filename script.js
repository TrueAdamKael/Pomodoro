document.addEventListener('DOMContentLoaded', function() {
    // Timer configuration
    let focusMinutes = 25;
    let shortBreakMinutes = 5;
    let longBreakMinutes = 15;
    let roundsBeforeLongBreak = 4;
    
    // DOM elements
    const ringProgress = document.querySelector('.ring-progress');
    const digitalTime = document.querySelector('.digital-time');
    const container = document.querySelector('.container');
    const startBtn = document.getElementById('start-btn');
    const resetBtn = document.getElementById('reset-btn');
    const applySettingsBtn = document.getElementById('apply-settings-btn');
    const focusMinutesInput = document.getElementById('focus-minutes');
    const shortBreakMinutesInput = document.getElementById('short-break-minutes');
    const longBreakMinutesInput = document.getElementById('long-break-minutes');
    const roundsBeforeLongInput = document.getElementById('rounds-before-long');
    
    // Timer state
    let timeRemaining = focusMinutes * 60;
    let timerInterval = null;
    let isRunning = false;
    let roundCount = 0;
    let currentMode = 'focus'; // 'focus', 'short-break', 'long-break'
    
    // Initialize timer
    function initTimer() {
        updateDisplay();
        ringProgress.style.strokeDashoffset = 0;
        applySettingsBtn.addEventListener('click', applySettings);
    }
    
    // Apply settings from inputs
    function applySettings() {
        focusMinutes = parseInt(focusMinutesInput.value) || 25;
        shortBreakMinutes = parseInt(shortBreakMinutesInput.value) || 5;
        longBreakMinutes = parseInt(longBreakMinutesInput.value) || 15;
        roundsBeforeLongBreak = parseInt(roundsBeforeLongInput.value) || 4;
        
        // Reset timer with new settings
        resetTimer();
    }
    
    // Update display
    function updateDisplay() {
        const minutes = Math.floor(timeRemaining / 60);
        const seconds = timeRemaining % 60;
        digitalTime.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // Calculate progress ring offset
        const totalSeconds = currentMode === 'focus' ? focusMinutes * 60 : 
                            currentMode === 'short-break' ? shortBreakMinutes * 60 : 
                            longBreakMinutes * 60;
        const remainingCircumference = (2 * Math.PI * 90) - ((timeRemaining / totalSeconds) * (2 * Math.PI * 90));
        ringProgress.style.strokeDashoffset = remainingCircumference;
        
        // Update container class for mode styling
        if (currentMode === 'focus') {
            container.classList.remove('timer-mode-short-break', 'timer-mode-long-break');
            container.classList.add('timer-mode-focus');
        } else if (currentMode === 'short-break') {
            container.classList.remove('timer-mode-focus', 'timer-mode-long-break');
            container.classList.add('timer-mode-short-break');
        } else if (currentMode === 'long-break') {
            container.classList.remove('timer-mode-focus', 'timer-mode-short-break');
            container.classList.add('timer-mode-long-break');
        }
    }
    
    // Start timer
    function startTimer() {
        if (!isRunning && timeRemaining > 0) {
            isRunning = true;
            startBtn.textContent = 'Pause';
            
            timerInterval = setInterval(function() {
                if (timeRemaining > 0) {
                    timeRemaining--;
                    updateDisplay();
                } else {
                    stopTimer();
                    completeRound();
                }
            }, 1000);
        } else if (isRunning) {
            pauseTimer();
        }
    }
    
    // Pause timer
    function pauseTimer() {
        clearInterval(timerInterval);
        isRunning = false;
        startBtn.textContent = 'Start';
    }
    
    // Stop and reset timer
    function stopTimer() {
        clearInterval(timerInterval);
        isRunning = false;
        startBtn.textContent = 'Start';
    }
    
    // Complete current round and handle next phase
    function completeRound() {
        if (currentMode === 'focus') {
            roundCount++;
            
            if (roundCount >= roundsBeforeLongBreak) {
                // Time for long break
                switchToLongBreak();
            } else {
                // Time for short break
                switchToShortBreak();
            }
        } else if (currentMode === 'short-break') {
            roundCount = 0;
            switchToFocus();
        } else if (currentMode === 'long-break') {
            roundCount = 0;
            switchToFocus();
        }
    }
    
    // Switch to focus mode
    function switchToFocus() {
        currentMode = 'focus';
        timeRemaining = focusMinutes * 60;
        updateDisplay();
        startBtn.textContent = 'Start';
    }
    
    // Switch to short break
    function switchToShortBreak() {
        currentMode = 'short-break';
        timeRemaining = shortBreakMinutes * 60;
        updateDisplay();
        startBtn.textContent = 'Start';
    }
    
    // Switch to long break
    function switchToLongBreak() {
        currentMode = 'long-break';
        timeRemaining = longBreakMinutes * 60;
        updateDisplay();
        startBtn.textContent = 'Start';
    }
    
    // Reset timer to initial state
    function resetTimer() {
        stopTimer();
        roundCount = 0;
        currentMode = 'focus';
        timeRemaining = focusMinutes * 60;
        updateDisplay();
        ringProgress.style.strokeDashoffset = 0;
        startBtn.textContent = 'Start';
    }
    
    // Event listeners
    startBtn.addEventListener('click', startTimer);
    resetBtn.addEventListener('click', resetTimer);
    applySettingsBtn.addEventListener('click', applySettings);
    
    // Initialize on load
    initTimer();
});
