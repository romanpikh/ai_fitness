// Workout History State
let workoutHistory = [];

// Initialize
async function initWorkoutHistory() {
    await loadWorkoutHistory();
    updateOverviewStats();
    renderWorkouts();
}

// Load workout history from API or localStorage
async function loadWorkoutHistory() {
    try {
        // Try to load from API
        const response = await apiCall('/workouts');
        workoutHistory = response || [];
    } catch (error) {
        console.error('Failed to load from API:', error);
        // Load from localStorage as fallback
        const saved = localStorage.getItem('workoutHistory');
        if (saved) {
            workoutHistory = JSON.parse(saved);
        } else {
            // Generate mock data for demonstration
            generateMockWorkoutHistory();
        }
    }

    // Sort by date (newest first)
    workoutHistory.sort((a, b) => new Date(b.date || b.created_at) - new Date(a.date || a.created_at));
}

// Generate mock workout history
function generateMockWorkoutHistory() {
    const mockWorkouts = [
        {
            id: 1,
            name: 'Push Day (Chest, Shoulders, Triceps)',
            date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            time: '10:30',
            duration: 3600,
            totalExercises: 6,
            totalSets: 18,
            totalReps: 180,
            totalVolume: 4500,
            exercises: [
                {
                    name: 'Bench Press',
                    sets: [
                        { reps: 10, weight: 60 },
                        { reps: 8, weight: 70 },
                        { reps: 6, weight: 80 }
                    ]
                },
                {
                    name: 'Incline Dumbbell Press',
                    sets: [
                        { reps: 10, weight: 25 },
                        { reps: 10, weight: 25 },
                        { reps: 8, weight: 27.5 }
                    ]
                }
            ]
        },
        {
            id: 2,
            name: 'Leg Day',
            date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            time: '09:00',
            duration: 4200,
            totalExercises: 5,
            totalSets: 16,
            totalReps: 160,
            totalVolume: 5200,
            exercises: [
                {
                    name: 'Squat',
                    sets: [
                        { reps: 10, weight: 80 },
                        { reps: 8, weight: 90 },
                        { reps: 6, weight: 100 },
                        { reps: 5, weight: 110 }
                    ]
                }
            ]
        },
        {
            id: 3,
            name: 'Pull Day (Back, Biceps)',
            date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            time: '11:00',
            duration: 3300,
            totalExercises: 6,
            totalSets: 17,
            totalReps: 170,
            totalVolume: 4200,
            exercises: [
                {
                    name: 'Deadlift',
                    sets: [
                        { reps: 8, weight: 100 },
                        { reps: 6, weight: 120 },
                        { reps: 5, weight: 130 }
                    ]
                }
            ]
        }
    ];

    workoutHistory = mockWorkouts;
    localStorage.setItem('workoutHistory', JSON.stringify(workoutHistory));
}

// Update overview stats
function updateOverviewStats() {
    const totalWorkouts = workoutHistory.length;
    let totalExercises = 0;
    let totalVolume = 0;
    let totalTime = 0;

    workoutHistory.forEach(workout => {
        totalExercises += workout.totalExercises || 0;
        totalVolume += workout.totalVolume || 0;
        totalTime += workout.duration || 0;
    });

    document.getElementById('totalWorkouts').textContent = totalWorkouts;
    document.getElementById('totalExercises').textContent = totalExercises;
    document.getElementById('totalVolume').textContent = Math.round(totalVolume);
    document.getElementById('totalTime').textContent = Math.round(totalTime / 3600);
}

