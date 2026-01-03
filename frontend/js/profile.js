// Profile State
let profileData = {
    personal: {
        fullName: '',
        email: '',
        age: null,
        gender: '',
        height: null,
        weight: null,
        activityLevel: 'medium'
    },
    goals: {
        primaryGoal: 'improve_fitness',
        targetWeight: null,
        targetBodyFat: null,
        weeklyWorkoutGoal: 4,
        dailyStepGoal: 10000,
        calorieGoal: 2000,
        proteinGoal: 150,
        carbsGoal: 200,
        fatsGoal: 65
    },
    preferences: {
        weightUnit: 'kg',
        distanceUnit: 'km',
        workoutReminders: true,
        mealReminders: true,
        progressUpdates: true
    }
};

// Calculation Functions
function calculateBMR(weight, height, age, gender) {
    if (!weight || !height || !age || !gender) return 0;

    // Mifflin-St Jeor Equation
    if (gender === 'male') {
        return (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else if (gender === 'female') {
        return (10 * weight) + (6.25 * height) - (5 * age) - 161;
    } else {
        // Average for other
        return (10 * weight) + (6.25 * height) - (5 * age) - 78;
    }
}

function calculateTDEE(bmr, activityLevel) {
    if (!bmr) return 0;

    const multipliers = {
        'low': 1.2,      // Sedentary
        'medium': 1.55,  // Moderately active
        'high': 1.725    // Very active
    };

    return bmr * (multipliers[activityLevel] || 1.55);
}

function calculateTargetCalories(tdee, goal) {
    if (!tdee) return 0;

    const adjustments = {
        'lose_weight': -500,      // 500 cal deficit
        'gain_muscle': 300,       // 300 cal surplus
        'maintain': 0,
        'improve_fitness': -200,  // Slight deficit
        'increase_strength': 200, // Slight surplus
        'improve_endurance': -100 // Small deficit
    };

    return Math.round(tdee + (adjustments[goal] || 0));
}

function calculateMacros(calories, goal) {
    if (!calories) return { protein: 0, carbs: 0, fats: 0 };

    let proteinRatio, carbsRatio, fatsRatio;

    switch(goal) {
        case 'lose_weight':
            proteinRatio = 0.35; // 35% protein
            carbsRatio = 0.35;   // 35% carbs
            fatsRatio = 0.30;    // 30% fats
            break;
        case 'gain_muscle':
            proteinRatio = 0.30; // 30% protein
            carbsRatio = 0.45;   // 45% carbs
            fatsRatio = 0.25;    // 25% fats
            break;
        case 'increase_strength':
            proteinRatio = 0.30;
            carbsRatio = 0.40;
            fatsRatio = 0.30;
            break;
        default:
            proteinRatio = 0.30; // 30% protein
            carbsRatio = 0.40;   // 40% carbs
            fatsRatio = 0.30;    // 30% fats
    }

    return {
        protein: Math.round((calories * proteinRatio) / 4),  // 4 cal per gram
        carbs: Math.round((calories * carbsRatio) / 4),      // 4 cal per gram
        fats: Math.round((calories * fatsRatio) / 9),        // 9 cal per gram
        proteinPercent: Math.round(proteinRatio * 100),
        carbsPercent: Math.round(carbsRatio * 100),
        fatsPercent: Math.round(fatsRatio * 100)
    };
}

// Initialize
async function initProfile() {
    await loadProfile();
    loadOverviewStats();
    populateForm();
}

// Load profile data
async function loadProfile() {
    try {
        // Try to load from API
        const response = await apiCall('/profile');
        if (response) {
            // Transform flat API response to nested structure
            profileData = {
                personal: {
                    fullName: response.name || '',
                    email: response.email || '',
                    age: response.age || null,
                    gender: response.sex || '',
                    height: response.height || null,
                    weight: response.weight || null,
                    activityLevel: response.activity_level || 'medium'
                },
                goals: {
                    primaryGoal: response.goal || 'improve_fitness',
                    targetWeight: response.target_weight || null,
                    targetBodyFat: response.target_body_fat || null,
                    weeklyWorkoutGoal: response.weekly_workout_goal || 4,
                    dailyStepGoal: response.daily_step_goal || 10000,
                    calorieGoal: response.calorie_goal || null,
                    proteinGoal: response.protein_goal || null,
                    carbsGoal: response.carbs_goal || null,
                    fatsGoal: response.fats_goal || null
                },
                preferences: {
                    weightUnit: response.weight_unit || 'kg',
                    distanceUnit: response.distance_unit || 'km',
                    workoutReminders: response.workout_reminders !== false,
                    mealReminders: response.meal_reminders !== false,
                    progressUpdates: response.progress_updates !== false
                }
            };
        }
    } catch (error) {
        console.error('Failed to load from API:', error);
        // Load from localStorage as fallback
        const saved = localStorage.getItem('profileData');
        if (saved) {
            profileData = JSON.parse(saved);
        }
    }
}

// Populate form fields
function populateForm() {
    // Sidebar info
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    document.getElementById('profileEmail').textContent = user.email || 'user@example.com';
    document.getElementById('profileName').textContent = profileData.personal.fullName || user.email?.split('@')[0] || 'User';

    // Personal Info
    document.getElementById('fullName').value = profileData.personal.fullName || '';
    document.getElementById('email').value = user.email || '';
    document.getElementById('age').value = profileData.personal.age || '';
    document.getElementById('gender').value = profileData.personal.gender || '';
    document.getElementById('height').value = profileData.personal.height || '';
    document.getElementById('weight').value = profileData.personal.weight || '';
    document.getElementById('activityLevel').value = profileData.personal.activityLevel || 'medium';

    // Goals
    document.getElementById('primaryGoal').value = profileData.goals.primaryGoal || 'improve_fitness';
    document.getElementById('targetWeight').value = profileData.goals.targetWeight || '';
    document.getElementById('targetBodyFat').value = profileData.goals.targetBodyFat || '';
    document.getElementById('weeklyWorkoutGoal').value = profileData.goals.weeklyWorkoutGoal || 4;
    document.getElementById('dailyStepGoal').value = profileData.goals.dailyStepGoal || 10000;
    document.getElementById('calorieGoal').value = profileData.goals.calorieGoal || 2000;
    document.getElementById('proteinGoal').value = profileData.goals.proteinGoal || 150;
    document.getElementById('carbsGoal').value = profileData.goals.carbsGoal || 200;
    document.getElementById('fatsGoal').value = profileData.goals.fatsGoal || 65;

    // Preferences
    document.getElementById('weightUnit').value = profileData.preferences.weightUnit || 'kg';
    document.getElementById('distanceUnit').value = profileData.preferences.distanceUnit || 'km';
    document.getElementById('workoutReminders').checked = profileData.preferences.workoutReminders !== false;
    document.getElementById('mealReminders').checked = profileData.preferences.mealReminders !== false;
    document.getElementById('progressUpdates').checked = profileData.preferences.progressUpdates !== false;

    // Update overview
    updateOverviewDisplay();
}

// Load overview stats
async function loadOverviewStats() {
    try {
        // Load workouts for current month
        const workoutHistory = JSON.parse(localStorage.getItem('workoutHistory') || '[]');
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();

        let monthWorkouts = 0;
        let monthCalories = 0;

        workoutHistory.forEach(workout => {
            const date = new Date(workout.date || workout.created_at);
            if (date.getMonth() === currentMonth && date.getFullYear() === currentYear) {
                monthWorkouts++;
                monthCalories += workout.totalVolume || 0; // Approximation
            }
        });

        document.getElementById('monthWorkouts').textContent = monthWorkouts;
        document.getElementById('monthCalories').textContent = Math.round(monthCalories / 10); // Rough conversion

        // Calculate streak
        const streak = calculateStreak(workoutHistory);
        document.getElementById('monthStreak').textContent = streak;

    } catch (error) {
        console.error('Failed to load stats:', error);
    }
}

// Calculate workout streak
function calculateStreak(workouts) {
    if (workouts.length === 0) return 0;

    const today = new Date();
    let streak = 0;

    for (let i = 0; i < 365; i++) {
        const checkDate = new Date(today);
        checkDate.setDate(today.getDate() - i);
        const dateStr = checkDate.toISOString().split('T')[0];

        const hasWorkout = workouts.some(w => {
            const wDate = new Date(w.date || w.created_at).toISOString().split('T')[0];
            return wDate === dateStr;
        });

        if (hasWorkout) {
            streak++;
        } else {
            if (i === 0) continue; // Skip today if no workout yet
            break;
        }
    }

    return streak;
}

// Update overview display
function updateOverviewDisplay() {
    // Current stats
    const height = parseFloat(profileData.personal.height) || 0;
    const weight = parseFloat(profileData.personal.weight) || 0;
    const age = parseInt(profileData.personal.age) || 0;
    const gender = profileData.personal.gender;
    const activityLevel = profileData.personal.activityLevel || 'medium';
    const goal = profileData.goals.primaryGoal || 'improve_fitness';

    document.getElementById('currentWeight').textContent = weight ? weight.toFixed(1) : '--';
    document.getElementById('currentHeight').textContent = height ? height.toFixed(0) : '--';

    // Calculate BMI
    if (height && weight) {
        const heightM = height / 100;
        const bmi = weight / (heightM * heightM);
        document.getElementById('bmiValue').textContent = bmi.toFixed(1);
    } else {
        document.getElementById('bmiValue').textContent = '--';
    }

    // Calculate BMR
    const bmr = calculateBMR(weight, height, age, gender);
    document.getElementById('bmrValue').textContent = bmr ? Math.round(bmr) : '--';

    // Calculate TDEE
    const tdee = calculateTDEE(bmr, activityLevel);
    document.getElementById('tdeeValue').textContent = tdee ? Math.round(tdee) : '--';

    // Calculate Target Calories
    const targetCalories = calculateTargetCalories(tdee, goal);
    document.getElementById('recommendedCalories').textContent = targetCalories ? Math.round(targetCalories) : '--';

    // Calculate Macros
    const macros = calculateMacros(targetCalories, goal);
    document.getElementById('recommendedProtein').textContent = macros.protein ? macros.protein + 'g' : '--g';
    document.getElementById('recommendedCarbs').textContent = macros.carbs ? macros.carbs + 'g' : '--g';
    document.getElementById('recommendedFats').textContent = macros.fats ? macros.fats + 'g' : '--g';
    document.getElementById('proteinPercentage').textContent = macros.proteinPercent ? macros.proteinPercent + '% of calories' : '--';
    document.getElementById('carbsPercentage').textContent = macros.carbsPercent ? macros.carbsPercent + '% of calories' : '--';
    document.getElementById('fatsPercentage').textContent = macros.fatsPercent ? macros.fatsPercent + '% of calories' : '--';

    // Update Weight Progress
    const targetWeight = parseFloat(profileData.goals.targetWeight);
    if (weight && targetWeight) {
        const startWeight = parseFloat(localStorage.getItem('startWeight')) || weight;
        const totalChange = targetWeight - startWeight;
        const currentChange = weight - startWeight;
        const progress = Math.min(Math.abs(currentChange / totalChange) * 100, 100);

        document.getElementById('weightProgressBar').style.width = progress + '%';
        document.getElementById('weightProgressText').textContent =
            `${weight.toFixed(1)} kg → ${targetWeight.toFixed(1)} kg (${Math.abs(targetWeight - weight).toFixed(1)} kg to go)`;
    } else {
        document.getElementById('weightProgressBar').style.width = '0%';
        document.getElementById('weightProgressText').textContent = 'Set your target weight';
    }

    // Update Workout Progress
    const weeklyGoal = parseInt(profileData.goals.weeklyWorkoutGoal) || 4;
    const currentWeekWorkouts = getCurrentWeekWorkouts();
    const workoutProgress = Math.min((currentWeekWorkouts / weeklyGoal) * 100, 100);

    document.getElementById('workoutProgressBar').style.width = workoutProgress + '%';
    document.getElementById('workoutProgressText').textContent = `${currentWeekWorkouts} / ${weeklyGoal} workouts`;
}

// Get workouts for current week
function getCurrentWeekWorkouts() {
    const workoutHistory = JSON.parse(localStorage.getItem('workoutHistory') || '[]');
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay()); // Sunday
    startOfWeek.setHours(0, 0, 0, 0);

    return workoutHistory.filter(workout => {
        const workoutDate = new Date(workout.date || workout.created_at);
        return workoutDate >= startOfWeek;
    }).length;
}

// Section navigation
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Remove active from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    // Show selected section
    const sectionMap = {
        'overview': 'overviewSection',
        'personal': 'personalSection',
        'goals': 'goalsSection',
        'preferences': 'preferencesSection'
    };

    const sectionId = sectionMap[sectionName];
    if (sectionId) {
        document.getElementById(sectionId).classList.add('active');
    }

    // Add active to clicked nav item
    event.target.closest('.nav-item').classList.add('active');
}

