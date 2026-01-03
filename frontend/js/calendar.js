// Calendar State
let currentDate = new Date();
let workoutData = {}; // { 'YYYY-MM-DD': [workouts] }
let allWorkouts = [];
let currentStreak = 0;

// Month names
const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

// Initialize Calendar
async function initCalendar() {
    await loadWorkoutData();
    renderCalendar();
    updateMonthlyStats();
    updateStreak();
}

// Load all workout data
async function loadWorkoutData() {
    try {
        // Fetch workouts from API
        const response = await apiCall('/workouts');
        allWorkouts = response || [];

        // Organize by date
        workoutData = {};
        allWorkouts.forEach(workout => {
            const date = workout.date ? workout.date.split('T')[0] : new Date(workout.created_at).toISOString().split('T')[0];
            if (!workoutData[date]) {
                workoutData[date] = [];
            }
            workoutData[date].push(workout);
        });
    } catch (error) {
        console.error('Failed to load workout data:', error);
        // Generate mock data for demonstration
        generateMockWorkoutData();
    }
}

// Generate mock workout data for demonstration
function generateMockWorkoutData() {
    const today = new Date();
    const mockWorkouts = [];

    // Generate workouts for the past 30 days (with some gaps)
    for (let i = 0; i < 30; i++) {
        // Only add workout on ~70% of days to show realistic patterns
        if (Math.random() > 0.3) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];

            const workoutTypes = ['Chest & Triceps', 'Back & Biceps', 'Legs', 'Shoulders', 'Full Body', 'HIIT'];
            const workout = {
                id: i + 1,
                name: workoutTypes[Math.floor(Math.random() * workoutTypes.length)],
                date: dateStr,
                duration: Math.floor(Math.random() * 60) + 30, // 30-90 minutes
                exercises_count: Math.floor(Math.random() * 8) + 4, // 4-12 exercises
                calories: Math.floor(Math.random() * 400) + 200, // 200-600 calories
                notes: 'Great workout session!'
            };

            mockWorkouts.push(workout);

            if (!workoutData[dateStr]) {
                workoutData[dateStr] = [];
            }
            workoutData[dateStr].push(workout);
        }
    }

    allWorkouts = mockWorkouts;
}

// Render calendar for current month
function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Update month title
    document.getElementById('calendarMonth').textContent = `${monthNames[month]} ${year}`;

    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const numDays = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    // Get previous month's last days
    const prevMonthLastDay = new Date(year, month, 0);
    const prevMonthDays = prevMonthLastDay.getDate();

    const calendarDays = document.getElementById('calendarDays');
    calendarDays.innerHTML = '';

    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];

    // Add previous month's trailing days
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
        const day = prevMonthDays - i;
        const dayElement = createDayElement(day, true, null, false);
        calendarDays.appendChild(dayElement);
    }

    // Add current month's days
    for (let day = 1; day <= numDays; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const isToday = dateStr === todayStr;
        const hasWorkout = workoutData[dateStr] && workoutData[dateStr].length > 0;

        const dayElement = createDayElement(day, false, dateStr, isToday, hasWorkout);
        calendarDays.appendChild(dayElement);
    }

    // Add next month's leading days
    const totalCells = calendarDays.children.length;
    const remainingCells = (Math.ceil(totalCells / 7) * 7) - totalCells;

    for (let day = 1; day <= remainingCells; day++) {
        const dayElement = createDayElement(day, true, null, false);
        calendarDays.appendChild(dayElement);
    }
}

// Create a day element
function createDayElement(day, isOtherMonth, dateStr, isToday, hasWorkout) {
    const dayDiv = document.createElement('div');
    dayDiv.className = 'calendar-day';

    if (isOtherMonth) {
        dayDiv.classList.add('other-month');
    }

    if (isToday) {
        dayDiv.classList.add('today');
    }

    if (hasWorkout) {
        dayDiv.classList.add('has-workout');
    }

    const dayNumber = document.createElement('div');
    dayNumber.className = 'day-number';
    dayNumber.textContent = day;
    dayDiv.appendChild(dayNumber);

    if (hasWorkout || isToday) {
        const indicator = document.createElement('div');
        indicator.className = 'day-indicator';
        dayDiv.appendChild(indicator);
    }

    // Add click handler for current month days
    if (!isOtherMonth) {
        dayDiv.onclick = () => showDayDetails(dateStr);
    }

    return dayDiv;
}

// Navigation functions
function previousMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
    updateMonthlyStats();
}

function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
    updateMonthlyStats();
}

function goToToday() {
    currentDate = new Date();
    renderCalendar();
    updateMonthlyStats();
}

