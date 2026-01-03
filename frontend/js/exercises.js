// Exercise Library

const exerciseDatabase = [
    // Chest
    {
        id: 1,
        name: "Bench Press",
        icon: "🏋️",
        category: "chest",
        muscles: "Chest, Triceps, Shoulders",
        difficulty: 3,
        description: "The king of chest exercises. Builds overall chest mass and strength.",
        instructions: [
            "Lie flat on a bench with feet planted firmly on the ground",
            "Grip the bar slightly wider than shoulder width",
            "Lower the bar to mid-chest in a controlled manner",
            "Press the bar back up to starting position",
            "Keep your shoulder blades retracted throughout"
        ],
        tips: "Focus on controlled movement and mind-muscle connection. Don't bounce the bar off your chest.",
        benefits: "Builds mass in chest, improves pressing strength, engages stabilizer muscles"
    },
    {
        id: 2,
        name: "Push-Ups",
        icon: "💪",
        category: "chest",
        muscles: "Chest, Triceps, Core",
        difficulty: 1,
        description: "Classic bodyweight exercise for chest and overall upper body strength.",
        instructions: [
            "Start in a plank position with hands slightly wider than shoulders",
            "Keep your body in a straight line from head to heels",
            "Lower your body until chest nearly touches the ground",
            "Push back up to starting position",
            "Engage your core throughout the movement"
        ],
        tips: "Don't let your hips sag. Keep your core tight and maintain proper form.",
        benefits: "No equipment needed, builds functional strength, improves core stability"
    },
    {
        id: 3,
        name: "Dumbbell Flyes",
        icon: "🦅",
        category: "chest",
        muscles: "Chest (Pectorals)",
        difficulty: 2,
        description: "Isolation exercise for chest that focuses on the stretch and contraction.",
        instructions: [
            "Lie on a flat bench holding dumbbells above your chest",
            "With a slight bend in elbows, lower weights out to sides",
            "Go until you feel a stretch in your chest",
            "Bring the weights back together above your chest",
            "Squeeze your chest at the top"
        ],
        tips: "Don't use too much weight. Focus on the stretch and squeeze.",
        benefits: "Isolates chest muscles, improves mind-muscle connection, increases flexibility"
    },

    // Back
    {
        id: 4,
        name: "Pull-Ups",
        icon: "🆙",
        category: "back",
        muscles: "Lats, Biceps, Upper Back",
        difficulty: 3,
        description: "Ultimate bodyweight back exercise. Builds width and strength.",
        instructions: [
            "Hang from a bar with palms facing away, hands shoulder-width",
            "Pull yourself up until chin is above the bar",
            "Keep your core tight and avoid swinging",
            "Lower yourself back down with control",
            "Fully extend arms at the bottom"
        ],
        tips: "If too hard, use resistance bands for assistance. Focus on pulling with your back, not just arms.",
        benefits: "Builds back width, improves grip strength, functional upper body strength"
    },
    {
        id: 5,
        name: "Barbell Rows",
        icon: "🚣",
        category: "back",
        muscles: "Mid Back, Lats, Biceps",
        difficulty: 2,
        description: "Compound movement for building back thickness and strength.",
        instructions: [
            "Bend at hips with slight knee bend, back straight",
            "Grip bar just outside shoulder width",
            "Pull bar to lower chest/upper abdomen",
            "Keep elbows close to body",
            "Lower bar with control"
        ],
        tips: "Don't use momentum. Pull with your back muscles, not your arms.",
        benefits: "Builds back thickness, improves posture, strengthens entire posterior chain"
    },
    {
        id: 6,
        name: "Deadlift",
        icon: "⬆️",
        category: "back",
        muscles: "Full Back, Glutes, Hamstrings",
        difficulty: 3,
        description: "The king of all exercises. Works entire posterior chain.",
        instructions: [
            "Stand with feet hip-width apart, bar over mid-foot",
            "Bend down and grip the bar just outside legs",
            "Keep back straight, chest up, hips back",
            "Drive through heels to lift the bar",
            "Stand fully upright, then lower with control"
        ],
        tips: "Master the form before adding heavy weight. Keep the bar close to your body.",
        benefits: "Builds total body strength, increases testosterone, functional movement pattern"
    },

    // Legs
    {
        id: 7,
        name: "Squats",
        icon: "🦵",
        category: "legs",
        muscles: "Quads, Glutes, Hamstrings",
        difficulty: 3,
        description: "The king of leg exercises. Builds overall leg mass and strength.",
        instructions: [
            "Stand with feet shoulder-width apart",
            "Keep chest up and core braced",
            "Lower yourself as if sitting in a chair",
            "Go until thighs are parallel or below",
            "Drive through heels to stand back up"
        ],
        tips: "Keep your knees tracking over your toes. Don't let them cave inward.",
        benefits: "Builds leg mass, increases testosterone, improves athletic performance"
    },
    {
        id: 8,
        name: "Lunges",
        icon: "🚶",
        category: "legs",
        muscles: "Quads, Glutes, Hamstrings",
        difficulty: 2,
        description: "Unilateral leg exercise that improves balance and coordination.",
        instructions: [
            "Stand with feet hip-width apart",
            "Step forward with one leg",
            "Lower hips until both knees are at 90 degrees",
            "Push back to starting position",
            "Alternate legs or complete all reps on one side"
        ],
        tips: "Keep your torso upright. Don't let your front knee go past your toes.",
        benefits: "Improves balance, corrects muscle imbalances, functional movement"
    },
    {
        id: 9,
        name: "Leg Press",
        icon: "🔺",
        category: "legs",
        muscles: "Quads, Glutes",
        difficulty: 1,
        description: "Machine exercise for building leg strength with less stress on the back.",
        instructions: [
            "Sit in leg press with feet shoulder-width on platform",
            "Release safety handles",
            "Lower the platform until knees are at 90 degrees",
            "Press back up through heels",
            "Don't lock out knees at the top"
        ],
        tips: "Don't let your lower back round. Keep it pressed against the pad.",
        benefits: "Allows heavy loading safely, builds quad strength, good for beginners"
    },

    // Shoulders
    {
        id: 10,
        name: "Overhead Press",
        icon: "🏋️‍♀️",
        category: "shoulders",
        muscles: "Shoulders, Triceps",
        difficulty: 2,
        description: "Best compound movement for building shoulder size and strength.",
        instructions: [
            "Stand with feet shoulder-width apart",
            "Hold bar at shoulder level, hands just outside shoulders",
            "Press bar straight overhead",
            "Lock out arms at the top",
            "Lower bar back to shoulders with control"
        ],
        tips: "Keep your core tight. Don't arch your back excessively.",
        benefits: "Builds shoulder mass, improves overhead strength, functional movement"
    },
    {
        id: 11,
        name: "Lateral Raises",
        icon: "🙆",
        category: "shoulders",
        muscles: "Side Delts",
        difficulty: 1,
        description: "Isolation exercise for building shoulder width.",
        instructions: [
            "Stand holding dumbbells at your sides",
            "With slight bend in elbows, raise arms out to sides",
            "Lift until arms are parallel to ground",
            "Lower with control",
            "Keep a slight forward lean"
        ],
        tips: "Use lighter weight and focus on form. Lead with your elbows, not your hands.",
        benefits: "Builds shoulder width, isolates side delts, creates that V-taper look"
    },

    // Arms
    {
        id: 12,
        name: "Bicep Curls",
        icon: "💪",
        category: "arms",
        muscles: "Biceps",
        difficulty: 1,
        description: "Classic bicep builder. Simple and effective.",
        instructions: [
            "Stand with dumbbells at your sides",
            "Keep elbows close to body",
            "Curl weights up to shoulder level",
            "Squeeze biceps at the top",
            "Lower with control"
        ],
        tips: "Don't swing the weights. Use controlled movement and focus on the bicep contraction.",
        benefits: "Builds bicep size, improves arm definition, simple to perform"
    },
    {
        id: 13,
        name: "Tricep Dips",
        icon: "⬇️",
        category: "arms",
        muscles: "Triceps, Chest",
        difficulty: 2,
        description: "Bodyweight exercise for building tricep mass and strength.",
        instructions: [
            "Position hands shoulder-width on parallel bars or bench",
            "Lower body by bending elbows",
            "Go until upper arms are parallel to ground",
            "Press back up to starting position",
            "Keep core engaged"
        ],
        tips: "Lean slightly forward for more chest involvement. Stay upright for more tricep focus.",
        benefits: "Builds tricep mass, improves lockout strength, can add weight for progression"
    },

    // Core
    {
        id: 14,
        name: "Planks",
        icon: "🏃",
        category: "core",
        muscles: "Abs, Core, Lower Back",
        difficulty: 1,
        description: "Isometric core exercise that builds stability and endurance.",
        instructions: [
            "Get into push-up position on forearms",
            "Keep body in straight line from head to heels",
            "Engage your core and glutes",
            "Hold position for desired time",
            "Don't let hips sag or pike up"
        ],
        tips: "Breathe normally. Focus on keeping a neutral spine.",
        benefits: "Builds core stability, improves posture, low back pain prevention"
    },
    {
        id: 15,
        name: "Crunches",
        icon: "🔄",
        category: "core",
        muscles: "Upper Abs",
        difficulty: 1,
        description: "Classic ab exercise for building core strength.",
        instructions: [
            "Lie on back with knees bent, feet flat",
            "Place hands behind head lightly",
            "Lift shoulders off ground using abs",
            "Don't pull on your neck",
            "Lower back down with control"
        ],
        tips: "Focus on quality over quantity. Engage your abs, don't just go through the motions.",
        benefits: "Builds ab strength, improves core definition, easy to perform anywhere"
    },

    // Cardio
    {
        id: 16,
        name: "Running",
        icon: "🏃‍♂️",
        category: "cardio",
        muscles: "Legs, Cardiovascular System",
        difficulty: 2,
        description: "Classic cardio exercise for burning calories and improving endurance.",
        instructions: [
            "Start with proper warm-up and stretching",
            "Maintain good posture with relaxed shoulders",
            "Land on mid-foot, not heel",
            "Keep arms at 90 degrees, swinging naturally",
            "Start with comfortable pace and duration"
        ],
        tips: "Gradually increase distance and pace. Listen to your body to avoid injury.",
        benefits: "Burns calories, improves cardiovascular health, releases endorphins"
    },
    {
        id: 17,
        name: "Jump Rope",
        icon: "🪢",
        category: "cardio",
        muscles: "Full Body, Calves, Shoulders",
        difficulty: 2,
        description: "High-intensity cardio that burns serious calories.",
        instructions: [
            "Hold rope handles at hip height",
            "Jump with both feet together",
            "Rotate rope using wrists, not arms",
            "Land softly on balls of feet",
            "Keep jumps low and rhythm steady"
        ],
        tips: "Start with short intervals. It's harder than it looks!",
        benefits: "Burns tons of calories, improves coordination, portable and cheap"
    },
    {
        id: 18,
        name: "Burpees",
        icon: "🤸",
        category: "cardio",
        muscles: "Full Body",
        difficulty: 3,
        description: "Full-body cardio exercise that builds endurance and burns fat.",
        instructions: [
            "Start standing, then squat down",
            "Place hands on ground and jump feet back to plank",
            "Do a push-up (optional)",
            "Jump feet back to squat position",
            "Explode up into a jump"
        ],
        tips: "Pace yourself. Quality over speed, especially when starting out.",
        benefits: "Full body workout, burns massive calories, builds endurance and strength"
    }
];

