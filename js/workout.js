document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    const workoutData = {
        fullbody: {
            none: ["Jumping Jacks", "Push-ups", "Squats", "Plank", "Lunges", "Burpees"],
            dumbbells: ["Goblet Squats", "Dumbbell Bench Press", "Renegade Rows", "Dumbbell Lunges", "Bicep Curls", "Overhead Press"]
        },
        upperbody: {
            none: ["Push-ups", "Pull-ups", "Dips", "Pike Push-ups", "Plank Up-Downs", "Diamond Push-ups"],
            dumbbells: ["Dumbbell Bench Press", "Bent-Over Rows", "Arnold Press", "Hammer Curls", "Tricep Kickbacks", "Lateral Raises"]
        },
        lowerbody: {
            none: ["Squats", "Walking Lunges", "Glute Bridges", "Calf Raises", "Wall Sit", "Pistol Squats (assisted)"],
            dumbbells: ["Dumbbell Squats", "Romanian Deadlifts", "Bulgarian Split Squats", "Goblet Squats", "Dumbbell Calf Raises"]
        }
    };

    const workoutForm = document.getElementById('workout-form');
    const workoutPlanDiv = document.getElementById('workout-plan');

    workoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const bodyPart = document.getElementById('bodyPart').value;
        const equipment = document.getElementById('equipment').value;
        const difficulty = document.getElementById('difficulty').value;
        const exerciseCount = { beginner: 3, intermediate: 4, advanced: 5 }[difficulty];

        const possibleExercises = workoutData[bodyPart][equipment];
        const selectedExercises = shuffleArray(possibleExercises).slice(0, exerciseCount);
        
        generateWorkoutPlan(selectedExercises);
    });

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    function generateWorkoutPlan(exercises) {
        workoutPlanDiv.innerHTML = `
            <h4>Your Plan: 3 Sets x 12 Reps</h4>
            <ul id="exercise-list">
                ${exercises.map(ex => `<li>${ex}</li>`).join('')}
            </ul>
            <button id="start-workout-btn" class="btn btn-primary">Start Workout</button>
            <div id="exercise-timer" class="hidden">
                <h3 id="current-exercise"></h3>
                <div class="timer-circle" id="timer-circle">
                    <span id="timer-countdown">45</span>
                </div>
            </div>
        `;
        
        document.getElementById('start-workout-btn').onclick = () => startWorkout(exercises);
    }
    
    let currentExerciseIndex = 0;
    let timerInterval;

    function startWorkout(exercises) {
        document.getElementById('start-workout-btn').classList.add('hidden');
        document.getElementById('exercise-timer').classList.remove('hidden');
        currentExerciseIndex = 0;
        runExercise(exercises);
    }

    function runExercise(exercises) {
        if (currentExerciseIndex >= exercises.length) {
            workoutPlanDiv.innerHTML = "<h3>Workout Complete! 🎉</h3> <button id='save-workout-btn' class='btn btn-secondary'>Save Workout</button>";
            document.getElementById('save-workout-btn').onclick = () => saveWorkout(exercises);
            return;
        }

        const exerciseName = exercises[currentExerciseIndex];
        document.getElementById('current-exercise').textContent = exerciseName;
        
        let timeLeft = 45; // 45 seconds per exercise
        const countdownEl = document.getElementById('timer-countdown');

        timerInterval = setInterval(() => {
            countdownEl.textContent = timeLeft;
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                currentExerciseIndex++;
                // Add a 15-second rest period before the next exercise
                countdownEl.textContent = "Rest!";
                setTimeout(() => runExercise(exercises), 15000); 
            }
            timeLeft--;
        }, 1000);
    }

    function saveWorkout(exercises) {
        let history = JSON.parse(localStorage.getItem('workoutHistory')) || [];
        history.push({ date: new Date().toLocaleDateString(), exercises });
        localStorage.setItem('workoutHistory', JSON.stringify(history));
        alert('Workout saved to your history!');
    }
});