// Progress Functions

async function loadProgress() {
    showLoading();
    try {
        const progress = await apiCall('/progress');
        displayProgress(progress);
    } catch (error) {
        showToast('Failed to load progress', 'error');
    } finally {
        hideLoading();
    }
}

function displayProgress(progressData) {
    const progressList = document.getElementById('progressList');

    if (!progressData || progressData.length === 0) {
        progressList.innerHTML = '<p class="empty-state">No progress entries yet. Start tracking your journey!</p>';
        return;
    }

    progressList.innerHTML = progressData.map(entry => `
        <div class="item-card">
            <h3>${entry.title || 'Progress Entry'}</h3>
            <p>Weight: ${entry.weight || 'N/A'} kg</p>
            <p>${entry.notes || ''}</p>
            <div class="item-meta">
                ${entry.created_at ? new Date(entry.created_at).toLocaleDateString() : ''}
            </div>
        </div>
    `).join('');
}

function addProgress() {
    window.location.href = 'progress-create.html';
}
