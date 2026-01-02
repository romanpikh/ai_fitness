// Landing Page Functions

function showLoginModal() {
    document.getElementById('landingPage').classList.add('hidden');
    showPage('loginPage');
}

function showRegisterModal() {
    document.getElementById('landingPage').classList.add('hidden');
    showPage('registerPage');
}

function hideLandingModals() {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById('landingPage').classList.remove('hidden');
}