let currentCategory = 'all';
let searchQuery = '';

function initExercises() {
    renderExercises();
    setupFilters();
    setupSearch();
}

function renderExercises() {
    const grid = document.getElementById('exercisesGrid');
    if (!grid) return;

    const filtered = filterExercises();

    if (filtered.length === 0) {
        grid.innerHTML = '<p class="empty-state">No exercises found. Try a different filter or search term.</p>';
        return;
    }

    grid.innerHTML = filtered.map(exercise => `
        <div class="exercise-card" onclick="showExerciseDetail(${exercise.id})">
            <span class="exercise-icon">${exercise.icon}</span>
            <div class="exercise-title">${exercise.name}</div>
            <span class="exercise-category">${exercise.category.toUpperCase()}</span>
            <div class="exercise-muscles">🎯 ${exercise.muscles}</div>
            <div class="exercise-difficulty">
                ${getDifficultyDots(exercise.difficulty)}
            </div>
            <div class="exercise-description">${exercise.description}</div>
            <div class="exercise-actions">
                <button class="exercise-btn btn-view" onclick="event.stopPropagation(); showExerciseDetail(${exercise.id})">
                    View Details
                </button>
                <button class="exercise-btn btn-add" onclick="event.stopPropagation(); addToWorkout(${exercise.id})">
                    + Add
                </button>
            </div>
        </div>
    `).join('');
}

