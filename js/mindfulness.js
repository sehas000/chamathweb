document.addEventListener('DOMContentLoaded', () => {
    // Reusable hamburger menu logic
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // --- Accessibility Controls ---
    const fontSizeToggle = document.getElementById('font-size-toggle');
    const motionToggle = document.getElementById('motion-toggle');
    const body = document.body;

    fontSizeToggle.addEventListener('click', () => {
        body.classList.toggle('large-font');
    });

    motionToggle.addEventListener('click', () => {
        body.classList.toggle('reduce-motion');
        motionToggle.textContent = body.classList.contains('reduce-motion') 
            ? 'Enable Motion' 
            : 'Reduce Motion';
    });

    // --- Guided Breathing Animation ---
    const circle = document.getElementById('breathing-circle');
    const text = document.getElementById('breathing-text');
    
    function startBreathingAnimation() {
        if (!body.classList.contains('reduce-motion')) {
            circle.classList.add('grow');
            text.textContent = "Inhale...";
            
            setTimeout(() => {
                circle.classList.remove('grow');
                text.textContent = "Exhale...";
            }, 4000); // 4 seconds inhale
        } else {
            text.textContent = "Breathing animation paused.";
        }
    }
    const breathingInterval = setInterval(startBreathingAnimation, 8000); // 8-second cycle
    startBreathingAnimation(); // Initial start

    // --- Ambient Sound Toggle ---
    const soundToggleBtn = document.getElementById('sound-toggle-btn');
    const ambientSound = document.getElementById('ambient-sound');
    let soundEnabled = localStorage.getItem('soundPreference') === 'true';

    function updateSoundState() {
        if (soundEnabled) {
            ambientSound.play().catch(e => console.log("Audio play failed. User interaction needed."));
            soundToggleBtn.innerHTML = '<i class="fas fa-volume-up"></i> Sound ON';
        } else {
            ambientSound.pause();
            soundToggleBtn.innerHTML = '<i class="fas fa-volume-mute"></i> Sound OFF';
        }
    }
    updateSoundState();

    soundToggleBtn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        localStorage.setItem('soundPreference', soundEnabled);
        updateSoundState();
    });

    // --- Meditation Timer ---
    const timerDisplay = document.querySelector('.meditation-timer .timer-display');
    const startBtn = document.getElementById('start-meditation');
    const resetBtn = document.getElementById('reset-meditation');
    const modeButtons = document.querySelectorAll('.timer-mode-btn');
    const historyList = document.getElementById('session-history');
    const sessionCountEl = document.getElementById('session-count');

    let totalSeconds = 300; // Default 5 minutes
    let timerInterval;

    function updateTimerDisplay() {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }

    modeButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (startBtn.disabled) return; // Don't change mode while timer is running
            modeButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            totalSeconds = parseInt(button.dataset.duration);
            updateTimerDisplay();
        });
    });

    startBtn.addEventListener('click', () => {
        clearInterval(timerInterval);
        startBtn.disabled = true;
        const sessionDuration = totalSeconds;

        timerInterval = setInterval(() => {
            if (totalSeconds <= 0) {
                clearInterval(timerInterval);
                alert("Meditation session complete!");
                startBtn.disabled = false;
                logSession(sessionDuration);
                loadHistory();
                return;
            }
            totalSeconds--;
            updateTimerDisplay();
        }, 1000);
    });

    resetBtn.addEventListener('click', () => {
        clearInterval(timerInterval);
        const activeMode = document.querySelector('.timer-mode-btn.active');
        totalSeconds = parseInt(activeMode.dataset.duration);
        updateTimerDisplay();
        startBtn.disabled = false;
    });

    function logSession(durationInSeconds) {
        let history = JSON.parse(localStorage.getItem('mindfulnessHistory')) || [];
        history.unshift({
            date: new Date().toLocaleString(),
            duration: `${durationInSeconds / 60} minutes`
        });
        localStorage.setItem('mindfulnessHistory', JSON.stringify(history));
    }

    function loadHistory() {
        let history = JSON.parse(localStorage.getItem('mindfulnessHistory')) || [];
        sessionCountEl.textContent = history.length;
        historyList.innerHTML = history.slice(0, 5) // Show last 5 sessions
            .map(item => `<li>${item.date} - <strong>${item.duration}</strong> session</li>`)
            .join('');
    }
    
    loadHistory(); // Initial load on page start
});