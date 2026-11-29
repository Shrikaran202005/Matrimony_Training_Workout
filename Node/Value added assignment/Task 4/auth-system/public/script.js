const API_BASE = 'http://localhost:3000/auth';
let currentToken = localStorage.getItem('token');

document.addEventListener('DOMContentLoaded', () => {
    if (currentToken) {
        showTokenDisplay();
    }
    
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
});

function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        const response = await fetch(`${API_BASE}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            currentToken = data.token;
            localStorage.setItem('token', currentToken);
            showMessage('Login successful!', 'success');
            showTokenDisplay();
            document.getElementById('loginForm').reset();
        } else {
            showMessage(data.error || 'Login failed', 'error');
        }
    } catch (err) {
        showMessage('Error: ' + err.message, 'error');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    
    try {
        const response = await fetch(`${API_BASE}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            showMessage('Registration successful! You can now login.', 'success');
            document.getElementById('registerForm').reset();
        } else {
            showMessage(data.error || 'Registration failed', 'error');
        }
    } catch (err) {
        showMessage('Error: ' + err.message, 'error');
    }
}

function showMessage(msg, type) {
    const msgDiv = document.getElementById('message');
    msgDiv.textContent = msg;
    msgDiv.className = 'message ' + type;
}

function showTokenDisplay() {
    document.getElementById('tokenDisplay').classList.remove('hidden');
    document.getElementById('tokenText').textContent = 'Token: ' + currentToken;
}

function logout() {
    currentToken = null;
    localStorage.removeItem('token');
    document.getElementById('tokenDisplay').classList.add('hidden');
    showMessage('Logged out', 'success');
}