function getDifficultyDots(difficulty) {
    let dots = '';
    for (let i = 1; i <= 3; i++) {
        dots += `<div class="difficulty-dot ${i <= difficulty ? 'filled' : ''}"></div>`;
    }
    return dots;
}

function filterExercises() {
    return exerciseDatabase.filter(exercise => {
        const matchesCategory = currentCategory === 'all' || exercise.category === currentCategory;
        const matchesSearch = searchQuery === '' ||
            exercise.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            exercise.muscles.toLowerCase().includes(searchQuery.toLowerCase()) ||
            exercise.description.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesCategory && matchesSearch;
    });
}

function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            // Update current category
            currentCategory = btn.dataset.category;
            // Re-render exercises
            renderExercises();
        });
    });
}

function setupSearch() {
    const searchBox = document.getElementById('searchBox');
    if (searchBox) {
        searchBox.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderExercises();
        });
    }
}

function showExerciseDetail(exerciseId) {
    const exercise = exerciseDatabase.find(ex => ex.id === exerciseId);
    if (!exercise) return;

    const modal = document.getElementById('exerciseModal');
    const content = document.getElementById('exerciseModalContent');

    content.innerHTML = `
        <div class="modal-header">
            <span style="font-size: 64px;">${exercise.icon}</span>
            <h2>${exercise.name}</h2>
            <span class="exercise-category">${exercise.category.toUpperCase()}</span>
            <div style="margin-top: 10px;">
                <strong>Target Muscles:</strong> ${exercise.muscles}
            </div>
            <div style="margin-top: 5px;">
                <strong>Difficulty:</strong> ${['Beginner', 'Intermediate', 'Advanced'][exercise.difficulty - 1]}
            </div>
        </div>

        <div class="modal-section">
            <h3>📖 Description</h3>
            <p>${exercise.description}</p>
        </div>

        <div class="modal-section">
            <h3>📝 How to Perform</h3>
            <ol>
                ${exercise.instructions.map(step => `<li>${step}</li>`).join('')}
            </ol>
        </div>

        <div class="modal-section">
            <h3>💡 Tips</h3>
            <div class="tips-box">
                <p>${exercise.tips}</p>
            </div>
        </div>

        <div class="modal-section">
            <h3>✨ Benefits</h3>
            <p>${exercise.benefits}</p>
        </div>

        <div style="margin-top: 30px; display: flex; gap: 10px;">
            <button class="btn btn-primary" style="flex: 1;" onclick="addToWorkout(${exercise.id})">
                Add to Workout
            </button>
            <button class="btn btn-secondary" style="flex: 1;" onclick="closeExerciseModal()">
                Close
            </button>
        </div>
    `;

    modal.classList.add('show');
}

function closeExerciseModal() {
    const modal = document.getElementById('exerciseModal');
    modal.classList.remove('show');
}

function addToWorkout(exerciseId) {
    const exercise = exerciseDatabase.find(ex => ex.id === exerciseId);
    if (!exercise) return;

    // Save to localStorage for use in workout creation
    const savedExercises = JSON.parse(localStorage.getItem('selectedExercises') || '[]');

    if (!savedExercises.find(ex => ex.id === exerciseId)) {
        savedExercises.push(exercise);
        localStorage.setItem('selectedExercises', JSON.stringify(savedExercises));
        showToast(`${exercise.name} added to workout!`, 'success');
    } else {
        showToast(`${exercise.name} is already in your workout`, 'error');
    }
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('exerciseModal');
    if (e.target === modal) {
        closeExerciseModal();
    }
});

// Initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initExercises);
} else {
    initExercises();
}
