// Nutrition Tracker State
let currentDate = new Date();
let nutritionData = {}; // { 'YYYY-MM-DD': { meals: [], totals: {} } }
let dailyGoals = {
    calories: 2000,
    protein: 150,
    carbs: 200,
    fats: 65
};

// Initialize Nutrition Tracker
async function initNutritionTracker() {
    loadGoals();
    await loadNutritionData();
    updateDisplay();
}

// Load user's nutrition goals
function loadGoals() {
    const savedGoals = localStorage.getItem('nutritionGoals');
    if (savedGoals) {
        dailyGoals = JSON.parse(savedGoals);
    }

    document.getElementById('calorieGoal').textContent = dailyGoals.calories;
    document.getElementById('proteinGoal').textContent = dailyGoals.protein;
    document.getElementById('carbsGoal').textContent = dailyGoals.carbs;
    document.getElementById('fatsGoal').textContent = dailyGoals.fats;
}

// Load nutrition data from API or localStorage
async function loadNutritionData() {
    try {
        // Try to load from API
        const response = await apiCall('/nutrition');
        const meals = response || [];

        // Organize by date
        nutritionData = {};
        meals.forEach(meal => {
            const date = meal.date ? meal.date.split('T')[0] : new Date(meal.created_at).toISOString().split('T')[0];
            if (!nutritionData[date]) {
                nutritionData[date] = { meals: [], totals: { calories: 0, protein: 0, carbs: 0, fats: 0 } };
            }
            nutritionData[date].meals.push(meal);
        });

        // Calculate totals for each date
        Object.keys(nutritionData).forEach(date => {
            calculateDayTotals(date);
        });
    } catch (error) {
        console.error('Failed to load nutrition data:', error);
        // Load from localStorage as fallback
        const saved = localStorage.getItem('nutritionData');
        if (saved) {
            nutritionData = JSON.parse(saved);
        } else {
            // Generate mock data for demonstration
            generateMockNutritionData();
        }
    }
}

// Generate mock nutrition data
function generateMockNutritionData() {
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];

    // Add some sample meals for today
    const sampleMeals = [
        {
            id: 1,
            category: 'breakfast',
            name: 'Oatmeal with Berries',
            calories: 350,
            protein: 12,
            carbs: 65,
            fats: 8,
            notes: 'With almond milk'
        },
        {
            id: 2,
            category: 'lunch',
            name: 'Grilled Chicken Salad',
            calories: 450,
            protein: 45,
            carbs: 30,
            fats: 15,
            notes: 'Light dressing'
        },
        {
            id: 3,
            category: 'snacks',
            name: 'Protein Shake',
            calories: 200,
            protein: 30,
            carbs: 10,
            fats: 5,
            notes: 'Post-workout'
        }
    ];

    nutritionData[todayStr] = {
        meals: sampleMeals,
        totals: { calories: 0, protein: 0, carbs: 0, fats: 0 }
    };

    calculateDayTotals(todayStr);
    saveToLocalStorage();
}

// Calculate totals for a specific day
function calculateDayTotals(dateStr) {
    if (!nutritionData[dateStr]) return;

    const totals = {
        calories: 0,
        protein: 0,
        carbs: 0,
        fats: 0
    };

    nutritionData[dateStr].meals.forEach(meal => {
        totals.calories += meal.calories || 0;
        totals.protein += meal.protein || 0;
        totals.carbs += meal.carbs || 0;
        totals.fats += meal.fats || 0;
    });

    nutritionData[dateStr].totals = totals;
}

// Update display for current date
function updateDisplay() {
    const dateStr = currentDate.toISOString().split('T')[0];
    updateDateDisplay();
    updateTotalsDisplay(dateStr);
    updateMealsDisplay(dateStr);
}

// Update date display
function updateDateDisplay() {
    const today = new Date();
    const isToday = currentDate.toDateString() === today.toDateString();

    if (isToday) {
        document.getElementById('currentDate').textContent = 'Today';
    } else {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById('currentDate').textContent = currentDate.toLocaleDateString('en-US', options);
    }
}

// Update totals and progress bars
function updateTotalsDisplay(dateStr) {
    const dayData = nutritionData[dateStr] || { meals: [], totals: { calories: 0, protein: 0, carbs: 0, fats: 0 } };
    const totals = dayData.totals;

    // Update calorie display
    document.getElementById('caloriesConsumed').textContent = totals.calories;

    const remaining = dailyGoals.calories - totals.calories;
    const remainingEl = document.getElementById('caloriesRemaining');

    if (remaining >= 0) {
        remainingEl.textContent = `${remaining} remaining`;
        remainingEl.className = 'calorie-remaining under';
    } else {
        remainingEl.textContent = `${Math.abs(remaining)} over`;
        remainingEl.className = 'calorie-remaining over';
    }

    // Update progress bar
    const percentage = Math.min((totals.calories / dailyGoals.calories) * 100, 100);
    const progressFill = document.getElementById('progressFill');
    progressFill.style.width = percentage + '%';

    if (totals.calories > dailyGoals.calories) {
        progressFill.classList.add('over');
    } else {
        progressFill.classList.remove('over');
    }

    // Update macros
    document.getElementById('proteinValue').textContent = totals.protein;
    document.getElementById('carbsValue').textContent = totals.carbs;
    document.getElementById('fatsValue').textContent = totals.fats;
}

