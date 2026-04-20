let token = "";

// Signup
async function signup() {
    const email = document.getElementById("sEmail").value;
    const password = document.getElementById("sPass").value;

    if (!email || !password) {
        alert("Please enter both email and password");
        return;
    }

    try {
        const res = await fetch("http://localhost:3000/auth/signup", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (res.ok) {
            alert("User Created Successfully! Now you can login.");
        } else {
            alert("Signup Failed: " + (data.error || "Unknown error"));
        }
    } catch (error) {
        alert("Network error: " + error.message);
    }
}

// Login
async function login() {
    const email = document.getElementById("lEmail").value;
    const password = document.getElementById("lPass").value;

    console.log("Login attempt:", email, password ? "***" : "no password");

    if (!email || !password) {
        alert("Please enter both email and password");
        return;
    }

    try {
        console.log("Making login request...");
        const res = await fetch("http://localhost:3000/auth/login", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ email, password })
        });

        console.log("Response status:", res.status);
        const data = await res.json();
        console.log("Response data:", data);

        if (res.ok) {
            token = data.token;
            alert("Login Success! You can now add employees.");
        } else {
            alert("Login Failed: " + (data.error || "Unknown error"));
        }
    } catch (error) {
        console.error("Login error:", error);
        alert("Network error: " + error.message);
    }
}

// Add Employee
async function addEmp() {
    if (!token) {
        alert("Please login first!");
        return;
    }

    const name = document.getElementById("name").value;
    const role = document.getElementById("role").value;
    const salary = document.getElementById("salary").value;

    if (!name || !role || !salary) {
        alert("Please fill all employee fields");
        return;
    }

    try {
        const res = await fetch("http://localhost:3000/emp", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": token
            },
            body: JSON.stringify({ name, role, salary: Number(salary) })
        });

        if (res.ok) {
            alert("Employee Added Successfully!");
            // Clear form
            document.getElementById("name").value = "";
            document.getElementById("role").value = "";
            document.getElementById("salary").value = "";
        } else {
            const data = await res.json();
            alert("Failed to add employee: " + (data.error || "Unknown error"));
        }
    } catch (error) {
        alert("Network error: " + error.message);
    }
}

// Get Employees
async function getEmp() {
    if (!token) {
        alert("Please login first!");
        return;
    }

    try {
        const res = await fetch("http://localhost:3000/emp", {
            headers: { "Authorization": token }
        });

        if (res.ok) {
            const data = await res.json();

            const list = document.getElementById("list");
            const emptyState = document.getElementById("empty-state");

            list.innerHTML = "";

            if (data.length === 0) {
                emptyState.style.display = "block";
                return;
            }

            emptyState.style.display = "none";

            data.forEach(emp => {
                const li = document.createElement("li");
                li.innerHTML = `
                    <div class="employee-name">${emp.name}</div>
                    <div class="employee-info">
                        <span>${emp.role}</span>
                        <span>$${emp.salary}</span>
                    </div>
                `;
                list.appendChild(li);
            });
        } else {
            alert("Failed to load employees. Please try again.");
        }
    } catch (error) {
        alert("Network error: " + error.message);
    }
}