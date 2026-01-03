// Dashboard Functions

const motivationalQuotes = [
    "Your only limit is you!",
    "Push yourself, because no one else is going to do it for you.",
    "Great things never come from comfort zones.",
    "Success doesn't just find you. You have to go out and get it.",
    "The harder you work for something, the greater you'll feel when you achieve it.",
    "Don't stop when you're tired. Stop when you're done.",
    "Wake up with determination. Go to bed with satisfaction.",
    "Do something today that your future self will thank you for.",
    "Little progress is still progress.",
    "The only bad workout is the one that didn't happen."
];

function initDashboard() {
    // Set user name
    if (currentUser && currentUser.email) {
        const userName = currentUser.email.split('@')[0];
        document.getElementById('dashboardUserName').textContent = userName.charAt(0).toUpperCase() + userName.slice(1);
    }

    // Set random motivational quote
    const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
    document.getElementById('motivationalQuote').textContent = randomQuote;

    // Load dashboard data
    loadDashboardStats();
    drawWeightChart();
    loadRecentActivity();
}

async function loadDashboardStats() {
    try {
        // Get workouts count
        const workouts = await apiCall('/workout').catch(() => []);
        const thisWeek = getWorkoutsThisWeek(workouts);
        document.getElementById('workoutsThisWeek').textContent = thisWeek;

        // Calculate estimated calories (mock calculation)
        const calories = thisWeek * 350; // Average 350 calories per workout
        document.getElementById('totalCalories').textContent = calories.toLocaleString();

        // Get weight change from progress
        const progress = await apiCall('/progress').catch(() => []);
        const weightChange = calculateWeightChange(progress);
        document.getElementById('weightChange').textContent = weightChange;

        // Calculate streak (mock for now)
        const streak = calculateStreak(workouts);
        document.getElementById('currentStreak').textContent = streak;

        // Animate stat values
        animateStatValues();
    } catch (error) {
        console.error('Error loading dashboard stats:', error);
    }
}

function getWorkoutsThisWeek(workouts) {
    if (!workouts || workouts.length === 0) return 0;

    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    return workouts.filter(workout => {
        const workoutDate = new Date(workout.created_at);
        return workoutDate >= weekAgo && workoutDate <= now;
    }).length;
}

function calculateWeightChange(progress) {
    if (!progress || progress.length < 2) return '-';

    const sorted = progress.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    const first = sorted[0].weight;
    const last = sorted[sorted.length - 1].weight;
    const change = last - first;

    if (change > 0) return `+${change.toFixed(1)} kg`;
    if (change < 0) return `${change.toFixed(1)} kg`;
    return '0 kg';
}

function calculateStreak(workouts) {
    if (!workouts || workouts.length === 0) return 0;

    // Simple streak calculation - days with at least one workout
    const dates = workouts.map(w => new Date(w.created_at).toDateString());
    const uniqueDates = [...new Set(dates)];

    let streak = 0;
    let currentDate = new Date();

    for (let i = 0; i < 30; i++) {
        const dateStr = currentDate.toDateString();
        if (uniqueDates.includes(dateStr)) {
            streak++;
        } else if (streak > 0) {
            break;
        }
        currentDate.setDate(currentDate.getDate() - 1);
    }

    return streak;
}

function animateStatValues() {
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach((el, index) => {
        setTimeout(() => {
            el.style.transform = 'scale(1.1)';
            setTimeout(() => {
                el.style.transform = 'scale(1)';
            }, 200);
        }, index * 100);
    });
}

