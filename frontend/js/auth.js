// Authentication Functions

function showLogin() {
    showPage('loginPage');
}

function showRegister() {
    showPage('registerPage');
}

async function handleLogin(event) {
    event.preventDefault();
    showLoading();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
        // FastAPI-Users uses form data for login
        const formData = new URLSearchParams();
        formData.append('username', email);
        formData.append('password', password);

        const response = await fetch(`${API_BASE_URL}/auth/jwt/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: formData
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('Login error:', errorData);
            throw new Error(errorData.detail || 'Invalid credentials');
        }

        const data = await response.json();
        authToken = data.access_token;
        localStorage.setItem('authToken', authToken);

        // Get user info
        const userResponse = await apiCall('/users/me');
        currentUser = userResponse;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));

        showToast('Login successful!', 'success');
        showMainApp();
    } catch (error) {
        showToast(error.message || 'Login failed', 'error');
    } finally {
        hideLoading();
    }
}

async function handleRegister(event) {
    event.preventDefault();
    showLoading();

    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;

    if (password !== confirmPassword) {
        showToast('Passwords do not match', 'error');
        hideLoading();
        return;
    }

    try {
        await apiCall('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });

        showToast('Registration successful! Please login.', 'success');
        showLogin();
        document.getElementById('loginEmail').value = email;
    } catch (error) {
        showToast(error.message || 'Registration failed', 'error');
    } finally {
        hideLoading();
    }
}

function logout() {
    authToken = null;
    currentUser = null;
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    showToast('Logged out successfully', 'success');

    // Hide main app and show landing page
    document.getElementById('mainApp').classList.add('hidden');
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById('landingPage').classList.remove('hidden');
}

function showMainApp() {
    document.getElementById('userEmail').textContent = currentUser.email;

    // Hide landing page and auth modals
    document.getElementById('landingPage').classList.add('hidden');
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show main app
    document.getElementById('mainApp').classList.remove('hidden');
    loadTabData('chat');
}