// Render workouts
function renderWorkouts() {
    const container = document.getElementById('workoutListContent');

    if (workoutHistory.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🏋️</div>
                <div class="empty-text">No workouts logged yet</div>
                <p>Start tracking your fitness journey today!</p>
                <button class="start-workout-btn" onclick="window.location.href='workout-logger.html'">
                    Log Your First Workout
                </button>
            </div>
        `;
        return;
    }

    container.innerHTML = workoutHistory.map((workout, index) => {
        const date = new Date(workout.date || workout.created_at);
        const dateStr = date.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
        const durationMin = Math.round((workout.duration || 0) / 60);

        const exerciseNames = workout.exercises
            ? workout.exercises.map(ex => ex.name).slice(0, 6)
            : [];

        return `
            <div class="workout-card" onclick="showWorkoutDetail(${index})">
                <div class="workout-card-header">
                    <div>
                        <div class="workout-title">${workout.name}</div>
                        <div class="workout-date">${dateStr} • ${workout.time || ''}</div>
                    </div>
                    <div class="workout-duration">${durationMin} min</div>
                </div>

                <div class="workout-stats">
                    <div class="workout-stat">
                        <div class="workout-stat-value">${workout.totalExercises || 0}</div>
                        <div class="workout-stat-label">Exercises</div>
                    </div>
                    <div class="workout-stat">
                        <div class="workout-stat-value">${workout.totalSets || 0}</div>
                        <div class="workout-stat-label">Sets</div>
                    </div>
                    <div class="workout-stat">
                        <div class="workout-stat-value">${workout.totalReps || 0}</div>
                        <div class="workout-stat-label">Reps</div>
                    </div>
                    <div class="workout-stat">
                        <div class="workout-stat-value">${Math.round(workout.totalVolume || 0)}</div>
                        <div class="workout-stat-label">Volume (kg)</div>
                    </div>
                </div>

                ${exerciseNames.length > 0 ? `
                    <div class="workout-exercises">
                        ${exerciseNames.map(name => `<div class="exercise-badge">${name}</div>`).join('')}
                        ${workout.exercises && workout.exercises.length > 6 ? `<div class="exercise-badge">+${workout.exercises.length - 6} more</div>` : ''}
                    </div>
                ` : ''}

                <div class="workout-actions" onclick="event.stopPropagation()">
                    <button class="workout-action-btn btn-view" onclick="showWorkoutDetail(${index})">View Details</button>
                    <button class="workout-action-btn btn-repeat" onclick="repeatWorkout(${index})">Repeat Workout</button>
                    <button class="workout-action-btn btn-delete" onclick="deleteWorkout(${index})">Delete</button>
                </div>
            </div>
        `;
    }).join('');
}

// Show workout detail modal
function showWorkoutDetail(index) {
    const workout = workoutHistory[index];
    if (!workout) return;

    const modal = document.getElementById('detailModal');
    const headerContent = document.getElementById('detailHeaderContent');
    const bodyContent = document.getElementById('detailBodyContent');

    const date = new Date(workout.date || workout.created_at);
    const dateStr = date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const durationMin = Math.round((workout.duration || 0) / 60);

    headerContent.innerHTML = `
        <h2 style="margin: 0 0 10px 0; font-size: 28px;">${workout.name}</h2>
        <div style="opacity: 0.9;">${dateStr} • ${workout.time || ''} • ${durationMin} minutes</div>
    `;

    const exercisesHtml = workout.exercises && workout.exercises.length > 0
        ? workout.exercises.map(exercise => `
            <div class="exercise-detail">
                <div class="exercise-detail-name">${exercise.name}</div>
                <table class="sets-table-detail">
                    <thead>
                        <tr>
                            <th>Set</th>
                            <th>Reps</th>
                            <th>Weight (kg)</th>
                            <th>Volume (kg)</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${exercise.sets.map((set, setIndex) => `
                            <tr>
                                <td>${setIndex + 1}</td>
                                <td>${set.reps}</td>
                                <td>${set.weight}</td>
                                <td>${set.reps * set.weight}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                ${exercise.notes ? `<p style="margin-top: 10px; font-size: 14px; color: #666; font-style: italic;">${exercise.notes}</p>` : ''}
            </div>
        `).join('')
        : '<p style="text-align: center; color: #999;">No exercise details available</p>';

    bodyContent.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; margin-bottom: 30px;">
            <div style="text-align: center; padding: 15px; background: #f9f9f9; border-radius: 10px;">
                <div style="font-size: 24px; font-weight: 700; color: #667eea;">${workout.totalExercises || 0}</div>
                <div style="font-size: 12px; color: #999; margin-top: 5px;">Exercises</div>
            </div>
            <div style="text-align: center; padding: 15px; background: #f9f9f9; border-radius: 10px;">
                <div style="font-size: 24px; font-weight: 700; color: #667eea;">${workout.totalSets || 0}</div>
                <div style="font-size: 12px; color: #999; margin-top: 5px;">Total Sets</div>
            </div>
            <div style="text-align: center; padding: 15px; background: #f9f9f9; border-radius: 10px;">
                <div style="font-size: 24px; font-weight: 700; color: #667eea;">${workout.totalReps || 0}</div>
                <div style="font-size: 12px; color: #999; margin-top: 5px;">Total Reps</div>
            </div>
            <div style="text-align: center; padding: 15px; background: #f9f9f9; border-radius: 10px;">
                <div style="font-size: 24px; font-weight: 700; color: #667eea;">${Math.round(workout.totalVolume || 0)}</div>
                <div style="font-size: 12px; color: #999; margin-top: 5px;">Volume (kg)</div>
            </div>
        </div>

        <h3 style="font-size: 20px; margin-bottom: 15px; color: #333;">Exercises</h3>
        ${exercisesHtml}
    `;

    modal.classList.add('show');
}

// Close detail modal
function closeDetailModal() {
    document.getElementById('detailModal').classList.remove('show');
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('detailModal');
    if (e.target === modal) {
        closeDetailModal();
    }
});

// Repeat workout
function repeatWorkout(index) {
    const workout = workoutHistory[index];
    if (!workout) return;

    // Save workout template to localStorage for the logger to pick up
    localStorage.setItem('repeatWorkout', JSON.stringify(workout));

    showToast('Opening workout logger...', 'success');
    setTimeout(() => {
        window.location.href = 'workout-logger.html';
    }, 500);
}

// Delete workout
async function deleteWorkout(index) {
    if (!confirm('Delete this workout? This action cannot be undone.')) return;

    const workout = workoutHistory[index];

    try {
        // Try to delete from API
        if (workout.id) {
            await apiCall(`/workouts/${workout.id}`, { method: 'DELETE' });
        }
    } catch (error) {
        console.error('Failed to delete from API:', error);
    }

    // Remove from local data
    workoutHistory.splice(index, 1);
    localStorage.setItem('workoutHistory', JSON.stringify(workoutHistory));

    // Update display
    updateOverviewStats();
    renderWorkouts();
    showToast('Workout deleted', 'success');
}

// Initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWorkoutHistory);
} else {
    initWorkoutHistory();
}