function drawWeightChart() {
    const canvas = document.getElementById('weightChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Mock data - replace with real data from API
    const data = generateMockWeightData();

    if (data.length === 0) {
        // Show message if no data
        ctx.fillStyle = '#999';
        ctx.font = '16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('No weight data available. Start tracking your progress!', width / 2, height / 2);
        return;
    }

    // Calculate chart dimensions
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    const maxWeight = Math.max(...data.map(d => d.weight)) + 5;
    const minWeight = Math.min(...data.map(d => d.weight)) - 5;
    const weightRange = maxWeight - minWeight;

    // Draw grid lines
    ctx.strokeStyle = '#f0f0f0';
    ctx.lineWidth = 1;

    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();

        // Y-axis labels
        const weight = maxWeight - (weightRange / 5) * i;
        ctx.fillStyle = '#999';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(weight.toFixed(1) + ' kg', padding - 10, y + 4);
    }

    // Draw line chart
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 3;
    ctx.beginPath();

    data.forEach((point, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = padding + chartHeight - ((point.weight - minWeight) / weightRange) * chartHeight;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();

    // Draw points
    ctx.fillStyle = '#667eea';
    data.forEach((point, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = padding + chartHeight - ((point.weight - minWeight) / weightRange) * chartHeight;

        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();

        // Gradient glow effect
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 10);
        gradient.addColorStop(0, 'rgba(102, 126, 234, 0.5)');
        gradient.addColorStop(1, 'rgba(102, 126, 234, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.fill();
    });

    // X-axis labels
    ctx.fillStyle = '#999';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';

    const labelInterval = Math.ceil(data.length / 6);
    data.forEach((point, index) => {
        if (index % labelInterval === 0 || index === data.length - 1) {
            const x = padding + (chartWidth / (data.length - 1)) * index;
            const date = new Date(point.date);
            const label = `${date.getDate()}/${date.getMonth() + 1}`;
            ctx.fillText(label, x, height - padding + 20);
        }
    });
}

function generateMockWeightData() {
    // Try to get real data from localStorage or API
    const savedProgress = JSON.parse(localStorage.getItem('progressData') || '[]');

    if (savedProgress.length > 0) {
        return savedProgress.slice(-30).map(p => ({
            date: p.created_at || new Date(),
            weight: p.weight
        }));
    }

    // Generate mock data if no real data
    const data = [];
    const baseWeight = 75;
    const today = new Date();

    for (let i = 29; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);

        // Simulate gradual weight loss
        const weight = baseWeight - (29 - i) * 0.15 + (Math.random() - 0.5) * 2;

        data.push({
            date: date,
            weight: parseFloat(weight.toFixed(1))
        });
    }

    return data;
}

async function loadRecentActivity() {
    try {
        const activityList = document.getElementById('recentActivityList');
        const activities = [];

        // Get recent workouts
        const workouts = await apiCall('/workout').catch(() => []);
        workouts.slice(0, 3).forEach(workout => {
            activities.push({
                type: 'workout',
                title: workout.name || 'Workout',
                details: workout.description || 'Completed workout session',
                time: new Date(workout.created_at),
                icon: '🏋️'
            });
        });

        // Get recent meals
        const meals = await apiCall('/nutrition').catch(() => []);
        meals.slice(0, 2).forEach(meal => {
            activities.push({
                type: 'meal',
                title: meal.name || 'Meal',
                details: `${meal.calories || 0} calories`,
                time: new Date(meal.created_at),
                icon: '🥗'
            });
        });

        // Get recent progress
        const progress = await apiCall('/progress').catch(() => []);
        progress.slice(0, 2).forEach(entry => {
            activities.push({
                type: 'progress',
                title: 'Weight Update',
                details: `${entry.weight} kg`,
                time: new Date(entry.created_at),
                icon: '📊'
            });
        });

        // Sort by time
        activities.sort((a, b) => b.time - a.time);

        // Display activities
        if (activities.length === 0) {
            activityList.innerHTML = '<p class="empty-state">No recent activity. Start your fitness journey now!</p>';
        } else {
            activityList.innerHTML = activities.slice(0, 5).map(activity => `
                <div class="activity-item">
                    <div style="font-size: 24px; margin-right: 15px;">${activity.icon}</div>
                    <div class="activity-info">
                        <div class="activity-title">${activity.title}</div>
                        <div class="activity-details">${activity.details}</div>
                    </div>
                    <div class="activity-time">${timeAgo(activity.time)}</div>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading recent activity:', error);
    }
}

function timeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);

    const intervals = {
        year: 31536000,
        month: 2592000,
        week: 604800,
        day: 86400,
        hour: 3600,
        minute: 60
    };

    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
        const interval = Math.floor(seconds / secondsInUnit);
        if (interval >= 1) {
            return `${interval} ${unit}${interval > 1 ? 's' : ''} ago`;
        }
    }

    return 'just now';
}

// Initialize dashboard when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const dashboardTab = document.getElementById('dashboardTab');
    if (dashboardTab && dashboardTab.classList.contains('active')) {
        initDashboard();
    }
});
