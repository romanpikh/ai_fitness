// Demo Chat Functionality
const API_URL = 'http://localhost:8000/api/v1';
let messageCount = 0;
const MAX_MESSAGES = 3;

// Check session storage for existing count
if (sessionStorage.getItem('demoMessageCount')) {
    messageCount = parseInt(sessionStorage.getItem('demoMessageCount'));
    updateCounter();

    // If already used all messages, show modal
    if (messageCount >= MAX_MESSAGES) {
        showSignupModal();
    }
}

// Handle form submission
document.getElementById('demoChatForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    // Check if limit reached
    if (messageCount >= MAX_MESSAGES) {
        showSignupModal();
        return;
    }

    const input = document.getElementById('demoChatInput');
    const message = input.value.trim();

    if (!message) return;

    // Add user message to chat
    addMessage(message, 'user');
    input.value = '';

    // Increment counter
    messageCount++;
    sessionStorage.setItem('demoMessageCount', messageCount);
    updateCounter();

    // Disable input while processing
    const sendBtn = document.getElementById('demoSendBtn');
    input.disabled = true;
    sendBtn.disabled = true;

    // Show typing indicator
    showTypingIndicator();

    try {
        // Call API
        const response = await fetch(`${API_URL}/chat-demo`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message })
        });

        if (!response.ok) {
            throw new Error('Failed to get response');
        }

        const data = await response.json();

        // Remove typing indicator
        removeTypingIndicator();

        // Add AI response
        addMessage(data.reply, 'ai');

        // If used all messages, show modal
        if (messageCount >= MAX_MESSAGES) {
            setTimeout(() => {
                showSignupModal();
            }, 1000);
        }

    } catch (error) {
        console.error('Error:', error);
        removeTypingIndicator();
        addMessage('Sorry, I encountered an error. Please try again.', 'ai');
    } finally {
        input.disabled = false;
        sendBtn.disabled = false;
        input.focus();
    }
});

function addMessage(text, type) {
    const messagesContainer = document.getElementById('demoChatMessages');

    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'user' ? 'user-bubble' : 'ai-bubble';
    messageDiv.textContent = text;

    messagesContainer.appendChild(messageDiv);

    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function updateCounter() {
    const remaining = MAX_MESSAGES - messageCount;
    document.getElementById('demoMessagesLeft').textContent = remaining;

    if (remaining <= 0) {
        document.getElementById('demoChatInput').disabled = true;
        document.getElementById('demoSendBtn').disabled = true;
    }
}

function showTypingIndicator() {
    const messagesContainer = document.getElementById('demoChatMessages');

    const typingDiv = document.createElement('div');
    typingDiv.className = 'ai-bubble typing-indicator';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = '<span>.</span><span>.</span><span>.</span>';

    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
}

function showSignupModal() {
    const modal = document.getElementById('signupModal');
    modal.classList.add('show');
}

function closeSignupModal() {
    const modal = document.getElementById('signupModal');
    modal.classList.remove('show');
}

// Close modal on background click
document.getElementById('signupModal').addEventListener('click', (e) => {
    if (e.target.id === 'signupModal') {
        closeSignupModal();
    }
});
