document.addEventListener('DOMContentLoaded', () => {
    // Reusable hamburger menu logic
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // --- RECIPE DATA OBJECT USING YOUR IMAGES ---
    const recipes = {
        avocado_toast: { title: "Avocado Toast with Egg", image: "image/licensed-image (1).jpeg", category: "breakfast", desc: "A simple, protein-rich breakfast with healthy fats.", ingredients: ["1 slice whole-grain toast", "1/2 avocado, mashed", "1 large egg", "Pinch of salt and pepper"], steps: ["Toast the bread slice to your desired crispness.", "Spread the mashed avocado evenly on the toast.", "Cook the egg (fried or poached) and place it on top.", "Season with salt and pepper and serve immediately."], nutrition: { Calories: "250", Protein: "10g", Carbs: "25g", Fat: "15g" } },
        yogurt_parfait: { title: "Greek Yogurt Parfait", image: "image/licensed-image (2).jpeg", category: "breakfast", desc: "Layered with yogurt, fresh berries, and crunchy granola.", ingredients: ["1 cup Greek yogurt", "1/2 cup mixed berries", "1/4 cup granola"], steps: ["In a glass, create a layer of Greek yogurt.", "Add a layer of mixed berries, followed by a layer of granola.", "Repeat the layers until the glass is full.", "Serve immediately for best texture."], nutrition: { Calories: "300", Protein: "20g", Carbs: "35g", Fat: "10g" } },
        quinoa_salad: { title: "Quinoa Salad with Black Beans", image: "image/licensed-image (13).jpeg", category: "lunch", desc: "A complete protein meal with black beans and fiber.", ingredients: ["1 cup cooked quinoa", "1/2 cup black beans, rinsed", "1/2 cup corn kernels", "1/4 red onion, diced", "2 tbsp lime juice"], steps: ["In a large bowl, combine the cooked quinoa, black beans, corn, and red onion.", "Drizzle with lime juice and a touch of olive oil.", "Toss well to combine all ingredients.", "Serve chilled or at room temperature."], nutrition: { Calories: "320", Protein: "14g", Carbs: "50g", Fat: "8g" } },
        grilled_salmon: { title: "Grilled Salmon with Asparagus", image: "image/licensed-image (6).jpeg", category: "dinner", desc: "Rich in omega-3s, protein, and essential vitamins.", ingredients: ["1 salmon fillet (6 oz)", "1 bunch asparagus, trimmed", "1 tbsp olive oil", "1 lemon, cut into wedges"], steps: ["Preheat grill to medium-high heat.", "Toss asparagus with olive oil, salt, and pepper.", "Season the salmon fillet.", "Grill salmon for 4-6 minutes per side, and grill asparagus until tender-crisp.", "Serve with fresh lemon wedges."], nutrition: { Calories: "450", Protein: "30g", Carbs: "10g", Fat: "30g" } },
        mango_lassi: { title: "Mango Lassi", image: "image/licensed-image (14).jpeg", category: "drink", desc: "A refreshing and creamy yogurt-based mango drink.", ingredients: ["1 cup ripe mango pulp", "1 cup plain yogurt", "1/2 cup milk", "2 tbsp sugar or honey"], steps: ["Combine mango pulp, yogurt, milk, and sweetener in a blender.", "Blend until the mixture is smooth and creamy.", "Pour into glasses and serve chilled."], nutrition: { Calories: "180", Protein: "5g", Carbs: "35g", Fat: "3g" } },
        apple_almond: { title: "Apple Slices with Almond Butter", image: "image/licensed-image (5).jpeg", category: "snack", desc: "A classic snack pairing fiber with healthy fats and protein.", ingredients: ["1 medium apple, sliced", "2 tbsp almond butter"], steps: ["Wash and slice the apple into wedges.", "Serve with almond butter for dipping."], nutrition: { Calories: "250", Protein: "7g", Carbs: "28g", Fat: "15g" } },
        lentil_soup: { title: "Lentil & Vegetable Soup", image: "image/licensed-image (7).jpeg", category: "lunch", desc: "A hearty and nutritious soup, perfect for a cold day.", ingredients: ["1 cup brown lentils", "4 cups vegetable broth", "1 onion, chopped", "2 carrots, diced", "2 celery stalks, diced"], steps: ["In a large pot, sauté the onion, carrots, and celery until softened.", "Add the lentils and vegetable broth.", "Bring to a boil, then simmer for 25-30 minutes until lentils are tender.", "Season with salt and pepper to taste."], nutrition: { Calories: "280", Protein: "15g", Carbs: "45g", Fat: "4g" } },
        chicken_stir_fry: { title: "Quick Chicken Stir-fry", image: "image/images (1).jpeg", category: "dinner", desc: "A simple stir-fry with lean protein and colorful vegetables.", ingredients: ["200g chicken breast, sliced", "1 cup mixed vegetables (broccoli, bell peppers)", "2 tbsp soy sauce", "1 tbsp olive oil"], steps: ["Heat olive oil in a wok or large pan.", "Stir-fry the chicken until cooked through.", "Add the mixed vegetables and stir-fry for 3-5 minutes until tender-crisp.", "Add soy sauce, toss to combine, and serve over rice."], nutrition: { Calories: "400", Protein: "30g", Carbs: "45g", Fat: "10g" } }
    };

    const recipesGrid = document.getElementById('recipes-grid');
    const modal = document.getElementById('recipe-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const searchBar = document.getElementById('search-bar');

    function displayRecipes(filter = 'all', searchTerm = '') {
        recipesGrid.innerHTML = '';
        let hasResults = false;
        Object.keys(recipes).forEach(key => {
            const recipe = recipes[key];
            const matchesCategory = (filter === 'all' || recipe.category === filter);
            const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase());

            if (matchesCategory && matchesSearch) {
                hasResults = true;
                const card = document.createElement('div');
                card.className = 'recipe-card';
                card.innerHTML = `
                    <img src="${recipe.image}" alt="${recipe.title}">
                    <div class="recipe-card-content">
                        <span class="category-tag">${recipe.category}</span>
                        <h3>${recipe.title}</h3>
                        <p>${recipe.desc}</p>
                        <button class="btn btn-primary view-btn" data-id="${key}">View Recipe</button>
                    </div>
                `;
                recipesGrid.appendChild(card);
            }
        });
        if (!hasResults) {
            recipesGrid.innerHTML = `<p class="no-results">No recipes found. Try adjusting your search or filters.</p>`;
        }
    }

    function openModal(recipeId) {
        const recipe = recipes[recipeId];
        document.getElementById('modal-image').src = recipe.image;
        document.getElementById('modal-title').textContent = recipe.title;

        const ingredientsList = document.getElementById('modal-ingredients');
        ingredientsList.innerHTML = recipe.ingredients.map(ing => `<li>${ing}</li>`).join('');

        const stepsList = document.getElementById('modal-steps');
        stepsList.innerHTML = recipe.steps.map(step => `<li>${step}</li>`).join('');

        const nutritionTable = document.getElementById('modal-nutrition');
        nutritionTable.innerHTML = `
            <thead><tr><th>Nutrient</th><th>Amount</th></tr></thead>
            <tbody>
                ${Object.entries(recipe.nutrition).map(([key, value]) => `<tr><td><strong>${key}</strong></td><td>${value}</td></tr>`).join('')}
            </tbody>`;
        
        const saveBtn = document.getElementById('save-recipe-btn');
        saveBtn.onclick = () => saveRecipe(recipeId, recipe.title);

        modal.style.display = 'flex';
    }

    function saveRecipe(recipeId, recipeTitle) {
        let savedRecipes = JSON.parse(localStorage.getItem('savedRecipes')) || {};
        if (savedRecipes[recipeId]) {
            alert(`"${recipeTitle}" is already in your saved collection!`);
        } else {
            savedRecipes[recipeId] = recipeTitle;
            localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
            alert(`"${recipeTitle}" has been saved!`);
        }
    }

    function handleFilterAndSearch() {
        const activeFilter = document.querySelector('.filter-btn.active').dataset.category;
        const searchTerm = searchBar.value;
        displayRecipes(activeFilter, searchTerm);
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.filter-btn.active').classList.remove('active');
            btn.classList.add('active');
            handleFilterAndSearch();
        });
    });

    searchBar.addEventListener('input', handleFilterAndSearch);

    recipesGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('view-btn')) {
            openModal(e.target.dataset.id);
        }
    });

    modalCloseBtn.addEventListener('click', () => modal.style.display = 'none');
    window.addEventListener('click', (e) => (e.target === modal) && (modal.style.display = 'none'));

    displayRecipes(); // Initial display of all recipes
});