// Save personal info
async function savePersonalInfo() {
    const currentWeight = parseFloat(document.getElementById('weight').value);
    const previousWeight = profileData.personal.weight;

    // Save start weight for progress tracking (only first time)
    if (!localStorage.getItem('startWeight') && currentWeight) {
        localStorage.setItem('startWeight', currentWeight);
    }

    profileData.personal = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        age: parseInt(document.getElementById('age').value) || null,
        gender: document.getElementById('gender').value,
        height: parseFloat(document.getElementById('height').value) || null,
        weight: currentWeight || null,
        activityLevel: document.getElementById('activityLevel').value
    };

    await saveProfile();
    updateOverviewDisplay();
    document.getElementById('profileName').textContent = profileData.personal.fullName || 'User';
    showToast('Personal information saved!', 'success');
}

// Save goals
async function saveGoals() {
    profileData.goals = {
        primaryGoal: document.getElementById('primaryGoal').value,
        targetWeight: parseFloat(document.getElementById('targetWeight').value) || null,
        targetBodyFat: parseFloat(document.getElementById('targetBodyFat').value) || null,
        weeklyWorkoutGoal: parseInt(document.getElementById('weeklyWorkoutGoal').value) || 4,
        dailyStepGoal: parseInt(document.getElementById('dailyStepGoal').value) || 10000,
        calorieGoal: parseInt(document.getElementById('calorieGoal').value) || null,
        proteinGoal: parseInt(document.getElementById('proteinGoal').value) || null,
        carbsGoal: parseInt(document.getElementById('carbsGoal').value) || null,
        fatsGoal: parseInt(document.getElementById('fatsGoal').value) || null
    };

    // Also save nutrition goals to localStorage for nutrition tracker (if set)
    if (profileData.goals.calorieGoal) {
        localStorage.setItem('nutritionGoals', JSON.stringify({
            calories: profileData.goals.calorieGoal,
            protein: profileData.goals.proteinGoal,
            carbs: profileData.goals.carbsGoal,
            fats: profileData.goals.fatsGoal
        }));
    }

    await saveProfile();
    updateOverviewDisplay();
    showToast('Goals saved!', 'success');
}

