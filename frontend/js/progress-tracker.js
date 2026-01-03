// Progress Tracker State
let progressData = []; // Array of progress entries
let chartPeriod = 30; // Days to show in chart

// Initialize Progress Tracker
async function initProgressTracker() {
    await loadProgressData();
    updateStatsOverview();
    drawWeightChart();
    renderMeasurements();
    renderHistory();
    setTodayDate();
}

// Load progress data from API or localStorage
async function loadProgressData() {
    try {
        // Try to load from API
        const response = await apiCall('/progress');
        progressData = response || [];
    } catch (error) {
        console.error('Failed to load progress data:', error);
        // Load from localStorage as fallback
        const saved = localStorage.getItem('progressData');
        if (saved) {
            progressData = JSON.parse(saved);
        } else {
            // Generate mock data for demonstration
            generateMockProgressData();
        }
    }

    // Sort by date (newest first)
    progressData.sort((a, b) => new Date(b.date) - new Date(a.date));
}

// Generate mock progress data
function generateMockProgressData() {
    const today = new Date();
    const mockData = [];

    // Generate entries for the past 90 days (weekly)
    for (let i = 0; i < 13; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - (i * 7));

        // Simulate weight loss progress
        const baseWeight = 85;
        const weightLoss = i * 0.5; // Lose 0.5kg per week

        mockData.push({
            id: i + 1,
            date: date.toISOString().split('T')[0],
            weight: baseWeight - weightLoss + (Math.random() * 0.4 - 0.2), // Add some variation
            bodyFat: 20 - (i * 0.3) + (Math.random() * 0.2 - 0.1),
            chest: 100 + (i * 0.2),
            waist: 85 - (i * 0.4),
            hips: 95 - (i * 0.2),
            thighs: 60 + (i * 0.1),
            arms: 35 + (i * 0.15),
            calves: 38,
            notes: i === 0 ? 'Latest measurement' : ''
        });
    }

    progressData = mockData;
    saveToLocalStorage();
}

// Update stats overview cards
function updateStatsOverview() {
    if (progressData.length === 0) {
        document.getElementById('currentWeight').textContent = '--';
        document.getElementById('currentWaist').textContent = '--';
        document.getElementById('currentChest').textContent = '--';
        document.getElementById('currentBodyFat').textContent = '--';
        return;
    }

    const latest = progressData[0];
    const previous = progressData[1];

    // Weight
    if (latest.weight) {
        document.getElementById('currentWeight').textContent = latest.weight.toFixed(1);
        if (previous && previous.weight) {
            const change = latest.weight - previous.weight;
            updateChangeDisplay('weightChange', change, true); // true = lower is better
        }
    }

    // Waist
    if (latest.waist) {
        document.getElementById('currentWaist').textContent = latest.waist.toFixed(1);
        if (previous && previous.waist) {
            const change = latest.waist - previous.waist;
            updateChangeDisplay('waistChange', change, true);
        }
    }

    // Chest
    if (latest.chest) {
        document.getElementById('currentChest').textContent = latest.chest.toFixed(1);
        if (previous && previous.chest) {
            const change = latest.chest - previous.chest;
            updateChangeDisplay('chestChange', change, false); // false = higher is better
        }
    }

    // Body Fat
    if (latest.bodyFat) {
        document.getElementById('currentBodyFat').textContent = latest.bodyFat.toFixed(1);
        if (previous && previous.bodyFat) {
            const change = latest.bodyFat - previous.bodyFat;
            updateChangeDisplay('bodyFatChange', change, true);
        }
    }
}

// Update change display helper
function updateChangeDisplay(elementId, change, lowerIsBetter) {
    const element = document.getElementById(elementId);
    const absChange = Math.abs(change).toFixed(1);
    const isPositive = change > 0;

    let className = 'stat-overview-change';
    let arrow = '';

    if (lowerIsBetter) {
        if (change < 0) {
            className += ' positive';
            arrow = '↓';
        } else if (change > 0) {
            className += ' negative';
            arrow = '↑';
        }
    } else {
        if (change > 0) {
            className += ' positive';
            arrow = '↑';
        } else if (change < 0) {
            className += ' negative';
            arrow = '↓';
        }
    }

    element.className = className;
    element.innerHTML = change !== 0 ? `<span>${arrow} ${absChange}</span>` : '<span>--</span>';
}

