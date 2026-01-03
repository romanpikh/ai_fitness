// Workout Logger State
let currentWorkout = {
    title: '',
    date: '',
    time: '',
    exercises: [],
    startTime: null,
    duration: 0
};

let timerInterval = null;
let timerRunning = false;
let timerSeconds = 0;

// Exercise database (simplified from exercises.js)
const availableExercises = [
    { id: 1, name: 'Bench Press', category: 'Chest' },
    { id: 2, name: 'Incline Dumbbell Press', category: 'Chest' },
    { id: 3, name: 'Cable Flyes', category: 'Chest' },
    { id: 4, name: 'Squat', category: 'Legs' },
    { id: 5, name: 'Leg Press', category: 'Legs' },
    { id: 6, name: 'Romanian Deadlift', category: 'Legs' },
    { id: 7, name: 'Leg Curl', category: 'Legs' },
    { id: 8, name: 'Leg Extension', category: 'Legs' },
    { id: 9, name: 'Deadlift', category: 'Back' },
    { id: 10, name: 'Pull-ups', category: 'Back' },
    { id: 11, name: 'Barbell Row', category: 'Back' },
    { id: 12, name: 'Lat Pulldown', category: 'Back' },
    { id: 13, name: 'Overhead Press', category: 'Shoulders' },
    { id: 14, name: 'Lateral Raises', category: 'Shoulders' },
    { id: 15, name: 'Face Pulls', category: 'Shoulders' },
    { id: 16, name: 'Barbell Curl', category: 'Biceps' },
    { id: 17, name: 'Hammer Curl', category: 'Biceps' },
    { id: 18, name: 'Tricep Pushdown', category: 'Triceps' },
    { id: 19, name: 'Overhead Tricep Extension', category: 'Triceps' },
    { id: 20, name: 'Plank', category: 'Core' },
    { id: 21, name: 'Crunches', category: 'Core' }
];

// Templates
const workoutTemplates = {
    push: [
        { exerciseId: 1, sets: 4 }, // Bench Press
        { exerciseId: 2, sets: 3 }, // Incline DB Press
        { exerciseId: 13, sets: 3 }, // Overhead Press
        { exerciseId: 14, sets: 3 }, // Lateral Raises
        { exerciseId: 18, sets: 3 }, // Tricep Pushdown
        { exerciseId: 19, sets: 3 }  // Overhead Tricep Extension
    ],
    pull: [
        { exerciseId: 9, sets: 4 },  // Deadlift
        { exerciseId: 10, sets: 3 }, // Pull-ups
        { exerciseId: 11, sets: 3 }, // Barbell Row
        { exerciseId: 12, sets: 3 }, // Lat Pulldown
        { exerciseId: 16, sets: 3 }, // Barbell Curl
        { exerciseId: 17, sets: 3 }  // Hammer Curl
    ],
    legs: [
        { exerciseId: 4, sets: 4 },  // Squat
        { exerciseId: 6, sets: 3 },  // Romanian Deadlift
        { exerciseId: 5, sets: 3 },  // Leg Press
        { exerciseId: 7, sets: 3 },  // Leg Curl
        { exerciseId: 8, sets: 3 }   // Leg Extension
    ],
    upper: [
        { exerciseId: 1, sets: 3 },  // Bench Press
        { exerciseId: 11, sets: 3 }, // Barbell Row
        { exerciseId: 13, sets: 3 }, // Overhead Press
        { exerciseId: 16, sets: 3 }, // Barbell Curl
        { exerciseId: 18, sets: 3 }  // Tricep Pushdown
    ],
    lower: [
        { exerciseId: 4, sets: 4 },  // Squat
        { exerciseId: 6, sets: 3 },  // Romanian Deadlift
        { exerciseId: 7, sets: 3 },  // Leg Curl
        { exerciseId: 8, sets: 3 }   // Leg Extension
    ]
};

// Initialize
function initWorkoutLogger() {
    setTodayDateTime();
    currentWorkout.startTime = new Date();
    startTimer(); // Auto-start timer
    renderExercises();
    updateStats();
}

// Set today's date and current time
function setTodayDateTime() {
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const timeStr = now.toTimeString().slice(0, 5);

    document.getElementById('workoutDate').value = dateStr;
    document.getElementById('workoutTime').value = timeStr;

    currentWorkout.date = dateStr;
    currentWorkout.time = timeStr;
}

// Timer functions
function startTimer() {
    if (timerRunning) return;

    timerRunning = true;
    document.getElementById('timerStart').style.display = 'none';
    document.getElementById('timerPause').style.display = 'block';

    timerInterval = setInterval(() => {
        timerSeconds++;
        updateTimerDisplay();
    }, 1000);
}

