document.addEventListener('DOMContentLoaded', () => {
    // Reusable hamburger menu logic
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    const calorieForm = document.getElementById('calorie-form');
    const resultsContainer = document.getElementById('results-container');
    const resultsPlaceholder = document.getElementById('results-placeholder');

    calorieForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const age = parseInt(document.getElementById('age').value);
        if (age < 15 || age > 80) {
            alert("Helpful Error: Please enter an age between 15 and 80.");
            return;
        }
        
        const gender = document.querySelector('input[name="gender"]:checked').value;
        const height = parseInt(document.getElementById('height').value);
        const weight = parseInt(document.getElementById('weight').value);
        const activityFactor = parseFloat(document.getElementById('activity').value);
        
        let bmr = (gender === 'male')
            ? (10 * weight) + (6.25 * height) - (5 * age) + 5
            : (10 * weight) + (6.25 * height) - (5 * age) - 161;

        const tdee = bmr * activityFactor;
        
        const results = {
            bmr: Math.round(bmr),
            tdee: Math.round(tdee),
            carbs: Math.round((tdee * 0.50) / 4),
            protein: Math.round((tdee * 0.20) / 4),
            fat: Math.round((tdee * 0.30) / 9)
        };

        displayResults(results);
    });

    function displayResults(results) {
        resultsPlaceholder.classList.add('hidden');
        resultsContainer.classList.remove('hidden');
        
        resultsContainer.innerHTML = `
            <div class="result-item">
                <p>Calories at rest (BMR)</p>
                <span class="animated-counter" data-target="${results.bmr}">0</span> kcal/day
            </div>
            <div class="result-item">
                <p>To Maintain Weight (TDEE)</p>
                <span class="animated-counter" data-target="${results.tdee}">0</span> kcal/day
            </div>
            <hr>
            <h4>Daily Macronutrient Goals</h4>
            <p>Carbohydrates: <strong>${results.carbs}g</strong></p>
            <p>Protein: <strong>${results.protein}g</strong></p>
            <p>Fat: <strong>${results.fat}g</strong></p>
            <button id="save-results-btn" class="btn btn-secondary">Save My Results</button>
        `;

        // Animated counters
        document.querySelectorAll('.animated-counter').forEach(counter => {
            const target = +counter.dataset.target;
            let count = 0;
            const interval = setInterval(() => {
                count += Math.ceil(target / 100);
                if (count > target) {
                    counter.innerText = target;
                    clearInterval(interval);
                } else {
                    counter.innerText = count;
                }
            }, 20);
        });

        document.getElementById('save-results-btn').onclick = () => {
            localStorage.setItem('calorieResults', JSON.stringify(results));
            alert('Your results have been saved!');
        };
    }
});