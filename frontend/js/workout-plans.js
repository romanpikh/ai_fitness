// Workout Plans Database
const workoutPlans = [
    {
        id: 1,
        name: 'Full Body Strength',
        goal: 'strength',
        difficulty: 'Intermediate',
        duration: 8, // weeks
        daysPerWeek: 3,
        minutesPerDay: 60,
        description: 'Build overall strength with compound movements. Perfect for those who want to get stronger and build muscle efficiently.',
        features: [
            'Focus on compound lifts',
            'Progressive overload system',
            'Full body 3x per week',
            'Includes deload weeks'
        ],
        schedule: [
            {
                week: 1,
                workouts: [
                    { day: 'Monday', name: 'Full Body A', exercises: 6, duration: 60 },
                    { day: 'Wednesday', name: 'Full Body B', exercises: 6, duration: 60 },
                    { day: 'Friday', name: 'Full Body C', exercises: 6, duration: 60 }
                ]
            },
            {
                week: 2,
                workouts: [
                    { day: 'Monday', name: 'Full Body A', exercises: 6, duration: 60 },
                    { day: 'Wednesday', name: 'Full Body B', exercises: 6, duration: 60 },
                    { day: 'Friday', name: 'Full Body C', exercises: 6, duration: 60 }
                ]
            }
        ]
    },
    {
        id: 2,
        name: 'Fat Loss HIIT',
        goal: 'weight_loss',
        difficulty: 'Beginner',
        duration: 6,
        daysPerWeek: 4,
        minutesPerDay: 30,
        description: 'High-intensity interval training designed to maximize fat loss. Quick, effective workouts that fit into any schedule.',
        features: [
            'Short 30-minute sessions',
            'No equipment needed',
            'Burns calories all day',
            'Cardio + strength mix'
        ],
        schedule: [
            {
                week: 1,
                workouts: [
                    { day: 'Monday', name: 'HIIT Cardio', exercises: 8, duration: 30 },
                    { day: 'Tuesday', name: 'Lower Body Burn', exercises: 6, duration: 30 },
                    { day: 'Thursday', name: 'Upper Body Blast', exercises: 6, duration: 30 },
                    { day: 'Friday', name: 'Full Body HIIT', exercises: 8, duration: 30 }
                ]
            }
        ]
    },
    {
        id: 3,
        name: 'Muscle Builder 5-Day Split',
        goal: 'muscle_gain',
        difficulty: 'Advanced',
        duration: 12,
        daysPerWeek: 5,
        minutesPerDay: 75,
        description: 'Serious muscle building program for advanced lifters. High volume training split across 5 days for maximum hypertrophy.',
        features: [
            'Classic bodybuilding split',
            'High volume training',
            'Detailed exercise selection',
            'Periodized progression'
        ],
        schedule: [
            {
                week: 1,
                workouts: [
                    { day: 'Monday', name: 'Chest & Triceps', exercises: 10, duration: 75 },
                    { day: 'Tuesday', name: 'Back & Biceps', exercises: 10, duration: 75 },
                    { day: 'Wednesday', name: 'Legs', exercises: 8, duration: 75 },
                    { day: 'Thursday', name: 'Shoulders', exercises: 8, duration: 75 },
                    { day: 'Friday', name: 'Arms & Abs', exercises: 10, duration: 75 }
                ]
            }
        ]
    },
    {
        id: 4,
        name: 'Beginner Total Body',
        goal: 'general',
        difficulty: 'Beginner',
        duration: 4,
        daysPerWeek: 3,
        minutesPerDay: 45,
        description: 'Perfect introduction to strength training. Learn proper form and build a foundation of fitness with this beginner-friendly program.',
        features: [
            'Learn fundamental movements',
            'Build strength foundation',
            'Easy to follow',
            'Video demonstrations'
        ],
        schedule: [
            {
                week: 1,
                workouts: [
                    { day: 'Monday', name: 'Upper Body Basics', exercises: 5, duration: 45 },
                    { day: 'Wednesday', name: 'Lower Body Basics', exercises: 5, duration: 45 },
                    { day: 'Friday', name: 'Full Body Basics', exercises: 6, duration: 45 }
                ]
            }
        ]
    },
    {
        id: 5,
        name: 'Cardio Endurance Builder',
        goal: 'endurance',
        difficulty: 'Intermediate',
        duration: 10,
        daysPerWeek: 4,
        minutesPerDay: 45,
        description: 'Improve your cardiovascular fitness and endurance. Progressive running and cardio program to build stamina.',
        features: [
            'Progressive cardio training',
            'Interval and steady state',
            'Builds stamina',
            'Race preparation'
        ],
        schedule: [
            {
                week: 1,
                workouts: [
                    { day: 'Monday', name: 'Easy Run', exercises: 1, duration: 30 },
                    { day: 'Wednesday', name: 'Intervals', exercises: 1, duration: 45 },
                    { day: 'Friday', name: 'Tempo Run', exercises: 1, duration: 40 },
                    { day: 'Saturday', name: 'Long Run', exercises: 1, duration: 60 }
                ]
            }
        ]
    },
    {
        id: 6,
        name: 'Powerlifting Foundation',
        goal: 'strength',
        difficulty: 'Advanced',
        duration: 16,
        daysPerWeek: 4,
        minutesPerDay: 90,
        description: 'Master the big three lifts: squat, bench press, and deadlift. Designed to maximize your one-rep max in these core movements.',
        features: [
            'Focus on squat, bench, deadlift',
            'Strength-focused programming',
            'Includes accessories',
            'Competition preparation'
        ],
        schedule: [
            {
                week: 1,
                workouts: [
                    { day: 'Monday', name: 'Squat Day', exercises: 5, duration: 90 },
                    { day: 'Tuesday', name: 'Bench Day', exercises: 5, duration: 90 },
                    { day: 'Thursday', name: 'Deadlift Day', exercises: 5, duration: 90 },
                    { day: 'Friday', name: 'Accessories', exercises: 6, duration: 90 }
                ]
            }
        ]
    },
    {
        id: 7,
        name: 'Home Bodyweight Circuit',
        goal: 'general',
        difficulty: 'Beginner',
        duration: 6,
        daysPerWeek: 5,
        minutesPerDay: 25,
        description: 'No equipment? No problem! Build strength and fitness using just your bodyweight with these quick circuit workouts.',
        features: [
            'No equipment needed',
            'Can do anywhere',
            'Quick 25-min sessions',
            'Full body focus'
        ],
        schedule: [
            {
                week: 1,
                workouts: [
                    { day: 'Monday', name: 'Upper Body Circuit', exercises: 6, duration: 25 },
                    { day: 'Tuesday', name: 'Lower Body Circuit', exercises: 6, duration: 25 },
                    { day: 'Wednesday', name: 'Core Circuit', exercises: 6, duration: 25 },
                    { day: 'Thursday', name: 'Cardio Circuit', exercises: 8, duration: 25 },
                    { day: 'Friday', name: 'Full Body Circuit', exercises: 8, duration: 25 }
                ]
            }
        ]
    },
    {
        id: 8,
        name: 'Athletic Performance',
        goal: 'endurance',
        difficulty: 'Advanced',
        duration: 12,
        daysPerWeek: 5,
        minutesPerDay: 60,
        description: 'Train like an athlete with this comprehensive program combining strength, speed, agility, and conditioning.',
        features: [
            'Speed and agility work',
            'Explosive power training',
            'Sport-specific movements',
            'Conditioning focus'
        ],
        schedule: [
            {
                week: 1,
                workouts: [
                    { day: 'Monday', name: 'Power & Strength', exercises: 7, duration: 60 },
                    { day: 'Tuesday', name: 'Speed & Agility', exercises: 6, duration: 60 },
                    { day: 'Wednesday', name: 'Upper Body Power', exercises: 6, duration: 60 },
                    { day: 'Thursday', name: 'Conditioning', exercises: 8, duration: 60 },
                    { day: 'Friday', name: 'Lower Body Explosive', exercises: 6, duration: 60 }
                ]
            }
        ]
    }
];