// Save preferences
async function savePreferences() {
    profileData.preferences = {
        weightUnit: document.getElementById('weightUnit').value,
        distanceUnit: document.getElementById('distanceUnit').value,
        workoutReminders: document.getElementById('workoutReminders').checked,
        mealReminders: document.getElementById('mealReminders').checked,
        progressUpdates: document.getElementById('progressUpdates').checked
    };

    await saveProfile();
    showToast('Preferences saved!', 'success');
}

// Save profile to API and localStorage
async function saveProfile() {
    try {
        // Transform nested structure to flat structure for API
        const flatData = {
            name: profileData.personal.fullName,
            age: profileData.personal.age,
            weight: profileData.personal.weight,
            height: profileData.personal.height,
            sex: profileData.personal.gender,
            activity_level: profileData.personal.activityLevel,
            goal: profileData.goals.primaryGoal,
            target_weight: profileData.goals.targetWeight,
            target_body_fat: profileData.goals.targetBodyFat,
            weekly_workout_goal: profileData.goals.weeklyWorkoutGoal,
            daily_step_goal: profileData.goals.dailyStepGoal,
            calorie_goal: profileData.goals.calorieGoal,
            protein_goal: profileData.goals.proteinGoal,
            carbs_goal: profileData.goals.carbsGoal,
            fats_goal: profileData.goals.fatsGoal,
            weight_unit: profileData.preferences.weightUnit,
            distance_unit: profileData.preferences.distanceUnit,
            workout_reminders: profileData.preferences.workoutReminders,
            meal_reminders: profileData.preferences.mealReminders,
            progress_updates: profileData.preferences.progressUpdates
        };

        // Try to save to API
        await apiCall('/profile', {
            method: 'POST',
            body: JSON.stringify(flatData)
        });
    } catch (error) {
        console.error('Failed to save to API:', error);
    }

    // Always save to localStorage as backup
    localStorage.setItem('profileData', JSON.stringify(profileData));
}

// Initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProfile);
} else {
    initProfile();
}
