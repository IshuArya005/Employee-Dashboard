async function saveToken(token) {
    localStorage.setItem('employeeAppToken', token);
}

function getToken() {
    return localStorage.getItem('employeeAppToken');
}

function clearToken() {
    localStorage.removeItem('employeeAppToken');
}

async function signup() {
    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value.trim();

    if (!email || !password) {
        alert('Please fill in both email and password.');
        return;
    }

    const response = await fetch('/auth/signup', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok) {
        alert('Account created successfully. Please login.');
        window.location.href = 'login.html';
    } else {
        alert(data.error || 'Signup failed.');
    }
}

async function login() {
    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value.trim();

    if (!email || !password) {
        alert('Please enter both email and password.');
        return;
    }

    const response = await fetch('/auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok && data.token) {
        saveToken(data.token);
        window.location.href = 'home.html';
    } else {
        alert(data.error || 'Login failed.');
    }
}

window.addEventListener('DOMContentLoaded', () => {
    const token = getToken();
    if (window.location.pathname.endsWith('/login.html') && token) {
        window.location.href = 'home.html';
    }
    if (window.location.pathname.endsWith('/signup.html') && token) {
        window.location.href = 'home.html';
    }
});