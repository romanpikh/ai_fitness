// Workout Functions

async function loadWorkouts() {
    showLoading();
    try {
        const workouts = await apiCall('/workout');
        displayWorkouts(workouts);
    } catch (error) {
        showToast('Failed to load workouts', 'error');
    } finally {
        hideLoading();
    }
}

function displayWorkouts(workouts) {
    const workoutList = document.getElementById('workoutList');

    if (!workouts || workouts.length === 0) {
        workoutList.innerHTML = '<p class="empty-state">No workouts yet. Create your first workout!</p>';
        return;
    }

    workoutList.innerHTML = workouts.map(workout => `
        <div class="item-card">
            <h3>${workout.name || 'Workout'}</h3>
            <p>${workout.description || ''}</p>
            <div class="item-meta">
                ${workout.created_at ? new Date(workout.created_at).toLocaleDateString() : ''}
            </div>
        </div>
    `).join('');
}

function createWorkout() {
    window.location.href = 'workout-create.html';
}
