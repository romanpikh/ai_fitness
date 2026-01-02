// Subscription Functions

async function loadSubscription() {
    showLoading();
    try {
        const subscription = await apiCall('/subscription');
        displaySubscription(subscription);
    } catch (error) {
        // If endpoint doesn't exist yet, show default message
        document.getElementById('subscriptionStatus').innerHTML =
            '<p style="text-align: center; color: #666; margin-top: 20px;">Subscription features coming soon!</p>';
    } finally {
        hideLoading();
    }
}

function displaySubscription(subscription) {
    const statusDiv = document.getElementById('subscriptionStatus');
    if (subscription && subscription.is_premium) {
        statusDiv.innerHTML = `
            <div style="text-align: center; margin-top: 20px; padding: 20px; background: #d4edda; border-radius: 5px; color: #155724;">
                <h3>You are a Premium member!</h3>
                <p>Enjoy unlimited access to all features.</p>
            </div>
        `;
    }
}

function upgradeToPremium() {
    showToast('Payment integration coming soon!', 'success');
}
