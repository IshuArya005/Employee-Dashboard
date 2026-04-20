function getToken() {
    return localStorage.getItem('employeeAppToken');
}

function logout() {
    localStorage.removeItem('employeeAppToken');
    window.location.href = 'login.html';
}

async function handleAddEmployee(event) {
    event.preventDefault();

    const token = getToken();
    if (!token) {
        logout();
        return;
    }

    const name = document.getElementById('name').value.trim();
    const role = document.getElementById('role').value.trim();
    const salary = document.getElementById('salary').value.trim();
    const imageInput = document.getElementById('image');

    if (!name || !role || !salary) {
        alert('Please fill in all fields.');
        return;
    }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('role', role);
    formData.append('salary', Number(salary));
    if (imageInput.files.length > 0) {
        formData.append('image', imageInput.files[0]);
    }

    try {
        console.log('Adding employee', { name, role, salary, imageCount: imageInput.files.length });

        const response = await fetch('/emp', {
            method: 'POST',
            headers: {
                Authorization: token
            },
            body: formData
        });

        let data;
        try {
            data = await response.json();
        } catch (err) {
            console.error('Failed to parse response JSON', err);
            data = { error: 'Invalid response from server' };
        }

        if (response.ok) {
            document.getElementById('name').value = '';
            document.getElementById('role').value = '';
            document.getElementById('salary').value = '';
            document.getElementById('image').value = '';
            showLastAdded(data);
            loadEmployees();
        } else {
            console.error('Add employee failed', response.status, data);
            alert(data.error || `Could not add employee (status ${response.status}).`);
        }
    } catch (error) {
        console.error('Network error when adding employee', error);
        alert('Network error when adding employee: ' + error.message);
    }
}

async function loadEmployees() {
    const token = getToken();
    if (!token) {
        logout();
        return;
    }

    const response = await fetch('/emp', {
        headers: {
            Authorization: token
        }
    });

    const list = document.getElementById('employee-list');
    const empty = document.getElementById('empty-state');

    if (!response.ok) {
        const data = await response.json();
        alert(data.error || 'Unable to load team.');
        return;
    }

    const employees = await response.json();
    list.innerHTML = '';

    if (!employees.length) {
        empty.style.display = 'block';
        return;
    }

    empty.style.display = 'none';

    employees.forEach(employee => {
        const item = document.createElement('li');
        item.innerHTML = `
            <div class="employee-card-row">
                <div class="employee-card-meta">
                    ${employee.image ? `<img class="employee-avatar" src="${employee.image}" alt="${employee.name}">` : ''}
                    <div>
                        <strong>${employee.name}</strong>
                        <span>${employee.role}</span>
                    </div>
                </div>
                <div class="employee-card-actions">
                    <span>$${employee.salary}</span>
                    <button class="btn small danger" onclick="deleteEmployee('${employee._id}')">Delete</button>
                </div>
            </div>
        `;
        list.appendChild(item);
    });
}

function showLastAdded(employee) {
    const node = document.getElementById('last-added');
    if (!node) return;

    node.style.display = 'block';
    node.innerHTML = `
        <strong>Last Added:</strong> ${employee.name} — ${employee.role} — $${employee.salary}
        ${employee.image ? '<span style="margin-left:12px;">Image saved</span>' : ''}
    `;
}

async function deleteEmployee(id) {
    const token = getToken();
    if (!token) {
        logout();
        return;
    }

    const confirmed = confirm('Delete this employee?');
    if (!confirmed) return;

    const response = await fetch(`/emp/${id}`, {
        method: 'DELETE',
        headers: {
            Authorization: token
        }
    });

    if (response.ok) {
        loadEmployees();
    } else {
        const data = await response.json();
        alert(data.error || 'Failed to delete employee.');
    }
}

window.addEventListener('DOMContentLoaded', () => {
    const token = getToken();
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    loadEmployees();
    document.getElementById('employee-form').addEventListener('submit', handleAddEmployee);
    const refreshButton = document.getElementById('refresh-list');
    if (refreshButton) {
        refreshButton.addEventListener('click', loadEmployees);
    }
});