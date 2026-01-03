// Nutrition Functions

async function loadNutrition() {
    showLoading();
    try {
        const meals = await apiCall('/nutrition');
        displayNutrition(meals);
    } catch (error) {
        showToast('Failed to load nutrition data', 'error');
    } finally {
        hideLoading();
    }
}

function displayNutrition(meals) {
    const nutritionList = document.getElementById('nutritionList');

    if (!meals || meals.length === 0) {
        nutritionList.innerHTML = '<p class="empty-state">No meals logged yet. Start tracking your nutrition!</p>';
        return;
    }

    nutritionList.innerHTML = meals.map(meal => `
        <div class="item-card">
            <h3>${meal.name || 'Meal'}</h3>
            <p>Calories: ${meal.calories || 'N/A'}</p>
            <p>Protein: ${meal.protein || 'N/A'}g | Carbs: ${meal.carbs || 'N/A'}g | Fat: ${meal.fat || 'N/A'}g</p>
            <div class="item-meta">
                ${meal.created_at ? new Date(meal.created_at).toLocaleDateString() : ''}
            </div>
        </div>
    `).join('');
}

function logMeal() {
    window.location.href = 'meal-create.html';
}