// State
let currentFilter = 'all';
let activePlan = null;

// Initialize
function initWorkoutPlans() {
    loadActivePlan();
    setupFilters();
    renderPlans();
}

// Load active plan from localStorage
function loadActivePlan() {
    const saved = localStorage.getItem('activePlan');
    if (saved) {
        activePlan = JSON.parse(saved);
        updateCurrentProgramBanner();
    }
}

// Update current program banner
function updateCurrentProgramBanner() {
    if (!activePlan) {
        document.getElementById('currentProgramBanner').classList.remove('active');
        return;
    }

    const plan = workoutPlans.find(p => p.id === activePlan.planId);
    if (!plan) return;

    document.getElementById('currentProgramBanner').classList.add('active');
    document.getElementById('currentProgramName').textContent = plan.name;
    document.getElementById('currentProgramWeek').textContent = `Week ${activePlan.currentWeek} of ${plan.duration}`;

    const totalWorkouts = plan.daysPerWeek * plan.duration;
    document.getElementById('currentProgramCompleted').textContent = `${activePlan.completedWorkouts} of ${totalWorkouts} workouts`;

    const progress = Math.round((activePlan.completedWorkouts / totalWorkouts) * 100);
    document.getElementById('currentProgramProgress').textContent = `${progress}%`;
}

// Setup filters
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            btn.classList.add('active');
            // Update filter and re-render
            currentFilter = btn.dataset.goal;
            renderPlans();
        });
    });
}