// Draw weight chart
function drawWeightChart() {
    const canvas = document.getElementById('weightChart');
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Filter data by period
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - chartPeriod);

    const chartData = progressData
        .filter(entry => entry.weight && new Date(entry.date) >= cutoffDate)
        .reverse(); // Reverse for chronological order

    if (chartData.length === 0) {
        // Show empty state
        ctx.fillStyle = '#999';
        ctx.font = '20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('No weight data available', width / 2, height / 2);
        return;
    }

    // Calculate bounds
    const weights = chartData.map(d => d.weight);
    const minWeight = Math.min(...weights);
    const maxWeight = Math.max(...weights);
    const weightRange = maxWeight - minWeight || 1;

    // Chart dimensions
    const padding = 60;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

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
        ctx.fillText(weight.toFixed(1) + ' kg', padding - 10, y + 5);
    }

    // Draw line chart
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 3;
    ctx.beginPath();

    chartData.forEach((entry, index) => {
        const x = padding + (chartWidth / (chartData.length - 1 || 1)) * index;
        const y = padding + chartHeight - ((entry.weight - minWeight) / weightRange) * chartHeight;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();

    // Draw data points
    chartData.forEach((entry, index) => {
        const x = padding + (chartWidth / (chartData.length - 1 || 1)) * index;
        const y = padding + chartHeight - ((entry.weight - minWeight) / weightRange) * chartHeight;

        // Gradient circle
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 8);
        gradient.addColorStop(0, '#667eea');
        gradient.addColorStop(1, '#764ba2');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();

        // White border
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Date labels (show fewer labels for readability)
        if (chartData.length <= 10 || index % Math.ceil(chartData.length / 10) === 0) {
            ctx.fillStyle = '#999';
            ctx.font = '11px sans-serif';
            ctx.textAlign = 'center';
            const date = new Date(entry.date);
            const label = (date.getMonth() + 1) + '/' + date.getDate();
            ctx.fillText(label, x, height - padding + 20);
        }
    });
}

// Change chart period
function changeChartPeriod(days) {
    chartPeriod = days;

    // Update button states
    document.querySelectorAll('.period-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    drawWeightChart();
}

// Render current measurements
function renderMeasurements() {
    const grid = document.getElementById('measurementsGrid');

    if (progressData.length === 0) {
        grid.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📊</div><div class="empty-state-text">No measurements yet</div></div>';
        return;
    }

    const latest = progressData[0];
    const previous = progressData[1];

    const measurements = [
        { label: 'Weight', key: 'weight', unit: 'kg', lowerIsBetter: true },
        { label: 'Body Fat', key: 'bodyFat', unit: '%', lowerIsBetter: true },
        { label: 'Chest', key: 'chest', unit: 'cm', lowerIsBetter: false },
        { label: 'Waist', key: 'waist', unit: 'cm', lowerIsBetter: true },
        { label: 'Hips', key: 'hips', unit: 'cm', lowerIsBetter: true },
        { label: 'Thighs', key: 'thighs', unit: 'cm', lowerIsBetter: false },
        { label: 'Arms', key: 'arms', unit: 'cm', lowerIsBetter: false },
        { label: 'Calves', key: 'calves', unit: 'cm', lowerIsBetter: false }
    ];

    grid.innerHTML = measurements.map(m => {
        const value = latest[m.key];
        if (!value) return '';

        let changeHtml = '';
        if (previous && previous[m.key]) {
            const change = value - previous[m.key];
            const absChange = Math.abs(change).toFixed(1);

            let changeClass = 'measurement-change';
            let arrow = '';

            if (m.lowerIsBetter) {
                if (change < 0) {
                    changeClass += ' improved';
                    arrow = '↓';
                } else if (change > 0) {
                    changeClass += ' worsened';
                    arrow = '↑';
                }
            } else {
                if (change > 0) {
                    changeClass += ' improved';
                    arrow = '↑';
                } else if (change < 0) {
                    changeClass += ' worsened';
                    arrow = '↓';
                }
            }

            if (change !== 0) {
                changeHtml = `<div class="${changeClass}">${arrow} ${absChange} ${m.unit}</div>`;
            }
        }

        return `
            <div class="measurement-card">
                <div class="measurement-label">${m.label}</div>
                <div class="measurement-value">${value.toFixed(1)} ${m.unit}</div>
                ${changeHtml}
            </div>
        `;
    }).join('');
}

// Render history timeline
function renderHistory() {
    const timeline = document.getElementById('historyTimeline');

    if (progressData.length === 0) {
        timeline.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📋</div><div class="empty-state-text">No history yet. Add your first measurement!</div></div>';
        return;
    }

    timeline.innerHTML = progressData.map(entry => {
        const date = new Date(entry.date);
        const dateStr = date.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });

        const measurements = [];
        if (entry.weight) measurements.push({ label: 'Weight', value: entry.weight.toFixed(1) + ' kg' });
        if (entry.bodyFat) measurements.push({ label: 'Body Fat', value: entry.bodyFat.toFixed(1) + '%' });
        if (entry.waist) measurements.push({ label: 'Waist', value: entry.waist.toFixed(1) + ' cm' });
        if (entry.chest) measurements.push({ label: 'Chest', value: entry.chest.toFixed(1) + ' cm' });

        return `
            <div class="history-entry">
                <div style="flex: 1;">
                    <div class="history-date">${dateStr}</div>
                    <div class="history-measurements">
                        ${measurements.map(m => `
                            <div class="history-measurement">
                                <div class="history-measurement-label">${m.label}</div>
                                <div class="history-measurement-value">${m.value}</div>
                            </div>
                        `).join('')}
                    </div>
                    ${entry.notes ? `<p style="margin-top: 10px; font-size: 14px; color: #666;">${entry.notes}</p>` : ''}
                </div>
                <div class="history-actions">
                    <button class="history-delete-btn" onclick="deleteProgress(${entry.id || entry.tempId})">×</button>
                </div>
            </div>
        `;
    }).join('');
}