function pauseTimer() {
    timerRunning = false;
    document.getElementById('timerStart').style.display = 'block';
    document.getElementById('timerPause').style.display = 'none';

    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function resetTimer() {
    pauseTimer();
    timerSeconds = 0;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    document.getElementById('timerDisplay').textContent =
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// Exercise Selector
function showExerciseSelector() {
    const modal = document.getElementById('exerciseSelectorModal');
    const grid = document.getElementById('exerciseSelectorGrid');

    grid.innerHTML = availableExercises.map(ex => `
        <div class="selector-exercise" onclick="addExercise(${ex.id})">
            <div class="selector-exercise-name">${ex.name}</div>
            <div class="selector-exercise-category">${ex.category}</div>
        </div>
    `).join('');

    modal.classList.add('show');

    // Setup search
    document.getElementById('exerciseSearch').oninput = (e) => {
        const search = e.target.value.toLowerCase();
        const filtered = availableExercises.filter(ex =>
            ex.name.toLowerCase().includes(search) ||
            ex.category.toLowerCase().includes(search)
        );

        grid.innerHTML = filtered.map(ex => `
            <div class="selector-exercise" onclick="addExercise(${ex.id})">
                <div class="selector-exercise-name">${ex.name}</div>
                <div class="selector-exercise-category">${ex.category}</div>
            </div>
        `).join('');
    };
}

function closeExerciseSelector() {
    document.getElementById('exerciseSelectorModal').classList.remove('show');
    document.getElementById('exerciseSearch').value = '';
}

// Add exercise to workout
function addExercise(exerciseId) {
    const exercise = availableExercises.find(ex => ex.id === exerciseId);
    if (!exercise) return;

    const newExercise = {
        id: Date.now(),
        exerciseId: exerciseId,
        name: exercise.name,
        sets: [
            { reps: 10, weight: 0, completed: false },
            { reps: 10, weight: 0, completed: false },
            { reps: 10, weight: 0, completed: false }
        ],
        notes: ''
    };

    currentWorkout.exercises.push(newExercise);
    renderExercises();
    updateStats();
    closeExerciseSelector();
    showToast(`Added ${exercise.name}`, 'success');
}

// Remove exercise
function removeExercise(exerciseIndex) {
    if (!confirm('Remove this exercise?')) return;

    currentWorkout.exercises.splice(exerciseIndex, 1);
    renderExercises();
    updateStats();
    showToast('Exercise removed', 'success');
}

// Add set to exercise
function addSet(exerciseIndex) {
    const exercise = currentWorkout.exercises[exerciseIndex];
    const lastSet = exercise.sets[exercise.sets.length - 1];

    exercise.sets.push({
        reps: lastSet ? lastSet.reps : 10,
        weight: lastSet ? lastSet.weight : 0,
        completed: false
    });

    renderExercises();
    updateStats();
}

// Update set data
function updateSet(exerciseIndex, setIndex, field, value) {
    const set = currentWorkout.exercises[exerciseIndex].sets[setIndex];
    set[field] = field === 'completed' ? value : parseFloat(value) || 0;
    updateStats();
}

// Update exercise notes
function updateNotes(exerciseIndex, notes) {
    currentWorkout.exercises[exerciseIndex].notes = notes;
}

// Render exercises
function renderExercises() {
    const container = document.getElementById('exercisesList');

    if (currentWorkout.exercises.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 60px; color: #999;">
                <div style="font-size: 48px; margin-bottom: 15px;">💪</div>
                <p>No exercises added yet. Click "Add Exercise" to start!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = currentWorkout.exercises.map((exercise, exIndex) => `
        <div class="exercise-block">
            <div class="exercise-block-header">
                <div class="exercise-name">${exercise.name}</div>
                <button class="exercise-delete-btn" onclick="removeExercise(${exIndex})">×</button>
            </div>

            <table class="sets-table">
                <thead>
                    <tr>
                        <th style="width: 40px;">Set</th>
                        <th>Reps</th>
                        <th>Weight (kg)</th>
                        <th style="width: 50px;">✓</th>
                    </tr>
                </thead>
                <tbody>
                    ${exercise.sets.map((set, setIndex) => `
                        <tr class="set-row ${set.completed ? 'completed' : ''}">
                            <td style="text-align: center; font-weight: 600; color: #999;">${setIndex + 1}</td>
                            <td>
                                <input type="number"
                                       class="set-input"
                                       value="${set.reps}"
                                       onchange="updateSet(${exIndex}, ${setIndex}, 'reps', this.value)"
                                       min="0">
                            </td>
                            <td>
                                <input type="number"
                                       class="set-input"
                                       value="${set.weight}"
                                       onchange="updateSet(${exIndex}, ${setIndex}, 'weight', this.value)"
                                       min="0"
                                       step="2.5">
                            </td>
                            <td style="text-align: center;">
                                <input type="checkbox"
                                       class="set-checkbox"
                                       ${set.completed ? 'checked' : ''}
                                       onchange="updateSet(${exIndex}, ${setIndex}, 'completed', this.checked)">
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>

            <button class="add-set-btn" onclick="addSet(${exIndex})">+ Add Set</button>

            <div class="exercise-notes">
                <textarea class="notes-input"
                          placeholder="Notes for this exercise..."
                          onchange="updateNotes(${exIndex}, this.value)">${exercise.notes}</textarea>
            </div>
        </div>
    `).join('');
}

// Update stats
function updateStats() {
    const totalExercises = currentWorkout.exercises.length;
    let totalSets = 0;
    let totalReps = 0;
    let totalVolume = 0;

    currentWorkout.exercises.forEach(exercise => {
        totalSets += exercise.sets.length;
        exercise.sets.forEach(set => {
            if (set.completed) {
                totalReps += set.reps;
                totalVolume += set.reps * set.weight;
            }
        });
    });

    document.getElementById('totalExercises').textContent = totalExercises;
    document.getElementById('totalSets').textContent = totalSets;
    document.getElementById('totalReps').textContent = totalReps;
    document.getElementById('totalVolume').textContent = Math.round(totalVolume);
}

// Load template
function loadTemplate(templateName) {
    if (currentWorkout.exercises.length > 0) {
        if (!confirm('This will replace your current workout. Continue?')) {
            return;
        }
    }

    const template = workoutTemplates[templateName];
    if (!template) return;

    currentWorkout.exercises = [];

    template.forEach(item => {
        const exercise = availableExercises.find(ex => ex.id === item.exerciseId);
        if (!exercise) return;

        const sets = [];
        for (let i = 0; i < item.sets; i++) {
            sets.push({ reps: 10, weight: 0, completed: false });
        }

        currentWorkout.exercises.push({
            id: Date.now() + Math.random(),
            exerciseId: exercise.id,
            name: exercise.name,
            sets: sets,
            notes: ''
        });
    });

    // Set template name as workout title
    const templateNames = {
        push: 'Push Day (Chest, Shoulders, Triceps)',
        pull: 'Pull Day (Back, Biceps)',
        legs: 'Leg Day',
        upper: 'Upper Body',
        lower: 'Lower Body'
    };

    document.getElementById('workoutTitle').value = templateNames[templateName] || 'Workout';

    renderExercises();
    updateStats();
    showToast(`Loaded ${templateNames[templateName]} template`, 'success');
}

// Finish workout
async function finishWorkout() {
    const title = document.getElementById('workoutTitle').value.trim();

    if (!title) {
        showToast('Please enter a workout name', 'error');
        return;
    }

    if (currentWorkout.exercises.length === 0) {
        showToast('Please add at least one exercise', 'error');
        return;
    }

    // Stop timer
    pauseTimer();
    currentWorkout.duration = timerSeconds;

    // Prepare workout data
    const workoutData = {
        name: title,
        date: document.getElementById('workoutDate').value,
        time: document.getElementById('workoutTime').value,
        duration: timerSeconds,
        exercises: currentWorkout.exercises.map(ex => ({
            name: ex.name,
            sets: ex.sets.filter(set => set.completed).map(set => ({
                reps: set.reps,
                weight: set.weight
            })),
            notes: ex.notes
        })),
        totalExercises: currentWorkout.exercises.length,
        totalSets: currentWorkout.exercises.reduce((sum, ex) => sum + ex.sets.filter(s => s.completed).length, 0),
        totalReps: currentWorkout.exercises.reduce((sum, ex) =>
            sum + ex.sets.filter(s => s.completed).reduce((s, set) => s + set.reps, 0), 0
        ),
        totalVolume: currentWorkout.exercises.reduce((sum, ex) =>
            sum + ex.sets.filter(s => s.completed).reduce((s, set) => s + (set.reps * set.weight), 0), 0
        )
    };

    try {
        // Try to save to API
        await apiCall('/workouts', {
            method: 'POST',
            body: JSON.stringify(workoutData)
        });

        showToast('Workout saved successfully!', 'success');
    } catch (error) {
        console.error('Failed to save to API:', error);

        // Save to localStorage as fallback
        const savedWorkouts = JSON.parse(localStorage.getItem('workoutHistory') || '[]');
        savedWorkouts.unshift({
            ...workoutData,
            id: Date.now(),
            created_at: new Date().toISOString()
        });
        localStorage.setItem('workoutHistory', JSON.stringify(savedWorkouts));

        showToast('Workout saved locally!', 'success');
    }

    // Redirect after a short delay
    setTimeout(() => {
        window.location.href = 'app.html';
    }, 1500);
}

// Cancel workout
function cancelWorkout() {
    if (currentWorkout.exercises.length > 0) {
        if (!confirm('Are you sure you want to cancel this workout? All data will be lost.')) {
            return;
        }
    }

    window.location.href = 'app.html';
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('exerciseSelectorModal');
    if (e.target === modal) {
        closeExerciseSelector();
    }
});

// Initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWorkoutLogger);
} else {
    initWorkoutLogger();
}