// Render plans
function renderPlans() {
    const grid = document.getElementById('plansGrid');

    const filteredPlans = currentFilter === 'all'
        ? workoutPlans
        : workoutPlans.filter(p => p.goal === currentFilter);

    grid.innerHTML = filteredPlans.map(plan => {
        const totalWorkouts = plan.daysPerWeek * plan.duration;

        return `
            <div class="plan-card" onclick="showPlanDetail(${plan.id})">
                <div class="plan-card-header">
                    <div class="plan-difficulty">${plan.difficulty}</div>
                    <div class="plan-name">${plan.name}</div>
                    <div class="plan-goal">${formatGoal(plan.goal)}</div>
                </div>
                <div class="plan-card-body">
                    <div class="plan-stats">
                        <div class="plan-stat">
                            <div class="plan-stat-value">${plan.duration}</div>
                            <div class="plan-stat-label">Weeks</div>
                        </div>
                        <div class="plan-stat">
                            <div class="plan-stat-value">${plan.daysPerWeek}</div>
                            <div class="plan-stat-label">Days/Week</div>
                        </div>
                        <div class="plan-stat">
                            <div class="plan-stat-value">${plan.minutesPerDay}</div>
                            <div class="plan-stat-label">Min/Day</div>
                        </div>
                    </div>
                    <div class="plan-description">${plan.description}</div>
                    <ul class="plan-features">
                        ${plan.features.map(f => `<li>${f}</li>`).join('')}
                    </ul>
                    <div class="plan-actions" onclick="event.stopPropagation()">
                        <button class="btn-start-plan" onclick="startPlan(${plan.id})">Start Program</button>
                        <button class="btn-view-details" onclick="showPlanDetail(${plan.id})">View Details</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Format goal
function formatGoal(goal) {
    const goalMap = {
        'muscle_gain': 'Muscle Gain',
        'weight_loss': 'Weight Loss',
        'strength': 'Strength',
        'endurance': 'Endurance',
        'general': 'General Fitness'
    };
    return goalMap[goal] || goal;
}

// Show plan detail modal
function showPlanDetail(planId) {
    const plan = workoutPlans.find(p => p.id === planId);
    if (!plan) return;

    const modal = document.getElementById('planModal');
    const headerContent = document.getElementById('modalHeaderContent');
    const bodyContent = document.getElementById('modalBodyContent');

    // Header
    headerContent.innerHTML = `
        <div class="plan-difficulty">${plan.difficulty} • ${formatGoal(plan.goal)}</div>
        <div class="modal-plan-name">${plan.name}</div>
        <div class="plan-goal">${plan.duration} weeks • ${plan.daysPerWeek} days per week • ${plan.minutesPerDay} min per session</div>
    `;

    // Body - Show all weeks
    const allWeeks = [];
    for (let i = 1; i <= plan.duration; i++) {
        // Use the schedule template for all weeks
        const weekTemplate = plan.schedule[0];
        allWeeks.push({
            week: i,
            workouts: weekTemplate.workouts
        });
    }

    bodyContent.innerHTML = `
        <div class="plan-description" style="font-size: 16px; margin-bottom: 30px;">${plan.description}</div>

        <h3 style="font-size: 22px; color: #333; margin-bottom: 20px;">Program Schedule</h3>

        ${allWeeks.slice(0, 4).map(week => `
            <div class="week-section">
                <div class="week-title">Week ${week.week}</div>
                <div class="day-workouts">
                    ${week.workouts.map(workout => `
                        <div class="day-workout">
                            <div>
                                <div class="day-workout-title">${workout.day} - ${workout.name}</div>
                                <div class="day-workout-details">${workout.exercises} exercises • ${workout.duration} minutes</div>
                            </div>
                            <div class="day-workout-badge">${workout.day}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('')}

        ${plan.duration > 4 ? `<p style="text-align: center; color: #999; margin: 20px 0;">+ ${plan.duration - 4} more weeks following the same pattern</p>` : ''}

        <button class="modal-start-btn" onclick="startPlan(${plan.id})">Start This Program</button>
    `;

    modal.classList.add('show');
}

// Close plan modal
function closePlanModal() {
    document.getElementById('planModal').classList.remove('show');
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('planModal');
    if (e.target === modal) {
        closePlanModal();
    }
});

// Start a plan
function startPlan(planId) {
    const plan = workoutPlans.find(p => p.id === planId);
    if (!plan) return;

    if (activePlan) {
        if (!confirm('You already have an active program. Do you want to switch to this new program?')) {
            return;
        }
    }

    activePlan = {
        planId: planId,
        startDate: new Date().toISOString(),
        currentWeek: 1,
        completedWorkouts: 0,
        workoutHistory: []
    };

    localStorage.setItem('activePlan', JSON.stringify(activePlan));

    updateCurrentProgramBanner();
    closePlanModal();
    showToast(`Started program: ${plan.name}!`, 'success');
}

// Continue current plan
function continuePlan() {
    if (!activePlan) return;

    const plan = workoutPlans.find(p => p.id === activePlan.planId);
    if (!plan) return;

    showToast('Opening your current program...', 'success');
    // In a real app, this would navigate to the current workout
    setTimeout(() => {
        showPlanDetail(plan.id);
    }, 500);
}

// Initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWorkoutPlans);
} else {
    initWorkoutPlans();
}