// Update monthly statistics
function updateMonthlyStats() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    let totalWorkouts = 0;
    let totalTime = 0;
    let totalCalories = 0;
    const activeDays = new Set();

    // Get all workouts for the current month
    Object.keys(workoutData).forEach(dateStr => {
        const date = new Date(dateStr);
        if (date.getFullYear() === year && date.getMonth() === month) {
            const workouts = workoutData[dateStr];
            totalWorkouts += workouts.length;
            activeDays.add(dateStr);

            workouts.forEach(workout => {
                totalTime += workout.duration || 0;
                totalCalories += workout.calories || 0;
            });
        }
    });

    // Update UI
    document.getElementById('monthWorkouts').textContent = totalWorkouts;
    document.getElementById('monthTime').textContent = `${Math.floor(totalTime / 60)}h`;
    document.getElementById('monthCalories').textContent = totalCalories;
    document.getElementById('monthDays').textContent = activeDays.size;
}

// Calculate and update streak
function updateStreak() {
    const today = new Date();
    let streak = 0;

    // Check backwards from today
    for (let i = 0; i < 365; i++) {
        const checkDate = new Date(today);
        checkDate.setDate(today.getDate() - i);
        const dateStr = checkDate.toISOString().split('T')[0];

        if (workoutData[dateStr] && workoutData[dateStr].length > 0) {
            streak++;
        } else {
            // If we're checking today and there's no workout, don't break streak yet
            if (i === 0) continue;
            break;
        }
    }

    currentStreak = streak;
    document.getElementById('streakValue').textContent = streak;
}

// Show day details modal
function showDayDetails(dateStr) {
    const modal = document.getElementById('dayModal');
    const content = document.getElementById('dayModalContent');

    const date = new Date(dateStr + 'T00:00:00');
    const dayWorkouts = workoutData[dateStr] || [];

    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = date.toLocaleDateString('en-US', dateOptions);

    let html = `
        <div class="day-modal-header">
            <div class="day-modal-date">${formattedDate}</div>
        </div>
    `;

    if (dayWorkouts.length > 0) {
        // Calculate day stats
        const totalTime = dayWorkouts.reduce((sum, w) => sum + (w.duration || 0), 0);
        const totalCalories = dayWorkouts.reduce((sum, w) => sum + (w.calories || 0), 0);
        const totalExercises = dayWorkouts.reduce((sum, w) => sum + (w.exercises_count || 0), 0);

        html += `
            <div class="day-modal-stats">
                <div class="day-stat">
                    <div class="day-stat-value">${dayWorkouts.length}</div>
                    <div class="day-stat-label">Workouts</div>
                </div>
                <div class="day-stat">
                    <div class="day-stat-value">${totalTime}</div>
                    <div class="day-stat-label">Minutes</div>
                </div>
                <div class="day-stat">
                    <div class="day-stat-value">${totalCalories}</div>
                    <div class="day-stat-label">Calories</div>
                </div>
            </div>

            <div class="workout-list">
                <h3 style="margin-bottom: 15px; color: #333;">Workouts</h3>
        `;

        dayWorkouts.forEach(workout => {
            html += `
                <div class="workout-item">
                    <div class="workout-item-title">${workout.name || 'Workout'}</div>
                    <div class="workout-item-details">
                        <div class="workout-item-detail">
                            <span>⏱️</span>
                            <span>${workout.duration || 0} min</span>
                        </div>
                        <div class="workout-item-detail">
                            <span>🏋️</span>
                            <span>${workout.exercises_count || 0} exercises</span>
                        </div>
                        <div class="workout-item-detail">
                            <span>🔥</span>
                            <span>${workout.calories || 0} cal</span>
                        </div>
                    </div>
                    ${workout.notes ? `<p style="margin-top: 10px; font-size: 14px; color: #666;">${workout.notes}</p>` : ''}
                </div>
            `;
        });

        html += `</div>`;
    } else {
        html += `
            <div class="no-workout-message">
                <div class="no-workout-message-icon">😴</div>
                <p>No workouts logged for this day</p>
                <button class="add-workout-btn" onclick="window.location.href='workout-create.html'">
                    Add Workout
                </button>
            </div>
        `;
    }

    content.innerHTML = html;
    modal.classList.add('show');
}

// Close day details modal
function closeDayModal() {
    const modal = document.getElementById('dayModal');
    modal.classList.remove('show');
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('dayModal');
    if (e.target === modal) {
        closeDayModal();
    }
});

// Initialize calendar when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCalendar);
} else {
    initCalendar();
}
