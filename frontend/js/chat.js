// Chat Functions

async function handleChat(event) {
    event.preventDefault();

    const input = document.getElementById('chatInput');
    const message = input.value.trim();

    if (!message) return;

    // Add user message to chat
    addMessageToChat(message, 'user');
    input.value = '';

    showLoading();

    try {
        const response = await apiCall('/chat', {
            method: 'POST',
            body: JSON.stringify({ message })
        });

        addMessageToChat(response.reply, 'assistant');
    } catch (error) {
        addMessageToChat('Sorry, there was an error processing your request.', 'error');
        showToast(error.message || 'Chat error', 'error');
    } finally {
        hideLoading();
    }
}

function addMessageToChat(text, type) {
    const chatMessages = document.getElementById('chatMessages');

    // Remove welcome message if it exists
    const welcomeMessage = chatMessages.querySelector('.welcome-message');
    if (welcomeMessage) {
        welcomeMessage.remove();
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);

    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}
