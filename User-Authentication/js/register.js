const registerForm = document.getElementById("registerForm");
const message = document.getElementById("message");

function showMessage(text, type) {
    message.textContent = text;
    message.className = "message " + type;
}

function getUsers() {
    try {
        const storedUsers = JSON.parse(localStorage.getItem("users"));

        if (!Array.isArray(storedUsers)) {
            return [];
        }

        // Keep only valid user objects.
        return storedUsers.filter(user =>
            user &&
            typeof user === "object" &&
            !Array.isArray(user)
        );

    } catch (error) {
        return [];
    }
}

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Validate empty fields
    if (!name || !username || !email || !password || !confirmPassword) {
        showMessage("Please fill in all fields.", "error");
        return;
    }

    // Validate username
    if (username.length < 3) {
        showMessage("Username must contain at least 3 characters.", "error");
        return;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showMessage("Please enter a valid email address.", "error");
        return;
    }

    // Validate password
    if (password.length < 6) {
        showMessage("Password must contain at least 6 characters.", "error");
        return;
    }

    // Confirm password
    if (password !== confirmPassword) {
        showMessage("Passwords do not match.", "error");
        return;
    }

    // Read existing users
    const users = getUsers();

    // Check duplicate username or email
    const userExists = users.some(user => {
        const existingEmail = String(user.email || "").trim().toLowerCase();
        const existingUsername = String(user.username || "").trim().toLowerCase();

        return existingEmail === email ||
               existingUsername === username.toLowerCase();
    });

    if (userExists) {
        showMessage("Username or email is already registered.", "error");
        return;
    }

    // Create new user
    const newUser = {
        name: name,
        username: username,
        email: email,
        password: password
    };

    // Save user
    users.push(newUser);

    try {
        localStorage.setItem("users", JSON.stringify(users));

        showMessage("Registration successful! Redirecting to login...", "success");

        registerForm.reset();

        // Navigate to login page
        setTimeout(function() {
            window.location.href = "login.html";
        }, 1000);

    } catch (error) {
        showMessage("Unable to save registration. Check browser storage.", "error");
    }
});