// Update meals display by category
function updateMealsDisplay(dateStr) {
    const dayData = nutritionData[dateStr] || { meals: [], totals: { calories: 0, protein: 0, carbs: 0, fats: 0 } };
    const categories = ['breakfast', 'lunch', 'dinner', 'snacks'];

    categories.forEach(category => {
        const categoryMeals = dayData.meals.filter(meal => meal.category === category);
        const listEl = document.getElementById(category + 'List');
        const totalEl = document.getElementById(category + 'Total');

        if (categoryMeals.length === 0) {
            listEl.innerHTML = '<div class="empty-meal">No meals added</div>';
            totalEl.textContent = '0 cal';
        } else {
            const categoryTotal = categoryMeals.reduce((sum, meal) => sum + (meal.calories || 0), 0);
            totalEl.textContent = categoryTotal + ' cal';

            listEl.innerHTML = categoryMeals.map(meal => `
                <div class="meal-item">
                    <div class="meal-info">
                        <div class="meal-name">${meal.name}</div>
                        <div class="meal-details">
                            <span>P: ${meal.protein || 0}g</span>
                            <span>C: ${meal.carbs || 0}g</span>
                            <span>F: ${meal.fats || 0}g</span>
                        </div>
                    </div>
                    <div class="meal-calories">${meal.calories || 0} cal</div>
                    <button class="meal-delete" onclick="deleteMeal('${dateStr}', ${meal.id || meal.tempId})">×</button>
                </div>
            `).join('');
        }
    });
}

// Date navigation
function previousDay() {
    currentDate.setDate(currentDate.getDate() - 1);
    updateDisplay();
}

function nextDay() {
    currentDate.setDate(currentDate.getDate() + 1);
    updateDisplay();
}

function goToToday() {
    currentDate = new Date();
    updateDisplay();
}

// Modal functions
let selectedCategory = 'breakfast';

function showAddMealModal(category = 'breakfast') {
    selectedCategory = category;
    document.getElementById('mealCategory').value = category;
    document.getElementById('addMealModal').classList.add('show');
    document.getElementById('addMealForm').reset();
    document.getElementById('mealCategory').value = category;
}

function closeAddMealModal() {
    document.getElementById('addMealModal').classList.remove('show');
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('addMealModal');
    if (e.target === modal) {
        closeAddMealModal();
    }
});

// Submit meal
async function submitMeal(event) {
    event.preventDefault();

    const meal = {
        tempId: Date.now(), // Temporary ID for local storage
        category: document.getElementById('mealCategory').value,
        name: document.getElementById('mealName').value,
        calories: parseInt(document.getElementById('mealCalories').value) || 0,
        protein: parseInt(document.getElementById('mealProtein').value) || 0,
        carbs: parseInt(document.getElementById('mealCarbs').value) || 0,
        fats: parseInt(document.getElementById('mealFats').value) || 0,
        notes: document.getElementById('mealNotes').value,
        date: currentDate.toISOString().split('T')[0]
    };

    try {
        // Try to save to API
        const response = await apiCall('/nutrition', {
            method: 'POST',
            body: JSON.stringify(meal)
        });

        if (response && response.id) {
            meal.id = response.id;
        }
    } catch (error) {
        console.error('Failed to save to API:', error);
        // Continue with local storage
    }

    // Add to local data
    const dateStr = meal.date;
    if (!nutritionData[dateStr]) {
        nutritionData[dateStr] = { meals: [], totals: { calories: 0, protein: 0, carbs: 0, fats: 0 } };
    }

    nutritionData[dateStr].meals.push(meal);
    calculateDayTotals(dateStr);
    saveToLocalStorage();

    // Update display
    updateDisplay();
    closeAddMealModal();
    showToast('Meal added successfully!', 'success');
}

// Delete meal
async function deleteMeal(dateStr, mealId) {
    if (!confirm('Delete this meal?')) return;

    try {
        // Try to delete from API
        await apiCall(`/nutrition/${mealId}`, { method: 'DELETE' });
    } catch (error) {
        console.error('Failed to delete from API:', error);
    }

    // Remove from local data
    const dayData = nutritionData[dateStr];
    if (dayData) {
        dayData.meals = dayData.meals.filter(meal =>
            (meal.id !== mealId && meal.tempId !== mealId)
        );
        calculateDayTotals(dateStr);
        saveToLocalStorage();
    }

    updateDisplay();
    showToast('Meal deleted', 'success');
}

// Save to localStorage
function saveToLocalStorage() {
    localStorage.setItem('nutritionData', JSON.stringify(nutritionData));
}

// Initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNutritionTracker);
} else {
    initNutritionTracker();
}