// Modal functions
function showAddProgressModal() {
    document.getElementById('addProgressModal').classList.add('show');
    document.getElementById('addProgressForm').reset();
    setTodayDate();
}

function closeAddProgressModal() {
    document.getElementById('addProgressModal').classList.remove('show');
}

function setTodayDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('progressDate').value = today;
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('addProgressModal');
    if (e.target === modal) {
        closeAddProgressModal();
    }
});

// Submit progress
async function submitProgress(event) {
    event.preventDefault();

    const entry = {
        tempId: Date.now(),
        date: document.getElementById('progressDate').value,
        weight: parseFloat(document.getElementById('progressWeight').value) || null,
        bodyFat: parseFloat(document.getElementById('progressBodyFat').value) || null,
        chest: parseFloat(document.getElementById('progressChest').value) || null,
        waist: parseFloat(document.getElementById('progressWaist').value) || null,
        hips: parseFloat(document.getElementById('progressHips').value) || null,
        thighs: parseFloat(document.getElementById('progressThighs').value) || null,
        arms: parseFloat(document.getElementById('progressArms').value) || null,
        calves: parseFloat(document.getElementById('progressCalves').value) || null,
        notes: document.getElementById('progressNotes').value
    };

    try {
        // Try to save to API
        const response = await apiCall('/progress', {
            method: 'POST',
            body: JSON.stringify(entry)
        });

        if (response && response.id) {
            entry.id = response.id;
        }
    } catch (error) {
        console.error('Failed to save to API:', error);
    }

    // Add to local data
    progressData.unshift(entry);
    progressData.sort((a, b) => new Date(b.date) - new Date(a.date));
    saveToLocalStorage();

    // Update display
    updateStatsOverview();
    drawWeightChart();
    renderMeasurements();
    renderHistory();

    closeAddProgressModal();
    showToast('Measurement saved successfully!', 'success');
}

// Delete progress entry
async function deleteProgress(entryId) {
    if (!confirm('Delete this measurement?')) return;

    try {
        // Try to delete from API
        await apiCall(`/progress/${entryId}`, { method: 'DELETE' });
    } catch (error) {
        console.error('Failed to delete from API:', error);
    }

    // Remove from local data
    progressData = progressData.filter(entry =>
        entry.id !== entryId && entry.tempId !== entryId
    );
    saveToLocalStorage();

    // Update display
    updateStatsOverview();
    drawWeightChart();
    renderMeasurements();
    renderHistory();

    showToast('Measurement deleted', 'success');
}

// Save to localStorage
function saveToLocalStorage() {
    localStorage.setItem('progressData', JSON.stringify(progressData));
}

// Initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProgressTracker);
} else {
    initProgressTracker();
}
