const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

function showMessage(text, type) {
    message.textContent = text;
    message.className = "message " + type;
}

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (!username || !password) {
        showMessage("Please enter username and password.", "error");
        return;
    }

    let users = [];

    try {
        users = JSON.parse(localStorage.getItem("users")) || [];

        if (!Array.isArray(users)) {
            users = [];
        }
    } catch (error) {
        users = [];
    }

    // Find matching user
    const loggedInUser = users.find(user =>
        user &&
        String(user.username || "").toLowerCase() === username.toLowerCase() &&
        user.password === password
    );

    if (!loggedInUser) {
        showMessage("Invalid username or password.", "error");
        return;
    }

    // Create login session
    const currentUser = {
        name: loggedInUser.name || "",
        username: loggedInUser.username,
        email: loggedInUser.email || ""
    };

    sessionStorage.setItem("currentUser", JSON.stringify(currentUser));

    showMessage("Login successful! Redirecting...", "success");

    setTimeout(function() {
        window.location.href = "home.html";
    }, 700);
});